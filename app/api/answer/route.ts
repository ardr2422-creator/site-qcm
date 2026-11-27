import { getCorrectOption, getOption, getQuestion, getQuiz } from "@/data/quizzes";
import { ApiError, ok, publicRoute } from "@/lib/server/api";
import {
  PG_FOREIGN_KEY_VIOLATION,
  PG_UNIQUE_VIOLATION,
  getSupabase,
} from "@/lib/server/supabase";
import { isUuid } from "@/lib/validation";

export const dynamic = "force-dynamic";

/**
 * POST /api/answer — enregistre une réponse, dès le clic.
 * Corps : { sessionId, questionId, optionId }
 *
 * - la question et la réponse doivent exister dans le quiz de la partie ;
 * - `is_correct` est calculé ici, jamais fourni par le client ;
 * - une seule réponse par question et par partie (contrainte unique en base).
 */
export const POST = publicRoute(
  { name: "answer", limitPerMinute: 600 },
  async (body) => {
    if (!isUuid(body.sessionId)) {
      throw new ApiError(400, "Identifiant de partie invalide.");
    }
    if (typeof body.questionId !== "number" || typeof body.optionId !== "string") {
      throw new ApiError(400, "Réponse invalide.");
    }

    const sessionId = body.sessionId.toLowerCase();
    const supabase = getSupabase();
    const session = await supabase
      .from("sessions")
      .select("quiz")
      .eq("id", sessionId)
      .maybeSingle();
    if (session.error) throw new Error(`Lecture de la partie : ${session.error.message}`);
    if (!session.data) throw new ApiError(404, "Partie inconnue.");
    const quiz = getQuiz((session.data as { quiz: string | null }).quiz);

    const question = getQuestion(quiz, body.questionId);
    if (!question) throw new ApiError(400, "Question inconnue.");

    const option = getOption(question, body.optionId);
    if (!option) throw new ApiError(400, "Réponse inconnue pour cette question.");

    const isCorrect = getCorrectOption(question).id === option.id;

    const { error } = await supabase.from("answers").insert({
      session_id: sessionId,
      question_id: question.id,
      selected_option: option.id,
      is_correct: isCorrect,
    });

    if (error) {
      if (error.code === PG_UNIQUE_VIOLATION) {
        // Déjà répondu (double clic, réessai réseau…) : la première réponse fait foi.
        return ok({ duplicate: true });
      }
      if (error.code === PG_FOREIGN_KEY_VIOLATION) {
        throw new ApiError(404, "Partie inconnue.");
      }
      throw new Error(`Enregistrement de la réponse : ${error.message}`);
    }

    return ok({ duplicate: false }, 201);
  },
);

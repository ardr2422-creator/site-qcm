"use client";

import { getQuiz, quizHref, type QuizId } from "@/data/quizzes";
import { ArrowRight, ButtonLink } from "@/components/ui/Button";
import { isGameComplete, useDone, useGame } from "@/lib/client/game";

import { AlreadyPlayed } from "./AlreadyPlayed";

/**
 * Bouton principal de l'accueil. Il s'adapte à ce que l'appareil sait déjà :
 * première visite, partie en cours, ou jeu déjà terminé.
 * (Avant l'hydratation, on affiche le bouton par défaut : un simple lien.)
 */
export function HomeCta({ quizId }: { quizId: QuizId }) {
  const quiz = getQuiz(quizId);
  const total = quiz.questions.length;
  const game = useGame(quiz.id);
  const done = useDone(quiz.id);

  const inProgress = game && !isGameComplete(game);

  if (done && !inProgress) {
    return (
      <div className="animate-fade-in">
        <AlreadyPlayed quizId={quiz.id} done={done} lastGame={game ?? null} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <ButtonLink href={quizHref(quiz, "/jeu")} className="w-full sm:w-auto sm:min-w-72">
        {inProgress ? "Reprendre le jeu" : "Commencer le jeu"}
        <ArrowRight />
      </ButtonLink>
      <p className="text-sm text-nuit-600">
        {inProgress
          ? `Vous en étiez à la ${quiz.questionWord} ${Math.min(game.answers.length + 1, total)} sur ${total}`
          : quiz.mention}
      </p>
    </div>
  );
}

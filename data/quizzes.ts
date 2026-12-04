/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LES QUIZ DU SITE
 * ─────────────────────────────────────────────────────────────────────────
 *  Le site propose trois quiz indépendants, chacun avec sa propre adresse,
 *  ses propres questions et ses propres statistiques :
 *
 *   - « devinettes » : Le Royaume des Glaces d'Argenteuil  → adresse « / »
 *   - « histoire »   : Histoire d'Argenteuil               → adresse « /histoire »
 *   - « orgemont »   : Le quartier d'Orgemont              → adresse « /orgemont »
 *
 *  Les textes d'accueil de chaque quiz se modifient ici. Les questions sont
 *  dans data/questions.ts (devinettes) et data/questions-histoire.ts.
 *  Ne changez pas un `id` de quiz une fois le jeu lancé : il est enregistré
 *  avec chaque partie.
 * ─────────────────────────────────────────────────────────────────────────
 */

import {
  getCorrectOption,
  getOption,
  questions as devinettesQuestions,
  type QuizQuestion,
} from "./questions.ts";
import { questions as histoireQuestions } from "./questions-histoire.ts";
import { questions as orgemontQuestions } from "./questions-orgemont.ts";
import { site } from "./site.ts";

export const QUIZ_IDS = ["devinettes", "histoire", "orgemont"] as const;
export type QuizId = (typeof QUIZ_IDS)[number];
export const DEFAULT_QUIZ: QuizId = "devinettes";

export type Quiz = {
  id: QuizId;
  /** Nom court affiché dans l'espace organisateur. */
  name: string;
  /** Début de l'adresse : "" pour la page d'accueil, "/histoire"… */
  path: string;
  /** Nom utilisé dans les liens vers ce quiz (« le quiz Orgemont »). */
  invite: string;
  /** Mot employé pour une question (« devinette », « question »). */
  questionWord: string;
  eyebrow: string;
  tagline: string;
  intro: string;
  mention: string;
  closing: string;
  description: string;
  /** Phrase affichée sous un sans-faute. */
  perfect: string;
  questions: QuizQuestion[];
};

export const quizzes: Record<QuizId, Quiz> = {
  devinettes: {
    id: "devinettes",
    name: "Devinettes (Royaume des Glaces)",
    path: "",
    invite: "le jeu de devinettes",
    questionWord: "devinette",
    eyebrow: site.eyebrow,
    tagline: site.tagline,
    intro: site.intro,
    mention: site.mention,
    closing: site.closing,
    description: site.description,
    perfect:
      "Un sans-faute : les trésors d'Argenteuil n'ont plus de secret pour vous.",
    questions: devinettesQuestions,
  },
  histoire: {
    id: "histoire",
    name: "Histoire d'Argenteuil",
    path: "/histoire",
    invite: "le quiz Histoire d'Argenteuil",
    questionWord: "question",
    eyebrow: "Quiz Histoire d'Argenteuil",
    tagline: "Remontez le temps dans notre ville",
    intro:
      "Dix questions sur les rues, les personnages et les grandes dates d'Argenteuil. Connaissez-vous vraiment l'histoire de votre ville ?",
    mention: "Participation anonyme • 4 minutes",
    closing:
      "Derrière chaque nom de rue se cache un morceau d'histoire d'Argenteuil… Merci d'avoir joué et bonne balade !",
    description:
      "Dix questions sur l'histoire d'Argenteuil. Participation anonyme, 4 minutes.",
    perfect: "Un sans-faute : l'histoire d'Argenteuil n'a plus de secret pour vous.",
    questions: histoireQuestions,
  },
  orgemont: {
    id: "orgemont",
    name: "Le quartier d'Orgemont",
    path: "/orgemont",
    invite: "le quiz Orgemont",
    questionWord: "question",
    eyebrow: "Quiz Orgemont",
    tagline: "Histoire, culture et vie de quartier",
    intro:
      "Dix questions sur Orgemont : sa butte, son passé, ses lieux et la vie de ses habitants. Connaissez-vous vraiment votre quartier ?",
    mention: "Participation anonyme • 4 minutes",
    closing:
      "Orgemont a mille histoires à raconter… Merci d'avoir joué et bonne promenade sur la butte !",
    description:
      "Dix questions sur le quartier d'Orgemont. Participation anonyme, 4 minutes.",
    perfect: "Un sans-faute : Orgemont n'a plus de secret pour vous.",
    questions: orgemontQuestions,
  },
};

/** Les autres quiz du site (pour les proposer en fin de partie). */
export function otherQuizzes(quiz: Quiz): Quiz[] {
  return QUIZ_IDS.filter((id) => id !== quiz.id).map((id) => quizzes[id]);
}

export function isQuizId(value: unknown): value is QuizId {
  return typeof value === "string" && (QUIZ_IDS as readonly string[]).includes(value);
}

/** Quiz correspondant à un identifiant (le premier quiz si inconnu). */
export function getQuiz(id: unknown): Quiz {
  return quizzes[isQuizId(id) ? id : DEFAULT_QUIZ];
}

/** Adresse d'une page du quiz : quizHref(quiz) → accueil, quizHref(quiz, "/jeu")… */
export function quizHref(quiz: Quiz, page: "" | "/jeu" | "/resultat" = ""): string {
  return `${quiz.path}${page}` || "/";
}

export function getQuestion(quiz: Quiz, id: number): QuizQuestion | undefined {
  return quiz.questions.find((q) => q.id === id);
}

export function isCorrectAnswer(quiz: Quiz, questionId: number, optionId: string): boolean {
  const question = getQuestion(quiz, questionId);
  if (!question) return false;
  return getCorrectOption(question).id === optionId;
}

export { getCorrectOption, getOption };
export type { QuizOption, QuizQuestion } from "./questions.ts";

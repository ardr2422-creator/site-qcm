import type { Metadata } from "next";

import { QuizHome } from "@/components/quiz/QuizHome";
import { quizzes } from "@/data/quizzes";

export const metadata: Metadata = {
  title: quizzes.histoire.name,
  description: quizzes.histoire.description,
};

export default function HistoryHomePage() {
  return <QuizHome quizId="histoire" />;
}

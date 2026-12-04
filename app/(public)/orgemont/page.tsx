import type { Metadata } from "next";

import { QuizHome } from "@/components/quiz/QuizHome";
import { quizzes } from "@/data/quizzes";

export const metadata: Metadata = {
  title: quizzes.orgemont.name,
  description: quizzes.orgemont.description,
};

export default function OrgemontHomePage() {
  return <QuizHome quizId="orgemont" />;
}

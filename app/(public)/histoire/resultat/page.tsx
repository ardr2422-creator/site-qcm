import type { Metadata } from "next";

import { ResultScreen } from "@/components/quiz/ResultScreen";

export const metadata: Metadata = { title: "Votre résultat — Histoire" };

export default function HistoryResultPage() {
  return <ResultScreen quizId="histoire" />;
}

import type { Metadata } from "next";

import { ResultScreen } from "@/components/quiz/ResultScreen";

export const metadata: Metadata = { title: "Votre résultat — Orgemont" };

export default function OrgemontResultPage() {
  return <ResultScreen quizId="orgemont" />;
}

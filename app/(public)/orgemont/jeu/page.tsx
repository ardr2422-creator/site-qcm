import type { Metadata } from "next";

import { GameScreen } from "@/components/quiz/GameScreen";

export const metadata: Metadata = { title: "Quiz Orgemont" };

export default function OrgemontGamePage() {
  return <GameScreen quizId="orgemont" />;
}

import type { Metadata } from "next";

import { GameScreen } from "@/components/quiz/GameScreen";

export const metadata: Metadata = { title: "Quiz Histoire" };

export default function HistoryGamePage() {
  return <GameScreen quizId="histoire" />;
}

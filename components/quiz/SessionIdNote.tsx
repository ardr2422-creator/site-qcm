"use client";

import { quizzes } from "@/data/quizzes";
import { useGame } from "@/lib/client/game";

/**
 * Affiche l'identifiant anonyme des parties enregistrées sur cet appareil
 * (une par quiz), pour permettre une demande de suppression sans autre information.
 */
export function SessionIdNote() {
  const devinettes = useGame("devinettes");
  const histoire = useGame("histoire");
  const orgemont = useGame("orgemont");
  const games = [
    { quiz: quizzes.devinettes, game: devinettes },
    { quiz: quizzes.histoire, game: histoire },
    { quiz: quizzes.orgemont, game: orgemont },
  ].filter((entry) => entry.game);
  if (games.length === 0) return null;

  return (
    <div className="mt-3 rounded-xl border border-givre-300 bg-givre-100 px-4 py-3 text-[0.9375rem]">
      <p>Identifiant anonyme de votre participation sur cet appareil :</p>
      <ul className="mt-1 space-y-1">
        {games.map(({ quiz, game }) => (
          <li key={quiz.id}>
            {games.length > 1 ? `${quiz.name} : ` : null}
            <code className="break-all font-mono text-sm text-nuit-900">{game?.sessionId}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

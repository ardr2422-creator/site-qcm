import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { FrostFrieze, Ornament } from "@/components/illustrations/Winter";
import { getQuiz, otherQuizzes, quizHref, type QuizId } from "@/data/quizzes";
import { site } from "@/data/site";
import { typo } from "@/lib/typo";

import { HomeCta } from "./HomeCta";

/** Page d'accueil d'un quiz (logo, présentation, bouton pour jouer). */
export function QuizHome({ quizId }: { quizId: QuizId }) {
  const quiz = getQuiz(quizId);
  const others = otherQuizzes(quiz);

  return (
    <article className="carte my-auto animate-fade-up px-6 pb-9 pt-8 text-center sm:px-10 sm:pb-11 sm:pt-10">
      {/* Le logo sert de titre : son texte est lu par les lecteurs d'écran. */}
      <h1>
        <Logo
          priority
          title={typo(quiz.id === "devinettes" ? site.title : `${site.title} — ${quiz.name}`)}
          className="mx-auto w-full max-w-[20rem] sm:max-w-[24rem]"
        />
      </h1>

      <p className="surtitre mt-7">{typo(quiz.eyebrow)}</p>
      <p className="mt-2 text-balance font-serif text-xl italic leading-snug text-ciel-600 sm:text-2xl">
        {typo(quiz.tagline)}
      </p>

      <Ornament className="mx-auto my-6 h-3 w-28" />

      <p className="mx-auto max-w-md text-pretty text-lg text-nuit-700">
        {typo(quiz.intro)}
      </p>

      <div className="mt-8">
        <HomeCta quizId={quiz.id} />
      </div>

      <FrostFrieze count={5} className="mx-auto mt-9 w-full max-w-[12rem]" />

      {others.length > 0 ? (
        <p className="mt-6 text-[0.9375rem] text-nuit-700">
          Et aussi :{" "}
          {others.map((other, index) => (
            <span key={other.id}>
              {index > 0 ? (index === others.length - 1 ? " et " : ", ") : null}
              <Link
                href={quizHref(other)}
                className="font-semibold text-bleu-700 underline underline-offset-4 hover:text-bleu-800"
              >
                {typo(other.invite)}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </article>
  );
}

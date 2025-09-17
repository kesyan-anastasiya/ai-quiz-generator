import type { QuizItem } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  quiz: QuizItem[];
  answers: Record<number, number | undefined>;
  onRestart: () => void;
};

export default function ResultScreen({ quiz, answers, onRestart }: Props) {
  const correct = quiz.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctAnswer ? 1 : 0),
    0
  );

  return (
    <div className="mx-auto max-w-3xl p-6 space-y-4">
      <h2 className="text-xl font-semibold">
        Результат: {correct} из {quiz.length}
      </h2>

      {quiz.map((q) => {
        const picked = answers[q.id];
        return (
          <Card key={q.id} className="p-4 space-y-2">
            <div className="font-medium">{q.question}</div>
            <ul className="space-y-1">
              {q.options.map((opt, idx) => {
                const isCorrect = idx === q.correctAnswer;
                const isPicked = idx === picked;
                return (
                  <li
                    key={idx}
                    className={[
                      "rounded px-2 py-1",
                      isCorrect ? "bg-emerald-100 text-emerald-900" : "",
                      isPicked && !isCorrect ? "bg-red-100 text-red-900" : "",
                    ]
                      .join(" ")
                      .trim()}
                  >
                    {opt}
                    {isCorrect ? " ✓" : ""}
                    {isPicked && !isCorrect ? " ✗" : ""}
                  </li>
                );
              })}
            </ul>
          </Card>
        );
      })}

      <Button className="w-full" variant="secondary" onClick={onRestart}>
        Сгенерировать новый квиз
      </Button>
    </div>
  );
}

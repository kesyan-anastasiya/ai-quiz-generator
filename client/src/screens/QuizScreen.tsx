import { useMemo } from "react";
import type { QuizItem } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  quiz: QuizItem[];
  answers: Record<number, number | undefined>;
  setAnswer: (id: number, optionIndex: number) => void;
  onFinish: () => void;
};

export default function QuizScreen({
  quiz,
  answers,
  setAnswer,
  onFinish,
}: Props) {
  const allAnswered = useMemo(
    () => quiz.every((q) => typeof answers[q.id] === "number"),
    [quiz, answers]
  );

  return (
    <div className="mx-auto max-w-3xl p-6 space-y-4">
      <h2 className="text-xl font-semibold">Квиз</h2>

      {quiz.map((q) => (
        <Card key={q.id} className="p-4 space-y-3">
          <div className="font-medium">{q.question}</div>
          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const isSelected = answers[q.id] === idx;
              return (
                <Button
                  key={idx}
                  variant={isSelected ? "default" : "outline"}
                  className={`w-full justify-start text-left h-auto p-3 ${
                    isSelected 
                      ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600" 
                      : "hover:bg-gray-50 hover:border-gray-300"
                  }`}
                  onClick={() => setAnswer(q.id, idx)}
                >
                  {opt}
                </Button>
              );
            })}
          </div>
        </Card>
      ))}

      <Button className="w-full" onClick={onFinish} disabled={!allAnswered}>
        Завершить и проверить
      </Button>
    </div>
  );
}

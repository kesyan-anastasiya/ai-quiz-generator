import { useState } from "react";
import type { QuizItem } from "@/types";
import { generateQuiz } from "@/api";
import InputScreen from "@/screens/InputScreen";
import QuizScreen from "@/screens/QuizScreen";
import ResultScreen from "@/screens/ResultScreen";

type Stage = "input" | "quiz" | "result";

function App() {
  const [stage, setStage] = useState<Stage>("input");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, number | undefined>>(
    {}
  );
  const [error, setError] = useState<string | null>(null);

  async function handleStart({ text, file }: { text?: string; file?: File }) {
    try {
      setError(null);
      setLoading(true);
      const data = await generateQuiz({ text, file });
      setQuiz(data);
      setAnswers({});
      setStage("quiz");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка генерации квиза");
    } finally {
      setLoading(false);
    }
  }

  function setAnswer(id: number, optionIndex: number) {
    setAnswers((prev) => ({ ...prev, [id]: optionIndex }));
  }

  function handleFinish() {
    setStage("result");
  }

  function restart() {
    setStage("input");
    setQuiz([]);
    setAnswers({});
    setError(null);
  }

  return (
    <div className="min-h-full min-w-full bg-background text-foreground flex flex-col items-center justify-center">
      {stage === "input" && (
        <InputScreen onStart={handleStart} loading={loading} />
      )}
      {stage === "quiz" && (
        <QuizScreen
          quiz={quiz}
          answers={answers}
          setAnswer={setAnswer}
          onFinish={handleFinish}
        />
      )}
      {stage === "result" && (
        <ResultScreen quiz={quiz} answers={answers} onRestart={restart} />
      )}

      {error && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-3 py-2 rounded shadow">
          {error}
        </div>
      )}
    </div>
  );
}

export default App;

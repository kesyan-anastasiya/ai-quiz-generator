import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Props = {
  onStart: (args: { text?: string; file?: File }) => Promise<void>;
  loading: boolean;
};

export default function InputScreen({ onStart, loading }: Props) {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | undefined>();

  const canSubmit = !!text.trim() || !!file;

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold mb-4">AI Quiz Generator</h1>
      <Card className="p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Вставьте текст</label>
          <Textarea
            placeholder="Вставьте текст для генерации квиза…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Или загрузите PDF</label>
          <Input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0])}
          />
        </div>

        <Button
          className="w-full"
          disabled={!canSubmit || loading}
          onClick={() => onStart({ text, file })}
          aria-busy={loading}
        >
          {loading ? "Генерируем…" : "Сгенерировать квиз"}
        </Button>

        <p className="text-xs text-muted-foreground">
          Кнопка активна, если указан текст или выбран PDF.
        </p>
      </Card>
    </div>
  );
}

import type { QuizItem } from "./types";

export async function generateQuiz(payload: {
  text?: string;
  file?: File;
}): Promise<QuizItem[]> {
  try {
    const formData = new FormData();

    if (payload.text?.trim()) formData.append("text", payload.text);
    if (payload.file) formData.append("file", payload.file);

    const response = await fetch("/api/generate-quiz", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      throw new Error(error?.error || `Request failed: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}

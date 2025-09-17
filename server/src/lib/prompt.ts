export const MAX_CHARS = 8000;

export function prepareSourceText(text: string, max = MAX_CHARS) {
  return text
    .replace(/\u00AD/g, "")
    .replace(/-\s*\r?\n\s*/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function makePrompt(sourceText: string) {
  return `
You are a strict JSON generator.

Task:
Create a quiz with EXACTLY 3 multiple-choice questions based on the provided text.

Output requirements (very important):
- Return ONLY a valid JSON array. No extra text, no markdown, no code fences.
- Each item must be:
  { "id": number, "question": string, "options": string[], "correctAnswer": number }

Text:
"""
${sourceText}
"""
`;
}

export function validateFlag(value: string): string | null {
  if (value.length === 0) return "Flag cannot be empty.";
  if (!/^UNI6CTF\{[^{}\r\n]+\}$/.test(value)) {
    return "Your flag must begin with UNI6CTF{ and end with }, with no nested braces or line breaks.";
  }
  return null;
}

export async function generateFlagHash(originalFlag: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(originalFlag);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  return `UNI6CTF{${hashHex}}`;
}

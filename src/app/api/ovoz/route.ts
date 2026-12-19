import { LINES } from "@/lib/voice-lines";

/** Natural Uzbek voice (Azure Speech). Only the fixed lines are allowed, and the CDN keeps each one,
    so a line is paid for once and not on every visit. */
export async function GET(request: Request) {
  const text = LINES[new URL(request.url).searchParams.get("id") ?? ""];
  if (!text) return new Response(null, { status: 404 });
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  const off = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });
  if (!key || !region || !/^[a-z0-9]+$/.test(region)) return off(503);
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="uz-UZ"><voice name="uz-UZ-MadinaNeural"><prosody rate="-5%">${text}</prosody></voice></speak>`;
  try {
    const answer = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "sayt-studio" },
      body: ssml,
      signal: AbortSignal.timeout(10_000),
    });
    if (!answer.ok) { console.error("ovoz:", answer.status); return off(502); }
    return new Response(await answer.arrayBuffer(), { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=2592000, s-maxage=31536000" } });
  } catch {
    return off(502);
  }
}

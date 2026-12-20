export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Yalnızca POST isteği kabul edilir." });
  }

  const apiKey = process.env.POLLO_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "POLLO_API_KEY Vercel ortam değişkenlerinde bulunamadı. Vercel'de bu anahtarı ekleyip yeniden deploy et." });
  }

  try {
    const { prompt, style, ratio, duration } = req.body || {};
    if (typeof prompt !== "string" || prompt.trim().length < 5) {
      return res.status(400).json({ error: "Lütfen en az 5 karakterlik bir video fikri yaz." });
    }
    if (prompt.length > 1200) {
      return res.status(400).json({ error: "Video fikri en fazla 1200 karakter olabilir." });
    }

    const aspectRatio = String(ratio || "9:16").match(/^(9:16|16:9|1:1)/)?.[1] || "9:16";
    const seconds = Number.parseInt(String(duration || "5"), 10);
    const safeDuration = [5, 10].includes(seconds) ? seconds : 5;
    const fullPrompt = [
      prompt.trim(),
      style ? `Visual style: ${style}.` : "",
      "High quality, coherent motion, consistent subjects, polished composition."
    ].filter(Boolean).join("\n");

    const response = await fetch("https://pollo.ai/api/platform/v1/generation/pollo-ai/pollo-v2/video", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({
        input: {
          prompt: fullPrompt,
          duration: safeDuration,
          resolution: "480p",
          aspectRatio,
          generateAudio: false
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Pollo create task error:", response.status, data);
      const message = data?.message || data?.error || data?.msg || "Pollo video isteği reddedildi.";
      return res.status(response.status === 401 || response.status === 403 ? 502 : response.status).json({ error: String(message) });
    }

    const taskId = data?.taskId || data?.data?.taskId;
    if (!taskId) {
      console.error("Unexpected Pollo response:", data);
      return res.status(502).json({ error: "Pollo yanıtında görev numarası bulunamadı." });
    }
    return res.status(200).json({ taskId, status: data.status || data.data?.status || "pending" });
  } catch (error) {
    console.error("Mochi Pollo API error:", error);
    return res.status(502).json({ error: "Pollo servisine ulaşılamadı. Biraz sonra tekrar dene." });
  }
}

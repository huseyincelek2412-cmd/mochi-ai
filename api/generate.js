import { InferenceClient } from "@huggingface/inference";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Yalnızca POST isteği kabul edilir." });
  }

  const token = process.env.HF_TOKEN;
  if (!token) {
    return res.status(503).json({
      error: "Video motoru henüz etkinleştirilmedi. Vercel ortam değişkenlerine HF_TOKEN eklenmeli."
    });
  }

  try {
    const { prompt, style, ratio, duration } = req.body || {};
    if (typeof prompt !== "string" || prompt.trim().length < 5) {
      return res.status(400).json({ error: "Lütfen en az 5 karakterlik bir video fikri yaz." });
    }
    if (prompt.length > 1200) {
      return res.status(400).json({ error: "Video fikri en fazla 1200 karakter olabilir." });
    }

    const fullPrompt = [
      prompt.trim(),
      style ? `Visual style: ${style}.` : "",
      ratio ? `Aspect ratio: ${ratio}.` : "",
      duration ? `Target duration: ${duration}.` : "",
      "High quality, coherent motion, consistent subjects, polished composition."
    ].filter(Boolean).join("\n");

    const client = new InferenceClient(token);
    const video = await client.textToVideo({
      provider: "auto",
      model: process.env.HF_VIDEO_MODEL || "Wan-AI/Wan2.2-TI2V-5B",
      inputs: fullPrompt
    });

    const bytes = Buffer.from(await video.arrayBuffer());
    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Content-Length", String(bytes.length));
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(bytes);
  } catch (error) {
    console.error("Mochi video generation failed:", error);
    const message = String(error?.message || "");
    if (/credit|payment|billing|quota/i.test(message)) {
      return res.status(402).json({ error: "Video sağlayıcısında kullanılabilir kredi bulunamadı. Hugging Face Inference Providers kredi durumunu kontrol et." });
    }
    return res.status(502).json({
      error: "Video şu anda üretilemedi. Model veya sağlayıcı geçici olarak kullanılamıyor olabilir. Biraz sonra tekrar dene."
    });
  }
}

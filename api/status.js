export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Yalnızca GET isteği kabul edilir." });
  }
  const apiKey = process.env.POLLO_API_KEY;
  const taskId = typeof req.query?.taskId === "string" ? req.query.taskId : "";
  if (!apiKey) return res.status(503).json({ error: "POLLO_API_KEY yapılandırılmamış." });
  if (!taskId || !/^[-_a-zA-Z0-9]+$/.test(taskId)) return res.status(400).json({ error: "Geçersiz görev numarası." });

  try {
    const response = await fetch(`https://pollo.ai/api/platform/v1/generation/${encodeURIComponent(taskId)}/status`, {
      headers: { "x-api-key": apiKey }
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("Pollo status error:", response.status, data);
      return res.status(502).json({ error: data?.message || data?.error || "Video durumu alınamadı." });
    }
    const generations = data?.generations || data?.data?.generations || [];
    const completed = generations.find(item => item.status === "succeeded" && item.url);
    const failed = generations.find(item => item.status === "failed");
    if (completed) return res.status(200).json({ status: "succeeded", videoUrl: completed.url });
    if (failed) return res.status(200).json({ status: "failed", error: failed.failMsg || "Pollo video üretimini tamamlayamadı." });
    return res.status(200).json({ status: data?.status || data?.data?.status || "processing" });
  } catch (error) {
    console.error("Pollo status request error:", error);
    return res.status(502).json({ error: "Pollo durum servisine ulaşılamadı." });
  }
}

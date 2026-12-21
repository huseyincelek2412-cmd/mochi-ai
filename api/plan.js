export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Yalnızca POST isteği kabul edilir." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI beyni henüz bağlanmadı. Vercel ortam değişkenlerine GEMINI_API_KEY eklenmesi gerekiyor." });
  }

  try {
    const { prompt, style = "Sinematik", duration = 30 } = req.body || {};
    if (typeof prompt !== "string" || prompt.trim().length < 8) {
      return res.status(400).json({ error: "Lütfen en az 8 karakterlik bir hikâye yaz." });
    }
    if (prompt.length > 1200) {
      return res.status(400).json({ error: "Hikâye en fazla 1200 karakter olabilir." });
    }

    const instruction = `Sen Mochi AI adlı video stüdyosunun hikâye yönetmenisin. Kullanıcının fikrini kısa, üretilebilir bir video storyboard'una dönüştür. Yanıtı yalnızca geçerli JSON olarak ver. Şema: {"title":"...","summary":"...","characters":[{"name":"...","description":"..."}],"scenes":[{"number":1,"duration_seconds":5,"visual":"Sahnede görülecekler","camera":"Kamera hareketi","action":"Karakterin yaptığı eylem","mood":"Işık ve atmosfer"}],"style_notes":"..."} . Toplam sahne süresi yaklaşık istenen süre olsun. Karakter görünümünü bütün sahnelerde tutarlı tut. Kullanıcının verdiği hikâyeye sadık kal; yeni ana karakter veya olay uydurma. Dil Türkçe. Kullanıcı fikri: ${prompt.trim()}\nGörsel stil: ${style}. Hedef süre: ${duration} saniye.`;

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: instruction }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.7 }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini planner error:", response.status, data);
      return res.status(502).json({ error: data?.error?.message || "AI hikâye planı oluşturamadı." });
    }

    const raw = data?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!raw) return res.status(502).json({ error: "AI boş yanıt verdi. Tekrar dene." });
    let plan;
    try {
      plan = JSON.parse(raw.replace(/^\`\`\`json\s*/i, "").replace(/\s*\`\`\`$/, ""));
    } catch {
      console.error("Gemini returned invalid JSON:", raw);
      return res.status(502).json({ error: "AI yanıtı okunamadı. Tekrar dene." });
    }
    if (!Array.isArray(plan.scenes) || plan.scenes.length === 0) {
      return res.status(502).json({ error: "AI sahne listesi oluşturamadı." });
    }
    return res.status(200).json({ plan, model: "gemini-3.5-flash-lite" });
  } catch (error) {
    console.error("Mochi AI planner error:", error);
    return res.status(502).json({ error: "AI servisine şu anda ulaşılamıyor." });
  }
}

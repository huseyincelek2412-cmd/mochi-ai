export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Yalnızca POST isteği kabul edilir." });
  }

  const message = typeof req.body?.message === "string" ? req.body.message.trim().slice(0, 2000) : "";
  if (!message) return res.status(400).json({ error: "Lütfen bir mesaj yaz." });

  const text = message.toLocaleLowerCase("tr-TR");
  let reply;

  if (/^(selam|merhaba|hey|sa)$/.test(text) || text.includes("nasılsın")) {
    reply = "Merhaba! 💜 İyiyim, teşekkürler. Mochi AI projen için video fikri, senaryo veya prompt hazırlayabiliriz.";
  } else if (text.includes("shorts") || text.includes("youtube")) {
    reply = "Bir Shorts fikri önerim var:\n\n**Başlık:** 30 Saniyede Şaşırtıcı Bir Gerçek\n**İlk 2 saniye:** İzleyicinin merakını uyandıran güçlü bir soru.\n**Gövde:** Üç kısa bilgi ve her bilgiye uygun hızlı sahne.\n**Kapanış:** Yorum yazdıran tek bir soru.\n\nİstersen konunu yaz, bunu sahne sahne taslak hâline getireyim.";
  } else if (text.includes("prompt") || text.includes("komut")) {
    reply = "Güçlü bir video prompt'u için şu sırayı kullan:\n\n1. **Karakter/konu:** Kim veya ne var?\n2. **Hareket:** Ne yapıyor?\n3. **Ortam:** Nerede ve hangi zamanda?\n4. **Kamera:** Yakın plan, takip çekimi veya geniş açı.\n5. **Stil:** 3D animasyon, anime, sinematik vb.\n\nFikrini gönderirsen bunu daha net bir prompt'a dönüştüreyim.";
  } else if (text.includes("hikâye") || text.includes("hikaye") || text.includes("senaryo")) {
    reply = "Kısa animasyon için 4 sahnelik bir yapı deneyelim:\n\n**1. Giriş:** Karakterimizi ve dünyasını tanıtırız.\n**2. Sorun:** Karakterin çözmesi gereken küçük bir problem çıkar.\n**3. Macera:** Bir deneme veya sürpriz yaşanır.\n**4. Final:** Duygusal ya da komik bir sonuçla biter.\n\nAna karakterin kim olmasını istiyorsun?";
  } else {
    reply = "Mesajını aldım! 💜 Şu anda Mochi sohbeti demo modunda; gerçek bir yapay zekâ modeline bağlı değilim. Yine de video fikrini, senaryonu veya prompt'unu yapılandırmana yardımcı olabilirim. Daha iyi bir taslak hazırlamam için hedefini biraz daha anlat.";
  }

  return res.status(200).json({ reply, mode: "demo" });
}

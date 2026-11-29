// Proje listesi. Yeni proje eklemek için ilgili diziye bir satır ekleyin; kartlar bu sırayla gösterilir.
// Alanlar:
//   ad      Türkçe ad
//   tur     ne olduğu, 1-2 kelime (kartta vurgulu gösterilir)
//   url     bağlantı
//   ad_en   İngilizce ad (isteğe bağlı; yoksa Türkçe ad özel ad olarak kalır)
//   tur_en  İngilizce tür
window.PROJELER = [
  { ad: "Yörünge Simülatörü", ad_en: "Orbital Simulator", tur: "Astrodinamik", tur_en: "Celestial mechanics", url: "https://baqikk.github.io/orbital-simulator" },
  { ad: "Kelime Avcısı", ad_en: "Wordle Hunter", tur: "Kelime bulmacası", tur_en: "Word puzzle", url: "https://baqikk.github.io/kelime-avcisi" },
  { ad: "Gece Bahçesi", tur: "Antrenman", tur_en: "Workout", url: "https://baqikk.github.io/gece-bahcesi" },
];

// Araçlar: tek işi yapan küçük yardımcılar. Bu repoda /araclar/<ad>/ altında durur.
window.ARACLAR = [
  { ad: "Video → GIF ve Çözünürlük Yükseltme", ad_en: "Video → GIF & Upscaler", tur: "Medya aracı", tur_en: "Media tool", url: "/araclar/video-to-gif/" },
];

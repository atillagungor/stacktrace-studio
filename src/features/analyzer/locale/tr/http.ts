import type { PatternTexts } from "../types";

export const httpTr: PatternTexts = {
  "http-404": {
    title: "HTTP 404 Not Found",
    category: "HTTP hatası",
    summary: "Sunucu 404 yanıtı verdi: sunucuya ulaşılıyor ama istenen URL'de hiçbir şey yok.",
    possibleCauses: [
      "URL ya da route yolu yanlış (yazım hatası, yanlış temel URL, eksik `/api` öneki).",
      "Route sunucuda kayıtlı değil ya da sunucu sürümü daha eski.",
      "Kaynak (örneğin bir id) mevcut değil.",
      "Statik bir dosya ya da derleme çıktısı o yolda yok.",
      "Bir proxy ya da yönlendirme kuralı isteği yanlış yere gönderiyor.",
    ],
    solutions: [
      "Tam istek URL'sini kopyala ve tarayıcıda aç ya da curl veya Postman ile test et.",
      "Sunucuda tanımlı route'larla karşılaştır.",
      "Ortam yapılandırmandaki temel URL'yi kontrol et.",
      "Id mevcut olmayabiliyorsa arayüzünde 404 durumunu ele al.",
    ],
    prevention: [
      "API temel URL'lerini tek bir yapılandırma yerinde tut.",
      "İstemci kodunda 404 yanıtlarını açıkça ele al.",
    ],
  },
  "http-500": {
    title: "HTTP 500 Internal Server Error",
    category: "HTTP hatası",
    summary:
      "Sunucu isteği aldı ama işlerken başarısız oldu. Asıl neden bu mesajda değil, sunucunun kendi loglarında.",
    possibleCauses: [
      "Sunucu kodunda yakalanmamış bir istisna.",
      "Sunucuda bir veritabanı ya da dış servis çağrısı başarısız oldu.",
      "Sunucunun doğrulamadığı geçersiz ya da beklenmedik istek verisi.",
      "Sunucu yapılandırma hatası (eksik ortam değişkeni, yanlış izinler).",
    ],
    solutions: [
      "İsteğin yapıldığı andaki sunucu loglarını aç; gerçek istisna orada.",
      "Aynı gövde ve başlıklarla isteği yeniden üret (curl ya da Postman).",
      "Son dağıtımları ve yapılandırma değişikliklerini kontrol et.",
      "Sunucu sana aitse hata loglaması ekle ve net bir hata gövdesi döndür.",
    ],
    prevention: [
      "Girdiyi sunucuda doğrula ve hatalı istekler için 4xx döndür.",
      "Yapılandırılmış loglama ve izleme ekle.",
    ],
  },
};

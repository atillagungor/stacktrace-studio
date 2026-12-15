import type { PatternTexts } from "../types";

export const sqlTr: PatternTexts = {
  "sql-syntax": {
    title: "SQL sözdizimi hatası",
    category: "SQL hatası",
    summary:
      "Veritabanı SQL ifadesini ayrıştıramadı. Mesajdaki 'near' sonrası metin, ayrıştırmanın nerede bozulduğunu gösterir.",
    possibleCauses: [
      "Yazım hatası ya da eksik anahtar kelime, virgül, parantez veya tırnak.",
      "Ayrılmış (reserved) bir kelime, tırnaklanmadan tablo ya da kolon adı olarak kullanılmış.",
      "Farklı bir SQL lehçesinin sözdizimi (MySQL, PostgreSQL ve SQL Server farklıdır).",
      "String birleştirmeyle oluşturulan sorgu bozuk SQL üretmiş (boş değer, kaçışsız tırnak).",
    ],
    solutions: [
      "Veritabanına giden nihai SQL metnini logla ve bir SQL istemcisinde çalıştır.",
      "Tırnak içindeki 'near' metninden hemen önceki konuma bak; hata genellikle tam öncesindedir.",
      "Ayrılmış kelimeleri tırnakla (`\"order\"`, `` `order` ``, `[order]` veritabanına göre değişir).",
      "Sözdizimini veritabanının dokümantasyonuyla karşılaştır.",
    ],
    prevention: [
      "String birleştirme yerine parametreli sorgular kullan (SQL injection'ı da önler).",
      "Sorguları koda koymadan önce bir SQL istemcisinde test et.",
    ],
  },
  "sql-connection": {
    title: "Veritabanı bağlantı hatası",
    category: "Veritabanı hatası",
    summary:
      "Uygulama veritabanına bağlanamadı ya da veritabanı girişi reddetti. Mesaj, ikisinden hangisinin olduğunu söyler.",
    possibleCauses: [
      "Bağlantı dizesinde yanlış host, port, veritabanı adı, kullanıcı adı veya parola.",
      "Veritabanı sunucusu çalışmıyor ya da bu makineden erişilemiyor.",
      "Kullanıcının o veritabanı ya da host için yetkisi yok.",
      "Bir güvenlik duvarı ya da ağ kuralı portu engelliyor.",
      "Docker içinde `localhost`, veritabanı host'unu değil container'ı gösterir.",
    ],
    solutions: [
      "Veritabanı sunucusunun çalıştığını kontrol et.",
      "Birebir aynı host, port ve kimlik bilgileriyle bir veritabanı istemcisinden bağlanmayı dene.",
      "Bağlantı dizesini ya da ortam değişkenlerini yazım hataları için yeniden kontrol et.",
      "Giriş reddediliyorsa kullanıcının parolasını ve yetkilerini doğrula.",
      "Docker Compose'da host olarak veritabanı servisinin adını kullan.",
    ],
    prevention: [
      "Bağlantı ayarlarını ortam değişkenlerinde tut.",
      "Açılışta veritabanı için bir sağlık kontrolü (health check) ekle.",
    ],
  },
  "sql-unique-violation": {
    title: "Benzersizlik kısıtı ihlali",
    category: "Veritabanı hatası",
    summary:
      "Bir ekleme ya da güncelleme, benzersiz olması gereken bir kolonda ya da indekste tekrar eden bir değer oluşturacaktı.",
    possibleCauses: [
      "Aynı anahtara sahip bir kayıt zaten var.",
      "Aynı istek iki kez gönderildi (çift tıklama, yeniden deneme).",
      "Başlangıç ya da içe aktarma verisi iki kez yüklendi.",
    ],
    solutions: [
      "Hangi kolonun etkilendiğini görmek için mesajdaki kısıt ya da anahtar adını oku.",
      "Tabloda mevcut değeri sorgula.",
      "Üzerine yazmak istiyorsan upsert kullan (`INSERT ... ON CONFLICT` / `ON DUPLICATE KEY UPDATE`).",
      "İsteği idempotent yap ya da ilk tıklamadan sonra butonu devre dışı bırak.",
    ],
    prevention: [
      "Bu durumu açıkça ele al ve anlaşılır bir mesaj göster.",
      "Yeniden denenen istekler için idempotency anahtarları kullan.",
    ],
  },
};

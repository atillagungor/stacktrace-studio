import type { PatternTexts } from "../types";

export const phpTr: PatternTexts = {
  "php-undefined-function": {
    title: "Tanımsız fonksiyon çağrısı",
    category: "Referans hatası",
    summary: "PHP'den {1}() fonksiyonunu çağırması istendi, ama böyle bir fonksiyon tanımlı ya da yüklü değil.",
    possibleCauses: [
      "Fonksiyonu sağlayan bir PHP eklentisi yüklü ya da etkin değil (örneğin `mbstring`, `curl`).",
      "Fonksiyonu tanımlayan dosya dahil edilmemiş ya da autoload edilmemiş.",
      "Fonksiyon adında yazım hatası ya da eksik namespace.",
    ],
    solutions: [
      "{1} adının yazımını ve namespace'ini kontrol et.",
      "Yerleşik bir fonksiyonsa eklentiyi `php.ini` içinde etkinleştir ve PHP'yi/web sunucusunu yeniden başlat.",
      "Yüklü eklentileri listelemek için `php -m` çalıştır.",
      "Composer autoload'ının (`vendor/autoload.php`) ya da gereken `require`'ın yerinde olduğundan emin ol.",
    ],
    prevention: ["Gerekli eklentileri composer.json içinde belirt (`ext-*`)."],
  },
  "php-member-on-null": {
    title: "Null üzerinde üye fonksiyon çağrısı",
    category: "Null referans",
    summary: "Kod, nesne olmayan, değeri {2} olan bir şey üzerinde ->{1}() çağırdı.",
    possibleCauses: [
      "Bir fonksiyon ya da sorgu (`find()`, `first()` gibi) hiçbir şey bulamadığı için null döndürdü.",
      "Bir değişkene hiç nesne atanmamış.",
      "Bir bağımlılık enjekte edilmemiş.",
    ],
    solutions: [
      "Hatalı satırda ->{1}() öncesindeki değişkeni bul ve `var_dump` ile yazdır.",
      "Neden {2} olduğunu kontrol et: kayıt bulundu mu? nesne oluşturuldu mu?",
      "Boş durumu ele al ya da nullsafe operatörünü (`?->`, PHP 8+) kullan.",
    ],
    prevention: [
      "Tip tanımları ve nullable tipler kullan.",
      "Zorunlu bir kayıt eksikse net bir istisna fırlat.",
    ],
  },
  "php-parse-error": {
    title: "PHP Parse error",
    category: "Sözdizimi hatası",
    summary: "PHP dosyayı ayrıştıramadı (\"{1}\"). Betik hiç çalışmaz.",
    possibleCauses: [
      "Bildirilen satırda ya da bir önceki satırda eksik noktalı virgül, parantez veya tırnak.",
      "Sunucunun çalıştırdığından daha yeni bir PHP sürümünün sözdizimi.",
      "Kapatılmamış string ya da yorum.",
    ],
    solutions: [
      "Dosyayı ve hatadaki satırı aç; o satıra ve bir öncekine bak.",
      "Dosyayı denetlemek için `php -l file.php` çalıştır.",
      "Sunucunun PHP sürümünü (`php -v`) kullandığın sözdizimiyle karşılaştır.",
    ],
    prevention: ["PHP sözdizimi denetimi yapan bir editör/IDE kullan."],
  },
};

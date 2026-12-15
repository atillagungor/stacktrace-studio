import type { PatternTexts } from "../types";

export const javaTr: PatternTexts = {
  "java-null-pointer": {
    title: "NullPointerException",
    category: "Null referans",
    summary:
      "Kod, null olan bir referansı kullandı (üzerinde metot çağırdı ya da alan okudu). Yeni Java sürümleri mesajda çoğu zaman null olan ifadeyi açıkça söyler.",
    possibleCauses: [
      "Bir alan ya da değişken hiç başlatılmamış.",
      "Bir metot null döndürdü (map araması, repository `find`, ayrıştırma metodu).",
      "Bir bağımlılık enjekte edilmemiş (`@Autowired` eksik, bean kayıtlı değil).",
      "Bir dizi ya da koleksiyonun bir elemanı null.",
    ],
    solutions: [
      "Önce mesajı oku: modern Java hangi değişkenin null olduğunu söyler (\"because 'name' is null\").",
      "Kendi paketindeki ilk frame'i aç ve o satıra git.",
      "Null değerin nerede atanması gerektiğini bul ve düzelt.",
      "Null'a izin veriliyorsa açıkça kontrol et ya da `Optional` kullan.",
    ],
    prevention: [
      "Net bir mesajla erken patlamak için metot girişinde `Objects.requireNonNull` kullan.",
      "Null yerine boş koleksiyon ya da `Optional` döndür.",
      "Null anotasyonları (`@Nullable`, `@NonNull`) ve statik analiz kullan.",
    ],
  },
  "java-index-out-of-bounds": {
    title: "IndexOutOfBoundsException",
    category: "Dizin sınır dışı",
    summary: "Bir dizi, liste ya da string'e geçersiz bir indeksle erişildi (\"{1}\").",
    possibleCauses: [
      "Döngü bir adım fazla ilerliyor (`<` yerine `<=`).",
      "Liste ya da dizi boş veya beklenenden kısa.",
      "İndeks doğrulanmamış bir girdiden geliyor.",
    ],
    solutions: [
      "Mesajda hatalı indeks ve uzunluk yazar; ikisini karşılaştır.",
      "İlk frame'deki kendi kodunun satırına git ve döngü sınırını kontrol et.",
      "Elemanlara erişmeden önce `isEmpty()` ya da `size()` kontrol et.",
    ],
    prevention: ["Elle indekslemek yerine for-each döngülerini veya stream'leri tercih et."],
  },
  "java-class-not-found": {
    title: "ClassNotFoundException / NoClassDefFoundError",
    category: "Bağımlılık hatası",
    summary: "JVM, çalışma zamanında '{1}' sınıfını yükleyemedi.",
    possibleCauses: [
      "Bir bağımlılık (JAR) çalışma zamanında classpath'te yok.",
      "Sınıf adı ya da paketi yanlış.",
      "Kütüphaneler arasında sürüm çakışması var.",
      "Derleme bağımlılığı dahil etmedi (örneğin `provided` kapsamı).",
    ],
    solutions: [
      "'{1}' içeren kütüphanenin derleme dosyanda (pom.xml / build.gradle) olduğunu kontrol et.",
      "Yeniden derle ve bağımlılıkları yenile (`mvn clean install` ya da `gradle build --refresh-dependencies`).",
      "Çakışmalar için bağımlılık ağacını incele (`mvn dependency:tree`).",
      "Çalışma zamanı classpath'inin derleme classpath'iyle uyumlu olduğunu kontrol et.",
    ],
    prevention: [
      "Sürümleri BOM ya da dependency management ile yönet.",
      "Paketlenmiş uygulamayı yalnızca IDE'de değil, CI'da da çalıştır.",
    ],
  },
};

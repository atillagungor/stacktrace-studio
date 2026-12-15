import type { PatternTexts } from "../types";

export const javascriptTr: PatternTexts = {
  "js-cannot-read-properties": {
    title: "TypeError: undefined/null değerinin özelliğine erişilemiyor",
    category: "Tip hatası",
    summary:
      "Kod, değeri {2} olan bir şeyin '{3}' özelliğine erişmeye çalıştı. Yalnızca nesnelerin özellikleri olur, bu yüzden motor hata verdi.",
    possibleCauses: [
      "Kod çalıştığında veri henüz gelmemiş (asenkron istek, başlatılmamış state).",
      "API yanıtı beklenenden farklı yapıda, bu yüzden iç içe bir alan eksik.",
      "Bir fonksiyon hiçbir şey döndürmedi (undefined) ve sonucu kullanıldı.",
      "`find()` ya da `arr[i]` gibi bir arama undefined döndürdü.",
      "Yanlış değişken adı veya yanlış yazılmış özellik adı undefined bir değere yol açtı.",
    ],
    solutions: [
      "Stack trace'te kendi dosyanı gösteren ilk frame'i aç ve o satıra git.",
      "`.` işaretinden önceki hangi değerin undefined/null olduğunu bul; console.log ile yazdır.",
      "O değerin nerede atanması gerektiğini izle ve kaynağı düzelt (başlangıç değeri, yanıt işleme).",
      "Değer gerçekten eksik olabiliyorsa optional chaining (`user?.name`) ve varsayılan değer (`?? 'varsayılan'`) kullan.",
      "Asenkron veride, yalnızca veri yüklendikten sonra render et (yükleniyor durumu veya erken return).",
    ],
    prevention: [
      "Olası undefined değerler derleme zamanında yakalansın diye TypeScript `strict` modunu aç.",
      "API yanıtlarını kullanmadan önce doğrula.",
      "State'e mantıklı başlangıç değerleri ver.",
    ],
  },
  "js-not-a-function": {
    title: "TypeError: değer bir fonksiyon değil",
    category: "Tip hatası",
    summary: "Kod '{1}' değerini fonksiyonmuş gibi çağırdı, ama çalışma anında bu bir fonksiyon değil.",
    possibleCauses: [
      "Metot adı yanlış yazılmış ya da o nesnede böyle bir metot yok.",
      "Yanlış bir import veya export yüzünden değer undefined (default ile named import karışıklığı).",
      "Bir dizi metodu, dizi olmayan bir şey üzerinde çağrılmış (nesne ya da string gibi).",
      "Bir kütüphane güncellenmiş ve metot yeniden adlandırılmış ya da kaldırılmış.",
    ],
    solutions: [
      "Çağrıdan hemen önce değerin `typeof` sonucunu logla ve gerçekte ne olduğunu gör.",
      "Import'u kontrol et: default import (`import x from`) ile named import (`import { x } from`) farkı.",
      "Metot adını kütüphanenin veya nesnenin dokümantasyonuyla doğrula.",
      "Değer bir API'den geliyorsa gerçek yapısını doğrula.",
    ],
    prevention: [
      "Yanlış çağrılar derleme zamanında patlasın diye TypeScript kullan.",
      "Kütüphane sürümlerini sabitle ve yükseltirken changelog'u oku.",
    ],
  },
  "js-reference-error": {
    title: "ReferenceError: değişken tanımlı değil",
    category: "Referans hatası",
    summary: "Kod '{1}' adını kullanıyor ama kapsamda bu adla bir değişken, fonksiyon ya da import yok.",
    possibleCauses: [
      "Ad yanlış yazılmış ya da büyük/küçük harfi hatalı.",
      "Bir import eksik.",
      "Değişken başka bir kapsamda (blok ya da başka fonksiyon içinde) tanımlanmış.",
      "Node.js'te tarayıcıya özel globaller (`window`, `document`) ya da tarayıcıda Node'a özel globaller (`process`, `require`) kullanılmış.",
    ],
    solutions: [
      "'{1}' adının yazımını ve büyük/küçük harfini kontrol et.",
      "Eksik import'u ya da tanımı ekle.",
      "Tanımın kapsayan bir kapsamda ve kullanımdan önce çalıştığından emin ol.",
      "Kod sunucuda çalışıyorsa tarayıcıya özel kodu `typeof window !== 'undefined'` ile koru.",
    ],
    prevention: ["Bunları çalıştırmadan yakalamak için ESLint (`no-undef`) veya TypeScript kullan."],
  },
  "js-json-parse": {
    title: "SyntaxError: geçersiz JSON",
    category: "Ayrıştırma hatası",
    summary:
      "Kod, bir metni JSON olarak ayrıştırmaya çalıştı ama metin geçerli JSON değil. Çok yaygın bir neden, JSON yerine bir HTML hata sayfasının gelmesidir.",
    possibleCauses: [
      "Sunucu JSON yerine HTML döndürdü (örneğin `<` ile başlayan bir 404 ya da 500 sayfası).",
      "Yanıt gövdesi boştu.",
      "JSON bozuk (sondaki virgül, tek tırnak, kaçışsız karakterler).",
      "Yanlış URL ya da yanlış içerik türü istendi.",
    ],
    solutions: [
      "Ayrıştırmadan önce ham yanıt metnini logla.",
      "İstek URL'sini, durum kodunu ve `Content-Type` başlığını tarayıcının network sekmesinde kontrol et.",
      "Metin `<` ile başlıyorsa sunucu HTML göndermiş demektir; endpoint'i veya sunucu hatasını düzelt.",
      "`JSON.parse` ya da `response.json()` çağırmadan önce boş yanıtları ele al.",
    ],
    prevention: [
      "Ayrıştırmadan önce `response.ok` değerini kontrol et.",
      "Ayrıştırmayı try/catch içine al ve hata durumunda ham metni raporla.",
    ],
  },
  "js-syntax-error": {
    title: "SyntaxError: geçersiz JavaScript sözdizimi",
    category: "Sözdizimi hatası",
    summary: "JavaScript ayrıştırıcısı anlayamadığı bir kod buldu: \"{1}\". Kod hiç çalıştırılmaz.",
    possibleCauses: [
      "Eksik ya da fazla bir parantez, süslü parantez, köşeli parantez veya tırnak.",
      "Bir nesne ya da dizideki öğeler arasında eksik virgül.",
      "Modern sözdizimi (ESM `import`, optional chaining) bunu desteklemeyen bir ortamda kullanılmış.",
      "JavaScript olmayan bir dosya (JSX ya da TypeScript gibi) derleyici olmadan yüklenmiş.",
    ],
    solutions: [
      "Hatanın üstünde yazan dosyayı ve satırı aç, hemen öncesine bak; asıl hata çoğu zaman daha öncedir.",
      "Her parantezin, süslü parantezin ve tırnağın kapandığını kontrol et.",
      "Dosyayı editörünle ya da Prettier ile biçimlendir; uyumsuz bloklar belli olur.",
      "Node'da `import` hatası için `.mjs` kullan ya da package.json'a `\"type\": \"module\"` ekle.",
    ],
    prevention: ["Sözdizimi vurgulayan bir editör ve ESLint kullan.", "Kaydederken Prettier çalıştır."],
  },
  "js-module-not-found": {
    title: "Modül bulunamadı",
    category: "Bağımlılık hatası",
    summary: "'{1}' modülü çözümlenemedi. Yüklü değil ya da import yolu yanlış.",
    possibleCauses: [
      "Paket yüklü değil (`npm install` çalıştırılmamış).",
      "Import yolu yanlış: göreli yol hatası, yanlış klasör ya da yanlış dosya uzantısı.",
      "Paket `devDependencies` içinde ama çalışma zamanında gerekiyor.",
      "Dosya adındaki büyük/küçük harf farklı (Windows'ta çalışır, Linux'ta çalışmaz).",
    ],
    solutions: [
      "'{1}' bir paket adıysa `npm install {1}` çalıştır.",
      "Göreli bir yolsa (`.` ile başlıyorsa) dosyanın var olduğunu ve harf büyüklüğünün birebir aynı olduğunu kontrol et.",
      "Önbellek sorunlarını elemek için `node_modules` klasörünü silip yeniden `npm install` çalıştır.",
      "TypeScript'te tsconfig.json içindeki `paths` ve `baseUrl` ayarlarını kontrol et.",
    ],
    prevention: [
      "Lockfile'ı commit'le.",
      "Harf büyüklüğü sorunlarını erken yakalamak için CI'ı Linux üzerinde çalıştır.",
    ],
  },
};

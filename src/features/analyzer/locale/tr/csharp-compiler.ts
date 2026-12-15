import type { PatternTexts } from "../types";

export const csharpCompilerTr: PatternTexts = {
  "cs-0266-explicit-conversion": {
    title: "CS0266: açık dönüşüm (cast) gerekiyor",
    category: "Derleyici hatası",
    summary:
      "'{1}' türündeki bir değer, cast yazılmadan '{2}' türüne atanıyor. Dönüşüm mümkün ama veri kaybedebileceği için C# bunu açıkça yazmanı istiyor.",
    possibleCauses: [
      "Büyük bir sayısal tür (double, long) daha küçük birine (int, float) atanıyor.",
      "Bir temel tür, türemiş bir türe atanıyor.",
      "Hedef değişkenin türü, ifadenin ürettiği türden daha dar.",
    ],
    solutions: [
      "Kesir ya da aralık kaybı sorun değilse atama yerinde cast ekle, örneğin `(int)value`.",
      "Kesmek yerine yuvarlamak istiyorsan önce `Convert.ToInt32(...)` ya da `Math.Round(...)` kullan.",
      "Ya da değişkenin türünü, değeri cast olmadan tutabilecek şekilde değiştir.",
    ],
    prevention: ["Değişken türlerini veriye uygun seç (kesirli değerler için decimal ya da double).", "Cast'leri az ve bilinçli kullan."],
  },
  "cs-0029-implicit-conversion": {
    title: "CS0029: türler uyuşmuyor",
    category: "Derleyici hatası",
    summary: "'{1}' türündeki bir değer otomatik olarak '{2}' türüne çevrilemiyor ve bir cast de bunu çözmez.",
    possibleCauses: [
      "Bir sayı değişkenine string atanıyor (ya da tersi).",
      "Bir metot, değişkenin ya da dönüş türünün beklediğinden farklı bir tür döndürüyor.",
      "Metin olarak okunan girdi (örneğin Console.ReadLine) sayıya çevrilmemiş.",
    ],
    solutions: [
      "Hatadaki satıra bak: `=` işaretinin solundaki tür ile sağındaki değerin türünü karşılaştır.",
      "Açıkça çevir: `int.Parse(text)`, `int.TryParse(text, out var n)` ya da `value.ToString()`.",
      "Ya da değişkeni değerin gerçekten sahip olduğu türle tanımla (`var` yardımcı olabilir).",
    ],
    prevention: ["Kullanıcı girdisi için `int.TryParse` kullan.", "Değişkenlere tuttukları şeyi anlatan adlar ver; tür karışıklığı daha kolay fark edilir."],
  },
  "cs-1519-invalid-token": {
    title: "CS1519: bildirimde geçersiz token",
    category: "Derleyici hatası",
    summary:
      "Derleyici, yalnızca üye bildirimine (alan, özellik, metot) izin verilen yerde '{1}' buldu. Metot çağrısı ya da atama gibi çalışan kod doğrudan sınıf gövdesine yazılamaz.",
    possibleCauses: [
      "`Console.WriteLine(...)` ya da `x = 5;` gibi bir ifade sınıfın içinde ama hiçbir metodun dışında yazılmış.",
      "Bir metodun kapanış parantezi `}` erken gelmiş, sonraki satırlar sınıf gövdesinde kalmış.",
      "Dosyada daha önce eksik kalan bir `;` ya da süslü parantez ayrıştırıcıyı şaşırtmış.",
    ],
    solutions: [
      "Hatadaki satır ve sütuna git; o satırın bir metodun içinde olup olmadığına bak.",
      "İfadeyi `Main` gibi bir metodun ya da bir constructor'ın içine taşı.",
      "O satırın üstündeki her `{` için eşleşen bir `}` olduğunu kontrol et.",
      "Listedeki ilk hatayı önce düzelt; sonraki hatalar çoğu zaman onun sonucudur.",
    ],
    prevention: ["Dosyayı IDE'ye otomatik biçimlendirt: yanlış girinti yanlış yerleşmiş parantezi gösterir.", "Derleyici hatalarını yukarıdan aşağıya düzelt."],
  },
  "cs-1002-semicolon-expected": {
    title: "CS1002: ; bekleniyordu",
    category: "Derleyici hatası",
    summary: "Derleyici, bir ifadeyi bitirmek için noktalı virgül bekliyordu.",
    possibleCauses: [
      "Bir ifadenin `;` işareti eksik (çoğu zaman bildirilen satırın bir üstünde).",
      "Bir satır beklenmedik bir yerden bölünmüş.",
      "Bu noktadan hemen önce bir tırnak, parantez ya da süslü parantez dengesiz.",
    ],
    solutions: [
      "Bildirilen satırda ve bir üstündeki satırda eksik `;` ara.",
      "O satırlarda tırnak ve parantezlerin dengeli olduğunu kontrol et.",
      "İlk düzeltmeden sonra yeniden derle; tek bir eksik `;` birkaç hataya yol açabilir.",
    ],
    prevention: ["Yazarken sözdizimi hatalarını vurgulayan bir editör kullan."],
  },
  "cs-expected-token": {
    title: "Sözdizimi hatası: bir token eksik",
    category: "Derleyici hatası",
    summary: "Derleyici burada '{1}' bekliyordu ama bulamadı.",
    possibleCauses: [
      "Bir parantez kapatılmamış: `)`, `}` ya da `]` eksik veya fazladan bir tane var.",
      "Bir metot çağrısında ya da bildiriminde virgül veya parantez eksik.",
      "Bir `{` ya da `}` yanlış yerde; bir blok erken bitiyor ya da hiç bitmiyor.",
    ],
    solutions: [
      "Hatadaki satıra git ve hemen üstündeki satıra da bak.",
      "O bölgede açılan ve kapanan parantezleri say; editörünün parantez eşleştirmesi yardımcı olur.",
      "Önce ilk bildirilen hatayı düzelt, sonra yeniden derle.",
    ],
    prevention: ["Editöründe otomatik biçimlendirmeyi ve parantez renklendirmeyi kullan."],
  },
  "cs-1061-no-member": {
    title: "CS1061: türde böyle bir üye yok",
    category: "Derleyici hatası",
    summary: "'{1}' türünde '{2}' adında bir üye yok, bu adda bir extension metot da bulunamadı.",
    possibleCauses: [
      "Üyenin adı yanlış yazılmış ya da büyük/küçük harfi farklı (C# büyük/küçük harfe duyarlıdır).",
      "Değişkenin türü sandığından farklı.",
      "Bir extension metot `using` gerektiriyor (örneğin `ToList()` için `System.Linq`).",
      "Üye başka bir sınıfa ya da kütüphanenin daha yeni bir sürümüne ait.",
    ],
    solutions: [
      "'{2}' adının yazımını ve harf büyüklüğünü kontrol et; otomatik tamamlama türün gerçekte neler sunduğunu listeler.",
      "IDE'de değişkenin üzerine gelip gerçek türünü gör.",
      "Bir extension metot olması gerekiyorsa eksik `using` satırını ekle.",
    ],
    prevention: ["Üye adlarını elle yazmak yerine otomatik tamamlamayı kullan."],
  },
  "cs-0117-no-member-static": {
    title: "CS0117: türde böyle bir üye yok",
    category: "Derleyici hatası",
    summary: "'{1}' türünde '{2}' adında bir üye yok.",
    possibleCauses: [
      "Üyenin adı yanlış yazılmış ya da büyük/küçük harfi farklı.",
      "Üye başka bir sınıfta.",
      "Kütüphanenin bu üyeyi içermeyen bir sürümü kurulu.",
    ],
    solutions: ["'{2}' adının yazımını ve harf büyüklüğünü kontrol et.", "Noktadan sonra otomatik tamamlamayı açıp mevcut üyelere bak.", "Kütüphanenin sürümünü ve dokümantasyonunu kontrol et."],
    prevention: ["Üye adlarını elle yazmak yerine otomatik tamamlamayı kullan."],
  },
  "cs-0161-not-all-paths-return": {
    title: "CS0161: her kod yolu değer döndürmüyor",
    category: "Derleyici hatası",
    summary: "'{1}' metodu bir değer döndüreceğini söylüyor, ama içindeki en az bir yol `return` olmadan bitiyor.",
    possibleCauses: [
      "Bir `if` içinde `return` var ama `else` ya da sonrasında son bir `return` yok.",
      "Bir `switch` her durumda (`default` dahil) değer döndürmüyor.",
      "Bir döngü hiçbir şey döndürmeden bitebiliyor.",
    ],
    solutions: [
      "Metodun her dalını takip et ve her birinin `return` ya da `throw` ile bittiğinden emin ol.",
      "`if` ya da döngüden sonra son bir `return` (veya `throw`) ekle.",
      "`switch`'e bir `default` durumu ekle.",
    ],
    prevention: ["Metotları kısa tut; böylece her yol kolay görünür."],
  },
  "cs-0165-unassigned-variable": {
    title: "CS0165: değişken değer almadan kullanıldı",
    category: "Derleyici hatası",
    summary: "'{1}' yerel değişkeni, her yol ona bir değer atamadan önce okunuyor.",
    possibleCauses: [
      "Değişkene yalnızca bir `if`, döngü ya da `try` içinde değer veriliyor ve bu atlanabilir.",
      "Başlangıç değeri olmadan tanımlanmış ve sonra kullanılmış.",
    ],
    solutions: [
      "Değişkene tanımlandığı yerde başlangıç değeri ver (`int count = 0;`).",
      "Ya da onu okuyan satırdan önce her dalın değer atadığından emin ol.",
    ],
    prevention: ["Değişkenleri tanımlarken başlat."],
  },
  "cs-0019-operator-types": {
    title: "CS0019: operatör bu türlerle kullanılamaz",
    category: "Derleyici hatası",
    summary: "'{1}' operatörü bir '{2}' ile bir '{3}' üzerinde kullanılamaz.",
    possibleCauses: [
      "Farklı türdeki iki değer karşılaştırılıyor ya da birleştiriliyor (örneğin string ile int).",
      "Düz bir değer beklenen yerde null olabilen ya da object türünde bir değer var.",
    ],
    solutions: [
      "Bir tarafı çevirerek iki tarafın türünü eşitle (`int.Parse`, `ToString()`).",
      "Operatörün iki yanında hangi değişkenlerin olduğuna bak.",
    ],
    prevention: ["Türleri tutarlı tut; girdiyi okuduktan hemen sonra çevir."],
  },
  "cs-0120-object-reference-required": {
    title: "CS0120: nesne referansı gerekli",
    category: "Derleyici hatası",
    summary: "'{1}' bir örnek (instance) üyesi, ama static bir bağlamdan (örneğin `Main`) nesne olmadan kullanılıyor.",
    possibleCauses: [
      "`static void Main` içinden static olmayan bir metot doğrudan çağrılıyor.",
      "Üyenin static olması gerekiyor ya da önce bir örnek oluşturmalısın.",
    ],
    solutions: [
      "Bir nesne oluştur ve üyeyi onun üzerinden çağır: `var obj = new MyClass(); obj.Method();`.",
      "Örnek verisi kullanmıyorsa üyeyi `static` yap.",
    ],
    prevention: ["Hangi üyelerin türe (static), hangilerinin her nesneye ait olduğuna baştan karar ver."],
  },
  "cs-0128-duplicate-variable": {
    title: "CS0128 / CS0136: değişken adı zaten kullanılıyor",
    category: "Derleyici hatası",
    summary: "'{1}' adında bir yerel değişken bu kapsamda (ya da onu çevreleyen kapsamda) zaten tanımlı.",
    possibleCauses: [
      "Aynı ad bir metot içinde iki kez tanımlanmış.",
      "Bir döngü ya da blok içindeki değişken, dışarıda tanımlı bir değişkenin adını kullanıyor.",
      "Bir lambda parametresi, bir yerel değişkenle aynı ada sahip.",
    ],
    solutions: ["Değişkenlerden birinin adını değiştir.", "Aynı değişkeni yeniden kullanmak istiyorsan ikinci tür bildirimini kaldırıp sadece atama yap (`int x = 5;` yerine `x = 5;`)."],
    prevention: ["Anlamlı adlar kullan; tekrar kullanma isteği azalır."],
  },
  "cs-1503-argument-type": {
    title: "CS1503: yanlış argüman türü",
    category: "Derleyici hatası",
    summary: "Çağrının {1}. argümanı '{2}' türünde, ama metot '{3}' bekliyor.",
    possibleCauses: [
      "Yanlış türde bir değer veriliyor (örneğin int beklenen yere string).",
      "Argümanların sırası yanlış.",
      "Sandığından farklı bir overload çağırıyorsun.",
    ],
    solutions: [
      "Metodun imzasına bak (IDE'de üzerine gel) ve verdiklerinle karşılaştır.",
      "Değeri çevir ya da argüman sırasını düzelt.",
    ],
    prevention: ["Çok parametreli çağrılarda adlandırılmış argümanlar kullan."],
  },
  "cs-7036-missing-argument": {
    title: "CS7036: gerekli argüman eksik",
    category: "Derleyici hatası",
    summary: "Çağrı, zorunlu '{1}' parametresi için bir değer vermiyor.",
    possibleCauses: [
      "Metot ya da constructor değiştirilmiş ve yeni bir parametre istiyor.",
      "Çağrıdan bir argüman unutulmuş.",
      "Temel sınıfın parametresiz constructor'ı yok ve türeyen sınıf argümanlı birini çağırmıyor.",
    ],
    solutions: ["Eksik argümanı çağrıya ekle.", "Ya da metotta parametreye varsayılan değer ver.", "Constructor'larda gerekli argümanlarla `base(...)` çağır."],
    prevention: ["Metot imzasını değiştirirken tüm çağıranları güncelle (IDE refactoring bunu senin için yapar)."],
  },
  "cs-8618-non-nullable-uninitialized": {
    title: "CS8618: null olamayan üye başlatılmamış",
    category: "Derleyici hatası",
    summary: "'{1}' null olamayan olarak tanımlı, ama constructor ona değer vermeden bitebiliyor.",
    possibleCauses: [
      "Bir özellik ya da alan tanımlanmış ama constructor'da hiç atanmamış.",
      "Nullable reference types açık ve üye null kalabilir.",
    ],
    solutions: [
      "Üyeyi constructor'da ata ya da varsayılan ver (`= string.Empty;`).",
      "Çağıranlar atamak zorunda kalsın diye `required` yap (C# 11).",
      "Null geçerliyse üyeyi nullable tanımla (`string?`).",
    ],
    prevention: ["Üyeleri tanımlandıkları yerde başlat."],
  },
  "cs-0122-inaccessible": {
    title: "CS0122: üyeye erişilemiyor",
    category: "Derleyici hatası",
    summary: "'{1}' mevcut, ama private ya da protected olduğu için bu kod onu kullanamaz.",
    possibleCauses: [
      "Üye `private` ya da `protected` ve sınıfının dışından kullanılıyor.",
      "Tür `internal` ve başka bir projeden kullanılıyor.",
    ],
    solutions: [
      "Dışarıdaki kod kullanacaksa üyeyi `public` (ya da `internal`) yap.",
      "Ya da sınıfın public bir metodunu veya özelliğini kullan.",
    ],
    prevention: ["Yalnızca diğer sınıfların ihtiyaç duyduğu şeyleri dışarı aç."],
  },
  "cs-0535-interface-not-implemented": {
    title: "CS0535: arayüz üyesi uygulanmamış",
    category: "Derleyici hatası",
    summary: "Sınıf bir arayüzü uyguladığını söylüyor ama '{1}' üyesini tanımlamıyor.",
    possibleCauses: [
      "Arayüzün gerektirdiği bir metot ya da özellik eksik.",
      "Üye var ama adı, parametreleri ya da dönüş türü farklı.",
      "Sınıf yazıldıktan sonra arayüze yeni bir üye eklenmiş.",
    ],
    solutions: ["Eksik üyeyi, arayüzün tanımladığı imzayla birebir ekle.", "IDE'nin 'Implement interface' hızlı düzeltmesini kullan."],
    prevention: ["Üyeleri elle yazmak yerine IDE'nin 'Implement interface' eylemini kullan."],
  },
  "cs-0234-namespace-member-missing": {
    title: "CS0234: ad alanında böyle bir ad yok",
    category: "Derleyici hatası",
    summary: "'{2}' ad alanında '{1}' adında bir tür ya da ad alanı yok.",
    possibleCauses: [
      "Onu sağlayan paket ya da proje referansı eksik.",
      "Adın bir bölümü yanlış yazılmış ya da harf büyüklüğü hatalı.",
      "Kurulu kütüphane sürümü onu içermiyor.",
    ],
    solutions: ["Yazımı ve harf büyüklüğünü kontrol et.", "NuGet paketini kur ya da proje referansını ekle, sonra `dotnet restore` çalıştır.", "Hedef framework'ün bunu desteklediğini kontrol et."],
    prevention: ["Paket referanslarını proje dosyasında sürüm kontrolünde tut."],
  },
};

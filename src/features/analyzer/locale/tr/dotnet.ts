import type { PatternTexts } from "../types";

export const dotnetTr: PatternTexts = {
  "dotnet-null-reference": {
    title: "NullReferenceException",
    category: "Null referans",
    summary:
      "Kodun, null olan bir değişkeni veya özelliği dolu bir nesneymiş gibi kullandı (örneğin üzerinde metot çağırdı ya da üye okudu).",
    possibleCauses: [
      "Bir değişkene hiç değer atanmamış ya da null döndüren bir çağrının sonucu atanmış.",
      "Bir bağımlılık (servis, repository) enjekte edilmemiş veya kayıt edilmemiş.",
      "FirstOrDefault / SingleOrDefault gibi bir sorgu hiçbir şey bulamamış ve null döndürmüş.",
      "Bir nesnenin özelliği ya da koleksiyonu kullanılmadan önce oluşturulmamış.",
    ],
    solutions: [
      "Stack trace'te kendi kodunu gösteren ilk frame'i aç ve tam satırı not et.",
      "O satırda hangi referansın null olabileceğini bul (her `.` erişimini kontrol et).",
      "O satıra breakpoint koy ya da her referansı logla; hangisinin null olduğunu göreceksin.",
      "Kaynağı düzelt: nesneyi oluştur, bağımlılığı kaydet veya 'bulunamadı' sonucunu ele al.",
      "Null geçerli bir durumsa null kontrolü ya da `?.` ve `??` operatörleriyle koru.",
    ],
    prevention: [
      "Derleyici seni uyarsın diye nullable reference types'ı aç (`<Nullable>enable</Nullable>`).",
      "Koleksiyonları ve zorunlu üyeleri constructor içinde başlat.",
      "Null yerine boş koleksiyon döndürmeyi tercih et.",
    ],
  },
  "dotnet-index-out-of-range": {
    title: "IndexOutOfRangeException",
    category: "Dizin sınır dışı",
    summary: "Kod, bir dizi elemanına sıfırdan küçük ya da son elemandan büyük bir indeksle erişti.",
    possibleCauses: [
      "Döngü `length - 1` yerine `length` değerine kadar çalışıyor (bir eksik/fazla hatası).",
      "Dizi ya da liste boş veya beklenenden kısa.",
      "İndeks, doğrulanmamış kullanıcı girdisinden ya da veriden hesaplanmış.",
    ],
    solutions: [
      "İlk kendi kodun frame'indeki satırda dizi erişimini bul.",
      "O satırdan hemen önce indeksi ve dizi uzunluğunu logla.",
      "Döngü sınırını düzelt (`i < array.Length`) veya kullanmadan önce indeksi doğrula.",
      "İlk ya da son elemanı okumadan önce dizinin boş olup olmadığını kontrol et.",
    ],
    prevention: [
      "Mümkünse elle indekslemek yerine `foreach` veya LINQ kullan.",
      "Dışarıdan gelen girdiyi indeks olarak kullanmadan önce doğrula.",
    ],
  },
  "dotnet-invalid-operation": {
    title: "InvalidOperationException",
    category: "Geçersiz durum",
    summary:
      "Bir metot, nesne o işleme izin vermeyen bir durumdayken çağrıldı. En iyi ipucu çalışma zamanı mesajı: \"{1}\".",
    possibleCauses: [
      "`First()`, `Single()` veya `Last()` çağrıldığında dizi boştu.",
      "Bir koleksiyon üzerinde dolaşılırken koleksiyon değiştirildi.",
      "Bir servis yapılandırılmadan önce çözümlendi veya kullanıldı (ASP.NET dependency injection'da yaygın).",
      "Yalnızca bir kez yapılabilen bir işlem tekrarlandı (örneğin bir stream'i iki kez okumak).",
    ],
    solutions: [
      "İki nokta üst üsteden sonraki mesajı oku. Genellikle sorunu tam olarak söyler.",
      "Kendi kodundaki ilk frame'e git ve o noktada nesnenin durumunu kontrol et.",
      "Boş dizilerde `FirstOrDefault()` kullan ve null'ı ele al.",
      "DI hatalarında `Program.cs` / `Startup.cs` içindeki servis kayıtlarını kontrol et.",
    ],
    prevention: [
      "Sonuç boş olabiliyorsa LINQ'in `...OrDefault` metotlarını kullan.",
      "Bir koleksiyonu, kendi üzerindeki `foreach` içinde değiştirme.",
    ],
  },
  "dotnet-cs0246": {
    title: "CS0246: tür veya namespace bulunamadı",
    category: "Derleyici hatası",
    summary:
      "Derleyici '{1}' türünü veya namespace'ini bulamıyor. Tanımlı değil, referans edilmemiş ya da namespace'i içe aktarılmamış.",
    possibleCauses: [
      "Namespace için `using` direktifi eksik.",
      "Türü tanımlayan NuGet paketi ya da proje referansı yüklü değil.",
      "Tür adı yanlış yazılmış veya büyük/küçük harf hatalı.",
      "Proje, bu türü içermeyen bir framework'ü hedefliyor.",
    ],
    solutions: [
      "Hatadaki adın yazımını ve büyük/küçük harfini kontrol et.",
      "Eksik `using` direktifini ekle (IDE'nin hızlı düzeltmesi genelde önerir).",
      "Tür bir kütüphaneden geliyorsa NuGet paketini yükle veya proje referansı ekle.",
      "`dotnet restore` çalıştır, sonra yeniden derle.",
    ],
    prevention: [
      "Yaygın namespace'ler için implicit usings ve global usings'i etkinleştir.",
      "Paket referanslarını proje dosyasında, sürüm kontrolü altında tut.",
    ],
  },
  "dotnet-cs0103": {
    title: "CS0103: isim mevcut değil",
    category: "Derleyici hatası",
    summary: "Derleyici, bulunduğun bağlamda '{1}' adını tanımıyor.",
    possibleCauses: [
      "Değişken adı yanlış yazılmış ya da büyük/küçük harfi farklı.",
      "Değişken başka bir kapsamda (blok, döngü, metot) tanımlanmış ve burada görünmüyor.",
      "Değişken hiç tanımlanmamış.",
      "Bir `using static` ya da namespace içe aktarımı eksik.",
    ],
    solutions: [
      "Hatadaki adın yazımını ve büyük/küçük harfini kontrol et.",
      "Değişkenin kullanılmadan önce ve kapsayan bir kapsamda tanımlandığından emin ol.",
      "Tanımı, şu an bulunduğu bloğun dışına taşı.",
    ],
    prevention: [
      "İsimleri elle yazmak yerine IDE otomatik tamamlamasını kullan.",
      "Kapsamların takibi kolay kalsın diye metotları kısa tut.",
    ],
  },
};

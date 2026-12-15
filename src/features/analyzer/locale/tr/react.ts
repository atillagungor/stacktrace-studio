import type { PatternTexts } from "../types";

export const reactTr: PatternTexts = {
  "react-invalid-hook-call": {
    title: "React: Invalid hook call",
    category: "React hatası",
    summary: "Bir React hook'u (useState, useEffect...) React'in izin vermediği bir yerde çağrıldı.",
    possibleCauses: [
      "Hook, bir fonksiyon bileşeninin ya da özel hook'un dışında çağrılıyor (örneğin sıradan bir fonksiyonda ya da sınıfta).",
      "Hook koşullu olarak, bir döngü içinde ya da erken bir return'den sonra çağrılıyor.",
      "İki React kopyası yüklü (node_modules'ta yinelenen `react` ya da linklenmiş bir paket).",
      "`react` ve `react-dom` sürümleri farklı.",
    ],
    solutions: [
      "Hook'un bir bileşenin ya da `useSomething` adlı bir fonksiyonun en üst seviyesinde çağrıldığından emin ol.",
      "Koşulları hook'un etrafında değil, içinde kullan.",
      "`npm ls react react-dom` çalıştır ve her birinden yalnızca bir sürüm olduğundan emin ol.",
      "Linklenmiş/yerel bir paket kullanıyorsan onu uygulamanın React kopyasına yönlendir.",
    ],
    prevention: ["`eslint-plugin-react-hooks` kullan; bu sorunları yazarken işaretler."],
  },
  "react-object-child": {
    title: "React: Objects are not valid as a React child",
    category: "React hatası",
    summary:
      "JSX içine doğrudan düz bir nesne yerleştirildi (bulunan: {1}). React string, sayı, element ve bunların dizilerini render edebilir, nesneleri edemez.",
    possibleCauses: [
      "`{user.name}` yerine `{user}` render ediliyor.",
      "Bir Date nesnesi ya da Promise doğrudan render ediliyor.",
      "Bir async fonksiyonun sonucu beklenmeden (await) render ediliyor.",
    ],
    solutions: [
      "Stack'teki bileşenin JSX'inde nesne olan `{value}` ifadesini bul.",
      "Belirli bir alanı render et (`{user.name}`) ya da değeri dönüştür (`date.toLocaleString()`).",
      "Hata ayıklamak için geçici olarak `{JSON.stringify(value)}` render et.",
    ],
    prevention: ["Nesne render etmek derleme zamanında yakalansın diye TypeScript kullan."],
  },
  "react-missing-key": {
    title: "React: eksik key prop'u",
    category: "React uyarısı",
    summary:
      "Bir listeden render edilen öğelerin, React'in listeyi doğru güncelleyebilmesi için kararlı ve benzersiz bir `key` değerine ihtiyacı var.",
    possibleCauses: [
      "`.map()` içinde `key` olmayan elementler döndürülüyor.",
      "Key benzersiz değil (yinelenen id'ler) ya da veride yok.",
      "Yeniden sıralanabilen bir liste için dizi indeksi key olarak kullanılıyor.",
    ],
    solutions: [
      "`.map()` içinde döndürülen en dıştaki elemente `key={item.id}` ekle.",
      "Verindeki kararlı bir id kullan. İndeksi yalnızca statik listelerde kullan.",
      "Veride yinelenen id'ler olup olmadığını kontrol et.",
    ],
    prevention: ["`react/jsx-key` ESLint kuralını etkinleştir."],
  },
  "react-hydration": {
    title: "React: hydration uyuşmazlığı",
    category: "React hatası",
    summary:
      "Sunucuda üretilen HTML, React'in tarayıcıda ilk yüklemede render ettiğinden farklı.",
    possibleCauses: [
      "Kod, sunucu ve istemcide farklı olan değerler kullanıyor (`Date.now()`, `Math.random()`, `window`, `localStorage`).",
      "Geçersiz HTML iç içeliği (örneğin `<p>` içinde `<div>`).",
      "Bir tarayıcı eklentisi, React yüklenmeden önce HTML'i değiştirdi.",
    ],
    solutions: [
      "İlk render sunucuyla eşleşsin diye yalnızca istemciye özel değerleri `useEffect` içine taşı.",
      "Mesajda adı geçen bileşendeki elementlerin HTML iç içelik kurallarını kontrol et.",
      "Eklentisiz bir gizli pencerede dene.",
    ],
    prevention: ["İlk render çıktısını deterministik tut; yalnızca istemciyi ilgilendiren işleri mount sonrasında yap."],
  },
};

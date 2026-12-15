import type { PatternTexts } from "../types";

export const pythonTr: PatternTexts = {
  "py-module-not-found": {
    title: "ModuleNotFoundError",
    category: "Import hatası",
    summary: "Python, kodu çalıştıran ortamda '{1}' adlı bir modül bulamıyor.",
    possibleCauses: [
      "Paket bu Python ortamına yüklenmemiş.",
      "Kod, paketi yüklediğinden farklı bir yorumlayıcıda ya da sanal ortamda çalışıyor.",
      "Import adı ile yükleme adı farklı (örneğin `import cv2` için `opencv-python` gerekir).",
      "Yerel bir modül import yolunda değil (yanlış çalışma dizini, eksik `__init__.py`).",
    ],
    solutions: [
      "Kodu çalıştıran aynı yorumlayıcıyla yükle: `python -m pip install {1}`.",
      "Yorumlayıcıyı kontrol et: `python -c \"import sys; print(sys.executable)\"` ve doğru sanal ortamın aktif olduğundan emin ol.",
      "Yükleme adı import adından farklıysa paketin dokümantasyonunda pip adını ara.",
      "Kendi modüllerin için proje kök dizininden çalıştır ve paket yapısını kontrol et.",
    ],
    prevention: [
      "Her proje için bir sanal ortam kullan.",
      "Bağımlılıkları `requirements.txt` ya da `pyproject.toml` içinde tut.",
    ],
  },
  "py-import-error": {
    title: "ImportError: isim import edilemiyor",
    category: "Import hatası",
    summary: "Modül bulundu ama içinde '{1}' adında bir şey yok.",
    possibleCauses: [
      "Ad yanlış yazılmış ya da yüklü kütüphane sürümünde yeniden adlandırılmış veya kaldırılmış.",
      "Döngüsel import: iki modül birbirini import ediyor.",
      "Yerel bir dosya kütüphaneyi gölgeliyor (örneğin kendi `random.py` ya da `requests.py` dosyan).",
    ],
    solutions: [
      "Kütüphane sürümünü ve dokümantasyonunda ilgili adı kontrol et.",
      "Projende kütüphaneyle aynı ada sahip dosyaları bul ve yeniden adlandır.",
      "Döngüsel importlarda ortak kodu üçüncü bir modüle taşı ya da import'u fonksiyonun içine al.",
    ],
    prevention: [
      "Dosyalarına standart ya da popüler kütüphanelerin adlarını verme.",
      "Bağımlılık sürümlerini sabitle.",
    ],
  },
  "py-name-error": {
    title: "NameError",
    category: "Referans hatası",
    summary: "'{1}' adı, mevcut kapsamda var olmadan önce kullanılıyor.",
    possibleCauses: [
      "Değişken ya da fonksiyon adında yazım hatası.",
      "Değişken dosyada daha sonra ya da yalnızca başka bir fonksiyonun içinde tanımlanıyor.",
      "Eksik bir `import` ifadesi.",
    ],
    solutions: [
      "'{1}' adının yazımını ve büyük/küçük harfini kontrol et.",
      "Kullanıldığı satırdan önce atandığından ya da import edildiğinden emin ol.",
      "Eksik import'u ekle.",
    ],
    prevention: ["Tanımsız isimleri yakalamak için linter (flake8, ruff) ya da IDE'ni kullan."],
  },
  "py-none-attribute": {
    title: "AttributeError: 'NoneType' nesnesinin bu özelliği yok",
    category: "Null referans",
    summary:
      "Kod, değeri None olan bir şey üzerinde '.{1}' kullandı. Muhtemelen bir fonksiyon nesne yerine None döndürdü.",
    possibleCauses: [
      "Bir fonksiyonda `return` ifadesi yok, bu yüzden None döndürüyor.",
      "Bir arama (`re.match`, `dict.get`, veritabanı sorgusu) hiçbir şey bulamadı ve None döndürdü.",
      "`list.sort()` gibi yerinde çalışan bir metot None döndürür ve sonucu bir değişkene atandı.",
    ],
    solutions: [
      "Hatalı satırda '.{1}' öncesindeki değişkeni bul ve yazdır.",
      "Nerede atandığını ve neden None olduğunu izle.",
      "Kullanmadan önce None kontrolü yap: `if result is not None:`.",
    ],
    prevention: [
      "Tip ipuçları ekle ve bir tip denetleyici çalıştır (mypy, pyright).",
      "'Bulunamadı' durumunu açıkça ele al.",
    ],
  },
  "py-index-error": {
    title: "IndexError",
    category: "Dizin sınır dışı",
    summary: "Bir diziye var olmayan bir indeksle erişildi (\"{1}\").",
    possibleCauses: [
      "Liste boş ya da beklenenden kısa.",
      "Döngüde bir eksik/fazla hatası.",
      "İndeks, doğrulanmamış veriden hesaplanmış.",
    ],
    solutions: [
      "Hatalı satırdan hemen önce `len(your_list)` ve indeksi yazdır.",
      "Döngü aralığını kontrol et (`range(len(items))` len - 1'de biter).",
      "Erişimi koru: `if items:` ya da `if i < len(items):`.",
    ],
    prevention: ["Mümkünse indeks yerine doğrudan dolaş (`for x in items`)."],
  },
  "py-key-error": {
    title: "KeyError",
    category: "Eksik anahtar",
    summary: "Sözlükte {1} anahtarı yok.",
    possibleCauses: [
      "Anahtar yanlış yazılmış, ya da harf büyüklüğü veya türü farklı (örneğin `1` ile `\"1\"`).",
      "Veride (JSON, API yanıtı) bu durumda o alan yok.",
      "Anahtar okunmadan önce hiç eklenmemiş.",
    ],
    solutions: [
      "Gerçekte neyin olduğunu görmek için sözlüğün anahtarlarını yazdır (`print(d.keys())`).",
      "Anahtar eksik olabiliyorsa `d.get(key, default)` kullan.",
      "Okumadan önce `if key in d:` ile kontrol et.",
    ],
    prevention: [
      "Dış veriyi kullanmadan önce doğrula.",
      "Varsayılan değer uygunsa `collections.defaultdict` kullan.",
    ],
  },
  "py-indentation-syntax": {
    title: "IndentationError / SyntaxError",
    category: "Sözdizimi hatası",
    summary: "Python dosyayı ayrıştıramadı (\"{1}\"). Program hiç başlamaz.",
    possibleCauses: [
      "Tutarsız girinti ya da sekme ve boşluk karışımı.",
      "Gösterilen satırda veya bir önceki satırda eksik iki nokta, parantez ya da tırnak.",
      "Girintili gövdesi olmayan bir kod bloğu (`if`, `for`, `def`).",
    ],
    solutions: [
      "Gösterilen satıra ve hemen önceki satıra bak.",
      "Her yerde 4 boşluk kullan; editörünü sekmeleri boşluğa çevirecek şekilde ayarla.",
      "Her `if`/`for`/`def`/`class` satırının iki nokta ile bittiğini ve girintili bir gövdesi olduğunu kontrol et.",
    ],
    prevention: ["Python desteği ve otomatik biçimlendirme olan bir editör kullan (black, ruff)."],
  },
};

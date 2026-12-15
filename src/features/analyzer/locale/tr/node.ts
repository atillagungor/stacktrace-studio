import type { PatternTexts } from "../types";

export const nodeTr: PatternTexts = {
  "node-econnrefused": {
    title: "ECONNREFUSED: bağlantı reddedildi",
    category: "Ağ hatası",
    summary:
      "{1} adresine bağlantı açıkça reddedildi. O adres ve portta dinleyen bir şey yok ya da bir şey engelledi.",
    possibleCauses: [
      "Hedef servis (veritabanı, API, önbellek) çalışmıyor.",
      "Yapılandırmadaki host veya port yanlış.",
      "Servis farklı bir arayüzde dinliyor (örneğin IPv6 `::1` ile IPv4 `127.0.0.1` farkı).",
      "Docker içinde `localhost`, makineni ya da başka bir container'ı değil, container'ın kendisini gösterir.",
      "Bir güvenlik duvarı portu engelliyor.",
    ],
    solutions: [
      "Servisin çalıştığını kontrol et (örneğin `docker ps` ya da servis durumu).",
      "Ortam değişkenlerindeki veya yapılandırma dosyasındaki host ve portu doğrula.",
      "Aynı host ve portla elle bağlanmayı dene (`curl`, `telnet` ya da bir veritabanı istemcisi).",
      "Docker Compose'da `localhost` yerine servis adını host olarak kullan.",
      "Bağımlılığı uygulamandan önce başlat ya da açılışta yeniden deneme ekle.",
    ],
    prevention: [
      "Bağlantı ayarlarını ortam değişkenlerinde tut.",
      "Açılıştaki bağlantılara yeniden deneme (retry/backoff) ekle.",
      "Gerekli servislerin nasıl başlatılacağını dokümante et.",
    ],
  },
  "node-enoent": {
    title: "ENOENT: böyle bir dosya ya da klasör yok",
    category: "Dosya sistemi hatası",
    summary: "Node.js '{1}' yoluna erişmeye çalıştı ama orada ne dosya ne de klasör var.",
    possibleCauses: [
      "Yol yanlış ya da yanlış yazılmış, ya da harf büyüklüğü farklı.",
      "Göreli yol, dosyanın klasörüne değil, çalışma dizinine göre çözümleniyor.",
      "Dosya henüz oluşturulmamış, kopyalanmamış veya derlenmemiş (örneğin eksik `dist` klasörü).",
      "Dosya yazılırken üst klasör mevcut değil.",
    ],
    solutions: [
      "Gerçekte neyin açıldığını görmek için `process.cwd()` ve tam çözümlenmiş yolu (`path.resolve(...)`) yazdır.",
      "Kaynak dosyaya göre yollar için `path.join(__dirname, ...)` kullan.",
      "Dosyanın birebir aynı adla ve harf büyüklüğüyle var olduğunu kontrol et.",
      "Yazarken önce klasörü `fs.mkdir(dir, { recursive: true })` ile oluştur.",
    ],
    prevention: [
      "İşlemin nereden başlatıldığına bağlı göreli yollardan kaçın.",
      "İsteğe bağlı dosyaları okumadan önce var olup olmadığını kontrol et.",
    ],
  },
  "node-eaddrinuse": {
    title: "EADDRINUSE: port zaten kullanımda",
    category: "Ağ hatası",
    summary: "Sunucu başlatılamadı çünkü {1} portu başka bir işlem tarafından kullanılıyor.",
    possibleCauses: [
      "Uygulamanın başka bir örneği hâlâ çalışıyor (çoğunlukla önceki dev sunucusu).",
      "Farklı bir program aynı portu kullanıyor.",
      "Çöken bir işlem portu henüz bırakmadı.",
    ],
    solutions: [
      "Portu kullanan işlemi bul (Windows: `netstat -ano | findstr :PORT`; macOS/Linux: `lsof -i :PORT`).",
      "O işlemi durdur ya da uygulamanı farklı bir portta başlat.",
      "Portu bir ortam değişkeniyle ayarlanabilir yap.",
    ],
    prevention: [
      "Portu `process.env.PORT` üzerinden oku.",
      "Dev sunucularını yeniden başlatmadan önce düzgünce kapat.",
    ],
  },
};

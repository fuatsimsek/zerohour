# Güvenlik / Security

ZeroHour'da bir güvenlik açığı bulduysanız lütfen herkese açık issue açmayın.
Bu deponun **Security → Report a vulnerability** bölümünden özel olarak bildirin.

If you find a security issue in ZeroHour, please do not open a public issue. Report it privately via
**Security → Report a vulnerability** in this repository.

## Kapsam

- Site (fuatsimsek.github.io/zerohour): XSS, içerik enjeksiyonu, bağlantı manipülasyonu
- Çalıştırıcı (GitHub Actions): gizli değer sızıntısı, tedarik zinciri

## Tasarım gereği önlemler

- Statik site; sunucu tarafı kod, veritabanı veya çerez yok. "Benim ürünlerim" listesi yalnızca ziyaretçinin tarayıcısında durur.
- CSV çıktısında formül olarak yorumlanabilecek hücreler metne çevrilir.
- Sıkı içerik güvenlik politikası (CSP): yalnızca kendi `style.css` ve `app.js` dosyası yüklenir; harici kaynak yok.
- Kaynak verideki (CVE açıklamaları, ürün ve PoC adları) bütün metinler HTML, Markdown ve Telegram çıktısında kaçışlanır; yalnızca `https://`/`http://` bağlantılar yazılır.
- Dış bağlantılar `rel="noopener noreferrer nofollow"` ile açılır.
- GitHub Actions sürümleri commit SHA ile sabitlenmiştir; iş başına en az izin; test bağımlılıkları hash ile doğrulanır.
- Ağ istekleri yalnızca izin listesindeki alan adlarına yapılır; gizli değerler (ör. Telegram token'ı) hata iletilerinden ayıklanır.

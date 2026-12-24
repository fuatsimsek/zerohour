# ZeroHour

**Her gün yüzlerce zafiyet yayımlanıyor. ZeroHour bugün önce hangisine bakmanız gerektiğini söyler.**

[Siteyi aç](https://fuatsimsek.github.io/zerohour/) | [English site](https://fuatsimsek.github.io/zerohour/en/) | [README in English](README.en.md) | [Sistem durumu](https://fuatsimsek.github.io/zerohour/durum.html)

[![Tarama](https://github.com/fuatsimsek/zerohour/actions/workflows/zerohour.yml/badge.svg)](https://github.com/fuatsimsek/zerohour/actions/workflows/zerohour.yml)

![ZeroHour ana sayfası](docs/ana-sayfa.jpg)

ZeroHour, resmi CVE listesini 15 dakikada bir tarayan ücretsiz bir zafiyet erken uyarı sistemidir. SOC ve
blue team için yapıldı. Her önemli zafiyet için şu soruların cevabını tek sayfada verir:

- Saldırılarda gerçekten kullanılıyor mu, ne zamandan beri?
- Çalışan bir istismar kodu var mı, ne kadar güvenilir?
- Hangi sürüm düzeltiyor, yama nasıl uygulanır?
- SIEM'de ne aramalıyım?

## Ne işinize yarar?

| Bunu istiyorsanız | Buraya bakın |
|---|---|
| Bugün acil bir şey var mı? | [Ana sayfa](https://fuatsimsek.github.io/zerohour/) |
| Yalnızca kullandığım ürünler | Ana sayfada **Benim ürünlerim**. Liste tarayıcınızda kalır, kimseye gönderilmez |
| Ekibe veya yöneticiye özet | [Bülten](https://fuatsimsek.github.io/zerohour/bulten.html), tek tıkla metin olarak kopyalanır |
| Bir üreticinin zafiyetleri | [Üreticiler](https://fuatsimsek.github.io/zerohour/ureticiler.html), her birinin ayrı takip adresi var |
| SIEM kuralı | [Tespit](https://fuatsimsek.github.io/zerohour/tespit.html): Sigma, Splunk, QRadar ve Sentinel |
| Yeni zafiyetten haberdar olmak | [Takip et](https://fuatsimsek.github.io/zerohour/takip.html) |
| Veriyi programla çekmek | [Veri ve API](https://fuatsimsek.github.io/zerohour/veri.html), anahtar gerekmez |
| KEV, EPSS, SSVC ne demek? | [Nasıl çalışır?](https://fuatsimsek.github.io/zerohour/yontem.html) |

## Bir makalede ne var?

![Örnek makale](docs/makale.jpg)

- **Ne zamana ait olduğu.** "Eski zafiyet, güncel saldırı" gibi tek cümle ve her gelişmenin tarihini veren zaman çizelgesi.
- **Öncelik puanı ve gerekçesi.** 0-100 arası; 85 ve üstü acil.
- **Yama rehberi.** Düzeltilmiş sürümler, adım adım uygulama, açık kaynak paketlerde hazır komutlar.
- **SOC için yapılacaklar**, tespit kuralları ve MITRE ATT&CK eşlemesi.
- **PoC listesi**, her birinin güven seviyesiyle.
- **Kaynağından doğrulama bağlantıları.** CVE kaydı, NVD, CISA KEV, EPSS ve ham veri.
- **Olay kaydı için özet.** Tek tıkla kopyalanır.

## Nasıl çalışır?

```mermaid
flowchart LR
  A[Resmi CVE listesi] --> B[Tarama, 15 dakikada bir]
  K[CISA KEV ve SSVC] --> B
  E[FIRST EPSS] --> B
  P[PoC kaynakları, Metasploit, Nuclei] --> B
  B --> S{Öncelik puanı}
  S -->|önemli| M[Makale, Türkçe ve İngilizce]
  S -->|diğerleri| L[Tüm CVE'ler listesi]
  M --> W[Site, RSS, JSON, CSV]
  M -->|acil| T[Telegram uyarısı]
  M -->|dönüşümlü yeniden kontrol| B
```

NVD'nin incelemesi beklenmez. Yayımlanmış makaleler de yeniden kontrol edilir: istismar kodu veya saldırı sonradan
ortaya çıkarsa makale güncellenir ve listenin başına gelir.

**Puanı en çok ne yükseltir?** Sırasıyla: sahada istismar (CISA KEV), CISA'nın aktif istismar bildirimi, Metasploit modülü,
güvenilir PoC ve yüksek EPSS. CVSS tek başına yetmez. CVSS'i 10 olan ama kimsenin kullanmadığı bir zafiyet, CVSS'i 8 olup
bugün saldırılarda kullanılandan daha az acildir.

**PoC güveni.** İnternetteki PoC'lerin bir kısmı sahtedir, bazıları zararlı yazılım taşır. ZeroHour kodu çalıştırmaz;
kaynağa, depo bilgilerine ve sahte PoC'lerde sık görülen işaretlere bakarak her birine güven seviyesi verir.

## Veriyi kullanmak

| Adres | İçerik |
|---|---|
| [`api/latest.json`](https://fuatsimsek.github.io/zerohour/api/latest.json) | En yeni 300 makale |
| [`api/kev.json`](https://fuatsimsek.github.io/zerohour/api/kev.json) | Yalnızca sahada istismar edilenler |
| [`api/latest.csv`](https://fuatsimsek.github.io/zerohour/api/latest.csv) | Tablo olarak (Excel, SIEM listesi) |
| `api/cve/CVE-….json` | Tek CVE'nin ayrıntısı |
| [`rss.xml`](https://fuatsimsek.github.io/zerohour/rss.xml), [`rss-acil.xml`](https://fuatsimsek.github.io/zerohour/rss-acil.xml), [`rss-kev.xml`](https://fuatsimsek.github.io/zerohour/rss-kev.xml) | Okuyucu uygulamalar için |

```powershell
# Sahada istismar edilenlerden kendi üreticilerim
$z = Invoke-RestMethod https://fuatsimsek.github.io/zerohour/api/kev.json
$z.items | Where-Object { $_.vendor -match 'Microsoft|Cisco|Fortinet' } | Select-Object cve, score, kev_due, url_tr
```

Alanların tam listesi ve Python örneği [Veri ve API](https://fuatsimsek.github.io/zerohour/veri.html) sayfasında.

## Sık sorulanlar

**Ücretli mi?** Hayır. Üyelik, anahtar veya reklam yok.

**"Takip et" adresini açınca dosya iniyor, neden?** RSS adresleri tarayıcı için değil, Feedly gibi okuyucu uygulamalar
içindir. Nasıl ekleneceği üç adımda [Takip et](https://fuatsimsek.github.io/zerohour/takip.html) sayfasında yazıyor.

**Yapay zekâ mı yazıyor?** Hayır. Metinler kaynak veriden şablonla üretilir; her bilginin kaynağına bağlantı verilir.

**Tespit kuralları doğrudan kullanılabilir mi?** Hayır, taslaktır. Zafiyete özel değildir ve canlı bir SIEM üzerinde
denenmemiştir. Kendi ortamınızda deneyip istisna ekleyin.

**Beni izliyor mu?** Hayır. Çerez, ziyaretçi takibi ve sunucu tarafında çalışan kod yok.

**Bir bilgi yanlışsa?** [Hata bildirin](https://github.com/fuatsimsek/zerohour/issues/new/choose). Kararlarınızı her zaman
üreticinin bildirimiyle doğrulayın.

## Bu depo hakkında

Burada yalnızca siteyi yayımlayan çalıştırıcı ve belgeler bulunur; kaynak kod gizlidir. Değişiklikler
[CHANGELOG.md](CHANGELOG.md) dosyasında. Güvenlik açığı bildirmek için [SECURITY.md](SECURITY.md).

© 2026 Fuat Şimşek. Tüm hakları saklıdır. Veriler kendi sahiplerinin koşullarına tabidir: CVE kayıtları CVE Program'a,
KEV ve SSVC CISA'ya, EPSS FIRST'e aittir. CVE, MITRE'nin tescilli markasıdır.

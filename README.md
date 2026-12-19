# ZeroHour

**Zafiyet erken uyarı sistemi · Vulnerability early warning**

**Site:** https://fuatsimsek.github.io/zerohour/ · **English:** https://fuatsimsek.github.io/zerohour/en/

ZeroHour, resmi CVE akışını 15 dakikada bir tarar ve bir SOC analistinin ilk sorduğu soruları tek
sayfada cevaplar: Sahada istismar ediliyor mu? Çalışan bir PoC var mı, ne kadar güvenilir? Hangi
sürüm düzeltiyor, yama nasıl uygulanır?

## Nasıl çalışır?

| Adım | Ne yapar | Kaynak |
|---|---|---|
| Yakala | Yeni ve güncellenen CVE kayıtlarını bulur (NVD analizini beklemez) | CVE Program, cvelistV5 |
| Zenginleştir | Aktif istismar, istismar olasılığı, CVSS ve CISA'nın SSVC değerlendirmesi | CISA KEV, CISA Vulnrichment, FIRST EPSS |
| PoC ara | Herkese açık istismar kodlarını toplar ve her birine **güven seviyesi** verir | PoC-in-GitHub, trickest/cve, Exploit-DB, Metasploit, Nuclei |
| Yama | Düzeltilmiş sürümler, adım adım uygulama, açık kaynak paketlerde komutlar | CVE kaydı, üretici çözümü, GitHub Advisory Database |
| Yayımla | Türkçe/İngilizce makale, RSS, JSON API, isteğe bağlı Telegram uyarısı | — |

**PoC güveni:** Metasploit modülleri, Nuclei şablonları ve Exploit-DB'nin doğruladığı kayıtlar
yüksek güvenlidir. GitHub depoları yıldız sayısı, kod içerip içermediği, boyutu, yaşı ve sahte
PoC'lerde sık görülen ifadeler (şifreli arşiv, hazır `.exe`, Telegram bağlantısı vb.) üzerinden
değerlendirilir; GitHub'dan kaldırılmış depolar işaretlenir. Kod çalıştırılmaz ve içerik doğrulanmaz.

**Doğrulanabilirlik:** Her makalede bilgilerin kaynağına giden bağlantılar (CVE kaydı, NVD, ham
CVE JSON, CISA KEV, EPSS) ve ZeroHour'un zafiyeti CVE yayımından ne kadar sonra yakaladığı yazar.

**Makine tarafından okunur akış:** [`api/latest.json`](https://fuatsimsek.github.io/zerohour/api/latest.json)
(SIEM/SOAR entegrasyonu için) · RSS: [`rss.xml`](https://fuatsimsek.github.io/zerohour/rss.xml),
[`en/rss.xml`](https://fuatsimsek.github.io/zerohour/en/rss.xml)

## About (English)

ZeroHour watches the official CVE feed every 15 minutes, enriches each record with CISA KEV,
EPSS, SSVC and public exploits, rates every PoC by confidence, and publishes bilingual advisories
with patch steps, an RSS feed and a JSON API.

## Bu depo

Bu depo yalnızca çalıştırıcıyı (`.github/workflows/zerohour.yml`) barındırır ve siteyi GitHub Pages
üzerinden yayımlar. Kaynak kod gizlidir. Güvenlik bildirimi için [SECURITY.md](SECURITY.md).

© 2026 Fuat Şimşek. Tüm hakları saklıdır. Veriler kendi sahiplerinin koşullarına tabidir: CVE®
kayıtları CVE Program'a, KEV/SSVC CISA'ya, EPSS FIRST'e aittir.

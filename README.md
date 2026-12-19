# Zafiyet Radarı / Vulnerability Radar

**Siteyi açın / Open the site: https://fuatsimsek.github.io/zafiyet-radari/** · English: https://fuatsimsek.github.io/zafiyet-radari/en/

## Nedir?

SOC ve blue team için zafiyet radarı. Resmi CVE listesini saatte bir tarar ve önemli olanlar için
Türkçe ve İngilizce makale yazar. Bu depoda yalnızca sitenin üretilmiş HTML dosyaları vardır; her
çalıştırmada otomatik olarak değiştirilir.

## Mantığı

1. **Bul:** Resmi CVE listesinde (CVEProject/cvelistV5) yeni ve güncellenen kayıtlar.
2. **Zenginleştir:** CISA KEV (sahada aktif istismar), CISA SSVC, FIRST EPSS (istismar olasılığı),
   herkese açık PoC (PoC-in-GitHub, trickest/cve, Exploit-DB), Metasploit modülü, Nuclei şablonu,
   GitHub Advisory Database (düzeltilmiş paket sürümü).
3. **Puanla:** 0–100 puan, gerekçeleriyle. KEV'deki veya CVSS ≥ 9 olanlar her zaman makale olur.
4. **Yaz:** Her makalede özet tablosu, neden bu öncelik, etkilenen sürümler, adım adım yama rehberi
   (açık kaynak paketlerde komutlarıyla), SOC için yapılacaklar, tespit fikirleri, PoC listesi.
5. **Yayımla:** Bu site, RSS (`rss.xml`, `en/rss.xml`) ve SIEM/SOAR için JSON akışı (`api/latest.json`).

## Nasıl kullanılır?

- Ana sayfada arama kutusu ve filtreler (Acil, KEV, PoC, Metasploit, yama var) vardır.
- Sağ üstteki **English / Türkçe** düğmesi dili değiştirir.
- "Tüm değerlendirilenler" sayfası makale olmayanlar dahil son 3 günde puanlanan tüm CVE'leri listeler.

PoC bağlantıları doğrulanmaz; bilinmeyen kodu yalnızca yalıtılmış bir ortamda inceleyin. Kararlarınızı
üretici bildirimiyle doğrulayın.

Telif: site içeriği ve yazılım © Fuat Şimşek, tüm hakları saklıdır. CVE® kayıtları CVE Program'a,
KEV/SSVC CISA'ya, EPSS FIRST'e aittir.

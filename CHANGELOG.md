# Değişiklikler

## 2.0 (2026-12-24)

**Yeni**

- Bülten sayfası: son 24 saat ve 7 gün, metin olarak kopyalanabilir.
- Üretici sayfaları ve üreticiye özel takip adresleri.
- Tespit sayfası: zafiyet türüne göre 10 Sigma kuralı ile Splunk, QRadar ve Sentinel sorguları.
- "Benim ürünlerim" filtresi. Liste yalnızca tarayıcıda saklanır.
- Makalelerde zaman çizelgesi, "ne zamana ait" cümlesi, MITRE ATT&CK eşlemesi ve olay kaydı için kopyalanabilir özet.
- Takip et, Veri ve API, Nasıl çalışır (sözlükle birlikte), Sistem durumu ve Arşiv sayfaları.
- API: `kev.json`, `latest.csv`, `index.json`, `status.json` ve CVE başına JSON. `latest.json` alanları aynı kaldı, yenileri eklendi.
- Telegram: mesajın başında tarih bilgisi, günlük özet, arıza haberi.

**Düzeltilen**

- EPSS, PoC ve Metasploit bilgisi CVE'den sonra çıkınca makaleye işlenmiyordu. Yayımlanmış makaleler artık dönüşümlü olarak yeniden kontrol ediliyor.
- Site yalnızca son 300 makaleyi tuttuğu için birkaç günlük bağlantılar kırılıyordu. Acil ve sahada istismar edilenlerin sayfası artık kalıcı, diğerleri 60 gün duruyor.
- Bir kaynak geçici olarak yanıt vermeyince makalenin puanı düşebiliyor ve kaynak dönünce ikinci kez bildirim gidebiliyordu.
- İndirilemeyen kayıtlar ve gönderilemeyen Telegram mesajları kayboluyordu; artık yeniden deneniyor.
- "Hepsi etkileniyor, şu sürüm hariç" biçimindeki kayıtlarda düzeltilmiş sürüm gösterilmiyordu.
- Zafiyet türü yazılmamış kayıtlarda başlık "güvenlik zafiyeti" olarak kalıyordu; tür artık resmi açıklamadan okunuyor.

## 1.0 (2026-12-19)

- İlk sürüm: 15 dakikalık tarama, Türkçe ve İngilizce makaleler, PoC güven seviyesi, RSS, JSON ve Telegram.

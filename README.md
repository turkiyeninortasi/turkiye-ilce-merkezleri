# Türkiye İlçe Coğrafi Merkezleri

> **249 ilçenin Alan Ağırlıklı Sentroid yöntemiyle hesaplanmış coğrafi merkez koordinatları.**

[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-green.svg)](LICENSE)
[![İlçe Sayısı](https://img.shields.io/badge/İlçe-249-purple.svg)]()
[![İl Sayısı](https://img.shields.io/badge/İl-14-blue.svg)]()
[![WGS84](https://img.shields.io/badge/Koordinat-WGS84-orange.svg)]()

**[🌐 Canlı Site](https://turkiyeninortasi.github.io/turkiye-ilce-merkezleri)** · **[Ana Proje](https://turkiyeninortasi.github.io)** · **[Issues](https://github.com/turkiyeninortasi/turkiye-ilce-merkezleri/issues)**

---

## Hızlı Başlangıç

```javascript
// JavaScript
fetch('https://raw.githubusercontent.com/turkiyeninortasi/turkiye-ilce-merkezleri/main/data/turkiye_ilceler.json')
  .then(r => r.json())
  .then(d => {
    const kadikoy = d.ilceler.find(i => i.ilce === 'Kadıköy' && i.il === 'İstanbul');
    console.log(kadikoy.latitude, kadikoy.longitude);
    // → 40.982  29.079
  });
```

```python
# Python
import urllib.request, json
with urllib.request.urlopen('https://raw.githubusercontent.com/turkiyeninortasi/turkiye-ilce-merkezleri/main/data/turkiye_ilceler.json') as r:
    data = json.loads(r.read())
# Ankara ilçeleri
ankara = [i for i in data['ilceler'] if i['il'] == 'Ankara']
print(len(ankara), 'Ankara ilçesi')
```

## Veri Dosyaları

| Dosya | Format | Açıklama |
|---|---|---|
| [`data/turkiye_ilceler.json`](data/turkiye_ilceler.json) | JSON | Tam veri seti |
| [`data/turkiye_ilceler.csv`](data/turkiye_ilceler.csv) | CSV | Tablo formatı |
| [`data/turkiye_ilceler.geojson`](data/turkiye_ilceler.geojson) | GeoJSON | GIS araçları |

## Widget (Embed)

```html
<!-- İlçe koordinat kartı herhangi bir siteye -->
<div class="ilce-widget" data-ilce="Kadıköy" data-il="İstanbul"></div>
<script src="https://turkiyeninortasi.github.io/turkiye-ilce-merkezleri/widget.js"></script>
```

## Veri Alanları

| Alan | Tür | Açıklama |
|---|---|---|
| `il` | string | İl adı |
| `ilce` | string | İlçe adı |
| `latitude` | number | Enlem (WGS84) |
| `longitude` | number | Boylam (WGS84) |
| `google_maps` | string | Google Maps linki |
| `openstreetmap` | string | OpenStreetMap linki |

## Türkiye Coğrafi Merkezi

Türkiye'nin ulusal merkezi: **39.245472°N, 35.487361°E** (Eşrefpaşa, Yozgat)

## İlgili Projeler

- [Türkiye'nin Ortası](https://turkiyeninortasi.github.io) — Ana site
- [Türkiye İl Merkezleri](https://turkiyeninortasi.github.io/turkiye-il-merkezleri/) — 81 il koordinatı
- [Middle of Countries](https://middleofcountries.github.io) — Tüm ülkeler

## Lisans

MIT Lisansı

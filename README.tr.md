<div align="right">
  <a href="./README.md">
    <img src="https://img.shields.io/badge/English_EN-374151?style=for-the-badge" alt="English" />
  </a>
  <img src="https://img.shields.io/badge/Türkçe_TR-2563EB?style=for-the-badge" alt="Türkçe" />
</div>

# SED Emlak — Kurumsal Gayrimenkul & Bölgesel Hub Platformu

2003 yılından bu yana İstanbul genelinde (özellikle Güngören, Merter ve çevre ilçeler) faaliyet gösteren **SED Emlak** için geliştirilmiş, yüksek performanslı ve SEO odaklı yeni nesil gayrimenkul platformudur.

Platform; **Next.js (App Router)** ve **Sanity Headless CMS** mimarisi üzerinde inşa edilmiş olup, anlık parametrik filtreleme, ilçelere özel bölgesel landing page hub'ları, zengin Schema.org JSON-LD yapılandırılmış verileri ve webhook tetiklemeli isteğe bağlı ISR (Incremental Static Regeneration) sunar.

---

## Mimari ve Teknoloji Yığını

| Katman | Teknoloji | Detay / Kullanım Amacı |
|---|---|---|
| **Framework** | Next.js 15+ (React 19) | App Router, Server Components (RSC), Dinamik Static Params |
| **İçerik Yönetimi (CMS)** | Sanity v3 (Embedded Studio) | Headless CMS, özel şema tipleri, singleton mimarisi, GROQ sorguları |
| **Stil & Arayüz** | Tailwind CSS v4 & shadcn/ui | Utility-first modern stil, `@base-ui/react` primitifleri, Lucide / Remix Icons |
| **Hareket & Animasyon** | Framer Motion & Swiper | Kademeli (staggered) geçişler, sayaç animasyonları, dokunmatik ilan galerileri |
| **Tip Güvenliği & Env** | Zod & `@t3-oss/env-nextjs` | Tip güvenli ortam değişkenleri ve runtime kontrat doğrulaması |
| **Önbellek & ISR** | Next.js On-Demand Tag Revalidation | Kriptografik doğrulamalı Sanity webhook dinleyicisi ile anlık cache geçersiz kılma |
| **SEO & Yapılandırılmış Veri** | JSON-LD & Next.js Metadata API | Dinamik Rich Snippet'lar (`RealEstateListing`, `LocalBusiness`, `Article`, `Breadcrumbs`) |
| **İletişim & Bildirim** | Nodemailer & Doğrudan WhatsApp API | Güvenli SMTP e-posta teslimatı, doğrudan danışman WhatsApp yönlendirmeleri |

---

## Temel Modüller ve Fonksiyonel Özellikler

- **Dinamik İlan Yönetim Motoru (`/ilanlar`, `/ilanlar/[slug]`):**
  - URL parametreleriyle senkronize çok kriterli filtreleme (Satılık/Kiralık, mülk türü, ilçe, fiyat aralığı, net/brüt m², oda sayısı).
  - Lightbox destekli yüksek çözünürlüklü görsel galerisi, teknik özellikler tablosu, Google Harita entegrasyonu ve sabit (sticky) danışman iletişim kartı.
  - Satılan veya kiralanan portföylerin SEO otoritesini korumak amacıyla etiketlenerek yayında tutulması.

- **Bölgesel Hub'lar ve İlçe Açılış Sayfaları (`/bolgeler`, `/bolgeler/[ilce]`):**
  - İlçelere özel pazar tanıtım metinleri, lokasyon metrikleri (aktif ilan sayısı, ortalama fiyatlar), ilgili ilan listeleri ve bölgeye etiketlenmiş blog yazıları.
  - Komşu ilçeler arasında otomatik iç linkleme (cross-linking) ile güçlendirilmiş SEO mimarisi.

- **Gömülü Headless CMS (`/studio`):**
  - Next.js içerisine `/studio` rotasında doğrudan entegre edilmiş Sanity Studio, özelleştirilmiş Türkçe yönetim paneli ve singleton veri modelleri (Site Ayarları, Navigasyon, Sabit Sayfalar).
  - Güvenli token doğrulamalı Draft Mode (Taslak Önizleme) altyapısı.

- **Entegre İçerik Stratejisi & Blog (`/blog`, `/[slug]`):**
  - Zengin metin editörü (`@portabletext/react`), yazar künyesi, ilgili ilçe etiketleri ve makale içi dinamik ilan önerileri.

- **Müşteri Talebi & İletişim Kanalları (`/iletisim`):**
  - Çift ofis lokasyonu (Merkez & Platform Suites Şubesi), doğrulamalı iletişim formu, SMTP e-posta bildirimleri ve tek tıkla WhatsApp aksiyonları.

---

## Routing & SEO Standartları

### Rota Mimarisi & Kalıcı 301 Yönlendirmeleri
Eski platformlardan gelen SEO otoritesini ve dizin değerini korumak amacıyla `next.config.ts` üzerinde kapsamlı kalıcı 301 yönlendirme kuralları işletilmektedir:
- Dinamik İlan Rotaları: `/ilanlar/[slug]`
- Bölgesel SEO Sayfaları: `/bolgeler/[ilce]`
- Kök Düzey İçerik / Blog Rotaları: `/[slug]` (canonical yol çözümlemesiyle)
- 301 Yönlendirmeleri: `/category/*` ➔ `/blog`, `/properties/*` ➔ `/ilanlar`, `/ilce/*` ➔ `/bolgeler/*`, `/contact` ➔ `/iletisim`

### Webhook Tabanlı On-Demand ISR (Önbellek Stratejisi)
Sanity üzerindeki içerik değişiklikleri `@sanity/webhook` imzası ile doğrulanarak `/api/revalidate` endpoint'i üzerinden anında ilgili cache etiketlerini (`revalidateTag`) geçersiz kılar:
- `layout`: Header, footer, site ayarları ve iletişim bilgileri
- `listings` / `listing:[slug]`: İlan portföyü ve tekil ilan detayları
- `region` / `region:[slug]`: Bölge verileri ve ilçe bazlı ilan listeleri
- `blog` / `services` / `about` / `contact` / `sitemap`: İlgili sayfa önbellekleri

### Yapılandırılmış Veri (JSON-LD) Standartları
Tüm sayfalarda arama motorları için zengin sonuçlar (Rich Snippets) üreten dinamik Schema.org standartları uygulanır:
- `RealEstateListing`: İlan fiyatı, para birimi, stok/satış durumu, adres ve mülk özellikleri.
- `RealEstateAgent` / `LocalBusiness`: Şirket bilgileri, çalışma saatleri ve doğrulanmış iletişim kanalları.
- `Article` & `BlogPosting`: Makale başlığı, yazar, yayın tarihi ve yüksek çözünürlüklü OpenGraph görselleri.
- `BreadcrumbList`: Arama motoru sonuçları için hiyerarşik ekmek kırıntısı navigasyonu.
- `Service` & `ContactPage`: Hizmet tanımları ve kurumsal iletişim bilgileri.

---

## Proje Dizin Yapısı

```
src/
├── app/
│   ├── (site)/                  # Kullanıcıya açık web uygulama rotaları
│   │   ├── [slug]/              # Dinamik blog ve özel sayfa işleyici
│   │   ├── blog/                # Blog listesi ve kategori filtreleme
│   │   ├── bolgeler/            # Bölge rehberi ve ilçe bazlı sayfalar
│   │   ├── hakkimizda/          # Kurumsal tarihçe ve danışman profili
│   │   ├── hizmetler/           # Hizmet kataloğu ve hizmet detayları
│   │   ├── ilanlar/             # İlan arama motoru ve ilan detay sayfaları
│   │   ├── iletisim/            # İletişim formu ve ofis haritaları
│   │   └── yasal/               # Yasal metinler ve sözleşmeler
│   ├── api/
│   │   ├── contact/             # SMTP iletişim formu endpoint'i
│   │   └── revalidate/          # Sanity webhook ISR önbellek yenileme
│   ├── studio/                  # Gömülü Sanity Studio yönetim paneli
│   ├── sitemap.ts               # Dinamik ve CDN önbellekli XML sitemap
│   └── robots.ts                # Arama motoru tarayıcı direktifleri
├── components/
│   ├── blog/                    # Danışman kartı, kategori filtreleri, yan panel ilanları
│   ├── forms/                   # Doğrulamalı form bileşenleri
│   ├── home/                    # Hero, Hızlı Arama, Öne Çıkan İlanlar, İstatistikler
│   ├── layout/                  # Navigasyon, Header, Footer, WhatsApp butonu
│   ├── listings/                # İlan galerisi, filtreleme paneli, bölge ilan kartı
│   ├── seo/                     # JSON-LD şema üreticileri
│   └── ui/                      # SanityImage, RichText, Lightbox, shadcn bileşenleri
├── lib/
│   ├── env.ts                   # Tip güvenli Zod ortam değişkeni doğrulaması
│   ├── seo.ts                   # Metadata ve OpenGraph oluşturucu
│   └── utils.ts                 # Yardımcı fonksiyonlar ve formatlayıcılar
└── sanity/
    ├── lib/                     # Sanity Client, görsel oluşturucu, GROQ sorguları
    ├── plugins/                 # Singleton yapı eklentisi
    ├── schemaTypes/             # Doküman, singleton ve obje şemaları
    └── structure.ts             # Studio sol panel masaüstü yapısı
```

---

## Güvenlik ve Mühendislik Standartları

- **Tip Güvenli Ortam Değişkenleri:** Sanity API anahtarları, SMTP bilgileri ve webhook sırları `@t3-oss/env-nextjs` ve `zod` ile hem derleme (build) hem de çalışma (runtime) zamanında doğrulanır.
- **Kriptografik Webhook Doğrulaması:** ISR endpoint'i yetkisiz istekleri önlemek amacıyla Sanity HMAC SHA256 imza doğrulamasını zorunlu tutar.
- **Görsel Optimizasyonu & LQIP:** Sanity CDN üzerinden dinamik WebP/AVIF dönüştürme ve düşük kaliteli görsel yer tutucuları (LQIP) ile hızlı yükleme performansı.
- **Katmanlı Mimari:** Arayüz bileşenleri, veri sorguları (GROQ), CMS şemaları ve SEO fabrikaları arasında net sorumluluk ayrımı.

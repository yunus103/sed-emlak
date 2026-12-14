import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      // 1. Kategori Linkleri -> Blog Ana Sayfası
      {
        source: "/category/:slug*",
        destination: "/blog",
        permanent: true,
      },
      // Old WordPress tag archives -> new tag pages
      {
        source: "/tag/:slug",
        destination: "/etiket/:slug",
        permanent: true,
      },
      // 2. Eski Hizmetlerimiz Yapısı -> Yeni Hizmetler Yapısı
      {
        source: "/hizmetlerimiz/:slug*",
        destination: "/hizmetler/:slug*",
        permanent: true,
      },
      // 3. Eski Karışık İlan Sayfaları -> Yeni /ilanlar Arama Paneli
      {
        source: "/satilik/:slug*",
        destination: "/ilanlar",
        permanent: true,
      },
      {
        source: "/kiralik/:slug*",
        destination: "/ilanlar",
        permanent: true,
      },
      {
        source: "/properties/:slug*",
        destination: "/ilanlar",
        permanent: true,
      },
      {
        source: "/featured/:slug*",
        destination: "/ilanlar",
        permanent: true,
      },
      {
        source: "/ilan/:slug*",
        destination: "/ilanlar",
        permanent: true,
      },
      // 4. Panel Redirection -> Ana Sayfa
      {
        source: "/panel",
        destination: "/",
        permanent: true,
      },
      // 5. İngilizce / Eski Sabit Sayfalar -> Yeni Türkçe Sayfalar
      {
        source: "/contact",
        destination: "/iletisim",
        permanent: true,
      },
      {
        source: "/our-team",
        destination: "/hakkimizda",
        permanent: true,
      },
      // 6. İlçe, Teklif Tipi ve Tag Yönlendirmeleri
      {
        source: "/ilce/:slug*",
        destination: "/bolgeler/:slug*",
        permanent: true,
      },
      {
        source: "/offer-type/:slug*",
        destination: "/ilanlar",
        permanent: true,
      },
      {
        source: "/tag/:slug*",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/agaoglu-my-city-bahcelievler-kiralik-ve-satilik-daire-ilanlari-2026",
        destination: "/agaoglu-my-city-bahcelievler-kiralik-ve-satilik-daire-firsatlari",
        permanent: true,
      },
      {
        source: "/koza-evleri-bahcelievler-kiralik-daire",
        destination: "/koza-evleri-bahcelievler-satilik-ve-kiralik-daire",
        permanent: true,
      },
      {
        source: "/rams-garden-kiralik-daire",
        destination: "/rams-garden-kiralik-ve-satilik-daire",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

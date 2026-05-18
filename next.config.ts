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
    ];
  },
};

export default nextConfig;

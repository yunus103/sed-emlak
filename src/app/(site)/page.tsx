import { Metadata } from "next";
import { draftMode } from "next/headers";
import { getClient } from "@/sanity/lib/client";
import { homePageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { urlForImage } from "@/sanity/lib/image";

import { Hero } from "@/components/home/Hero";
import { LatestListings } from "@/components/home/LatestListings";
import { FeaturedRegions } from "@/components/home/FeaturedRegions";
import { Stats } from "@/components/home/Stats";
import { AboutSummary } from "@/components/home/AboutSummary";
import { Services } from "@/components/home/Services";
import { LatestBlogs } from "@/components/home/LatestBlogs";
import { SahibindenBanner } from "@/components/home/SahibindenBanner";
import { ContactBar } from "@/components/home/ContactBar";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getClient().fetch(
    homePageQuery,
    {},
    { next: { tags: ["home"] } },
  );
  return buildMetadata({
    canonicalPath: "/",
    pageSeo: data?.seo,
  });
}

export default async function IndexPage() {
  const isDraft = false; // logic for draft mode if needed

  const { data, allRegions } = await getClient(isDraft).fetch(
    homePageQuery,
    {},
    {
      next: { tags: ["home", "listings", "region", "services", "blog"] },
    },
  );

  // Pre-calculate Hero Image CDN URLs for Preloading (Responsive Srcset)
  let imageSrcset = "";
  if (data?.heroImage) {
    const getHeroCdnUrl = (width: number) => {
      const builder = urlForImage(data.heroImage);
      if (!builder) return null;
      return builder
        .auto("format")
        .width(width)
        .quality(75)
        .fit("max")
        .url();
    };

    const src640 = getHeroCdnUrl(640);
    const src1080 = getHeroCdnUrl(1080);
    const src1920 = getHeroCdnUrl(1920);

    imageSrcset = [
      src640 ? `${src640} 640w` : "",
      src1080 ? `${src1080} 1080w` : "",
      src1920 ? `${src1920} 1920w` : "",
    ]
      .filter(Boolean)
      .join(", ");
  }

  return (
    <main className="flex min-h-screen flex-col w-full bg-background overflow-hidden">
      {/* LCP Optimization: Preload Hero Image in HTML Head immediately */}
      {data?.heroImage && imageSrcset && (
        <link
          rel="preload"
          as="image"
          imageSrcSet={imageSrcset}
          imageSizes="100vw"
          // @ts-ignore
          fetchPriority="high"
        />
      )}
      <Hero data={data} regions={allRegions || []} />
      <LatestListings
        listings={data?.featuredListings || []}
        title={data?.featuredListingsTitle}
        subtitle={data?.featuredListingsSubtitle}
      />
      <FeaturedRegions
        regions={data?.featuredRegions || []}
        title={data?.featuredRegionsTitle}
        subtitle={data?.featuredRegionsDescription}
      />
      <Stats
        stats={data?.stats || []}
        title={data?.statsTitle}
        subtitle={data?.statsSubtitle}
      />
      <Services
        services={data?.featuredServices || []}
        title={data?.featuredServicesTitle}
        subtitle={data?.featuredServicesSubtitle}
      />
      <AboutSummary data={data} />
      <SahibindenBanner url={data?.siteSettings?.contactInfo?.sahibindenUrl} />
      <ContactBar
        settings={data?.siteSettings}
        ctaTitle={data?.ctaTitle}
        ctaText={data?.ctaText}
      />
    </main>
  );
}

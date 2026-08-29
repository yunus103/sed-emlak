<div align="right">
  <img src="https://img.shields.io/badge/English_EN-2563EB?style=for-the-badge" alt="English" />
  <a href="./README.tr.md">
    <img src="https://img.shields.io/badge/Türkçe_TR-374151?style=for-the-badge" alt="Türkçe" />
  </a>
</div>

# SED Emlak — Enterprise Real Estate & Regional Hub Platform

A production-grade, SEO-centric real estate platform developed for **SED Emlak**, an established real estate agency serving Istanbul (Güngören, Merter, and surrounding districts) since 2003. 

Built with **Next.js (App Router)** and **Sanity Headless CMS**, the platform delivers blazing-fast performance, sub-second page transitions, dynamic multi-parameter property filtering, district-based regional hubs, and on-demand ISR (Incremental Static Regeneration).

---

## Architecture & Technology Stack

| Layer | Technology | Details / Purpose |
|---|---|---|
| **Framework** | Next.js 15+ (React 19) | App Router, Server Components (RSC), Dynamic Static Params |
| **Content Management** | Sanity v3 (Embedded Studio) | Headless CMS, custom schema definitions, singletons, GROQ queries |
| **Styling & Design** | Tailwind CSS v4 & shadcn/ui | Modern utility-first styling, `@base-ui/react` primitives, Lucide / Remix Icons |
| **Animation & Motion** | Framer Motion & Swiper | Staggered fade-ins, animated metric counters, interactive listing galleries |
| **Data Validation & Env** | Zod & `@t3-oss/env-nextjs` | Type-safe environment schemas and server/client contract enforcement |
| **Caching & ISR** | Next.js On-Demand Tag Revalidation | Cryptographically verified Sanity webhook listeners triggering granular cache invalidations |
| **SEO & Structured Data** | JSON-LD & Next.js Metadata API | Dynamic Rich Snippets (`RealEstateListing`, `LocalBusiness`, `Article`, `Breadcrumbs`) |
| **Communications** | Nodemailer & Direct WhatsApp API | Automated lead capture, transactional SMTP delivery, direct consultant messaging |

---

## Key Modules & Functional Capabilities

- **Dynamic Property Engine (`/ilanlar`, `/ilanlar/[slug]`):**
  - Instant URL-driven multi-criteria filtering (status: For Sale/For Rent, property type, district, price ranges, net/gross m², room configuration).
  - High-resolution image galleries with Lightbox, property spec matrices, Google Maps integration, and sticky agent contact widgets.
  - Preserved sold/leased status archiving to maintain SEO indexing authority.

- **Regional Hubs & District Landing Pages (`/bolgeler`, `/bolgeler/[ilce]`):**
  - Dedicated location pages featuring market descriptions, localized statistics (active listings, price averages), dynamic district listings, and contextual blog articles.
  - Automated cross-linking between adjacent districts for internal SEO link equity.

- **Embedded Headless CMS (`/studio`):**
  - Native embedded Sanity Studio with custom document schemas, singletons (Site Settings, Navigation, Landing Pages), and localized Turkish editorial interface.
  - Secure Draft Mode preview mechanism with signed authentication tokens.

- **Integrated Content Strategy (`/blog`, `/[slug]`):**
  - Rich text article renderer (`@portabletext/react`) with custom typography formatting, author profiles, related region tags, and relevant property sidebars.

- **Lead Generation & Contact Flow (`/iletisim`):**
  - Multi-office locator (Headquarters & Branch suites), asynchronous contact forms with SMTP notification routing, and dynamic WhatsApp CTA actions.

---

## Routing & SEO Infrastructure

### URL Architecture & Legacy 301 Preservation
The platform features an optimized route topology coupled with permanent 301 redirects configured in `next.config.ts` to seamlessly transition legacy URLs and retain pre-existing search engine ranking equity:
- Dynamic Property Routes: `/ilanlar/[slug]`
- Regional SEO Hubs: `/bolgeler/[ilce]`
- Root-level Content Slugs: `/[slug]` (with fallback handling and canonical path resolution)
- Legacy Redirects: `/category/*` ➔ `/blog`, `/properties/*` ➔ `/ilanlar`, `/ilce/*` ➔ `/bolgeler/*`, `/contact` ➔ `/iletisim`

### Caching & Webhook-Driven ISR
Content changes in Sanity trigger a secure webhook (`/api/revalidate`) verified via HMAC SHA256 signatures. The handler invalidates precise cache tags (`revalidateTag`):
- `layout`: Global site navigation, header, footer, contact metadata
- `listings` / `listing:[slug]`: Property portfolios and individual listing details
- `region` / `region:[slug]`: District statistics and regional inventories
- `blog` / `services` / `about` / `contact` / `sitemap`: Sectional caches

### Structured Data (JSON-LD) Standards
Every route injects Schema.org compliant structured data:
- `RealEstateListing`: Detailed property metadata, pricing, currency, availability, and geo-coordinates.
- `RealEstateAgent` / `LocalBusiness`: Geocoded office addresses, opening hours, contact endpoints.
- `Article` & `BlogPosting`: Authorship, publishing dates, high-resolution OpenGraph previews.
- `BreadcrumbList`: Structured navigation hierarchies for Google Search snippets.
- `Service` & `ContactPage`: Local business service definitions and contact channels.

---

## Project Structure

```
src/
├── app/
│   ├── (site)/                  # Public web application routes
│   │   ├── [slug]/              # Dynamic blog / custom slug renderer
│   │   ├── blog/                # Blog directory & category filtering
│   │   ├── bolgeler/            # District hub & [ilce] landing pages
│   │   ├── hakkimizda/          # Company history & advisor profile
│   │   ├── hizmetler/           # Service catalog & [slug] details
│   │   ├── ilanlar/             # Property search engine & [slug] details
│   │   ├── iletisim/            # Contact information & multi-office map
│   │   └── yasal/               # Legal & compliance pages
│   ├── api/
│   │   ├── contact/             # SMTP transactional email endpoint
│   │   └── revalidate/          # Webhook-driven ISR cache invalidation
│   ├── studio/                  # Embedded Sanity Studio CMS
│   ├── sitemap.ts               # Dynamic CDN-cached XML sitemap
│   └── robots.ts                # Search engine crawler directives
├── components/
│   ├── blog/                    # Advisor cards, category filters, listing sidebars
│   ├── forms/                   # Validated contact form components
│   ├── home/                    # Hero, QuickSearch, FeaturedListings, Stats
│   ├── layout/                  # Navigation Header, Footer, WhatsApp CTA
│   ├── listings/                # ListingGallery, ListingsFilter, RegionListingCard
│   ├── seo/                     # JSON-LD Schema generators
│   └── ui/                      # SanityImage, RichText, Lightbox, shadcn primitives
├── lib/
│   ├── env.ts                   # Type-safe Zod environment validation
│   ├── seo.ts                   # Metadata builder & OpenGraph generator
│   └── utils.ts                 # Utility functions & formatting helpers
└── sanity/
    ├── lib/                     # Sanity Client, image builders, GROQ queries
    ├── plugins/                 # Singleton structure plugins
    ├── schemaTypes/             # Document, singleton, and object schemas
    └── structure.ts             # Custom Sanity Studio desk structure
```

---

## Security & Engineering Standards

- **Strict Environment Validation:** All critical credentials (Sanity API tokens, SMTP credentials, webhook secrets, base URLs) are strictly typed and parsed at build/runtime via Zod.
- **Cryptographic Webhook Verification:** The ISR revalidation endpoint rejects any unauthorized requests using `@sanity/webhook` signature validation.
- **Image Optimization & LQIP:** Automatic WebP/AVIF transformations via Sanity CDN, blur-up Low Quality Image Placeholders (LQIP), and responsive image sizing (`next/image`).
- **Clean Architectural Isolation:** Separation of concerns between UI components, GROQ query definitions, schema declarations, and SEO metadata factories.

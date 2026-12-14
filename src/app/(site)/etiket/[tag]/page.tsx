import { Metadata } from "next";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { blogTaggedPostsQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";
import { groupPostsByTag, MIN_POSTS_TO_INDEX_TAG } from "@/lib/tags";
import { JsonLd, blogCollectionJsonLd, breadcrumbListJsonLd } from "@/components/seo/JsonLd";
import { BlogFilter } from "@/components/blog/BlogFilter";
import { PageHero } from "@/components/ui/PageHero";

type Props = { params: Promise<{ tag: string }> };

async function getTagGroups() {
  const posts = await client.fetch(blogTaggedPostsQuery, {}, { next: { tags: ["blog"] } });
  return groupPostsByTag(posts || []);
}

export async function generateStaticParams() {
  const groups = await getTagGroups();
  return [...groups.keys()].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const group = (await getTagGroups()).get(tag);
  if (!group) return {};

  const meta = await buildMetadata({
    title: `${group.name} Etiketli Yazılar`,
    description: `${group.name} ile ilgili blog yazıları: ${group.posts
      .slice(0, 3)
      .map((p: any) => p.title)
      .join(", ")}.`,
    canonicalPath: `/etiket/${tag}`,
  });

  if (group.posts.length < MIN_POSTS_TO_INDEX_TAG) {
    meta.robots = "noindex, follow";
  }
  return meta;
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const group = (await getTagGroups()).get(tag);
  if (!group) notFound();

  const breadcrumbs = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: `#${group.name}` },
  ];

  return (
    <>
      <JsonLd
        data={{
          ...blogCollectionJsonLd(group.posts, `${group.name} Etiketli Yazılar`),
          url: `${getSiteUrl()}/etiket/${tag}`,
        }}
      />
      <JsonLd data={breadcrumbListJsonLd(breadcrumbs)} />

      <div className="min-h-screen">
        <PageHero
          title={`#${group.name}`}
          subtitle={`"${group.name}" etiketiyle yazılmış ${group.posts.length} yazı`}
          size="compact"
          breadcrumbs={breadcrumbs}
        />

        <section className="relative z-10 pb-16 md:pb-24">
          <div className="container mx-auto px-4 md:px-8">
            <div className="-mt-8 md:-mt-12 bg-background rounded-t-[2rem] md:rounded-t-[3rem] pt-10 md:pt-14 px-4 md:px-10 shadow-xl border border-border/10">
              <BlogFilter posts={group.posts} categories={[]} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

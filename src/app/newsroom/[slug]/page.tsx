import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LineReveal, Reveal } from "@/components/Reveal";
import { NewsGrid } from "@/components/Blocks";
import { NEWS, SITE } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const n = NEWS.find((x) => x.slug === slug);
  if (!n) return {};
  return { title: n.title, description: n.excerpt, alternates: { canonical: `/newsroom/${n.slug}` }, openGraph: { type: "article", title: n.title, description: n.excerpt } };
}

export default async function Article({ params }: Params) {
  const { slug } = await params;
  const n = NEWS.find((x) => x.slug === slug);
  if (!n) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: n.title,
    description: n.excerpt,
    ...(n.dateISO ? { datePublished: n.dateISO } : {}),
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/brand/qube-logo.png` } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="border-b border-white/10 pb-24 pt-36">
        <div className="wrap max-w-4xl">
          <Reveal className="flex flex-wrap items-center gap-4">
            <Link href="/newsroom" className="eyebrow link-underline">Newsroom</Link>
            <span className="text-mute">/</span>
            <span className="eyebrow">{n.category}</span>
          </Reveal>
          <LineReveal as="h1" lines={[n.title]} className="display h-page mt-6 !normal-case" />
          <p className="mono mt-8 text-mute">{n.date}</p>
          <div className="mt-14 space-y-5 border-t border-white/10 pt-10 lead">
            {n.body.map((p) => (
              <Reveal key={p}><p>{p}</p></Reveal>
            ))}
          </div>
        </div>
      </article>
      <section className="py-24">
        <div className="wrap">
          <p className="eyebrow mb-10">More news</p>
          <NewsGrid limit={3} />
        </div>
      </section>
    </>
  );
}

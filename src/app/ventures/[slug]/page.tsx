import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuildNext } from "@/components/Blocks";
import { LineReveal, Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { VENTURES } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return VENTURES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const v = VENTURES.find((x) => x.slug === slug);
  if (!v) return {};
  return { title: v.name, description: v.summary, alternates: { canonical: `/ventures/${v.slug}` } };
}

export default async function VenturePage({ params }: Params) {
  const { slug } = await params;
  const i = VENTURES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const v = VENTURES[i];
  const next = VENTURES[(i + 1) % VENTURES.length];
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 pb-24 pt-44">
        <div className="grid-bg absolute inset-0" />
        <div className="wrap relative grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Reveal className="flex flex-wrap items-center gap-4">
              <Link href="/ventures" className="eyebrow link-underline">Ventures</Link>
              <span className="text-mute">/</span>
              <StatusBadge status={v.status} />
            </Reveal>
            <LineReveal as="h1" lines={[v.name]} className="display mt-8 text-[clamp(52px,9vw,140px)]" />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-xl text-soft">
              <p>{v.summary}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="flex justify-center lg:col-span-5">
            <Image src={v.logo} alt={`${v.name} logo`} width={240} height={240} className="glow-edge h-48 w-auto object-contain sm:h-60" priority />
          </Reveal>
        </div>
      </section>
      <section className="border-b border-white/10 py-28">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed text-soft lg:col-span-7">
            {v.body.map((p) => (
              <Reveal key={p}><p>{p}</p></Reveal>
            ))}
            {v.slug === "care" && (
              <Reveal>
                <Link href="/care" className="btn btn-primary mt-4">Explore the C.A.R.E. wheelchair →</Link>
              </Reveal>
            )}
          </div>
          <dl className="grid gap-px self-start bg-white/10 lg:col-span-4 lg:col-start-9">
            {[
              ["Domain", v.domain],
              ["Status", v.status],
              ["Axis", v.axis],
            ].map(([k, val]) => (
              <div key={k} className="flex justify-between bg-black p-5">
                <dt className="eyebrow !text-[10px]">{k}</dt>
                <dd className="text-sm">{val}</dd>
              </div>
            ))}
            <div className="bg-black p-5">
              <dt className="eyebrow mb-4 !text-[10px]">Focus</dt>
              <dd className="flex flex-wrap gap-2">
                {v.focus.map((f) => (
                  <span key={f} className="mono border border-white/15 px-2.5 py-1 text-[11px] text-soft">{f}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="border-b border-white/10">
        <Link href={`/ventures/${next.slug}`} className="wrap group flex items-center justify-between py-16">
          <span>
            <span className="eyebrow">Next venture</span>
            <span className="mt-3 block text-4xl font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 sm:text-6xl">{next.name}</span>
          </span>
          <Image src={next.logo} alt="" width={80} height={80} className="h-14 w-auto opacity-60 transition-opacity group-hover:opacity-100" />
        </Link>
      </section>
      <BuildNext />
    </>
  );
}

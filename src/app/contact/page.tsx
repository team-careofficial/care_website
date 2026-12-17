import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/Blocks";
import { PATHWAYS, SITE } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Contact QUBE Ventures Limited.", alternates: { canonical: "/contact" } };

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function Contact({ searchParams }: Props) {
  const { topic } = await searchParams;
  const initial = PATHWAYS.some((p) => p.key === topic) ? topic! : "general";
  return (
    <>
      <PageHero eyebrow="Contact" lines={["Let's build", "what's next."]} />
      <section className="py-24">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4">
            <div>
              <p className="eyebrow mb-3">Location</p>
              <p className="text-base">{SITE.location}</p>
            </div>
            {SITE.email && (
              <div>
                <p className="eyebrow mb-3">Email</p>
                <a href={`mailto:${SITE.email}`} className="link-underline text-base">{SITE.email}</a>
              </div>
            )}
            <div>
              <p className="eyebrow mb-3">Response</p>
              <p className="text-soft">Messages go directly to the founders.</p>
            </div>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm initialTopic={initial} />
          </div>
        </div>
      </section>
    </>
  );
}

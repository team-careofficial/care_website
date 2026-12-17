import Image from "next/image";
import Link from "next/link";
import { MENU_EXTRA, NAV, SITE, VENTURES } from "@/content/site";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative border-t border-white/10 bg-black">
      <div className="wrap grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Image src="/brand/qube-logo.png" alt="QUBE Ventures Limited" width={678} height={431} className="h-auto w-40" />
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-mute">
            {SITE.tagline} {SITE.statement}
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Ventures</p>
          <ul className="space-y-2.5">
            {VENTURES.map((v) => (
              <li key={v.slug}>
                <Link className="link-underline text-sm text-soft hover:text-white" href={`/ventures/${v.slug}`}>
                  {v.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-5">Company</p>
          <ul className="space-y-2.5">
            {[...NAV, ...MENU_EXTRA].map((n) => (
              <li key={n.href}>
                <Link className="link-underline text-sm text-soft hover:text-white" href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Contact</p>
          <p className="text-sm text-soft">{SITE.location}</p>
          {SITE.email && (
            <a className="link-underline mt-2 inline-block text-sm" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          )}
          <Link href="/contact" className="btn btn-ghost mt-6 !h-11 !text-[11px]">
            Send a message
          </Link>
          {SITE.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4">
              {SITE.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-soft hover:text-white">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="wrap flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {SITE.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="link-underline hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="link-underline hover:text-white">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}

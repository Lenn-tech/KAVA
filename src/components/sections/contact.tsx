import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { ExternalLink } from "@/components/ui/external-link";
import {
  isEmailAddress,
  isExternalHttpUrl,
  type SiteContent,
} from "@/lib/content";
import { getSectionIndex } from "@/lib/sections";

type ContactProps = {
  content: SiteContent;
};

export function Contact({ content }: ContactProps) {
  const { heading, intro, email, socials, availability } = content.contact;
  const copy = content.contactCopy;
  const cleanEmail = email?.trim() ?? "";
  const hasEmail = isEmailAddress(cleanEmail);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="container-shell">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[32px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.055)_0%,rgba(255,255,255,0.018)_100%)] px-5 py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_50px_100px_-60px_rgba(37,99,235,0.55)] sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="blueprint-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,#000_10%,transparent_78%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[-14rem] h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.32),transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent-bright/50 to-transparent"
            />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
              <div>
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
                  <span className="text-accent-bright">
                    {getSectionIndex("contact")}
                  </span>
                  <span aria-hidden="true" className="h-px w-8 bg-white/15" />
                  {copy.eyebrow}
                </p>

                <h2
                  id="contact-title"
                  className="mt-6 text-[2.5rem] font-medium leading-[1.02] tracking-[-0.05em] text-ink sm:text-[3.2rem] lg:text-[3.6rem]"
                >
                  {heading.lead}
                  <br />
                  <span className="bg-[linear-gradient(100deg,#FFFFFF_10%,#C7D9FF_60%,#7FA8FF_100%)] bg-clip-text font-serif text-[1.14em] font-normal italic leading-[0.95] tracking-[-0.02em] text-transparent">
                    {heading.accent}
                  </span>
                </h2>

                <p className="mt-6 max-w-[30rem] text-[15px] leading-[1.8] text-muted sm:text-base">
                  {intro}
                </p>

                {availability && (
                  <p className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-accent-bright shadow-[0_0_10px_2px_rgba(96,165,250,0.55)]"
                    />
                    {availability}
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <div className="rounded-[24px] border border-white/[0.07] bg-[#0B0F17]/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm sm:p-6">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                    {copy.emailLabel}
                  </p>

                  {hasEmail ? (
                    <>
                      <p className="mt-3 break-all text-[15.5px] font-medium tracking-[-0.01em] text-ink sm:text-base">
                        {cleanEmail}
                      </p>
                      <div className="mt-5 flex flex-col gap-3 min-[430px]:flex-row">
                        <ButtonLink
                          href={`mailto:${cleanEmail}`}
                          className="w-full min-[430px]:w-auto"
                        >
                          <Mail aria-hidden="true" className="size-4" />
                          {copy.sendEmail}
                        </ButtonLink>
                        <CopyEmailButton
                          email={cleanEmail}
                          labels={copy.copyEmail}
                          className="w-full min-[430px]:w-auto"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                        {copy.emailMissing}
                      </p>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                        {copy.emailMissingNote}
                      </p>
                    </>
                  )}
                </div>

                <div>
                  <p className="px-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
                    {copy.elsewhereLabel}
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {socials.map((social) => (
                      <li key={social.label}>
                        {isExternalHttpUrl(social.href) ? (
                          <ExternalLink
                            href={social.href}
                            showIcon={false}
                            newTabLabel={content.ui.opensInNewTab}
                            className="group flex h-full items-center justify-between gap-2 border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 transition-[translate,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-accent-bright/25 hover:bg-white/[0.055]"
                          >
                            <span className="min-w-0">
                              <span className="block text-[13.5px] font-medium text-ink">
                                {social.label}
                              </span>
                              {social.handle && (
                                <span className="mt-0.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                                  {social.handle}
                                </span>
                              )}
                            </span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 shrink-0 text-accent-bright transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </ExternalLink>
                        ) : (
                          <div className="flex h-full items-center justify-between gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.018] px-4 py-3.5">
                            <span className="min-w-0">
                              <span className="block text-[13.5px] font-medium text-muted">
                                {social.label}
                              </span>
                              {social.handle && (
                                <span className="mt-0.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                                  {social.handle}
                                </span>
                              )}
                            </span>
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 rounded-full bg-white/15"
                            />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

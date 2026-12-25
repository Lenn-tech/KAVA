import { Reveal } from "@/components/motion/reveal";
import { DeviceStage } from "@/components/projects/device-stage";
import type { ProjectDetailCopy, ProjectGalleryItem } from "@/lib/content";

type ProjectGalleryProps = {
  items: ProjectGalleryItem[];
  labels: Pick<
    ProjectDetailCopy,
    "gallery" | "galleryEyebrow" | "galleryDescription"
  >;
};

/**
 * Case-study screenshot gallery. Every portrait capture sits in a phone frame
 * inside its own card, paired with a localized title, caption, and alt text.
 */
export function ProjectGallery({ items, labels }: ProjectGalleryProps) {
  if (items.length === 0) return null;

  const total = String(items.length).padStart(2, "0");

  return (
    <section
      aria-labelledby="project-gallery-title"
      className="mt-16 border-t border-white/[0.06] pt-10 sm:mt-20 sm:pt-12"
    >
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-faint">
              <span className="text-accent-bright">{total}</span>
              <span aria-hidden="true" className="h-px w-8 bg-white/15" />
              {labels.galleryEyebrow}
            </p>
            <h2
              id="project-gallery-title"
              className="mt-4 text-[1.7rem] font-medium leading-tight tracking-[-0.035em] text-ink sm:text-[2.1rem]"
            >
              {labels.gallery}
            </h2>
          </div>
          <p className="max-w-[34rem] text-sm leading-[1.75] text-muted sm:text-right">
            {labels.galleryDescription}
          </p>
        </div>
      </Reveal>

      <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((item, index) => {
          const number = String(index + 1).padStart(2, "0");

          return (
            <li key={item.id} className="h-full">
              <Reveal delay={0.05 * (index % 3)} className="h-full">
                <figure className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.045)_0%,rgba(255,255,255,0.018)_100%)] transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-accent-bright/25 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)]">
                  <div className="relative m-2 overflow-hidden rounded-[20px] border border-white/[0.06]">
                    <DeviceStage
                      media={item}
                      sizes="(min-width: 640px) 240px, 60vw"
                      className="aspect-[4/5]"
                      labels={{
                        topLeft: `${number} / ${total}`,
                        bottomRight: "9 : 19.5",
                      }}
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col px-5 pb-6 pt-3 sm:px-6">
                    <h3 className="text-[1.02rem] font-medium tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

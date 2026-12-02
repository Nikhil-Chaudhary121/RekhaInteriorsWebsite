import Image from "next/image";
import { instagramGrid, site } from "@/data/site";
import RevealText from "@/components/ui/RevealText";
import FadeUp from "@/components/ui/FadeUp";

/** Social proof: follower count and a grid of images linking to the Instagram profile. */
export default function InstagramStrip() {
  return (
    <section className="border-t border-line py-24 md:py-36" aria-labelledby="ig-heading">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">Follow along</p>
            <h2 id="ig-heading" className="display text-display-lg">
              <RevealText
                lines={[
                  { text: `${site.instagram.followers}` },
                  { text: "following us", accent: true },
                ]}
              />
            </h2>
          </div>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw self-start text-[0.75rem] uppercase tracking-[0.18em] md:self-auto"
          >
            {site.instagram.handle} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <FadeUp stagger={0.08} className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6">
          {instagramGrid.map((src, i) => (
            <a
              key={src}
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View post ${i + 1} on Instagram`}
              data-cursor="Open"
              className="group relative block aspect-square overflow-hidden"
            >
              {/* >>> SWAP: real Instagram post images */}
              <Image
                src={src}
                alt={`REKHA Interiors Instagram post ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110"
              />
            </a>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}

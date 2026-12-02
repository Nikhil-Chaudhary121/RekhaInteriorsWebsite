import { about } from "@/data/site";
import RevealText from "@/components/ui/RevealText";
import FadeUp from "@/components/ui/FadeUp";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Counter from "@/components/ui/Counter";
import AboutQuoteLink from "./AboutQuoteLink";

/**
 * About: huge heading, paragraph, clip-path image reveal and a bordered stats grid.
 * The grid uses 1px lines like the reference; one cell is a solid dark-brown quote card.
 */
export default function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8">
          <h2 className="display text-display-xl md:col-span-8">
            <RevealText
              lines={[
                { text: about.heading },
                { text: about.headingAccent, accent: true },
              ]}
            />
          </h2>
          <FadeUp className="md:col-span-4 md:self-end" delay={0.1}>
            <p className="max-w-[420px] text-brown/80">{about.paragraph}</p>
          </FadeUp>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-12 md:gap-x-8">
          {/* Image */}
          <div className="md:col-span-5">
            <ParallaxImage
              src={about.image}
              alt={about.imageAlt}
              reveal
              strength={6}
              className="aspect-[4/5] w-full"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>

          {/* Stats grid: 1px borders, one dark quote card */}
          <FadeUp className="md:col-span-7" delay={0.1}>
            <div className="grid h-full grid-cols-2 border-l border-t border-line">
              {about.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex min-h-[170px] flex-col justify-between border-b border-r border-line p-5 md:min-h-[220px] md:p-8"
                >
                  <span className="eyebrow">{s.label}</span>
                  <span className="display text-display-lg tabular-nums leading-none">
                    <Counter value={s.value} suffix={s.suffix} />
                  </span>
                </div>
              ))}

              <div className="col-span-2 flex min-h-[260px] flex-col justify-between bg-brown p-6 text-cream md:p-10">
                <p className="accent-serif text-[1.6rem] leading-[1.2] md:text-[2rem]">
                  &ldquo;{about.quote}&rdquo;
                </p>
                <AboutQuoteLink href={about.quoteLink.href} label={about.quoteLink.label} />
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

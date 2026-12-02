import { whyUs } from "@/data/site";
import { pad } from "@/lib/utils";
import RevealText from "@/components/ui/RevealText";
import FadeUp from "@/components/ui/FadeUp";

/** Why choose us: four value props in a 1px-bordered grid. */
export default function WhyUs() {
  return (
    <section className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-20 md:grid-cols-12 md:gap-x-8">
          <p className="eyebrow md:col-span-3">Why REKHA</p>
          <h2 className="display text-display-lg md:col-span-9">
            <RevealText
              lines={[
                { text: "Built on" },
                { text: "trust,", accent: true },
                { text: "delivered on time" },
              ]}
            />
          </h2>
        </div>

        <FadeUp stagger={0.12} className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => (
            <div
              key={item.title}
              className="group relative flex min-h-[260px] flex-col justify-between border-b border-r border-line p-6 transition-colors duration-500 ease-luxe hover:bg-brown hover:text-cream md:min-h-[340px] md:p-8"
            >
              <span className="eyebrow transition-colors group-hover:!text-cream/60">{pad(i + 1)}</span>
              <div>
                <span className="mb-6 block h-px w-10 bg-gradient-to-r from-teal to-leaf" aria-hidden="true" />
                <h3 className="display text-display-sm">{item.title}</h3>
                <p className="mt-4 text-[0.95rem] text-brown/75 transition-colors group-hover:text-cream/75">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}

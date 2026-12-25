import { stats, values } from '@/data/site';
import { SectionLabel } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="bg-navy py-20 text-white lg:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal>
            <SectionLabel tone="dark">Why Horizon</SectionLabel>
            <h2
              id="why-title"
              className="mt-5 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.07] text-white"
            >
              Judgement you can
              <br className="hidden sm:block" /> build on
            </h2>
            <p className="mt-6 max-w-[40ch] text-[14.5px] leading-[1.75] text-white/60">
              Eighteen years of transacting in architecturally significant homes has taught us
              where value actually sits — and where it does not.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-none tracking-[-0.02em] text-champagne">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-[11.5px] uppercase tracking-[0.14em] text-white/40">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <ul className="divide-y divide-white/10 border-t border-white/10">
              {values.map((value, index) => (
                <li key={value.title} className="flex gap-6 py-7 first:pt-7 lg:gap-10">
                  <span className="mt-1 text-[11px] font-medium tabular-nums tracking-[0.18em] text-champagne/80">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-medium tracking-[-0.01em] text-white">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 max-w-[46ch] text-[14px] leading-[1.7] text-white/55">
                      {value.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

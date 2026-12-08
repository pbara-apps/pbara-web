"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { Eyebrow } from "@/components/site/primitives";
import { SwipeRail } from "@/components/site/SwipeRail";

const PILLARS = [
  {
    title: "Faith",
    line: "Discipleship rooted in the Word of God.",
    image: "/images/event-cv.jpeg",
    alt: "Ambassadors and leaders gathered in a church hall",
  },
  {
    title: "Discipline",
    line: "Order and cohesion, learnt through drill.",
    image: "/images/flying-colors.jpg",
    alt: "The colour party presenting flags on parade",
  },
  {
    title: "Service",
    line: "Mission action and responsible citizenship.",
    image: "/images/ra-assembly.jpg",
    alt: "Ambassadors, auxiliary members and leaders together outdoors",
  },
];

type Pillar = (typeof PILLARS)[number];

function PillarCard({ pillar, index, revealOnHover }: { pillar: Pillar; index: number; revealOnHover: boolean }) {
  return (
    <article className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-ink text-white md:aspect-[4/5]">
      <Image
        src={pillar.image}
        alt={pillar.alt}
        fill
        sizes="(max-width: 768px) 80vw, 33vw"
        className="object-cover transition-transform duration-[1.4s] ease-brand group-hover:scale-[1.05]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/0 from-35% to-ink/90" />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <span className="font-mono text-[11px] text-gold">0{index + 1}</span>
        <h3 className="mt-1.5 font-heading text-[2.4rem] font-extrabold leading-none tracking-[-0.045em] md:text-[clamp(2.25rem,3.6vw,3.25rem)]">
          {pillar.title}
        </h3>
        <p
          className={
            revealOnHover
              ? "max-h-0 overflow-hidden text-[15px] leading-relaxed text-white/80 opacity-0 transition-all duration-500 ease-brand group-hover:mt-3 group-hover:max-h-20 group-hover:opacity-100 motion-reduce:mt-3 motion-reduce:max-h-20 motion-reduce:opacity-100 [@media(hover:none)]:mt-3 [@media(hover:none)]:max-h-20 [@media(hover:none)]:opacity-100"
              : "mt-2.5 text-[14px] leading-relaxed text-white/80"
          }
        >
          {pillar.line}
        </p>
      </div>
    </article>
  );
}

/** Homepage vision band: the vision as the headline, pillars as photo cards. */
export function VisionPillars() {
  return (
    <section className="grain relative overflow-hidden bg-primary text-white" aria-labelledby="vision-heading">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-gold/15"
      />
      <div className="container-site section-y relative">
        <Reveal>
          <Eyebrow index="02" tone="dark">
            Our vision
          </Eyebrow>
          <h2
            id="vision-heading"
            className="display-lg mt-6 max-w-[15em] text-[clamp(2rem,9vw,2.75rem)] text-balance md:mt-8 md:text-[clamp(2.25rem,5vw,4.5rem)]"
          >
            Touching the lives of boys, impacting the{" "}
            <em className="not-italic text-gold">eternity</em> of men.
          </h2>
        </Reveal>

        {/* Phones: captions always visible in a swipe rail. */}
        <Reveal delay={0.1} className="mt-10 md:hidden">
          <SwipeRail label="Our pillars" tone="dark" itemClassName="w-[78%] max-w-[20rem]">
            {PILLARS.map((p, i) => (
              <PillarCard key={p.title} pillar={p} index={i} revealOnHover={false} />
            ))}
          </SwipeRail>
        </Reveal>

        <Stagger as="ul" className="mt-16 hidden gap-4 md:grid md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <StaggerItem as="li" key={p.title}>
              <PillarCard pillar={p} index={i} revealOnHover />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

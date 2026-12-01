"use client";

import Image from "next/image";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { ArrowLink, Eyebrow } from "@/components/site/primitives";
import { RaInsignia, type RaTier } from "@/components/site/RaInsignia";
import { cn } from "@/lib/cn";

export const RA_TIERS: {
  tier: RaTier;
  ages: string;
  name: string;
  /** Short label for the homepage pathway. */
  tagline: string;
  /** Fuller description used on the About page. */
  focus: string;
}[] = [
  {
    tier: "junior",
    ages: "10–12",
    name: "Junior RA",
    tagline: "Foundations of faith",
    focus: "Foundational Christian education",
  },
  {
    tier: "intermediate",
    ages: "13–16",
    name: "Intermediate RA",
    tagline: "Growing in discipleship",
    focus: "Basic discipleship for secondary-school age boys",
  },
  {
    tier: "senior",
    ages: "17–24",
    name: "Senior RA",
    tagline: "Mission action",
    focus: "Solid mission education and mission action",
  },
];

/** Emblems grow along the pathway, so the scale itself reads as progression. */
const EMBLEM_SIZE = ["w-12 md:w-[3.6rem]", "w-14 md:w-[4.2rem]", "w-16 md:w-[4.9rem]"];

export function IdentitySection() {
  return (
    <section className="section-y bg-white max-md:pt-0" aria-labelledby="identity-heading">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="order-2 md:order-none lg:col-span-6 lg:pr-8">
            <Reveal>
              <Eyebrow index="01">Who we are</Eyebrow>
              <h2 id="identity-heading" className="display-md mt-6 text-balance text-ink">
                A Baptist missionary fellowship for boys{" "}
                <span className="bg-[linear-gradient(transparent_62%,rgba(212,175,54,0.45)_62%)] text-primary">
                  aged 10 to 24
                </span>
                .
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-text-muted md:mt-6 md:text-[17px]">
                Part of Royal Ambassadors of Nigeria, on six continents worldwide.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-6 md:mt-8">
              <ArrowLink href="/about">Read our story</ArrowLink>
            </Reveal>
          </div>

          <div className="relative order-1 -mx-5 self-start sm:-mx-8 md:order-none md:mx-0 lg:col-span-6">
            <ImageReveal className="aspect-[5/4] bg-mist md:aspect-[4/3] md:rounded-xl lg:aspect-[5/4]">
              <Image
                src="/images/ra-auxiliary.jpg"
                alt="Royal Ambassadors and auxiliary members gathered with their banner"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ImageReveal>
            <ImageReveal
              delay={0.25}
              className="absolute -bottom-9 right-5 aspect-[4/3] w-[42%] rounded-lg border-[5px] border-white bg-mist shadow-[0_30px_60px_-25px_rgba(5,6,31,0.45)] sm:right-8 md:-bottom-10 md:-left-4 md:right-auto md:w-[44%] md:border-[6px] lg:-left-12"
            >
              <Image
                src="/images/image1.jpeg"
                alt="Ambassadors in uniform at an association ceremony"
                fill
                sizes="300px"
                className="object-cover"
              />
            </ImageReveal>
          </div>
        </div>

        {/* Age pathway: rank insignia on a track that runs from Junior to Senior. */}
        <div className="mt-16 md:mt-32">
          <Reveal className="border-b border-line pb-5 md:pb-6">
            <h3 className="heading-sm text-ink">A pathway for every stage</h3>
          </Reveal>
          <Stagger
            as="ol"
            className="relative grid before:absolute before:bottom-12 before:left-[2.4rem] before:top-12 before:w-0.5 before:bg-gradient-to-b before:from-line before:to-gold md:grid-cols-3 md:before:inset-x-0 md:before:bottom-auto md:before:top-[10.5rem] md:before:h-0.5 md:before:w-auto md:before:bg-gradient-to-r"
          >
            {RA_TIERS.map((t, i) => (
              <StaggerItem
                as="li"
                key={t.tier}
                className="group relative grid grid-cols-[4.8rem_1fr] items-center gap-5 py-5 md:block md:py-0 md:pr-8 md:pt-10"
              >
                <div className="flex h-[5.5rem] items-center justify-center md:h-[6.5rem] md:items-end md:justify-start">
                  <RaInsignia
                    tier={t.tier}
                    className={cn(
                      "transition-transform duration-500 ease-brand group-hover:-translate-y-1",
                      EMBLEM_SIZE[i],
                    )}
                  />
                </div>
                {/* Track node (desktop) */}
                <span
                  aria-hidden
                  className="absolute left-[1.4rem] top-[calc(10.5rem-6px)] hidden h-3.5 w-3.5 rounded-full border-[3px] border-gold bg-white md:block"
                />
                <div className="min-w-0 md:mt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold md:text-[11px]">
                    Ages
                  </p>
                  <p className="mt-1 font-heading text-[2.1rem] font-extrabold leading-none tracking-[-0.05em] text-ink transition-colors duration-500 group-hover:text-primary md:mt-2 md:text-[clamp(3rem,5.5vw,4.75rem)]">
                    {t.ages}
                  </p>
                  <p className="mt-2 text-[16px] font-bold text-ink md:mt-4 md:text-lg">{t.name}</p>
                  <p className="mt-0.5 text-[14px] text-text-muted md:text-[15px]">{t.tagline}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

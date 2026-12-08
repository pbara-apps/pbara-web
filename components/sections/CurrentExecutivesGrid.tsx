"use client";

import { useMemo, type ReactNode } from "react";
import { ExecutiveCard } from "@/components/ui/ExecutiveCard";
import { PersonPhoto } from "@/components/site/PersonPhoto";
import { ImageReveal, Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { useGetPublicExecutives } from "@/service/apis/executive";
import { executives as fallbackExecutives } from "@/data/executives";
import { formatChurchName } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Executive } from "@/types";

const nameKey = (name: string) =>
  name.toLowerCase().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ").trim();

function bundledPortrait(name: string) {
  const key = nameKey(name);
  const match = fallbackExecutives.find((f) => {
    const k = nameKey(f.name);
    return f.image && (key === k || key.startsWith(`${k} `));
  });
  return match?.image ?? null;
}

function isDirector(e: Executive) {
  return /^director$/i.test(e.position.trim());
}

/**
 * Executive council from the admin portal, falling back to the bundled list
 * only if the API is unreachable. The Director is always listed first.
 */
export function useExecutives() {
  const { data, isLoading, isError } = useGetPublicExecutives();
  const list = useMemo(() => {
    const source =
      data && data.length > 0 ? data : isError ? fallbackExecutives : (data ?? []);
    const normalised = source.map((e) => ({
      ...e,
      // Admin records without a portrait reuse the bundled photo for the same person.
      image: e.image || bundledPortrait(e.name),
      church: formatChurchName(e.church),
    }));
    const director = normalised.find(isDirector);
    return director
      ? [director, ...normalised.filter((e) => e !== director)]
      : normalised;
  }, [data, isError]);

  return {
    executives: list,
    director: list.find(isDirector) ?? null,
    isLoading: isLoading && !data,
  };
}

export function ExecutivesSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <div className="aspect-[4/5] animate-pulse rounded-lg bg-mist" />
          <div className="mt-4 h-3 w-1/3 animate-pulse rounded bg-mist" />
          <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-mist" />
        </div>
      ))}
    </div>
  );
}

/**
 * The Director's portrait set in an arch, standing on the frame's base, with
 * a gold outline offset behind it and concentric rings around it.
 * ImageReveal wraps its children in an `absolute inset-0` layer, so the
 * centring has to happen here, inside that layer.
 */
function DirectorArch({ tone = "ink", children }: { tone?: "ink" | "mist"; children: ReactNode }) {
  const ink = tone === "ink";
  return (
    <div className={cn("absolute inset-0 flex items-end justify-center overflow-hidden", ink ? "bg-ink" : "bg-mist")}>
      {ink ? (
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,54,0.22),transparent_65%)]"
        />
      ) : null}

      {/* Concentric rings, centred on the arch. */}
      <span
        aria-hidden
        className={cn(
          "absolute bottom-0 left-1/2 aspect-[4/5] h-[104%] -translate-x-1/2 rounded-t-full border border-b-0",
          ink ? "border-white/[0.07]" : "border-black/[0.05]",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "absolute bottom-0 left-1/2 aspect-[4/5] h-[94%] -translate-x-1/2 rounded-t-full border border-b-0 border-dashed",
          ink ? "border-gold/25" : "border-black/[0.07]",
        )}
      />

      <div className="relative aspect-[4/5] h-[84%] max-w-[82%]">
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 translate-x-3 -translate-y-3 rounded-t-full border border-b-0",
            ink ? "border-gold/70" : "border-black/10",
          )}
        />
        <div className={cn("absolute inset-0 overflow-hidden rounded-t-full", ink ? "bg-primary" : "animate-pulse bg-white/70")}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Wide editorial card for the Director. */
export function DirectorFeature({ director }: { director: Executive }) {
  return (
    <article className="grid overflow-hidden rounded-xl bg-ink text-white md:grid-cols-12">
      <ImageReveal className="aspect-square md:col-span-5 md:aspect-auto md:min-h-[30rem]">
        <DirectorArch>
          <PersonPhoto src={director.image} name={director.name} />
        </DirectorArch>
      </ImageReveal>
      <div className="flex flex-col justify-end gap-6 p-6 md:col-span-7 md:gap-10 md:p-12">
        <p className="eyebrow text-gold">Director · Executive council</p>
        <div>
          <h3 className="display-md text-[clamp(1.75rem,8vw,2.25rem)] text-balance md:text-[clamp(1.875rem,3.4vw,3rem)]">{director.name}</h3>
          {director.church ? (
            <p className="mt-4 text-white/60">{director.church}</p>
          ) : null}
        </div>
        <p className="max-w-md border-t border-white/10 pt-6 text-[15px] leading-relaxed text-white/70">
          The Director leads the association&apos;s executive council and
          oversees the work of Royal Ambassadors across every chapter.
        </p>
      </div>
    </article>
  );
}

export function DirectorFeatureSkeleton() {
  return (
    <article className="grid overflow-hidden rounded-xl bg-mist md:grid-cols-12" aria-hidden>
      <div className="relative aspect-square md:col-span-5 md:aspect-auto md:min-h-[30rem]">
        <DirectorArch tone="mist">{null}</DirectorArch>
      </div>
      <div className="flex flex-col justify-end gap-6 p-6 md:col-span-7 md:gap-10 md:p-12">
        <div className="h-3 w-48 animate-pulse rounded-full bg-black/5" />
        <div>
          <div className="h-10 w-4/5 animate-pulse rounded-full bg-black/5 md:h-12" />
          <div className="mt-4 h-4 w-56 animate-pulse rounded-full bg-black/5" />
        </div>
        <div className="max-w-md space-y-2 border-t border-black/5 pt-6">
          <div className="h-3 w-full animate-pulse rounded-full bg-black/5" />
          <div className="h-3 w-3/4 animate-pulse rounded-full bg-black/5" />
        </div>
      </div>
    </article>
  );
}

/** Full council for the /executives page. */
export function CurrentExecutivesGrid() {
  const { executives, director, isLoading } = useExecutives();

  if (isLoading) {
    return (
      <div className="space-y-10 md:space-y-16">
        <DirectorFeatureSkeleton />
        <ExecutivesSkeleton count={8} />
      </div>
    );
  }

  if (executives.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-line px-6 py-14 text-center text-sm text-text-muted">
        Executive officers will appear here once published from the admin portal.
      </p>
    );
  }

  const others = executives.filter((e) => e !== director);

  return (
    <div className="space-y-10 md:space-y-16">
      {director ? (
        <Reveal>
          <DirectorFeature director={director} />
        </Reveal>
      ) : null}
      <Stagger className="grid grid-cols-2 gap-x-3 gap-y-8 min-[400px]:gap-x-5 md:grid-cols-3 md:gap-y-12 lg:grid-cols-4">
        {others.map((exec) => (
          <StaggerItem key={exec.id}>
            <ExecutiveCard executive={exec} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

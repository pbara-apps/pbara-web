"use client";

import Link from "next/link";
import { useMemo } from "react";
import { FiPlay } from "react-icons/fi";
import { getCloudinaryVideoPoster, isVideoUrl } from "@/lib/media-utils";
import { useGetPublicGallery } from "@/service/apis/gallery";
import { cn } from "@/lib/cn";

const MAX_ITEMS = 10;

/** Used when the gallery API is unreachable or empty. */
const LOCAL_ITEMS = [
  "/images/image4.jpg",
  "/images/ra-parade.jpg",
  "/images/colors-march-in.jpg",
  "/images/image5.jpg",
  "/images/ra-salute.jpg",
  "/images/flying-colors.jpg",
  "/images/image1.jpeg",
  "/images/leaders-at-camp.jpg",
].map((src) => ({ id: src, src, alt: "", isVideo: false }));

type ReelItem = { id: string; src: string; alt: string; isVideo: boolean };

/**
 * Auto-scrolling strip of recent gallery photos and video posters. Pauses on
 * hover; becomes a plain swipeable row with reduced motion.
 */
export function GalleryReel({ className }: { className?: string }) {
  const { data, isLoading } = useGetPublicGallery();

  const items = useMemo<ReelItem[]>(() => {
    const fromApi = (data ?? [])
      .map((item) => {
        const video = item.type === "video" || isVideoUrl(item.url);
        const src = video ? getCloudinaryVideoPoster(item.url) : item.url;
        return src ? { id: item.id, src, alt: item.alt || item.title, isVideo: video } : null;
      })
      .filter((item): item is ReelItem => item !== null)
      .slice(0, MAX_ITEMS);
    return fromApi.length >= 4 ? fromApi : LOCAL_ITEMS;
  }, [data]);

  if (isLoading) {
    return (
      <div className={cn("flex gap-2.5 overflow-hidden", className)} aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="aspect-[4/5] w-44 shrink-0 animate-pulse rounded-lg bg-mist md:w-60" />
        ))}
      </div>
    );
  }

  // The list is rendered twice so the -50% loop is seamless.
  const loop = [...items, ...items];

  return (
    <div
      className={cn(
        "group/reel -mx-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] sm:-mx-8 md:mx-0 motion-reduce:overflow-x-auto",
        className,
      )}
    >
      <ul className="flex w-max items-center animate-marquee group-hover/reel:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((item, i) => {
          const duplicate = i >= items.length;
          return (
            <li
              key={`${item.id}-${i}`}
              aria-hidden={duplicate || undefined}
              className={cn(
                "relative mr-2.5 w-44 shrink-0 overflow-hidden rounded-lg bg-mist md:w-60",
                (i % items.length) % 3 === 1 ? "aspect-square" : "aspect-[4/5]",
              )}
            >
              <Link href="/media" tabIndex={duplicate ? -1 : undefined} className="block h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={duplicate ? "" : item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-brand hover:scale-105"
                />
                {item.isVideo ? (
                  <span className="absolute bottom-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink">
                    <FiPlay className="ml-0.5 h-3.5 w-3.5" aria-hidden />
                    <span className="sr-only">Video</span>
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

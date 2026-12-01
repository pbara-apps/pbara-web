import { Suspense } from "react";
import type { Metadata } from "next";
import { MediaPageContent } from "@/components/sections/MediaPageContent";

export const metadata: Metadata = {
  title: "Media Gallery and Resources",
  alternates: {
    canonical: "/media",
  },
  description:
    "Capturing moments of discipline, faith, and leadership from our Royal Ambassadors association. Videos, photo gallery, and downloadable resources.",
  openGraph: {
    title: "Media & Resources | PBA Royal Ambassadors",
    url: "https://pbara.org.ng/media",
  },
  keywords: [
    "Gallery",
    "Videos",
    "Photos",
    "Downloads",
    "Resources",
    "RA media",
  ],
};

export default function MediaPage() {
  // MediaPageContent reads the `?category=` filter from the URL.
  return (
    <Suspense>
      <MediaPageContent />
    </Suspense>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

interface AnnouncementBarProps {
  /** Lime "Baru" badge (home + catalog). */
  showBadge?: boolean;
  /** "Lihat Katalog" link (home only). */
  showCatalogLink?: boolean;
}

export function AnnouncementBar({
  showBadge = false,
  showCatalogLink = false,
}: AnnouncementBarProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div
      id="announcement-bar"
      className="bg-primary text-on-primary border-b-2 border-ink"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
        {showBadge || showCatalogLink ? (
          <div className="flex items-center gap-2 flex-wrap">
            {showBadge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm border border-ink">
                Baru
              </span>
            )}
            <p className="font-body text-body-sm text-on-primary">
              Selamat datang di AYSIE! Temukan berbagai solusi untuk kebutuhanmu.
            </p>
            {showCatalogLink && (
              <Link
                href="/layanan"
                className="font-label text-label-sm underline underline-offset-4 text-accent hover:text-on-primary transition-colors"
              >
                Lihat Katalog
              </Link>
            )}
          </div>
        ) : (
          <p className="font-body text-body-sm text-on-primary">
            Selamat datang di AYSIE! Temukan berbagai solusi untuk kebutuhanmu.
          </p>
        )}
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Tutup pengumuman"
          className="text-on-primary hover:text-accent p-1 rounded transition-colors shrink-0"
        >
          <Icon name="close" className="text-title-md" />
        </button>
      </div>
    </div>
  );
}

import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar, type NavbarActive, type NavbarCta } from "./Navbar";

interface SiteHeaderProps {
  mode: "home" | "simple";
  active?: NavbarActive;
  cta: NavbarCta;
  homeMobile?: boolean;
  announcement?: { showBadge?: boolean; showCatalogLink?: boolean };
}

/** Announcement bar + sticky navbar, configured per page like the Stitch screens. */
export function SiteHeader({
  mode,
  active,
  cta,
  homeMobile,
  announcement,
}: SiteHeaderProps) {
  return (
    <>
      <AnnouncementBar
        showBadge={announcement?.showBadge}
        showCatalogLink={announcement?.showCatalogLink}
      />
      <Navbar mode={mode} active={active} cta={cta} homeMobile={homeMobile} />
    </>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { OrderButton } from "@/components/order/OrderButton";
import { Icon } from "@/components/ui/Icon";
import { categories } from "@/data/categories";
import type { OrderModalVariant } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export type NavbarActive =
  | "beranda"
  | "layanan"
  | "portofolio"
  | "tentang"
  | "kontak";

export type NavbarCta =
  | {
      kind: "order";
      label: string;
      service: string;
      price: string;
      variant: OrderModalVariant;
    }
  | { kind: "link"; label: string; href: string; primary: boolean };

interface NavbarProps {
  /** "home" = dropdown Kategori Jasa (beranda + katalog), "simple" = one link per page. */
  mode: "home" | "simple";
  active?: NavbarActive;
  cta: NavbarCta;
  /** Full mobile drawer (category sub-list + order CTA); only shown on the home page. */
  homeMobile?: boolean;
}

const simpleLinks: { key: NavbarActive; href: string; label: string }[] = [
  { key: "beranda", href: "/", label: "Beranda" },
  { key: "layanan", href: "/layanan", label: "Kategori Jasa" },
  { key: "portofolio", href: "/portofolio", label: "Portofolio" },
  { key: "tentang", href: "/tentang", label: "Tentang Kami" },
  { key: "kontak", href: "/kontak", label: "Kontak" },
];

// Press feedback shared by CTAs: lift with a longer shadow, then flatten on click.
const pressable =
  "transition-[transform,box-shadow,background-color] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none";
const ctaPrimary = cn(
  "hidden sm:inline-flex min-h-11 items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-5 py-2.5 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000]",
  pressable,
);
const ctaSecondary = cn(
  "hidden sm:inline-flex min-h-11 items-center justify-center gap-2 rounded border-2 border-ink bg-surface px-5 py-2.5 font-body text-label-lg text-on-surface shadow-[3px_3px_0px_#000000] hover:bg-surface-subtle",
  pressable,
);

const mobileItemIdle =
  "flex min-h-11 items-center justify-between gap-3 rounded-sm px-3 py-2.5 font-body text-label-lg text-on-surface transition-colors hover:bg-surface-subtle";
const mobileItemActive =
  "flex min-h-11 items-center justify-between gap-3 rounded-sm bg-primary-soft px-3 py-2.5 font-body text-label-lg text-primary";

/** Desktop link with a violet bar that stays under the active page and slides in on hover. */
function DesktopLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex items-center py-2 font-body text-label-lg transition-colors duration-200",
        active ? "text-primary" : "text-on-surface hover:text-primary",
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 -bottom-0.5 h-[3px] origin-left rounded-full bg-primary transition-transform duration-300 ease-out",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

export function Navbar({ mode, active, cta, homeMobile = false }: NavbarProps) {
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const catBtnRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerWasOpen = useRef(false);

  const closeMobile = () => setMobileOpen(false);

  // Soft elevation once the page leaves the top; shadow only, so nothing shifts.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dropdown: Escape and click-outside close it.
  useEffect(() => {
    if (!catOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!catRef.current?.contains(event.target as Node)) setCatOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (catRef.current?.contains(document.activeElement)) catBtnRef.current?.focus();
      setCatOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [catOpen]);

  // Mobile drawer: lock body scroll, move focus in, close on Escape, hand focus back on close.
  useEffect(() => {
    if (mobileOpen) {
      drawerWasOpen.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      drawerRef.current?.focus();

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setMobileOpen(false);
      };
      const desktop = window.matchMedia("(min-width: 1024px)");
      const onBreakpoint = (event: MediaQueryListEvent) => {
        if (event.matches) setMobileOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      desktop.addEventListener("change", onBreakpoint);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", onKeyDown);
        desktop.removeEventListener("change", onBreakpoint);
      };
    }
    if (drawerWasOpen.current) {
      drawerWasOpen.current = false;
      toggleRef.current?.focus();
    }
  }, [mobileOpen]);

  const ctaDesktop =
    cta.kind === "order" ? (
      <OrderButton
        service={cta.service}
        price={cta.price}
        variant={cta.variant}
        className={ctaPrimary}
      >
        <span className="font-body text-label-lg">{cta.label}</span>
      </OrderButton>
    ) : cta.primary ? (
      <Link href={cta.href} className={ctaPrimary}>
        {cta.label}
      </Link>
    ) : (
      <Link href={cta.href} className={ctaSecondary}>
        {cta.label}
      </Link>
    );

  const mobileLinks: { key: NavbarActive; href: string; label: string }[] =
    mode === "home"
      ? [
          { key: "beranda", href: "/", label: "Beranda" },
          { key: "layanan", href: "/layanan", label: "Semua Layanan" },
          { key: "portofolio", href: "/portofolio", label: "Portofolio" },
          { key: "tentang", href: "/tentang", label: "Tentang Kami" },
          { key: "kontak", href: "/kontak", label: "Kontak" },
        ]
      : simpleLinks;

  const primaryLink = (key: NavbarActive, href: string, label: string, index: number) => {
    const isActive = active === key;
    return (
      <Link
        key={key}
        href={href}
        onClick={closeMobile}
        aria-current={isActive ? "page" : undefined}
        className={isActive ? mobileItemActive : mobileItemIdle}
      >
        <span>{label}</span>
        <span
          aria-hidden="true"
          className={cn(
            "font-label text-label-sm",
            isActive ? "text-primary" : "text-on-surface-muted",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </Link>
    );
  };

  return (
    <header
      className={cn(
        "sticky top-0 border-b-2 border-ink bg-surface transition-shadow duration-200 ease-out",
        scrolled ? "shadow-[0_12px_28px_-16px_rgba(0,0,0,0.5)]" : "shadow-none",
        mobileOpen ? "z-40" : "z-40",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          aria-label="AYSIE Joki & Solutions, ke Beranda"
          className="group flex shrink-0 items-center gap-2.5 rounded"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border-2 border-ink bg-accent font-headline text-title-md text-on-accent shadow-[2px_2px_0px_#000000] transition-[transform,background-color,color,box-shadow] duration-200 ease-out group-hover:-rotate-6 group-hover:bg-primary group-hover:text-on-primary group-hover:shadow-[3px_3px_0px_#000000]">
            AY
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-headline text-title-md tracking-tight text-on-surface">
              AYSIE
            </span>
            <span className="hidden font-label text-label-sm text-on-surface-muted sm:block">
              Joki &amp; Solutions
            </span>
          </div>
        </Link>

        {mode === "home" ? (
          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
            <DesktopLink href="/" active={active === "beranda"}>
              Beranda
            </DesktopLink>

            <div
              ref={catRef}
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setCatOpen(false);
                }
              }}
            >
              <button
                ref={catBtnRef}
                type="button"
                id="nav-cat-btn"
                aria-expanded={catOpen}
                aria-controls="nav-cat-menu"
                onClick={() => setCatOpen((open) => !open)}
                className={cn(
                  "group relative inline-flex items-center gap-1 py-2 font-body text-label-lg transition-colors duration-200",
                  active === "layanan" || catOpen
                    ? "text-primary"
                    : "text-on-surface hover:text-primary",
                )}
              >
                <span>Kategori Jasa</span>
                <Icon
                  name="expand_more"
                  className={cn(
                    "text-title-md transition-transform duration-200",
                    catOpen && "rotate-180",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 -bottom-0.5 h-[3px] origin-left rounded-full bg-primary transition-transform duration-300 ease-out",
                    active === "layanan" || catOpen
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </button>
              <div
                id="nav-cat-menu"
                className={cn(
                  "absolute -left-3 top-full z-50 w-[380px] max-w-[calc(100vw-2rem)] pt-3",
                  catOpen ? "block animate-dropdown-in" : "hidden",
                )}
              >
                {/* pt-3 bridges the gap so the pointer can travel from the button into the panel */}
                <div className="flex flex-col gap-0.5 rounded-md border-2 border-ink bg-surface p-2 shadow-[5px_5px_0px_#000000]">
                  <Link
                    href="/layanan"
                    onClick={() => setCatOpen(false)}
                    className="group/all flex items-center justify-between gap-3 rounded-sm bg-ink px-3 py-2.5 font-body text-label-lg text-surface transition-colors hover:bg-primary"
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="grid_view" className="text-title-md" />
                      Semua Layanan
                    </span>
                    <Icon
                      name="arrow_forward"
                      className="text-title-md transition-transform duration-200 group-hover/all:translate-x-1"
                    />
                  </Link>
                  <div className="my-1 border-t border-ink/15" />
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/layanan/${category.slug}`}
                      onClick={() => setCatOpen(false)}
                      className="group/row flex items-center gap-3 rounded-sm px-2 py-2 transition-colors hover:bg-surface-subtle"
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-ink",
                          category.bgClass,
                        )}
                      >
                        <Icon name={category.icon} className="text-title-md" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="flex items-baseline gap-1.5">
                          <span className="font-label text-label-sm text-on-surface-muted">
                            {category.number}
                          </span>
                          <span className="font-title text-label-lg text-on-surface">
                            {category.name}
                          </span>
                        </span>
                        <span className="truncate font-body text-body-sm text-on-surface-muted">
                          {category.cardDescription}
                        </span>
                      </span>
                      <Icon
                        name="arrow_forward"
                        className="shrink-0 -translate-x-1 text-title-md text-primary opacity-0 transition duration-200 group-hover/row:translate-x-0 group-hover/row:opacity-100"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <DesktopLink href="/portofolio" active={active === "portofolio"}>
              Portofolio
            </DesktopLink>
            <DesktopLink href="/tentang" active={active === "tentang"}>
              Tentang Kami
            </DesktopLink>
            <DesktopLink href="/kontak" active={active === "kontak"}>
              Kontak
            </DesktopLink>
          </nav>
        ) : (
          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
            {simpleLinks.map((item) => (
              <DesktopLink key={item.key} href={item.href} active={active === item.key}>
                {item.label}
              </DesktopLink>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {ctaDesktop}
          <button
            ref={toggleRef}
            type="button"
            id="mobile-menu-toggle"
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : mode === "home" ? "Buka menu navigasi" : "Buka menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded border-2 border-ink bg-surface text-on-surface transition-colors hover:bg-accent active:translate-y-px lg:hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="text-title-lg" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn("fixed inset-0 z-50 lg:hidden", mobileOpen ? "block" : "hidden")}
      >
        {mobileOpen && (
          <>
            <div
              className="absolute inset-0 animate-backdrop-in bg-ink/50"
              onClick={closeMobile}
              aria-hidden="true"
            />
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              tabIndex={-1}
              className="absolute right-0 top-0 flex h-full w-[min(23rem,90vw)] animate-drawer-in flex-col border-l-2 border-ink bg-surface outline-none"
            >
              <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b-2 border-ink px-4 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-sm border-2 border-ink bg-accent font-headline text-title-md text-on-accent">
                    AY
                  </span>
                  <span className="font-headline text-title-md text-on-surface">Menu</span>
                </div>
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Tutup menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded border-2 border-ink bg-surface text-on-surface transition-colors hover:bg-accent active:translate-y-px"
                >
                  <Icon name="close" className="text-title-lg" />
                </button>
              </div>

              <nav
                aria-label="Navigasi mobile"
                className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-4 sm:px-4"
              >
                {homeMobile ? (
                  <>
                    {primaryLink("beranda", "/", "Beranda", 0)}
                    {primaryLink("layanan", "/layanan", "Semua Layanan", 1)}
                    <div className="my-1 ml-3 flex flex-col gap-0.5 border-l-2 border-ink/15 pl-2">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/layanan/${category.slug}`}
                          onClick={closeMobile}
                          className="group flex min-h-11 items-center gap-3 rounded-sm px-3 py-1.5 transition-colors hover:bg-surface-subtle"
                        >
                          <span
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-ink",
                              category.bgClass,
                            )}
                          >
                            <Icon name={category.icon} className="text-title-md" />
                          </span>
                          <span className="flex-1 font-body text-body-md text-on-surface">
                            <span className="mr-1.5 font-label text-label-sm text-on-surface-muted">
                              {category.number}
                            </span>
                            {category.name}
                          </span>
                          <Icon
                            name="chevron_right"
                            className="text-title-md text-on-surface-muted transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </Link>
                      ))}
                    </div>
                    <div className="my-2 border-t border-ink/15" />
                    {primaryLink("portofolio", "/portofolio", "Portofolio", 2)}
                    {primaryLink("tentang", "/tentang", "Tentang Kami", 3)}
                    {primaryLink("kontak", "/kontak", "Kontak", 4)}
                  </>
                ) : (
                  mobileLinks.map((item, index) => primaryLink(item.key, item.href, item.label, index))
                )}
              </nav>

              {homeMobile && (
                <div className="shrink-0 border-t-2 border-ink bg-surface-subtle p-4">
                  <OrderButton
                    service="Konsultasi Umum"
                    price="Konsultasi"
                    variant="home"
                    onClick={closeMobile}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-5 py-3 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none"
                  >
                    <Icon name="chat" className="text-title-md" />
                    Pesan Jasa Sekarang
                  </OrderButton>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
}

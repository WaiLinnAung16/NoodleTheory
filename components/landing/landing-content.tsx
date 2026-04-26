"use client"

import { useCallback, useEffect, useId, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Clock, Menu, X } from "lucide-react"

import { formatMmk, menuItems } from "@/lib/menu-data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const heroImage =
  "https://images.unsplash.com/photo-1749361219820-02ea3a3376d8?w=1920&q=85&auto=format&fit=crop"
const addressLine =
  "Ground Floor, 14 Padonma Street, Sanchaung Township, Yangon 11111, Myanmar"
const mapEmbedSrc =
  "https://www.google.com/maps?q=Sanchaung+Yangon+Myanmar&output=embed&z=15"
const phoneE164 = "+959450123456"
const phoneDisplay = "+95 9 450 123 456"

const shell = "min-h-svh text-[#1a1714] [color-scheme:light]"
const cardFrame =
  "overflow-hidden rounded border border-[#e5ddd3] bg-[#fffcf6] shadow-[0_1px_0_0_#d9cfc3]"

const btnPrimaryClass =
  "h-10 rounded border border-[#5c1f12] bg-[#5c1f12] px-5 text-sm text-[#fefcf9] hover:bg-[#4a180e] focus-visible:border-[#2f0f0a] focus-visible:ring-[#5c1f12]/30"

const btnOutlineOnDarkClass =
  "h-10 rounded border border-[#e8e0d6] bg-[#1f1b19] px-5 text-sm text-[#f7f0e6] hover:bg-[#2a2421]"

function SectionHeading({
  children,
  kicker,
  headingClassName,
}: {
  children: string
  kicker: string
  headingClassName: string
}) {
  return (
    <div className="mb-10 text-center sm:mb-12">
      <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#5c5650] uppercase">
        {kicker}
      </p>
      <h2
        className={cn(
          headingClassName,
          "text-3xl leading-tight font-semibold sm:text-4xl"
        )}
      >
        {children}
      </h2>
    </div>
  )
}

export function LandingContent({
  className,
  headingClassName,
}: {
  className?: string
  headingClassName: string
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileMenuId = useId()

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile()
    }
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [mobileOpen, closeMobile])

  return (
    <div className={cn(shell, "bg-[#f7f2ea]", className)}>
      <header className="sticky top-0 z-50 border-b border-[#e5ddd3] bg-[#f7f2ea]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="#"
            className={cn(
              headingClassName,
              "text-lg font-semibold tracking-tight sm:text-xl"
            )}
          >
            Noodle Theory
          </Link>
          <nav
            className="flex items-center gap-1 text-sm text-[#3a3531] sm:gap-5"
            aria-label="Page sections"
          >
            <Link
              className="hidden rounded px-1 py-0.5 hover:underline sm:inline"
              href="#menu"
            >
              Menu
            </Link>
            <Link
              className="hidden rounded px-1 py-0.5 hover:underline sm:inline"
              href="#location"
            >
              Location
            </Link>
            <Link
              className="hidden rounded px-1 py-0.5 hover:underline sm:inline"
              href="#contact"
            >
              Contact
            </Link>
            <Button
              className={cn(
                "hidden sm:inline-flex",
                btnPrimaryClass,
                "h-8 px-3.5 text-xs tracking-wide uppercase"
              )}
              asChild
            >
              <Link href="https://wa.me/959450123456" target="_blank">
                Order Now
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="shrink-0 border-[#d9cfc3] bg-[#fffcf6] text-[#1a1714] sm:hidden"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? (
                <X className="size-4" strokeWidth={2} />
              ) : (
                <Menu className="size-4" strokeWidth={2} />
              )}
            </Button>
          </nav>
        </div>
        {mobileOpen ? (
          <>
            <div
              className="fixed inset-0 z-40 cursor-default bg-[#0f0c0a]/25 sm:hidden"
              aria-hidden
              onClick={closeMobile}
            />
            <div
              className="relative z-50 border-t border-[#e5ddd3] bg-[#f7f2ea] sm:hidden"
              id={mobileMenuId}
            >
              <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
                <ul
                  className="flex flex-col gap-0.5 text-sm font-medium"
                  role="list"
                >
                  <li>
                    <Link
                      href="#menu"
                      className="block rounded-md px-1 py-3 text-[#1a1714] hover:bg-[#ebe4da] hover:underline"
                      onClick={closeMobile}
                    >
                      Menu
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#location"
                      className="block rounded-md px-1 py-3 text-[#1a1714] hover:bg-[#ebe4da] hover:underline"
                      onClick={closeMobile}
                    >
                      Location
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#contact"
                      className="block rounded-md px-1 py-3 text-[#1a1714] hover:bg-[#ebe4da] hover:underline"
                      onClick={closeMobile}
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
                <div className="mt-2 border-t border-[#e5ddd3] pt-4">
                  <Button className={cn("w-full", btnPrimaryClass)} asChild>
                    <a
                      href="https://wa.me/959450123456"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMobile}
                    >
                      Order now
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </header>

      <main>
        <section
          className="relative min-h-[min(92vh,880px)] overflow-hidden border-b border-[#e0d6c9]"
          aria-label="Welcome"
        >
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt=""
              fill
              className="object-cover object-center"
              priority
              sizes="100vw"
            />
            <div
              className="absolute inset-0 bg-[#0f0c0a]/45"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-linear-to-t from-[#0a0807]/92 from-0% via-45% via-[#0f0c0a]/50 to-100% to-transparent"
              aria-hidden
            />
          </div>
          <div className="relative mx-auto flex min-h-[min(92vh,880px)] max-w-6xl flex-col justify-end px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <p className="mb-2 max-w-2xl text-sm font-medium tracking-[0.2em] text-[#f2ebe3] uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">
              Sanchaung, Yangon / Late-night
            </p>
            <h1
              className={cn(
                headingClassName,
                "max-w-3xl text-4xl leading-[1.12] font-semibold text-white sm:text-5xl sm:leading-tight md:text-6xl [text-shadow:0_2px_20px_rgba(0,0,0,0.45),0_1px_3px_rgba(0,0,0,0.6)]"
              )}
            >
              Slurp Into Flavor — Yangon’s Most Addictive Ramen Awaits
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#faf6f0] sm:text-lg [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">
              A small Japanese-style bar with warm, low light and long-simmered
              bowls. Open late for comfort food, good company, and a proper
              slurp in Sanchaung.
            </p>
            <div className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row sm:items-center">
              <Button className={btnPrimaryClass} asChild>
                <a
                  href="https://wa.me/959450123456"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order now
                </a>
              </Button>
              <Button
                className="h-10 rounded border border-[#d4ccc4] bg-[#1a1310]/20 px-5 text-sm text-[#fefcf9] hover:bg-[#1a1310]/30 focus-visible:ring-[#d4ccc4]/30"
                asChild
              >
                <Link href="#menu">View menu</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-[#e8e2db] [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
              Walk-ins welcome / Last orders 30 min before close
            </p>
          </div>
        </section>

        <section
          id="menu"
          className="scroll-mt-20 border-b border-[#e5ddd3] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              kicker="Ramen and sides"
              headingClassName={headingClassName}
            >
              The menu
            </SectionHeading>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {menuItems.map((item) => (
                <article
                  key={item.title}
                  className={cn("flex flex-col", cardFrame)}
                >
                  <div className="relative aspect-[5/3] w-full sm:aspect-[16/9]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width:640px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="mb-1 flex items-start justify-between gap-2">
                      <h3
                        className={cn(
                          headingClassName,
                          "text-lg font-semibold sm:text-xl"
                        )}
                      >
                        {item.title}
                      </h3>
                      <p className="shrink-0 font-mono text-sm text-[#3a3531] tabular-nums">
                        {formatMmk(item.priceMmk)}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5c5650]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="location"
          className="scroll-mt-20 border-b border-[#e5ddd3] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              kicker="Sanchaung, Yangon"
              headingClassName={headingClassName}
            >
              Find the bar
            </SectionHeading>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
              <div className="space-y-4 text-[#3a3531]">
                <div className="flex gap-3">
                  <MapPin
                    className="mt-0.5 size-5 shrink-0 text-[#5c1f12]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <p className="text-sm leading-relaxed">
                    {addressLine}
                    <span className="mt-1 block text-[#5c5650]">
                      Small cozy counter &amp; bar seating, Japanese-influenced
                      interior.
                    </span>
                  </p>
                </div>
                <p className="pl-8 text-sm text-[#5c5650]">
                  Near Pyay Road — look for the paper lantern and narrow wooden
                  sign.
                </p>
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#e5ddd3] bg-[#ebe4da] shadow-[0_1px_0_0_#d9cfc3]">
                <iframe
                  title="Map: Noodle Theory, Sanchaung, Yangon"
                  src={mapEmbedSrc}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-20 py-16 sm:py-20"
          aria-label="Contact and hours"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6" id="order">
            <div className="overflow-hidden rounded border border-[#2a2623] bg-[#1a1714] p-6 text-[#f0ebe4] sm:p-10">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#a8a19a] uppercase">
                    Contact
                  </p>
                  <h2
                    className={cn(
                      headingClassName,
                      "mt-2 text-2xl font-semibold sm:text-3xl"
                    )}
                  >
                    Reserve a seat or call ahead
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#c4beb6] sm:text-base">
                    Running late? Call us — we will hold a spot when we can. For
                    larger groups, give us a day&apos;s notice.
                  </p>
                </div>
                <ul className="space-y-4 text-sm" role="list">
                  <li className="flex gap-3">
                    <Phone
                      className="mt-0.5 size-5 shrink-0 text-[#c9a27d]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#a8a19a] uppercase">
                        Phone
                      </p>
                      <a
                        className="font-mono text-base text-[#fefcf9] hover:underline"
                        href={`tel:${phoneE164}`}
                      >
                        {phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Clock
                      className="mt-0.5 size-5 shrink-0 text-[#c9a27d]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#a8a19a] uppercase">
                        Opening / closing
                      </p>
                      <p>
                        <span className="block sm:inline">
                          Tue - Sun: 5:00 p.m. – 1:00 a.m.
                        </span>
                        <span className="mt-1 block text-[#8a827a] sm:mt-0 sm:inline sm:before:content-['\00a0\00a0•\00a0\00a0']">
                          Mon: closed
                        </span>
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <Button className={btnPrimaryClass} asChild>
                  <a
                    href={`https://wa.me/959450123456`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Order now
                  </a>
                </Button>
                <Button className={btnOutlineOnDarkClass} asChild>
                  <a href={`tel:${phoneE164}`}>Call us</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5ddd3] bg-[#f0e9e0] py-8 text-center text-sm text-[#5c5650]">
        <p className={cn(headingClassName, "font-medium text-[#1a1714]")}>
          Noodle Theory
        </p>
        <p className="mt-1">Late-night comfort food, Sanchaung</p>
        <p className="mt-3 text-xs">
          © {new Date().getFullYear()} Noodle Theory. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

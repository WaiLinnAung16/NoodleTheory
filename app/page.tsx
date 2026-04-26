import type { Metadata } from "next"
import { Cormorant } from "next/font/google"

import { LandingContent } from "@/components/landing/landing-content"

const fontHeading = Cormorant({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-noodle-heading",
})

export const metadata: Metadata = {
  title: "Noodle Theory | Late-night ramen in Sanchaung, Yangon",
  description:
    "Japanese-style cozy ramen bar in Sanchaung, Yangon. Late-night comfort food, warm light, and long-simmered bowls.",
  openGraph: {
    title: "Noodle Theory | Sanchaung, Yangon",
    description:
      "A small Japanese-style bar with low light and long-simmered bowls in Sanchaung, Yangon.",
  },
}

export default function Page() {
  return <LandingContent headingClassName={fontHeading.className} />
}

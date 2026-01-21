import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200","300","400","500","600","700","800","900"],
  variable: "--font-main",
})

export const metadata: Metadata = {
  title: "LLM Research Lab",
  description: "Full-stack GenAI engineering platform",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}

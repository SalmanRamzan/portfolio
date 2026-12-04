import { Urbanist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { site } from "../data/site";

const urbanist = Urbanist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Salman Ramzan | Full-Stack Engineer",
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: "Salman Ramzan | Full-Stack Engineer",
    description: site.description,
    type: "website",
    url: site.url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Salman Ramzan portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salman Ramzan | Full-Stack Engineer",
    description: site.description,
    images: ["/opengraph-image"],
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${urbanist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

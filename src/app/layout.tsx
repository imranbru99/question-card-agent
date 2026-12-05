import { headers } from "next/headers";
import type { Metadata } from "next";
import Script from "next/script";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

export const dynamic = "force-dynamic";

const fallbackDescription =
  "Question Card stores one question and one correct answer. A learner types an answer. SCORE files correct of attempted, as a whole percent. No generated questions.";

export async function generateMetadata(): Promise<Metadata> {
  let company = "Question Card";
  try {
    company = (await publicBrand()).companyName;
  } catch {
    company = "Question Card";
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · Chalk on school navy`, template: `%s · ${company}` },
    description: fallbackDescription,
    applicationName: company,
    openGraph: {
      type: "website",
      siteName: company,
      title: `${company} · Chalk on school navy`,
      description: fallbackDescription,
    },
    twitter: { card: "summary", title: `${company} · Chalk on school navy`, description: fallbackDescription },
    robots: { index: true, follow: true },
  };
}

const themeBoot = `(function(){try{var k="questioncard-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await headers();
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { cookies } from "next/headers";
import { getSiteContent, checkIsAdmin } from "@/lib/supabase/site-content";
import { createClient } from "@/lib/supabase/server";
import { SiteContentProvider } from "@/components/site-content-provider";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/footer";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "LXN Holdings Portal | Dynamic Multi-Sector Investment Management",
  description: "Secure administrative dashboard and corporate landing interface for LXN Real Estate, Capital, Consumer Brands, and Tech Ventures.",
};

const interFont = Inter({
  variable: "--font-sans",
  display: "swap",
  subsets: ["latin"],
});

const montserratFont = Montserrat({
  variable: "--font-montserrat",
  display: "swap",
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Access cookies in the primary thread to register dynamic rendering context cleanly
  await cookies();

  // Fetch initial content mapping and administrative status server-side
  const content = await getSiteContent();
  const isAdmin = await checkIsAdmin();

  // Read current user session email
  let userEmail: string | null = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    userEmail = data?.claims?.email || null;
  } catch (err) {
    console.warn("Failed to retrieve user claims in layout:", err);
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${interFont.variable} ${montserratFont.variable} font-sans bg-[#F5F1EB] antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SiteContentProvider initialContent={content} isAdmin={isAdmin}>
            <div className="min-h-screen flex flex-col justify-between">
              {!userEmail && <Navbar userEmail={userEmail} isAdmin={isAdmin} />}
              <div className="flex-1 flex">
                {userEmail && <Sidebar isAdmin={isAdmin} userEmail={userEmail} />}
                <div className="flex-1 w-full">
                  {children}
                </div>
              </div>
              <Footer />
            </div>
          </SiteContentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

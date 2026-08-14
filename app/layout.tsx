import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171512",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og.png", baseUrl).toString();

  return {
    metadataBase: baseUrl,
    title: "G Beauty Studio | Beleza & Transformação",
    description: "Cuidado, técnica e beleza com propósito. Conheça o G Beauty Studio e agende seu horário em Jacarezinho.",
    icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "G Beauty Studio",
      title: "G Beauty Studio | Sua beleza, elevada.",
      description: "Uma experiência de cuidado, técnica e transformação feita para você.",
      images: [{ url: socialImage, width: 1200, height: 630, alt: "G Beauty Studio — sua beleza, elevada." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "G Beauty Studio | Sua beleza, elevada.",
      description: "Uma experiência de cuidado, técnica e transformação feita para você.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { getProfile, getWebsiteSettings } from '@/lib/db';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mohammad-bilal-portfolio.vercel.app';
  const profile = await getProfile();
  const settings = await getWebsiteSettings();

  const title = settings?.website_title || `${profile.full_name} — ${profile.headline}`;
  const description =
    profile.short_intro ||
    settings?.website_description ||
    `Official portfolio of ${profile.full_name}, ${profile.headline}.`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${profile.full_name}`,
    },
    description,
    keywords: settings?.seo_keywords?.length
      ? settings.seo_keywords
      : [
          profile.full_name,
          'Data Analyst',
          'Business Intelligence',
          'SQL Projects',
          'Power BI Dashboards',
          'Python Data Analytics',
          'BCA Graduate',
          'Portfolio',
        ],
    authors: [{ name: profile.full_name, url: siteUrl }],
    creator: profile.full_name,
    publisher: profile.full_name,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'profile',
      locale: 'en_IN',
      url: siteUrl,
      title: `${profile.full_name} — ${profile.headline}`,
      description,
      siteName: `${profile.full_name} Portfolio`,
      images: profile.profile_photo_url
        ? [
            {
              url: profile.profile_photo_url,
              width: 800,
              height: 800,
              alt: `${profile.full_name} — ${profile.headline}`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${profile.full_name} — ${profile.headline}`,
      description,
      images: profile.profile_photo_url ? [profile.profile_photo_url] : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F8FAFC] text-[#253247]`}>
        {children}
      </body>
    </html>
  );
}

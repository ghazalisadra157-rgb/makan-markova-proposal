import type { Metadata } from 'next';
import './globals.css';

const pagesBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const socialImage = `${pagesBasePath}/og.png`;

export const metadata: Metadata = {
  metadataBase: pagesBasePath ? new URL('https://ghazalisadra157-rgb.github.io') : undefined,
  title: 'پروپوزال همکاری ماکان × مارکووا',
  description: 'ارائه تعاملی همکاری تجاری، تولید محتوا و اسپانسرینگ محیطی ماکان و مارکووا',
  openGraph: {
    title: 'پروپوزال همکاری ماکان × مارکووا',
    description: 'تولید محتوا، اسپانسرینگ محیطی و تجربه رویداد',
    images: [{ url: socialImage, width: 1672, height: 941, alt: 'پروپوزال همکاری ماکان و مارکووا' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'پروپوزال همکاری ماکان × مارکووا',
    description: 'تولید محتوا، اسپانسرینگ محیطی و تجربه رویداد',
    images: [socialImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}

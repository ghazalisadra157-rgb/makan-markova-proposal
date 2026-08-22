import type { Metadata } from 'next';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/600.css';
import '@fontsource/vazirmatn/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'پروپوزال همکاری ماکان × مارکووا',
  description: 'ارائه تعاملی همکاری تجاری، تولید محتوا و اسپانسرینگ محیطی ماکان و مارکووا',
  openGraph: {
    title: 'پروپوزال همکاری ماکان × مارکووا',
    description: 'تولید محتوا، اسپانسرینگ محیطی و تجربه رویداد',
    images: [{ url: '/og.png', width: 1672, height: 941, alt: 'پروپوزال همکاری ماکان و مارکووا' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'پروپوزال همکاری ماکان × مارکووا',
    description: 'تولید محتوا، اسپانسرینگ محیطی و تجربه رویداد',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}

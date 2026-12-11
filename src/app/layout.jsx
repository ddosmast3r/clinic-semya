import localFont from 'next/font/local';
import { AppointmentProvider } from '@/components/AppointmentProvider';
import { CookieConsent } from '@/components/CookieConsent';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/Ui';
import { PageMotion } from '@/components/PageMotion';
import '../../public/assets/styles.css';

const manrope = localFont({
  src: [
    { path: '../../public/assets/manrope-cyrillic.woff2', weight: '400 800', style: 'normal' },
    { path: '../../public/assets/manrope-latin.woff2', weight: '400 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
});
const montserrat = localFont({
  src: [
    { path: '../../public/assets/montserrat-regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/assets/montserrat-bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-montserrat',
  display: 'swap',
});
const metricaId = process.env.YANDEX_METRIKA_ID?.trim() || '115014517';
const webmasterVerification = process.env.YANDEX_WEBMASTER_VERIFICATION?.trim() || '';
if (metricaId && !/^[1-9]\d*$/.test(metricaId)) throw new Error('YANDEX_METRIKA_ID должен содержать только номер счётчика');

export const metadata = {
  metadataBase: new URL('https://clinic26.ru'),
  title: 'Медицинский центр «Семья»',
  description: 'Медицинский центр для всей семьи в Иноземцево.',
  icons: { icon: [{ url: '/assets/favicon.svg?v=2', type: 'image/svg+xml', sizes: 'any' }] },
  ...(webmasterVerification ? { verification: { yandex: webmasterVerification } } : {}),
};
export const viewport = { themeColor: '#fcfaf8' };

export default function RootLayout({ children }) {
  return <html lang="ru"><body className={`${manrope.variable} ${montserrat.variable}`}>
    <a className="skip-link" href="#main">Перейти к содержанию</a>
    <AppointmentProvider metricaId={metricaId}><SiteHeader /><main id="main">{children}</main><SiteFooter /></AppointmentProvider>
    <PageMotion />
    <CookieConsent metricaId={metricaId} />
  </body></html>;
}

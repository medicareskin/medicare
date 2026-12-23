import type {Metadata} from 'next';
import {Cormorant_Garamond, Jost} from 'next/font/google';
import {site,indexingEnabled} from '@/lib/site';
import {BrandHeader} from '@/components/brand/BrandHeader';
import {BrandFooter} from '@/components/brand/Sections';
import {WhatsAppFab} from '@/components/brand/ClinicWidgets';
import {ConversionEvents} from '@/components/ConversionEvents';
import {ConsentedAnalytics} from '@/components/ConsentedAnalytics';
import './globals.css';
import '@/styles/brand-v2.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});
export const metadata:Metadata={
  metadataBase:new URL(site.url),
  title:{default:'Dermatologist in South Bengaluru | Medicare Skin',template:'%s | Medicare Skin'},
  description:'Dermatologist-led skin, hair and aesthetic consultations at Medicare Skin near Yelachenahalli Metro Station, South Bengaluru.',
  icons:{
    icon:[
      { url: '/favicon.ico' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' }
    ],
    apple:[
      { url: '/apple-touch-icon.png', sizes: '180x180' }
    ]
  },
  openGraph:{siteName:site.name,locale:'en_IN',type:'website'},
  robots:{index:indexingEnabled(),follow:indexingEnabled()}
};
export const viewport={themeColor:'#FAF6F1',width:'device-width',initialScale:1,viewportFit:'cover' as const};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN" className={`${cormorant.variable} ${jost.variable}`}><body><a className="skip" href="#main">Skip to main content</a><BrandHeader/><main id="main">{children}</main><BrandFooter/><WhatsAppFab/><ConversionEvents/><ConsentedAnalytics/></body></html>}


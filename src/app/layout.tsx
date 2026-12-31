import type { Metadata } from 'next'
import { Figtree, Montserrat, Geist_Mono } from 'next/font/google'
import { PerformanceStatsProvider, ThemeProvider } from '@context'
import { cn } from 'cn'
import '@styles/global.css'

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
})
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Andrii Prasolov | FSE',
  description: 'Andrii Prasolov | Frontend Software Engineer | Portfolio',
  icons: {
    icon: [
      { url: '/favicons/favicon.ico', sizes: 'any' },
      { url: '/favicons/icon0.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/favicons/icon1.png', type: 'image/png', sizes: '96x96' },
    ],
    apple: { url: '/favicons/apple-icon.png', type: 'image/png', sizes: '180x180' },
  },
}

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html
      lang="en"
      className={cn('font-sans', figtree.variable, montserrat.variable, geistMono.variable)}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <PerformanceStatsProvider>{children}</PerformanceStatsProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export default RootLayout

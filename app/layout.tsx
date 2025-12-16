import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'احمد ظاهر - پادشاه موسیقی افغانستان',
  description: 'اطلاعات کامل درباره احمد ظاهر، خواننده و آهنگساز افسانه‌ای افغانستان',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  )
}

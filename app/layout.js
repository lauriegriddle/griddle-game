import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css'
import Snowfall from './Snowfall';

export const metadata = {
  title: 'Letter Griddle Game - Daily Word Puzzle Game 🥞',
  description: 'Stack letters like pancakes in this delicious daily word puzzle game!',
  icons: {
  icon: '/icon.png',
  apple: '/apple-touch-icon.png',
},
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body>
        <Snowfall />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
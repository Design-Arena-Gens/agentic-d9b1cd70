import './globals.css'
import { ThemeProvider } from 'next-themes'
import type { ReactNode } from 'react'
import { Metadata } from 'next'
import ThemeToggle from '@/components/ThemeToggle'

export const metadata: Metadata = {
  title: 'LinguaPlay - ???? ?????? ??????? ???????',
  description:
    '????? ????? ???? ?????? ??? ???? ??????? ?????? ??????? ?????? ??????? ?????????.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="min-h-screen">
            <header className="sticky top-0 z-40 backdrop-blur border-b border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60">
              <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-lg bg-indigo-600 text-white grid place-items-center font-bold">
                    LP
                  </div>
                  <span className="font-semibold">LinguaPlay</span>
                </div>
                <nav className="flex items-center gap-2">
                  <a className="btn btn-outline" href="/">????????</a>
                  <a className="btn btn-outline" href="/learn">???? ??????</a>
                  <a className="btn btn-outline" href="/premium">???????</a>
                  <ThemeToggle />
                </nav>
              </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
            <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-gray-500">
              ? {new Date().getFullYear()} LinguaPlay
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}


import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { auth } from '@/auth'
import AppSidebar from '@/components/layout/AppSidebar'
import { SessionProvider } from 'next-auth/react'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AgroAtlas Farm Management',
  description: 'Farm produce, inventory, and treatment management system.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider session={session}>
          {session?.user ? (
            <div className="flex h-screen overflow-hidden bg-gray-50">
              <AppSidebar />
              <main className="flex-1 overflow-y-auto p-8">
                {children}
              </main>
            </div>
          ) : (
            // Login page won't have sidebar
            <main className="h-screen w-full">
              {children}
            </main>
          )}
        </SessionProvider>
      </body>
    </html>
  )
}

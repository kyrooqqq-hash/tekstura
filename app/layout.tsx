import Header from '@/app/components/Layout/Header'
import Footer from './components/Layout/Footer'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow bg-white">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  )
}
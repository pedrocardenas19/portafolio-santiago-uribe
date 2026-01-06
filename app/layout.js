import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'

export const metadata = {
  title: 'Santiago Uribe Jímenez | Portafolio',
  description: 'Portafolio de Santiago Uribe Jímenez: cortometrajes, cuentos, guiones y dibujo. Creador audiovisual y literario.',
  keywords: 'Santiago Uribe, portafolio, cortometrajes, guión, narrativa, cine, literatura',
  authors: [{ name: 'Santiago Uribe Jímenez' }],
  openGraph: {
    title: 'Santiago Uribe Jímenez | Portafolio',
    description: 'Portafolio creativo: cortometrajes, cuentos, guiones y dibujo',
    type: 'website',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

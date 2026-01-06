import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  const sections = [
    {
      title: 'Cortometrajes',
      description: 'Proyectos audiovisuales que exploran narrativas visuales',
      href: '/cortometrajes',
      icon: '🎬'
    },
    {
      title: 'Cuentos',
      description: 'Narrativas breves que capturan momentos y emociones',
      href: '/cuentos',
      icon: '📖'
    },
    {
      title: 'Guiones',
      description: 'Estructuras narrativas para cine y audiovisual',
      href: '/guiones',
      icon: '✍️'
    },
    {
      title: 'Dibujo',
      description: 'Exploración visual a través del trazo',
      href: '/dibujo',
      icon: '🖊️'
    }
  ]

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="text-center py-20 md:py-32 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gothic-text tracking-tight animate-slide-up">
          Santiago Uribe Jímenez
        </h1>
        <p className="text-xl md:text-2xl text-gothic-textMuted max-w-3xl mx-auto mb-8 font-light animate-slide-up animation-delay-200">
          Creador audiovisual y literario. Explorando narrativas a través del cine, la palabra escrita y el arte visual.
        </p>
        <div className="animate-slide-up animation-delay-400">
          <Link href="/sobre-mi" className="btn-gothic inline-block">
            Conocer más
          </Link>
        </div>
      </section>

      {/* About Me Preview */}
      <section className="max-w-5xl mx-auto mb-20 animate-fade-in animation-delay-300">
        <div className="card-gothic overflow-hidden">
          <div className="grid md:grid-cols-5 gap-0">
            {/* Image Column */}
            <div className="md:col-span-2 relative h-64 md:h-auto">
              <Image
                src="/sobre-mi/foto sobre mi.jpeg"
                alt="Santiago Uribe Jímenez"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gothic-darker md:opacity-100 opacity-50" />
            </div>
            
            {/* Content Column */}
            <div className="md:col-span-3 p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6 text-gothic-accent">Sobre Mí</h2>
              <div className="text-gothic-textMuted leading-relaxed space-y-4 mb-8">
                <p>
                  Soy egresado del <span className="text-gothic-text">Conservatorio de Cine de la Escuela Nacional de Cine (ENACC)</span>, donde me
                  formé con una orientación integral hacia la escritura, la puesta en escena y el pensamiento
                  cinematográfico. Mi principal interés es el guion, entendido no solo como estructura narrativa
                  sino como un espacio de exploración estética, psicológica y moral.
                </p>
                <p className="text-gothic-text font-medium">
                  Además del cine, escribo y leo literatura con igual pasión y disciplina. Encuentro en el relato
                  literario el germen de las grandes historias y de la creatividad narrativa.
                </p>
              </div>
              <Link href="/sobre-mi" className="btn-gothic inline-block hover-lift">
                Leer más
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="grid md:grid-cols-2 gap-8 py-12">
        {sections.map((section, index) => (
          <Link 
            key={section.href}
            href={section.href}
            className="card-gothic p-8 group animate-fade-in hover-lift"
            style={{ animationDelay: `${index * 100 + 500}ms` }}
          >
            <div className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110">
              {section.icon}
            </div>
            <h2 className="text-2xl font-bold mb-3 text-gothic-text group-hover:text-gothic-accent transition-colors">
              {section.title}
            </h2>
            <p className="text-gothic-textMuted">
              {section.description}
            </p>
            <div className="mt-6 text-gothic-accent text-sm font-medium transition-transform duration-300 group-hover:translate-x-2">
              Ver más →
            </div>
          </Link>
        ))}
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 border-t border-gothic-mid mt-12 animate-fade-in animation-delay-800">
        <h2 className="text-3xl font-bold mb-4 text-gothic-text">¿Interesado en colaborar?</h2>
        <p className="text-gothic-textMuted mb-8 max-w-2xl mx-auto">
          Siempre estoy abierto a nuevos proyectos y colaboraciones creativas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:uribes332@gmail.com" className="btn-gothic hover-lift">
            Enviar correo
          </a>
          <Link href="/sobre-mi" className="btn-gothic hover-lift">
            Ver información de contacto
          </Link>
        </div>
      </section>
    </div>
  )
}

import Image from 'next/image'

export const metadata = {
  title: 'Cortometrajes | Santiago Uribe Jímenez',
  description: 'Proyectos audiovisuales de Santiago Uribe Jímenez',
}

export default function Cortometrajes() {
  const opusMagnumImages = [
    '2c38663e-b2d8-4894-b67a-fa8e768aefb7.jpg',
    '59fe3b40-d716-41da-bd93-d6ae886d673d.jpg',
    '5ae89b49-41b2-415f-a505-9f6b44376d5b.jpg',
    '5ff74811-2ae4-4691-bb4a-d014732814ff.jpg',
    '737fc0f8-789d-4a2f-b1ee-5615494cb666.jpg',
    '831a1cde-5f98-4f52-b0c7-cad5b72d96ed.jpg',
    '8c81cdc2-2ad0-4bec-bec5-f063aae75da9.jpg',
    '92a55fa4-ba3f-4eb4-8d71-0502f71db3ba.jpg',
    '94965377-0c22-433e-b9bf-21612a4c861e.jpg',
    'd97bec98-4b8e-49b0-91d5-93168b474685.jpg',
    'e09af516-b50a-4ec1-be62-9cad3121cf8b.jpg',
    'f7c5384a-c292-461c-a11b-487fe33ac733.jpg',
  ]

  const loInutilImages = [
    'WhatsApp Image 2026-01-21 at 4.14.40 PM (1).jpeg',
    'WhatsApp Image 2026-01-21 at 4.14.40 PM.jpeg',
    'WhatsApp Image 2026-01-21 at 4.14.41 PM (1).jpeg',
    'WhatsApp Image 2026-01-21 at 4.14.41 PM (2).jpeg',
    'WhatsApp Image 2026-01-21 at 4.14.41 PM.jpeg',
    'WhatsApp Image 2026-01-21 at 4.15.07 PM.jpeg',
    'WhatsApp Image 2026-01-21 at 4.15.08 PM.jpeg',
  ]

  return (
    <div className="page-container">
      <header className="mb-16 animate-fade-in">
        <h1 className="section-title">Cortometrajes</h1>
        <p className="text-gothic-textMuted max-w-3xl leading-relaxed">
          Proyectos audiovisuales que exploran narrativas visuales a través del cine.
        </p>
      </header>

      {/* Opus Magnum */}
      <section className="mb-20">
        <div className="max-w-3xl mb-8">
          <h2 className="text-3xl font-semibold text-gothic-accent mb-4">Opus Magnum</h2>
          <p className="text-gothic-textMuted leading-relaxed mb-6">
            Un proyecto audiovisual que explora las profundidades de la narrativa cinematográfica a través de una cuidadosa composición visual y narrativa.
          </p>
          <a 
            href="https://www.youtube.com/watch?v=7YTRFq-uKos" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-gothic inline-block hover-lift"
          >
            ▶ Ver en YouTube
          </a>
        </div>

        <div className="mb-12 animate-fade-in animation-delay-200">
          <div className="card-gothic overflow-hidden max-w-4xl mx-auto">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/7YTRFq-uKos"
                title="Opus Magnum - Cortometraje"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-gothic-text mb-6 animate-fade-in animation-delay-300">Galería de Producción</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {opusMagnumImages.map((image, index) => (
            <div 
              key={image} 
              className="card-gothic group overflow-hidden aspect-video relative animate-fade-in hover-lift"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Image
                src={`/cortometrajes/${image}`}
                alt={`Opus Magnum - Escena ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gothic-darkest opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* Lo Inútil */}
      <section className="border-t border-gothic-mid pt-16">
        <div className="max-w-3xl mb-8">
          <h2 className="text-3xl font-semibold text-gothic-accent mb-4">Lo Inútil</h2>
          <p className="text-gothic-textMuted leading-relaxed mb-6">
            Una exploración cinematográfica sobre lo cotidiano y aquello que parece carecer de propósito.
          </p>
          <a 
            href="https://youtu.be/p-deM_-x0XM" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-gothic inline-block hover-lift"
          >
            ▶ Ver en YouTube
          </a>
        </div>

        <div className="mb-12 animate-fade-in animation-delay-200">
          <div className="card-gothic overflow-hidden max-w-4xl mx-auto">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/p-deM_-x0XM"
                title="Lo Inútil - Cortometraje"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-gothic-text mb-6 animate-fade-in animation-delay-300">Galería de Producción</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loInutilImages.map((image, index) => (
            <div 
              key={image} 
              className="card-gothic group overflow-hidden aspect-video relative animate-fade-in hover-lift"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Image
                src={`/cortometrajes/lo_inutil/${image}`}
                alt={`Lo Inútil - Escena ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gothic-darkest opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

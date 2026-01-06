export const metadata = {
  title: 'Cuentos | Santiago Uribe Jímenez',
  description: 'Narrativas breves de Santiago Uribe Jímenez',
}

export default function Cuentos() {
  const stories = [
    {
      title: 'El Mensaje En La Botella',
      file: 'El Mensaje En La Botella.pdf',
      description: 'Una historia sobre conexiones inesperadas y mensajes que trascienden el tiempo.'
    },
    {
      title: 'Más Bueno Que Un Diablo',
      file: 'Mas Bueno Que Un Diablo 2 (1).pdf',
      description: 'Una exploración de la dualidad humana y las apariencias que engañan.'
    },
    {
      title: 'Número Desconocido',
      file: 'NÚMERO DESCONOCIDO 2 (1).pdf',
      description: 'Un relato sobre comunicaciones misteriosas y encuentros fortuitos.'
    }
  ]

  return (
    <div className="page-container">
      <header className="mb-12 animate-fade-in">
        <h1 className="section-title">Cuentos</h1>
        <p className="text-gothic-textMuted max-w-3xl leading-relaxed">
          Narrativas breves que capturan momentos, emociones y reflexiones sobre la condición humana.
        </p>
      </header>

      <div className="grid gap-8 max-w-4xl">
        {stories.map((story, index) => (
          <article 
            key={story.file} 
            className="card-gothic p-8 animate-slide-up hover-lift"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <h2 className="text-2xl font-bold mb-4 text-gothic-text">
              {story.title}
            </h2>
            <p className="text-gothic-textMuted mb-6 leading-relaxed">
              {story.description}
            </p>
            <div className="flex gap-4">
              <a 
                href={`/cuentos/${story.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gothic"
              >
                Leer PDF
              </a>
              <a 
                href={`/cuentos/${story.file}`}
                download
                className="px-6 py-3 border border-gothic-mid text-gothic-textMuted hover:text-gothic-text hover:border-gothic-accent transition-all duration-300 rounded-sm"
              >
                Descargar
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

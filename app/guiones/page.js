export const metadata = {
  title: 'Guiones | Santiago Uribe Jímenez',
  description: 'Guiones cinematográficos de Santiago Uribe Jímenez',
}

export default function Guiones() {
  const scripts = [
    {
      title: 'Los Tiempos Muertos',
      file: 'Los Tiempos Muertos.pdf',
      description: 'Un guión que explora los momentos de pausa y reflexión en la narrativa cinematográfica.'
    },
    {
      title: 'Opus Magnum',
      file: 'Opus Magnum - enumerada.pdf',
      description: 'El guión completo del cortometraje, una obra maestra en construcción.'
    }
  ]

  return (
    <div className="page-container">
      <header className="mb-12 animate-fade-in">
        <h1 className="section-title">Guiones</h1>
        <p className="text-gothic-textMuted max-w-3xl leading-relaxed">
          Estructuras narrativas cuidadosamente elaboradas para proyectos audiovisuales.
        </p>
      </header>

      <div className="grid gap-8 max-w-4xl">
        {scripts.map((script, index) => (
          <article 
            key={script.file} 
            className="card-gothic p-8 animate-slide-up hover-lift"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <h2 className="text-2xl font-bold mb-4 text-gothic-text">
              {script.title}
            </h2>
            <p className="text-gothic-textMuted mb-6 leading-relaxed">
              {script.description}
            </p>
            <div className="flex gap-4">
              <a 
                href={`/guiones/${script.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gothic"
              >
                Ver guión
              </a>
              <a 
                href={`/guiones/${script.file}`}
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

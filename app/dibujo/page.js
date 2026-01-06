import Image from 'next/image'

export const metadata = {
  title: 'Dibujo | Santiago Uribe Jímenez',
  description: 'Obra gráfica de Santiago Uribe Jímenez',
}

export default function Dibujo() {
  const drawings = [
    '17780d00-ede4-40d1-b85e-94752fa88b40.jpg',
    '30628c96-bb75-4d71-8aee-8ed3497b3e12.jpg',
    '58cbea0e-6c71-485a-8918-9e21a78fdb51.jpg',
    '676199a4-f234-4598-bfb1-c83783052969.jpg',
    '679dc4f3-4450-4e1a-a154-6b5741ea0d63.jpg',
    '94c435ed-cbe6-41f6-972c-305461203c7c.jpg',
    'd6a06e0f-4518-475a-b63d-a89afc520c56.jpg',
    'e50d78fc-c4d6-4611-83ac-4ef659d13aad.jpg',
    'f26da6cb-ee27-4924-97b0-8dba12a10463.jpg',
    'fdcc6af1-54d9-4e07-afcc-e96cc2d62c82.jpg',
  ]

  return (
    <div className="page-container">
      <header className="mb-12 animate-fade-in">
        <h1 className="section-title">Dibujo</h1>
        <p className="text-gothic-textMuted max-w-3xl leading-relaxed">
          Exploración visual a través del trazo. Una colección de trabajos que capturan momentos, emociones y perspectivas.
        </p>
      </header>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {drawings.map((drawing, index) => (
          <div 
            key={drawing} 
            className="card-gothic break-inside-avoid group overflow-hidden animate-fade-in hover-lift"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="relative w-full">
              <Image
                src={`/dibujo/${drawing}`}
                alt={`Dibujo ${index + 1}`}
                width={800}
                height={800}
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

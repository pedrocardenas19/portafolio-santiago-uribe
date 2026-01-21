import Image from 'next/image'

export const metadata = {
  title: 'Sobre Mí | Santiago Uribe Jímenez',
  description: 'Información sobre Santiago Uribe Jímenez',
}

export default function SobreMi() {
  return (
    <div className="page-container">
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title mb-12 animate-fade-in">Sobre Mí</h1>
        
        <div className="grid md:grid-cols-3 gap-12 mb-16 animate-fade-in animation-delay-200">
          <div className="md:col-span-1">
            <div className="card-gothic overflow-hidden aspect-square relative hover-lift">
              <Image
                src="/sobre-mi/foto sobre mi.jpeg"
                alt="Santiago Uribe Jímenez"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gothic-text mb-4">Santiago Uribe Jímenez</h2>
              <p className="text-gothic-textMuted leading-relaxed text-lg">
                Creador audiovisual y literario apasionado por contar historias a través de múltiples medios.
              </p>
            </div>
            
            <div className="border-t border-gothic-mid pt-6">
              <h3 className="text-xl font-semibold text-gothic-accent mb-4">Áreas de Trabajo</h3>
              <ul className="space-y-2 text-gothic-textMuted">
                <li className="flex items-start">
                  <span className="text-gothic-accent mr-2">•</span>
                  <span>Dirección y producción de cortometrajes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gothic-accent mr-2">•</span>
                  <span>Escritura de guiones cinematográficos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gothic-accent mr-2">•</span>
                  <span>Narrativa literaria y cuentos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gothic-accent mr-2">•</span>
                  <span>Dibujo y expresión visual</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="card-gothic p-8 mb-8 animate-fade-in animation-delay-400">
          <h3 className="text-2xl font-bold text-gothic-text mb-6">Mi Trayectoria</h3>
          <div className="space-y-4 text-gothic-textMuted leading-relaxed">
            <p>
              Soy egresado del <span className="text-gothic-text font-medium">Conservatorio de Cine de la Escuela Nacional de Cine (ENACC)</span>, 
              donde me formé con una orientación integral hacia la escritura, la puesta en escena y el pensamiento
              cinematográfico. Mi principal interés es el guion, entendido no solo como estructura narrativa
              sino como un espacio de exploración estética, psicológica y moral; sin embargo, mi ambición
              creativa también se extiende hacia la dirección, como una forma de completar el gesto autoral 
              y materializar en imágenes una visión propia.
            </p>
            <p>
              Durante mi formación tuve la oportunidad de participar en distintas áreas del quehacer
              cinematográfico, así como la preparación de pitch y la realización de la tesis final, que fue 
              un cortometraje que tuve la fortuna de escribir y dirigir. Esta experiencia me llenó de ganas de continuar
              mis estudios y perfeccionar mi escritura en particular.
            </p>
            <p>
              <span className="text-gothic-text font-medium">Además del cine, escribo y leo literatura con igual pasión y disciplina.</span> Encuentro en el relato
              literario el germen de las grandes historias y de la creatividad narrativa. También dibujo, cosa
              que me ayudó mucho durante el proceso de rodaje, y las artes plásticas figuran también como
              una inspiración constante y un gozo personal.
            </p>
            <p>
              Aspiro a formarme en la Fundación Universidad del Cine porque busco un espacio de exigencia
              artística e intelectual que me permita profundizar en el oficio del guion, confrontar mi mirada
              con la de otros creadores y desarrollar una voz narrativa sólida, singular y honesta. Mi interés no
              es solo aprender a escribir mejores historias, sino entender por qué ciertas historias son
              necesarias, cómo se inscriben en una tradición y cómo dialogan con su tiempo. Encuentro
              también en la tradición cinematográfica y literaria argentina una ventana interesante para mirar a
              mi país Colombia con un lente diferente.
            </p>
          </div>
        </div>

        <div className="card-gothic p-8 mb-8 animate-fade-in animation-delay-500">
          <h3 className="text-2xl font-bold text-gothic-text mb-6">Trabajos como Script/Continuista</h3>
          <div className="space-y-6">
            <div className="border-l-2 border-gothic-accent pl-6">
              <h4 className="text-xl font-semibold text-gothic-text mb-2">Antes del Silencio</h4>
              <p className="text-gothic-textMuted mb-2">Cortometraje · Proyecto 48</p>
              <p className="text-sm text-gothic-textMuted mb-3">Script/Continuista · Diciembre 2023</p>
              <a 
                href="https://youtu.be/9VDZm9zJfd4?si=8f35u-6O-q1S1Epd" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gothic-accent hover:text-gothic-text transition-colors text-sm"
              >
                ▶ Ver en YouTube
              </a>
            </div>

            <div className="border-l-2 border-gothic-accent pl-6">
              <h4 className="text-xl font-semibold text-gothic-text mb-2">Buena Señal</h4>
              <p className="text-gothic-textMuted mb-2">Cortometraje · SmartFilms</p>
              <p className="text-sm text-gothic-textMuted">Script/Continuista · Julio 2024</p>
            </div>

            <div className="border-l-2 border-gothic-accent pl-6">
              <h4 className="text-xl font-semibold text-gothic-text mb-2">El Color de las Sombras</h4>
              <p className="text-gothic-textMuted mb-2">Teaser · Bogoshorts (Convocatoria In Vitro)</p>
              <p className="text-sm text-gothic-textMuted">Script/Continuista · Julio 2024</p>
            </div>
          </div>
        </div>

        <div className="card-gothic p-8 mb-8 animate-fade-in animation-delay-600">
          <h3 className="text-2xl font-bold text-gothic-text mb-6">Información de Contacto</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="text-gothic-accent text-xl">✉️</div>
              <div>
                <div className="text-sm text-gothic-textMuted mb-1">Email</div>
                <a href="mailto:uribes332@gmail.com" className="link-gothic text-lg">
                  uribes332@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-gothic-accent text-xl">📱</div>
              <div>
                <div className="text-sm text-gothic-textMuted mb-1">Teléfono</div>
                <a href="tel:+573104584439" className="link-gothic text-lg">
                  +57 310 458 4439
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-fade-in animation-delay-800">
          <a 
            href="/sobre-mi/Hoja de vida - Santiago Uribe Jiménez .pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gothic inline-block hover-lift"
          >
            Descargar Hoja de Vida (CV)
          </a>
        </div>
      </div>
    </div>
  )
}

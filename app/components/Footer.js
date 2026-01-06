export default function Footer() {
  return (
    <footer className="bg-gothic-darker border-t border-gothic-mid mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gothic-textMuted text-sm">
            © {new Date().getFullYear()} Santiago Uribe Jímenez. Todos los derechos reservados.
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="mailto:uribes332@gmail.com" 
              className="text-gothic-textMuted hover:text-gothic-accent transition-colors text-sm"
            >
              uribes332@gmail.com
            </a>
            <a 
              href="tel:+573104584439" 
              className="text-gothic-textMuted hover:text-gothic-accent transition-colors text-sm"
            >
              +57 310 458 4439
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

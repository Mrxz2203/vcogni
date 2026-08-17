import { useNavigate } from 'react-router-dom'
import analisis from '../../assets/analisis.png'
import cogni from '../../assets/cogni.png'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#9FE1CB' }}>

      {/* NAVBAR fijo */}
     <nav
  className="fixed top-0 left-0 w-full flex items-center justify-between px-12 py-2 z-50"
  style={{ backgroundColor: '#1F252E', animation: 'fadeInDown 0.6s ease-out both' }}
>
  {/* Logo más chico */}
  <img src={cogni} alt="Logo Cogni" className="w-16 h-16 object-contain" />

        {/* Botones */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/registro')}
            className="px-6 py-2 rounded-full text-sm font-medium transition hover:opacity-80"
            style={{ backgroundColor: '#C5C5C5', color: '#1F252E' }}
          >
            Registrarse
          </button>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 rounded-full text-sm font-medium transition hover:opacity-80"
            style={{ backgroundColor: '#9FE1CB', color: '#1F252E' }}
          >
            Iniciar Sesión
          </button>
        </div>
      </nav>

      {/* HERO centrado */}
      <main className="flex flex-1 items-center justify-between px-12 pt-24 gap-12">

        {/* Texto principal */}
        <div
          className="flex-1 max-w-lg"
          style={{ animation: 'fadeInLeft 0.7s ease-out 0.2s both' }}
        >
          <h1 className="text-5xl font-bold leading-tight mb-6 text-[#1F252E]">
            Identifica el <span className="text-[#1F252E]">estilo cognitivo</span> de tus estudiantes en tiempo real
          </h1>
          <p className="text-base mb-10 leading-relaxed text-[#1F252E] opacity-80">
            V-COGNI analiza el comportamiento visual mediante webcam estándar
            para clasificar perfiles cognitivos de forma objetiva, no invasiva
            y con más del 82% de exactitud.
          </p>
        </div>

        {/* Ilustración derecha */}
        <div
          className="flex-1 flex justify-center"
          style={{ animation: 'fadeInRight 0.7s ease-out 0.4s both' }}
        >
          <img src={analisis} alt="Ilustración estudiante" className="max-w-md w-full object-contain" />
        </div>
      </main>

      {/* FOOTER */}
      <footer
        className="mt-auto text-center py-6 text-sm"
        style={{ backgroundColor: '#1F252E', color: '#FFFFFF', animation: 'fadeIn 0.8s ease-out 0.6s both' }}
      >
        Copyright © 2026 · Todos los derechos reservados a V-COGNI
      </footer>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
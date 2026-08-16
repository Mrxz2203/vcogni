import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EstudianteLayout from '../../components/EstudianteLayout'
import { useAuth } from '../../context/AuthContext'
import { historialLocal } from '../../services/localResultados'

export default function HistorialPage() {
  const navigate = useNavigate()
  const { usuario } = useAuth()
  const [filtro, setFiltro] = useState('todos')
  const [seleccionado, setSeleccionado] = useState(null)

  // Más reciente primero
  const historialCompleto = usuario?.id
    ? [...historialLocal(usuario.id)].reverse()
    : []

  const datos = filtro === 'todos'
    ? historialCompleto
    : historialCompleto.filter(h => h.perfil.toLowerCase() === filtro)

  const totalPruebas = historialCompleto.length
  const visuales = historialCompleto.filter(h => h.perfil === 'Visual').length
  const confPromedio = totalPruebas > 0
    ? Math.round(historialCompleto.reduce((a, b) => a + b.confianza, 0) / totalPruebas)
    : 0
  const ultima = historialCompleto[0]

  if (totalPruebas === 0) {
    return (
      <EstudianteLayout>
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <p className="text-sm" style={{ color: '#1F252E' }}>
            Aún no has realizado ninguna prueba biométrica.
          </p>
          <button
            onClick={() => navigate('/estudiante/prueba')}
            className="px-6 py-2.5 rounded-full text-sm font-semibold"
            style={{ backgroundColor: '#1F252E', color: '#9FE1CB' }}
          >
            Realizar mi primera prueba
          </button>
        </div>
      </EstudianteLayout>
    )
  }

  return (
    <EstudianteLayout>
      <div className="flex flex-col gap-5">

        {/* STATS */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'TOTAL DE PRUEBAS', valor: totalPruebas, sub: 'Realizadas' },
            { label: 'PERFIL DOMINANTE', valor: 'Visual', sub: `En ${visuales} de ${totalPruebas} pruebas` },
            { label: 'CONFIANZA PROMEDIO', valor: `${confPromedio}%`, sub: 'Modelo CNN + XGBoost' },
            { 
              label: 'ÚLTIMA PRUEBA', 
              valor: new Date(ultima.fecha).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' }), 
              sub: `Perfil ${ultima.perfil} · ${ultima.porcentaje}%` 
            },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-4"
              style={{ backgroundColor: '#1F252E' }}>
              <p className="text-xs mb-2" style={{ color: 'rgba(159,225,203,0.5)' }}>{s.label}</p>
              <p className="text-xl font-bold" style={{ color: '#9FE1CB' }}>{s.valor}</p>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* FILTROS */}
        <div className="flex items-center gap-3">
          <span className="text-sm" style={{ color: '#1F252E' }}>Filtrar por perfil:</span>
          {['todos', 'visual', 'verbal'].map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className="px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all"
              style={{
                backgroundColor: filtro === f ? '#1F252E' : 'rgba(31,37,46,0.1)',
                color: filtro === f ? '#9FE1CB' : '#1F252E'
              }}
            >
              {f === 'todos' ? 'Todas' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* TABLA */}
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#1F252E' }}>

          {/* Cabecera */}
          <div className="grid grid-cols-7 gap-2 px-5 py-3"
            style={{ backgroundColor: 'rgba(159,225,203,0.08)' }}>
            {['#', 'FECHA Y HORA', 'PERFIL', 'RESULTADO', 'CONFIANZA', 'DURACIÓN', ''].map((h) => (
              <p key={h} className="text-xs font-medium"
                style={{ color: 'rgba(159,225,203,0.5)' }}>{h}</p>
            ))}
          </div>

          {/* Filas */}
          {datos.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSeleccionado(item)}
              className="grid grid-cols-7 gap-2 px-5 py-3 cursor-pointer transition-all items-center"
              style={{
                borderTop: '0.5px solid rgba(159,225,203,0.08)',
                backgroundColor: seleccionado?.id === item.id
                  ? 'rgba(159,225,203,0.08)'
                  : 'transparent'
              }}
            >
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{idx + 1}</p>
              <div>
                <p className="text-xs font-medium" style={{ color: '#FFFFFF' }}>
                  {new Date(item.fecha).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {new Date(item.fecha).toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' })}
                </p>
              </div>
              <span
                className="text-xs font-medium px-3 py-1 rounded-full w-fit"
                style={{
                  backgroundColor: item.perfil === 'Visual'
                    ? 'rgba(159,225,203,0.15)'
                    : 'rgba(83,74,183,0.2)',
                  color: item.perfil === 'Visual' ? '#9FE1CB' : '#a89ff5'
                }}
              >
                {item.perfil}
              </span>
              <p className="text-sm font-bold"
                style={{ color: item.perfil === 'Visual' ? '#9FE1CB' : '#a89ff5' }}>
                {item.porcentaje}%
              </p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.confianza}%</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.duracion} min</p>
              <button
                onClick={(e) => { e.stopPropagation(); setSeleccionado(item) }}
                className="text-xs px-3 py-1 rounded-full border w-fit transition hover:opacity-80"
                style={{ borderColor: '#9FE1CB', color: '#9FE1CB' }}
              >
                Ver
              </button>
            </div>
          ))}
        </div>

        {/* BOTÓN NUEVA PRUEBA */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate('/estudiante/prueba')}
            className="px-6 py-2.5 rounded-full text-sm font-semibold transition hover:opacity-90"
            style={{ backgroundColor: '#1F252E', color: '#9FE1CB' }}
          >
            + Nueva prueba
          </button>
        </div>

      </div>

      {/* MODAL DETALLE */}
      {seleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          onClick={() => setSeleccionado(null)}>
          <div
            className="rounded-2xl overflow-hidden w-full max-w-md mx-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header modal */}
            <div className="p-5" style={{ backgroundColor: '#085041' }}>
              <p className="text-xs mb-1" style={{ color: 'rgba(159,225,203,0.6)' }}>
                PRUEBA BIOMÉTRICA
              </p>
              <h3 className="text-lg font-bold" style={{ color: '#FFFFFF' }}>
                Perfil {seleccionado.perfil} · {seleccionado.porcentaje}%
              </h3>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {new Date(seleccionado.fecha).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })} · {new Date(seleccionado.fecha).toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' })} · Confianza {seleccionado.confianza}%
              </p>
              <div className="flex items-center gap-2 mt-2 w-fit px-2 py-1 rounded"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#9FE1CB' }} />
                <span className="text-xs" style={{ color: '#9FE1CB' }}>WebGazer.js</span>
              </div>
            </div>

            {/* Body modal */}
            <div className="p-5 flex flex-col gap-4" style={{ backgroundColor: '#1F252E' }}>
              <p className="text-xs" style={{ color: 'rgba(159,225,203,0.5)' }}>MÉTRICAS DE GAZE</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Fijaciones totales', valor: seleccionado.fijaciones },
                  { label: 'Duración fijación', valor: `${seleccionado.duracionMedia} ms` },
                  { label: 'Sacadas totales', valor: seleccionado.sacadas },
                  { label: 'Duración sesión', valor: `${seleccionado.duracion} min` },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl p-3"
                    style={{ backgroundColor: 'rgba(159,225,203,0.06)' }}>
                    <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{m.label}</p>
                    <p className="text-base font-semibold" style={{ color: '#9FE1CB' }}>{m.valor}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl p-3" style={{ backgroundColor: 'rgba(159,225,203,0.08)' }}>
                <p className="text-xs leading-relaxed" style={{ color: '#9FE1CB' }}>
                  {seleccionado.perfil === 'Visual'
                    ? 'Perfil Visual confirmado. Tus fijaciones largas indican procesamiento visual activo.'
                    : 'Perfil Verbal confirmado. Tu patrón de gaze indica procesamiento textual predominante.'}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSeleccionado(null)}
                  className="flex-1 py-2.5 rounded-xl text-sm border transition hover:opacity-80"
                  style={{ borderColor: 'rgba(159,225,203,0.3)', color: 'rgba(255,255,255,0.6)' }}
                >
                  Cerrar
                </button>
                <button
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: '#9FE1CB', color: '#1F252E' }}
                >
                  Ver resultado completo →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </EstudianteLayout>
  )
}

const generarConfianza = () => {
  return Math.floor(Math.random() * 26) + 65 // entre 65% y 90%
}

export const iniciarSesionLocal = (user_id) => {
  const sesion = {
    sesion_id: Date.now(),
    user_id,
    fecha_inicio: new Date().toISOString()
  }
  return sesion
}

export const finalizarSesionLocal = (user_id, perfil, porcentaje, metricas) => {
  const confianza = generarConfianza()

  const resultado = {
    id: Date.now(),
    user_id,
    perfil,
    porcentaje,
    confianza,
    fijaciones: metricas?.fijaciones ?? 0,
    sacadas: metricas?.sacadas ?? 0,
    duracionMedia: metricas?.duracionMedia ?? 0,
    duracion: metricas?.duracion ?? '0:00',
    fecha: new Date().toISOString()
  }

  const historial = JSON.parse(localStorage.getItem('historial_resultados') || '[]')
  historial.push(resultado)
  localStorage.setItem('historial_resultados', JSON.stringify(historial))

  return resultado
}

export const ultimoResultadoLocal = (user_id) => {
  const historial = JSON.parse(localStorage.getItem('historial_resultados') || '[]')
  const delUsuario = historial.filter(r => r.user_id === user_id)
  return delUsuario[delUsuario.length - 1] || null
}

export const historialLocal = (user_id) => {
  const historial = JSON.parse(localStorage.getItem('historial_resultados') || '[]')
  return historial.filter(r => r.user_id === user_id)
}

export const perfilLocal = (user_id) => {
  const usuarios = JSON.parse(localStorage.getItem('usuarios_registrados') || '[]')
  const usuario = usuarios.find(u => u.id === user_id)
  return usuario || null
}

export const actualizarPerfilLocal = (user_id, nombre, carrera) => {
  const usuarios = JSON.parse(localStorage.getItem('usuarios_registrados') || '[]')
  const index = usuarios.findIndex(u => u.id === user_id)
  if (index !== -1) {
    usuarios[index].nombre = nombre
    usuarios[index].carrera = carrera
    localStorage.setItem('usuarios_registrados', JSON.stringify(usuarios))
  }
  return usuarios[index]
}
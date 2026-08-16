export const registroLocal = (form) => {
  const usuarios = JSON.parse(localStorage.getItem('usuarios_registrados') || '[]')

  const yaExiste = usuarios.some(u => u.codigo === form.codigo)
  if (yaExiste) throw new Error('Ese código institucional ya está registrado')

  const nuevoUsuario = {
    id: Date.now(),
    nombre: form.nombre,
    codigo: form.codigo,
    contrasena: form.contrasena,
    rol: form.rol || 'estudiante',
    carrera: form.carrera || ''
  }

  usuarios.push(nuevoUsuario)
  localStorage.setItem('usuarios_registrados', JSON.stringify(usuarios))
  return nuevoUsuario
}

export const loginLocal = (codigo, password) => {
  const usuarios = JSON.parse(localStorage.getItem('usuarios_registrados') || '[]')
  const usuario = usuarios.find(u => u.codigo === codigo && u.contrasena === password)

  if (!usuario) throw new Error('Código o contraseña incorrectos')

  return {
    user_id: usuario.id,
    nombre: usuario.nombre,
    rol: usuario.rol,
    access_token: `local-${usuario.id}` // token simulado, sin JWT real
  }
}
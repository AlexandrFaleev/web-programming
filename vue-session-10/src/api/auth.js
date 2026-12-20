import { api } from './client'

// Только для учебного JSON Server.
export async function findUser(username, password) {
  const { data } = await api.get('/users', { params: { username, password } })
  if (!Array.isArray(data)) throw new TypeError('Invalid user list')
  return data[0] ?? null
}

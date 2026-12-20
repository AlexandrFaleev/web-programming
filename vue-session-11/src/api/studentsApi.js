import { api } from './client'

export async function getStudents() {
  const { data } = await api.get('/students')
  if (!Array.isArray(data)) throw new TypeError('Invalid student list')
  return data
}

export async function createStudent(student) {
  const { data } = await api.post('/students', student)
  return data
}

export async function patchStudent(id, changes) {
  const { data } = await api.patch('/students/' + id, changes)
  return data
}

export async function deleteStudent(id) {
  await api.delete('/students/' + id)
}

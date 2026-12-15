import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000
})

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

export function errorMessage(error) {
  if (error.response) return 'Ошибка сервера HTTP ' + error.response.status
  if (error.code === 'ECONNABORTED')
    return 'Сервер не ответил за 5 секунд. Повторите запрос.'
  return 'Не удалось получить ответ от API. Проверьте, запущен ли JSON Server на порту 3000.'
}

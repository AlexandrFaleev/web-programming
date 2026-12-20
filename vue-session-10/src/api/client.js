import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000
})
export function errorMessage(error) {
  if (error.response) return 'Ошибка сервера HTTP ' + error.response.status
  if (error.code === 'ECONNABORTED')
    return 'Сервер не ответил за 5 секунд. Повторите запрос.'
  return 'Не удалось получить ответ от API. Проверьте, запущен ли JSON Server на порту 3000.'
}

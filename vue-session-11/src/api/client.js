import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.API_URL,
  timeout: 5000
})
export function errorMessage(error) {
  if (error.response) return 'Ошибка сервера HTTP ' + error.response.status
  if (error.code === 'ECONNABORTED')
    return 'Сервер не ответил за 5 секунд. Повторите запрос.'
  return 'Не удалось получить ответ от API. Проверьте адрес API и доступность JSON Server.'
}

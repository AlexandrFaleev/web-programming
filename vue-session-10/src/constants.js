export const PASS_GRADE = 60
export function validGrade(value) {
  return (
    value != null &&
    String(value).trim() !== '' &&
    Number(value) >= 0 &&
    Number(value) <= 100
  )
}

export const groups = ['В-11', 'В-12', 'МИСТ-25-3-1', 'ИВТ-101']
export const statuses = {
  active: 'Учится',
  leave: 'Академический отпуск',
  expelled: 'Отчислен'
}

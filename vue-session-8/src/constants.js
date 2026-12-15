export const PASS_GRADE = 60
export function validGrade(value) {
  return (
    value != null &&
    String(value).trim() !== '' &&
    Number(value) >= 0 &&
    Number(value) <= 100
  )
}

import { GB, ES, SA, FR, DE, TR, IT, RU } from 'country-flag-icons/react/3x2'

const flags: Record<string, any> = { english: GB, spanish: ES, arabic: SA, french: FR, german: DE, turkish: TR, italian: IT, russian: RU }

export default function Flag({ courseId, size = 'md' }: { courseId: string; size?: 'sm' | 'md' | 'lg' }) {
  const Shape = flags[courseId]
  if (!Shape) return null
  return <span className={`flag-icon flag-${size}`} aria-hidden="true"><Shape /></span>
}

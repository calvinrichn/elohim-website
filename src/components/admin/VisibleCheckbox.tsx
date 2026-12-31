import { forwardRef, type InputHTMLAttributes } from 'react'

export const VisibleCheckbox = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label: string; hint: string }>(
  function VisibleCheckbox({ label, hint, ...props }, ref) {
    return (
      <label className="flex min-h-11 cursor-pointer items-start gap-3">
        <input ref={ref} type="checkbox" className="mt-1 h-5 w-5 accent-primary" {...props} />
        <span><span className="block font-medium">{label}</span><span className="block text-sm text-gray-600">{hint}</span></span>
      </label>
    )
  }
)

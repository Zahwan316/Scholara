import { createContext, useContext, useId, type ReactNode } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

const FieldContext = createContext<string | undefined>(undefined)

export function Field({
  label,
  htmlFor,
  hint,
  required,
  children,
  className,
}: {
  label: string
  htmlFor?: string
  hint?: string
  required?: boolean
  children: ReactNode
  className?: string
}) {
  const generatedId = useId()
  const fieldId = htmlFor ?? generatedId
  return (
    <FieldContext.Provider value={fieldId}>
      <div className={cn('space-y-1.5', className)}>
        <Label htmlFor={fieldId} className="text-[11.5px] font-semibold text-[#374151]">
          {label}
          {required ? <span className="ml-0.5 text-[#DC2626]">*</span> : null}
        </Label>
        {children}
        {hint ? <p className="text-[10.5px] leading-relaxed text-[#9CA3AF]">{hint}</p> : null}
      </div>
    </FieldContext.Provider>
  )
}

export function TextInput({ id, ...props }: React.ComponentProps<typeof Input>) {
  const fieldId = useContext(FieldContext)
  return (
    <Input
      {...props}
      id={id ?? fieldId}
      className={cn(
        'h-9 rounded-xl border-[#E2E4EC] bg-white text-[12.5px] placeholder:text-[#B0B6C3] focus-visible:ring-[#7C6FF6]/30',
        props.className,
      )}
    />
  )
}

export function TextArea({ id, ...props }: React.ComponentProps<typeof Textarea>) {
  const fieldId = useContext(FieldContext)
  return (
    <Textarea
      {...props}
      id={id ?? fieldId}
      className={cn(
        'min-h-20 rounded-xl border-[#E2E4EC] bg-white text-[12.5px] placeholder:text-[#B0B6C3] focus-visible:ring-[#7C6FF6]/30',
        props.className,
      )}
    />
  )
}

export function SelectInput({
  id,
  value,
  onValueChange,
  placeholder,
  options,
  disabled,
}: {
  id?: string
  value: string | undefined
  onValueChange: (value: string) => void
  placeholder?: string
  options: Array<{ value: string; label: string }>
  disabled?: boolean
}) {
  const fieldId = useContext(FieldContext)
  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger
        id={id ?? fieldId}
        className="h-9 w-full rounded-xl border-[#E2E4EC] bg-white text-[12.5px]"
      >
        <SelectValue placeholder={placeholder ?? 'Pilih'} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function FormGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-3.5 sm:grid-cols-2">{children}</div>
}

export function FormActions({ children }: { children: ReactNode }) {
  return <div className="mt-5 flex flex-wrap items-center justify-end gap-2">{children}</div>
}

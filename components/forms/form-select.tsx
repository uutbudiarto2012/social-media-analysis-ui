'use client'

import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
} from 'react-hook-form'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Icon } from '../icon'

type Option = {
  label: string
  value: string
  icon?: string
}

type FormSelectProps<
  TFieldValues extends FieldValues
> = {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  description?: string
  placeholder?: string
  options: Option[]
  disabled?: boolean
  onChangeValue?: (value: string | null) => void
}

export function FormSelect<
  TFieldValues extends FieldValues
>({
  control,
  name,
  label,
  description,
  placeholder,
  options,
  disabled,
  onChangeValue,
}: FormSelectProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        // 1. Cari option yang terpilih dari data options
        const selectedOption = options.find((opt) => opt.value === field.value)

        return (
          <Field
            orientation="responsive"
            data-invalid={fieldState.invalid}
          >
            <FieldContent>
              {label && (
                <FieldLabel>
                  {label}
                </FieldLabel>
              )}

              {description && (
                <FieldDescription>
                  {description}
                </FieldDescription>
              )}
            </FieldContent>
            <Select
              disabled={disabled}
              value={field.value ?? ''}
              onValueChange={(val) => {
                field.onChange(val)
                onChangeValue?.(val)
              }}
            >
              <SelectTrigger aria-invalid={fieldState.invalid}>
                <SelectValue placeholder={placeholder}>
                  {/* 2. Paksa SelectValue menampilkan LABEL, bukan ID/Value */}
                  {selectedOption ? selectedOption.label : placeholder}
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  {label && <SelectLabel>{label}</SelectLabel>}
                  {options.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                    >
                      <div className='flex items-center gap-2'>
                        {option?.icon && (
                          <Icon icon={option.icon} />
                        )}
                        {option.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectGroup>
                
              </SelectContent>
            </Select>
            {fieldState.invalid && fieldState.error && (
              <FieldError className='text-xs' errors={[fieldState.error]} />
            )}
          </Field>
        )
      }}
    />
  )
}
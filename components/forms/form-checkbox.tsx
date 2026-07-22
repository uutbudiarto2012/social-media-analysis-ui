'use client'

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from 'react-hook-form'

import {
  Field,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'

import { Checkbox } from '@/components/ui/checkbox'

type FormCheckboxProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label: string
  description?: string
  disabled?: boolean
}

export function FormCheckbox<T extends FieldValues>({
  control,
  name,
  label,
  description,
  disabled,
}: FormCheckboxProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          orientation="horizontal"
          data-invalid={fieldState.invalid}
          className="items-center justify-between rounded-lg border p-3"
        >
          <div className="space-y-1">
            <FieldLabel htmlFor={name}>
              {label}
            </FieldLabel>

            {description && (
              <p className="text-sm text-muted-foreground">
                {description}
              </p>
            )}

            {fieldState.error && (
              <FieldError errors={[fieldState.error]} />
            )}
          </div>

          <Checkbox
            id={name}
            checked={field.value}
            disabled={disabled}
            onCheckedChange={(checked) =>
              field.onChange(checked === true)
            }
          />
        </Field>
      )}
    />
  )
}
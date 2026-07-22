'use client'

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from 'react-hook-form'

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'

import { Switch } from '@/components/ui/switch'

type FormSwitchProps<T extends FieldValues> = {
  control: Control<T>
  name: Path<T>
  label: string
  description?: string
  disabled?: boolean
}

export function FormSwitch<T extends FieldValues>({
  control,
  name,
  label,
  description,
  disabled,
}: FormSwitchProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field
          orientation="horizontal"
          data-invalid={fieldState.invalid}
          className="items-center justify-between rounded-lg border p-4"
        >
          <div className="space-y-1">
            <FieldLabel htmlFor={name}>
              {label}
            </FieldLabel>

            {description && (
              <FieldDescription className='text-xs font-medium'>
                {description}
              </FieldDescription>
            )}

            {fieldState.error && (
              <FieldError errors={[fieldState.error]} />
            )}
          </div>

          <Switch
            id={name}
            checked={field.value}
            disabled={disabled}
            onCheckedChange={field.onChange}
          />
        </Field>
      )}
    />
  )
}
'use client'

import { useState } from 'react'
import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
  PathValue,
} from 'react-hook-form'
import Select from 'react-select'
import CreatableSelect from 'react-select/creatable'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Icon } from '../icon'

export type Option = {
  label: string
  value: string
  icon?: string
}

type FormCreatableSelectProps<
  TFieldValues extends FieldValues
> = {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  description?: string
  placeholder?: string
  options: Option[]
  disabled?: boolean
  isCreatable?: boolean
  isMulti?: boolean
  isClearable?: boolean
  onChangeValue?: (value: any) => void
  onCreateOption?: (inputValue: string) => void
}

export function FormReactSelect<
  TFieldValues extends FieldValues
>({
  control,
  name,
  label,
  description,
  placeholder = 'Select...',
  options: initialOptions = [],
  disabled = false,
  isCreatable = false,
  isClearable = true,
  isMulti = false,
  onChangeValue,
  onCreateOption,
}: FormCreatableSelectProps<TFieldValues>) {
  const [createdOptions, setCreatedOptions] = useState<Option[]>([])
  const options = [...initialOptions, ...createdOptions]
  const SelectComponent = isCreatable ? CreatableSelect : Select

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const getSelectedValue = () => {
          if (field.value === undefined || field.value === null || field.value === '') {
            return isMulti ? [] : null
          }

          if (isMulti) {
            const valuesArray: string[] = Array.isArray(field.value) ? field.value : []
            return valuesArray
              .map((val) => {
                const found = options.find((opt) => opt.value === val)
                if (found) return found

                return isCreatable ? { label: val, value: val } : null
              })
              .filter(Boolean) as Option[]
          } else {
            const found = options.find((opt) => opt.value === field.value)
            if (found) return found
            // HANYA buat opsi baru jika isCreatable = true
            return isCreatable ? { label: field.value, value: field.value } : null
          }
        }

        const handleChange = (newValue: any) => {
          let rhfValue: any = null

          if (isMulti) {
            const selectedArray = (newValue as Option[]) || []
            rhfValue = selectedArray.map((item) => item.value)
          } else {
            const selectedItem = newValue as Option | null
            rhfValue = selectedItem ? selectedItem.value : null
          }

          field.onChange(rhfValue as PathValue<TFieldValues, FieldPath<TFieldValues>>)
          onChangeValue?.(rhfValue)
        }

        const handleCreateOption = (inputValue: string) => {
          const formattedValue = inputValue.toLowerCase().replace(/\s+/g, '-')
          const newOption: Option = {
            label: inputValue,
            value: formattedValue,
          }

          setCreatedOptions((prev) => [...prev, newOption])

          if (isMulti) {
            const currentValues = Array.isArray(field.value) ? field.value : []
            const updated = [...currentValues, newOption.value]
            field.onChange(updated as PathValue<TFieldValues, FieldPath<TFieldValues>>)
            onChangeValue?.(updated)
          } else {
            field.onChange(newOption.value as PathValue<TFieldValues, FieldPath<TFieldValues>>)
            onChangeValue?.(newOption.value)
          }
          onCreateOption?.(inputValue)
        }

        return (
          <Field
            orientation="responsive"
            data-invalid={fieldState.invalid}
          >
            <FieldContent>
              {label && <FieldLabel>{label}</FieldLabel>}
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
            </FieldContent>

            <SelectComponent<Option, boolean>
              isClearable={isClearable}
              isDisabled={disabled}
              isMulti={isMulti}
              unstyled
              instanceId={name}
              options={options}
              value={getSelectedValue()}
              placeholder={placeholder}
              onChange={handleChange}
              noOptionsMessage={() => 'Search or select options'}
              {...(isCreatable
                ? {
                  onCreateOption: handleCreateOption,
                  formatCreateLabel: (inputValue: string) => `Search "${inputValue}"`,
                }
                : {
                  isValidNewOption: () => false,
                })}
              formatOptionLabel={(option: Option) => (
                <div className="flex items-center gap-2">
                  {option.icon && <Icon icon={option.icon} />}
                  <span>{option.label}</span>
                </div>
              )}
              classNames={{
                control: ({ isFocused }) =>
                  `flex min-h-[40px] w-full rounded-full border bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${fieldState.invalid
                    ? 'border-destructive'
                    : isFocused
                      ? 'border-ring ring-1 ring-ring'
                      : 'border-input'
                  }`,
                input: () => 'text-foreground text-sm',
                placeholder: () => 'text-muted-foreground text-sm',
                menu: () =>
                  'mt-2 rounded-md border bg-popover text-popover-foreground shadow-md z-50 overflow-hidden',
                menuList: () => 'p-1 text-sm',
                option: ({ isFocused, isSelected }) =>
                  `relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors ${isSelected
                    ? 'bg-primary text-primary-foreground font-medium'
                    : isFocused
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground'
                  }`,
                multiValue: () =>
                  'bg-secondary text-secondary-foreground rounded-sm mr-1.5 px-2 py-0.5 text-xs flex items-center gap-1 font-medium',
                multiValueRemove: () =>
                  'hover:bg-destructive hover:text-destructive-foreground rounded-sm p-0.5 transition-colors cursor-pointer',
                noOptionsMessage: () =>
                  'text-muted-foreground p-2 text-sm text-center',
              }}
            />
            {fieldState.invalid && fieldState.error && (
              <FieldError className="text-xs" errors={[fieldState.error]} />
            )}
          </Field>
        )
      }}
    />
  )
}
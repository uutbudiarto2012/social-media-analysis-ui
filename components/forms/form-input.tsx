import { Control, Controller, FieldValues, Path } from "react-hook-form";

import {
  Field,
  FieldError,
  FieldLabel
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputHTMLAttributes } from "react";
import { Textarea } from "../ui/textarea";

type FormInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  isLongText?: boolean;
  allowDecimal?: boolean;
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name" | "value" | "defaultValue"
>;
// type FormInputProps<T extends FieldValues> = {
//   control: Control<T>
//   name: Path<T>
//   label: string
//   placeholder?: string
//   type?: string
//   autoComplete?: string
//   isLongText?: boolean
//   allowDecimal?: boolean
//   disabled?: boolean
//   readOnly?: boolean
// }

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  isLongText,
  allowDecimal,
  ...props
}: FormInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          {
            isLongText ? (
              <Textarea
                {...field}
                placeholder={props.placeholder}
                readOnly={props.readOnly}
                disabled={props.disabled}
                value={field.value ?? ""}
                id={name}
                aria-invalid={fieldState.invalid}
                rows={4}
              />
            ) : (
              <Input
                {...field}
                {...props}
                onKeyDown={(e) => {
                  if (
                    props.type === "number" &&
                    !allowDecimal &&
                    (e.key === "." || e.key === ",")
                  ) {
                    e.preventDefault();
                  }
                  props.onKeyDown?.(e);
                }}
                value={field.value ?? ""}
                id={name}
                aria-invalid={fieldState.invalid}
              />
            )
          }


          {fieldState.error && (
            <FieldError errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  )
}
'use client'
import { FormSelect } from "@/components/forms/form-select"
import { Button } from "@/components/ui/button"
import { categories, Category } from "@/data/category"
import { sources } from "@/data/source"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import ResultSearchCandidate from "./result-search-candidate"

const formSearcSchema = z.object({
  source: z.string().min(1, { message: 'Please select source' }),
  category: z.string().min(1, { message: 'Please select category' }),
  subcategory: z.string().min(1, { message: 'Please select focus to optimaze result' }),
})

export default function FormSearchCandidate() {
  const [haveResult, setHaveResult] = useState<boolean>(false)
  const [categorySelected, setCategorySelected] = useState<Category>()
  const form = useForm<z.input<typeof formSearcSchema>>({
    resolver: zodResolver(formSearcSchema as any),
    defaultValues: {
      source: "",
      category: "",
      subcategory: "",
    },
  })

  function handleChangeCategory(categoryId: string | null) {
    const focus = [...categories].find(i => i.id === categoryId)
    setCategorySelected(focus);
  }

  async function onSubmit(values: z.infer<typeof formSearcSchema>) {
    setHaveResult(false)
    toast.promise(() =>
      new Promise((resolve) =>
        setTimeout(() => resolve({ name: "Event" }), 2000)
      ),
      {
        loading: "Collecting Source...",
        success: () => {
          setHaveResult(true)
          return {
            message: 'Success',
            description: `Result form ${values.category} collected`,
          }
        },
        error: "Error",
      }
    )
  }

  return (
    <div className="space-y-4">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid md:grid-cols-3 gap-4">
          <FormSelect
            label="Source"
            control={form.control}
            name="source"
            placeholder="select source"
            options={sources.map(item => {
              return {
                value: item.name,
                label: item.label,
                icon: item.icon
              }
            })}
          />
          <FormSelect
            label="Category"
            control={form.control}
            name="category"
            placeholder="select category"
            options={categories.map(item => {
              return {
                value: item.id,
                label: item.label,
                icon: item.icon
              }
            })}
            onChangeValue={(val) => {
              handleChangeCategory(val)
            }}
          />
          <FormSelect
            label="Focus"
            control={form.control}
            name="subcategory"
            placeholder="select focus"
            options={categorySelected?.subcategories.map(item => {
              return {
                value: item.id,
                label: item.label
              }
            }) || []}
          />
        </div>
        <div className="flex justify-end mt-4">
          <Button type="submit">Find Result</Button>
        </div>
      </form>
      {haveResult && categorySelected && (
        <ResultSearchCandidate
          platform={form.getValues('source')}
          category={form.getValues('category')}
          focus={form.getValues('subcategory')}
        />
      )}
    </div>
  )
}

'use client'
import { FormReactSelect } from '@/components/forms/form-react-select'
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
  subcategory: z.string().optional().nullable(),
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
    console.log({ values })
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
      <form
        className='flex flex-col md:flex-row md:items-end gap-3'
        onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid md:grid-cols-3 gap-4 flex-1">
          <FormReactSelect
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
            isCreatable={false}
          />
          <FormReactSelect
            control={form.control}
            name="category"
            label="Kategori"
            placeholder="category..."
            options={categories.map(item => {
              return {
                label: item.label,
                value: item.id,
                icon: item.icon,
              }
            })}
            onChangeValue={(newVal) => {
              handleChangeCategory(newVal)
            }}
            isCreatable={true}
          />
          <FormReactSelect
            isCreatable={true}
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
        <div className="flex justify-end mt-4 md:w-32 shrink-0">
          <Button className={'w-full'} variant={'primary'} type="submit">Find Result</Button>
        </div>
      </form>
      {haveResult && (
        <ResultSearchCandidate />
      )}
    </div>
  )
}

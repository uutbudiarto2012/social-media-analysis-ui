'use client'

import { FormInput } from "@/components/forms/form-input"
import { FormReactSelect } from "@/components/forms/form-react-select"
import { Button } from "@/components/ui/button"
import { sources } from "@/data/source"
import { formInspectAccountSchema } from "@/features/inspect-account/inspect-account.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import z from "zod"
import ResultInspectAccount from "./result-inspect-account"
import { useInspectAccount } from "@/features/inspect-account/inspect-account.hook"
import { toast } from "sonner"
import { useState } from "react"
import { TAnalyzeAccountResponse } from "@/features/inspect-account/inspect-account.dto"

export default function FormInspectAccount() {
  const { mutate: inspectAccount, isPending } = useInspectAccount()
  const [result, setResult] = useState<TAnalyzeAccountResponse>()
  const form = useForm<z.input<typeof formInspectAccountSchema>>({
    resolver: zodResolver(formInspectAccountSchema as any),
    defaultValues: {
      username: "",
      platform: "",
    },
  })


  async function onSubmit(values: z.infer<typeof formInspectAccountSchema>) {
    inspectAccount({ username: values.username }, {
      onSuccess: (data) => {
        setResult(data)
      },
      onError: () => {
        toast.error('Error', {
          description: `Invalid username or account input`
        })
      }
    })
  }
  return (
    <div>
      <form onSubmit={form.handleSubmit(onSubmit)}
        className="border-b"
      >
        <div className="max-w-2xl flex mx-auto gap-3 items-end mb-3">
          <div className="flex-1">
            <FormInput
              control={form.control}
              name="username"
              placeholder="username"
              label=""
            />
          </div>
          <div className="w-56">
            <FormReactSelect
              control={form.control}
              name="platform"
              placeholder="select platform"
              options={sources.map(item => {
                return {
                  value: item.name,
                  label: item.label,
                  icon: item.icon
                }
              })}
              isCreatable={false}
            />
          </div>
          <Button type="submit">Inspect</Button>
        </div>
      </form>
      {
        isPending && (
          <div>Loading Data</div>
        )
      }
      {
        result && (
          <ResultInspectAccount
            result={result}
          />
        )
      }
    </div>
  )
}

"use client"

import { standardSchemaResolver } from "@hookform/resolvers/standard-schema"
import { FormProvider, useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { GenericTextarea } from "@/registry/new-york/ui/generic-textarea/generic-textarea"

const schema = z.object({
  summary: z.string().min(20, "Please provide at least 20 characters."),
  notes: z.string().max(500, "Keep notes under 500 characters.").optional(),
})

type FormValues = z.infer<typeof schema>

export default function GenericTextareaZod() {
  const form = useForm<FormValues>({
    resolver: standardSchemaResolver(schema),
    defaultValues: { summary: "", notes: "" },
  })

  function onSubmit(data: FormValues) {
    // eslint-disable-next-line no-console
    console.log(data)
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mx-auto flex w-full max-w-md flex-col gap-4"
      >
        <FieldGroup>
          <GenericTextarea<FormValues>
            name="summary"
            label="Summary"
            placeholder="Explain the problem you're solving..."
            rows={5}
            required
          />
          <GenericTextarea<FormValues>
            name="notes"
            label="Supporting notes"
            placeholder="Optional supporting details"
            optionalLabel="Optional"
            rows={4}
          />
        </FieldGroup>

        <Button type="submit" className="w-full">
          Save draft
        </Button>
      </form>
    </FormProvider>
  )
}

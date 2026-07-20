"use client"

import { FormProvider, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { GenericTextarea } from "@/registry/new-york/ui/generic-textarea/generic-textarea"

interface FormValues {
  projectSummary: string
  additionalContext: string
}

export default function GenericTextareaDemo() {
  const form = useForm<FormValues>({
    defaultValues: {
      projectSummary: "",
      additionalContext: "",
    },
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
            name="projectSummary"
            description="Share the goal, constraints, and the outcome you're aiming for."
            placeholder="Summarize the work in a few sentences..."
            rows={4}
            required
          />
          <GenericTextarea<FormValues>
            name="additionalContext"
            label="Additional context"
            description="Optional notes, links, or implementation details for reviewers."
            placeholder="Anything else the team should know?"
            optionalLabel="Optional"
            rows={5}
          />
        </FieldGroup>

        <Button type="submit" className="w-full">
          Submit
        </Button>
      </form>
    </FormProvider>
  )
}

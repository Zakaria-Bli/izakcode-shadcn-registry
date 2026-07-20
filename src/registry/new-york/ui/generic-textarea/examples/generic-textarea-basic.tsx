"use client"

import { FormProvider, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { GenericTextarea } from "@/registry/new-york/ui/generic-textarea/generic-textarea"

type ContactFormValues = {
  projectBrief: string
  internalNotes: string
}

export default function GenericTextareaBasic() {
  const form = useForm<ContactFormValues>({
    defaultValues: {
      projectBrief: "",
      internalNotes: "",
    },
  })

  function onSubmit(data: ContactFormValues) {
    // eslint-disable-next-line no-console
    console.log("Form submitted:", data)
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mx-auto flex w-full max-w-md flex-col gap-4"
      >
        <FieldGroup>
          {/* Auto-generated label from field name ("projectBrief" -> "Project Brief") */}
          <GenericTextarea<ContactFormValues>
            name="projectBrief"
            description="Use the generated label and helper text for quick form scaffolding."
            placeholder="Describe the feature request or bug report..."
            rows={5}
            required
          />

          {/* Explicit label override with optional annotation */}
          <GenericTextarea<ContactFormValues>
            name="internalNotes"
            label="Internal notes"
            description="Native textarea props like rows and resize classes are forwarded as-is."
            placeholder="Private implementation notes"
            optionalLabel="Optional"
            rows={4}
            className="resize-y"
          />
        </FieldGroup>

        <Button type="submit" className="w-full">
          Submit
        </Button>
      </form>
    </FormProvider>
  )
}

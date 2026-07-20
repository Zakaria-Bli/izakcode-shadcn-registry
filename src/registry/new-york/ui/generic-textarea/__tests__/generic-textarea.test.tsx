import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import * as React from "react"
import { FormProvider, useForm, type FieldValues, type UseFormReturn } from "react-hook-form"
import { describe, expect, it, vi } from "vitest"

import { GenericTextarea } from "@/registry/new-york/ui/generic-textarea/generic-textarea"

type HarnessProps<TValues extends FieldValues> = {
  defaultValues?: FieldValues
  onFormReady?: (form: UseFormReturn<TValues>) => void
  children: (form: UseFormReturn<TValues>) => React.ReactNode
}

function FormHarness<TValues extends FieldValues = FieldValues>({
  defaultValues,
  onFormReady,
  children,
}: HarnessProps<TValues>) {
  const form = useForm<TValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    defaultValues: defaultValues as any,
    mode: "onSubmit",
  }) as UseFormReturn<TValues>

  React.useEffect(() => {
    onFormReady?.(form)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <FormProvider {...form}>{children(form)}</FormProvider>
}

describe("GenericTextarea", () => {
  describe("label auto-generation", () => {
    it("renders an explicit label when provided", () => {
      render(<FormHarness>{() => <GenericTextarea name="bio" label="Short Bio" />}</FormHarness>)
      expect(screen.getByText("Short Bio")).toBeInTheDocument()
    })

    it("derives label from camelCase name", () => {
      render(<FormHarness>{() => <GenericTextarea name="projectSummary" />}</FormHarness>)
      expect(screen.getByText("Project Summary")).toBeInTheDocument()
    })

    it("derives label from snake_case and kebab-case names", () => {
      const { rerender } = render(
        <FormHarness>{() => <GenericTextarea name="project_summary" />}</FormHarness>
      )
      expect(screen.getByText("Project Summary")).toBeInTheDocument()

      rerender(<FormHarness>{() => <GenericTextarea name="project-summary" />}</FormHarness>)
      expect(screen.getByText("Project Summary")).toBeInTheDocument()
    })

    it("uses the last meaningful segment from a dotted path", () => {
      render(<FormHarness>{() => <GenericTextarea name="profile.internalNotes" />}</FormHarness>)
      expect(screen.getByText("Internal Notes")).toBeInTheDocument()
    })

    it("skips numeric segments (array indices) in dotted paths", () => {
      render(<FormHarness>{() => <GenericTextarea name="items.0.feedbackMessage" />}</FormHarness>)
      expect(screen.getByText("Feedback Message")).toBeInTheDocument()
    })

    it("inserts spaces between letters and digits", () => {
      render(<FormHarness>{() => <GenericTextarea name="address1" />}</FormHarness>)
      expect(screen.getByText("Address 1")).toBeInTheDocument()
    })
  })

  describe("react-hook-form integration", () => {
    it("registers the field and updates form state on change", async () => {
      let formRef: UseFormReturn<{ bio: string }> | undefined

      render(
        <FormHarness<{ bio: string }>
          defaultValues={{ bio: "" }}
          onFormReady={(f) => (formRef = f)}
        >
          {() => <GenericTextarea name="bio" />}
        </FormHarness>
      )

      const textarea = screen.getByRole("textbox") as HTMLTextAreaElement
      fireEvent.change(textarea, { target: { value: "Hello from the textarea" } })

      await waitFor(() => {
        expect(formRef!.getValues("bio")).toBe("Hello from the textarea")
      })
    })

    it("forwards onChange and onBlur handlers", () => {
      const onChange = vi.fn()
      const onBlur = vi.fn()

      render(
        <FormHarness defaultValues={{ bio: "" }}>
          {() => <GenericTextarea name="bio" onChange={onChange} onBlur={onBlur} />}
        </FormHarness>
      )

      const textarea = screen.getByRole("textbox")
      fireEvent.change(textarea, { target: { value: "x" } })
      fireEvent.blur(textarea)

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onBlur).toHaveBeenCalledTimes(1)
    })

    it("renders the optional label only when explicitly requested", () => {
      render(
        <FormHarness defaultValues={{ bio: "" }}>
          {() => <GenericTextarea name="bio" optionalLabel="Optional" />}
        </FormHarness>
      )

      expect(screen.getByText("Optional")).toBeInTheDocument()
    })
  })

  describe("ref forwarding", () => {
    it("merges a forwarded ref with react-hook-form's ref", () => {
      const externalRef = React.createRef<HTMLTextAreaElement>()

      render(<FormHarness>{() => <GenericTextarea name="bio" ref={externalRef} />}</FormHarness>)

      expect(externalRef.current).toBeInstanceOf(HTMLTextAreaElement)
      expect(externalRef.current).toBe(screen.getByRole("textbox"))
    })

    it("supports a callback ref", () => {
      const cb = vi.fn()

      render(<FormHarness>{() => <GenericTextarea name="bio" ref={cb} />}</FormHarness>)

      expect(cb).toHaveBeenCalledWith(expect.any(HTMLTextAreaElement))
    })

    it("allows programmatic focus via a forwarded ref", () => {
      const textareaRef = React.createRef<HTMLTextAreaElement>()

      render(<FormHarness>{() => <GenericTextarea name="bio" ref={textareaRef} />}</FormHarness>)

      const textarea = screen.getByRole("textbox")
      expect(document.activeElement).not.toBe(textarea)

      textareaRef.current!.focus()

      expect(document.activeElement).toBe(textarea)
    })

    it("allows programmatic blur via a callback ref", () => {
      let textareaNode: HTMLTextAreaElement | null = null

      render(
        <FormHarness>
          {() => (
            <GenericTextarea
              name="bio"
              ref={(node) => {
                textareaNode = node
              }}
            />
          )}
        </FormHarness>
      )

      const textarea = screen.getByRole("textbox")
      textareaNode!.focus()
      expect(document.activeElement).toBe(textarea)

      textareaNode!.blur()
      expect(document.activeElement).not.toBe(textarea)
    })
  })
})

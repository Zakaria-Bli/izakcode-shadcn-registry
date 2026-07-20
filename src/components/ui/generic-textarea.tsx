/**
 * Re-export barrel for local development.
 *
 * In a consumer project this file is created by `shadcn add`, but inside the
 * registry repo itself we need it so that example files can import from
 * `@/components/ui/generic-textarea` and pass type-checking.
 */
export {
  GenericTextarea,
  GenericTextArea,
} from "@/registry/new-york/ui/generic-textarea/generic-textarea"

import { useDocumentPreferences } from '../../../hooks/documentPreferences/index.ts'

/** Applies the preferences to the document. Renders nothing. */
export function DocumentPreferences() {
  useDocumentPreferences()
  return null
}

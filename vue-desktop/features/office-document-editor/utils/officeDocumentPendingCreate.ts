import { ref } from 'vue'

export type OfficeDocumentCreateType = 'document' | 'spreadsheet' | 'presentation'

export const pendingOfficeDocumentCreate = ref<OfficeDocumentCreateType | null>(null)

export function setPendingOfficeDocumentCreate(type: OfficeDocumentCreateType): void {
  pendingOfficeDocumentCreate.value = type
}

export function clearPendingOfficeDocumentCreate(): void {
  pendingOfficeDocumentCreate.value = null
}

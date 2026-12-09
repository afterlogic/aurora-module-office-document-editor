import { isClientModuleAvailable } from '@/commons/utils/settings'

import { FILE_STORAGE_TYPE } from '@/features/files/config/fileStorageTypes'

export function isOfficeDocumentEditorAvailable(): boolean {
  return isClientModuleAvailable('OfficeDocumentEditor')
}

export function isOfficeDocumentCreateAllowed(storageType: string): boolean {
  return (
    isOfficeDocumentEditorAvailable() &&
    storageType !== FILE_STORAGE_TYPE.Encrypted &&
    storageType !== FILE_STORAGE_TYPE.Shared
  )
}

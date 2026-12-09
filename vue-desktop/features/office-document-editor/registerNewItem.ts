import type { Router } from 'vue-router'

import { useAppNewItemStore } from '@/commons/store/appNewItem.store'
import { isAppModuleConfigured } from '@/commons/utils/appModules'
import { t } from '@/commons/i18n/i18n'
import { getFilesPath } from '@/features/files/config/hashModuleNames'

import { isOfficeDocumentEditorAvailable } from './utils/isOfficeDocumentEditorAvailable'
import {
  setPendingOfficeDocumentCreate,
  type OfficeDocumentCreateType,
} from './utils/officeDocumentPendingCreate'

interface OfficeDocumentNewItemConfig {
  id: string
  type: OfficeDocumentCreateType
  titleKey: string
  className: string
}

const OFFICE_DOCUMENT_NEW_ITEMS: OfficeDocumentNewItemConfig[] = [
  {
    id: 'office-document',
    type: 'document',
    titleKey: 'OFFICEDOCUMENTEDITOR/ACTION_CREATE_DOCUMENT',
    className: 'item_document',
  },
  {
    id: 'office-spreadsheet',
    type: 'spreadsheet',
    titleKey: 'OFFICEDOCUMENTEDITOR/ACTION_CREATE_SPREADSHEET',
    className: 'item_spreadsheet',
  },
  {
    id: 'office-presentation',
    type: 'presentation',
    titleKey: 'OFFICEDOCUMENTEDITOR/ACTION_CREATE_PRESENTATION',
    className: 'item_presentation',
  },
]

export function registerOfficeDocumentNewItem(router: Router): void {
  if (!isOfficeDocumentEditorAvailable() || !isAppModuleConfigured('files')) {
    return
  }

  const newItemStore = useAppNewItemStore()

  for (const item of OFFICE_DOCUMENT_NEW_ITEMS) {
    newItemStore.registerItem({
      id: item.id,
      title: t(item.titleKey),
      className: item.className,
      order: 5,
      column: 2,
      handler: () => {
        setPendingOfficeDocumentCreate(item.type)

        if (!router.currentRoute.value.path.startsWith(getFilesPath())) {
          void router.push(getFilesPath())
        }
      },
    })
  }
}

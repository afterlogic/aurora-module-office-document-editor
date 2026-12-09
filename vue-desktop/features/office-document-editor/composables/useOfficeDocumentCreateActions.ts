import { computed, watch } from 'vue'

import { queryClient } from '@/api-client'
import { useModal } from '@/commons/composables/useModal'
import { t } from '@/commons/i18n/i18n'
import { ModalDismissedError } from '@/commons/store/modal.types'
import { injectFilesListPanel } from '@/features/files/composables/filesListPanelContext'
import { parseCreatedFileItem } from '@/features/files/utils/parseFileList'
import { validateFileOrFolderName } from '@/features/files/utils/validateFileOrFolderName'

import FilesCreateDocumentPopup from '../components/FilesCreateDocumentPopup.vue'
import { useCreateBlankDocumentMutation } from '../queries/createBlankDocument.mutation'
import { openOfficeDocumentActionUrl } from '@/features/office-document/utils/openOfficeDocument'
import { isOfficeDocumentCreateAllowed } from '../utils/isOfficeDocumentEditorAvailable'
import {
  clearPendingOfficeDocumentCreate,
  pendingOfficeDocumentCreate,
} from '../utils/officeDocumentPendingCreate'

export interface OfficeDocumentCreateMenuItem {
  id: string
  label: string
  disabled: boolean
  testId: string
}

export function useOfficeDocumentCreateActions() {
  const listPanel = injectFilesListPanel()
  const modal = useModal()
  const createBlankDocumentMutation = useCreateBlankDocumentMutation()

  const isCreateAllowed = computed(() =>
    isOfficeDocumentCreateAllowed(listPanel.selectedStorage.value),
  )

  function invalidateFilesList(): void {
    void queryClient.invalidateQueries({ queryKey: ['Files', 'GetFiles'] })
  }

  function validateDocumentName(name: string): string {
    const trimmed = name.trim()

    if (!validateFileOrFolderName(trimmed)) {
      return t('FILESWEBCLIENT/ERROR_INVALID_FILE_NAME')
    }

    return ''
  }

  async function executeCreateDocument(
    defaultNameKey: string,
    extension: string,
  ): Promise<void> {
    if (!isCreateAllowed.value) {
      return
    }

    try {
      const { promise } = modal.openModal<string>(
        FilesCreateDocumentPopup,
        {
          initialName: t(defaultNameKey),
          validateName: validateDocumentName,
        },
        {
          rootClass: 'popup files_popup create_document_popup',
          closeOnBackdropClick: true,
          closeOnEscape: true,
        },
      )

      const documentName = await promise

      if (typeof documentName !== 'string' || documentName === '') {
        return
      }

      const result = await createBlankDocumentMutation.mutateAsync({
        Type: listPanel.selectedStorage.value,
        Path: listPanel.currentPath.value,
        FileName: `${documentName}.${extension}`,
      })

      invalidateFilesList()

      const file = parseCreatedFileItem(result)

      if (file) {
        if (file.actions.edit !== '' && file.actions.edit !== 'convert') {
          openOfficeDocumentActionUrl(file.actions.edit, file.fullPath)
        } else if (file.actions.view !== '') {
          openOfficeDocumentActionUrl(file.actions.view, file.fullPath)
        }
      }
    } catch (error) {
      if (error instanceof ModalDismissedError) {
        return
      }

      throw error
    }
  }

  const menuItems = computed<OfficeDocumentCreateMenuItem[]>(() => {
    if (!isOfficeDocumentCreateAllowed(listPanel.selectedStorage.value)) {
      return []
    }

    return [
      {
        id: 'document',
        label: t('OFFICEDOCUMENTEDITOR/ACTION_CREATE_DOCUMENT'),
        disabled: !isCreateAllowed.value,
        testId: 'files-create-document',
      },
      {
        id: 'spreadsheet',
        label: t('OFFICEDOCUMENTEDITOR/ACTION_CREATE_SPREADSHEET'),
        disabled: !isCreateAllowed.value,
        testId: 'files-create-spreadsheet',
      },
      {
        id: 'presentation',
        label: t('OFFICEDOCUMENTEDITOR/ACTION_CREATE_PRESENTATION'),
        disabled: !isCreateAllowed.value,
        testId: 'files-create-presentation',
      },
    ]
  })

  function onMenuSelect(itemId: string): void {
    switch (itemId) {
      case 'document':
        void executeCreateDocument('OFFICEDOCUMENTEDITOR/LABEL_BLANK_DOCUMENT_NAME', 'docx')
        break
      case 'spreadsheet':
        void executeCreateDocument('OFFICEDOCUMENTEDITOR/LABEL_BLANK_SPREADSHEET_NAME', 'xlsx')
        break
      case 'presentation':
        void executeCreateDocument('OFFICEDOCUMENTEDITOR/LABEL_BLANK_PRESENTATION_NAME', 'pptx')
        break
    }
  }

  watch(
    pendingOfficeDocumentCreate,
    (pendingType) => {
      if (!pendingType) {
        return
      }

      clearPendingOfficeDocumentCreate()
      onMenuSelect(pendingType)
    },
    { flush: 'post' },
  )

  return {
    menuItems,
    onMenuSelect,
  }
}

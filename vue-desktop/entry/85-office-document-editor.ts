import type { DesktopModule } from '@/commons/desktopModules'
import { registerOfficeDocumentNewItem } from '@/features/office-document-editor/registerNewItem'

export default {
  registerNewItems: registerOfficeDocumentNewItem,
} satisfies DesktopModule

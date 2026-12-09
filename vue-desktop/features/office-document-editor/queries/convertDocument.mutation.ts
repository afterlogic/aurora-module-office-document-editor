import { useMutation } from '@tanstack/vue-query'

import { postOfficeDocumentMethod } from '../utils/officeDocumentApi'

export interface ConvertDocumentParams {
  Type: string
  Path: string
  FileName: string
}

export async function convertOfficeDocument(params: ConvertDocumentParams): Promise<unknown> {
  return postOfficeDocumentMethod(
    'ConvertDocument',
    params as unknown as Record<string, unknown>,
  )
}

export function useConvertDocumentMutation() {
  return useMutation({
    mutationFn: convertOfficeDocument,
  })
}

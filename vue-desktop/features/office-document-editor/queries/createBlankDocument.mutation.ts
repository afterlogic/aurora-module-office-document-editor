import { useMutation } from '@tanstack/vue-query'

import { postOfficeDocumentMethod } from '../utils/officeDocumentApi'

export interface CreateBlankDocumentParams {
  Type: string
  Path: string
  FileName: string
}

export function useCreateBlankDocumentMutation() {
  return useMutation({
    mutationFn: (params: CreateBlankDocumentParams) =>
      postOfficeDocumentMethod('CreateBlankDocument', params as unknown as Record<string, unknown>),
  })
}

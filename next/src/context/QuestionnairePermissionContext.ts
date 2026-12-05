import { createContext } from 'react'

export type QuestionnairePermissions = {
  WRITE: boolean
}

type QuestionnairePermissionContextValue = {
  questionnaireId: string
  permissions: QuestionnairePermissions
}

/**
 * Context used to handle questionnaire write permission
 */
export const QuestionnairePermissionContext =
  createContext<QuestionnairePermissionContextValue>({
    questionnaireId: '',
    permissions: { WRITE: false },
  })

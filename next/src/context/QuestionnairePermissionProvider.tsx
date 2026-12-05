import { type PropsWithChildren, useMemo } from 'react'

import {
  QuestionnairePermissionContext,
  type QuestionnairePermissions,
} from './QuestionnairePermissionContext.ts'

export type { QuestionnairePermissions } from './QuestionnairePermissionContext.ts'

type QuestionnairePermissionProviderProps = {
  questionnaireId: string
  permissions: QuestionnairePermissions
}

export function QuestionnairePermissionProvider({
  questionnaireId,
  permissions,
  children,
}: PropsWithChildren<QuestionnairePermissionProviderProps>) {
  const value = useMemo(
    () => ({ questionnaireId, permissions }),
    [questionnaireId, permissions],
  )

  return (
    <QuestionnairePermissionContext.Provider value={value}>
      {children}
    </QuestionnairePermissionContext.Provider>
  )
}

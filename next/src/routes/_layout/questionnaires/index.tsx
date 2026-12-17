import { createFileRoute, redirect } from '@tanstack/react-router'
import { z } from 'zod'

const questionnairesSchema = z.object({
  stamp: z.string().optional(),
})

/**
 * Former questionnaires page, kept so that existing links (bookmarks, legacy…)
 * still work: redirect to the questionnaires page by stamp.
 */
export const Route = createFileRoute('/_layout/questionnaires/')({
  validateSearch: questionnairesSchema,
  beforeLoad: ({ search }) => {
    throw redirect({ to: '/questionnaires/stamp', search, replace: true })
  },
})

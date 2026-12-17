import { createFileRoute, useNavigate } from '@tanstack/react-router'

import { DEFAULT_ROUTE } from '@/utils/homePage'
import { loginLoader } from '@/utils/loginLoader'

export const Route = createFileRoute('/')({
  beforeLoad: () => loginLoader(),
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  navigate({ to: DEFAULT_ROUTE })
  return null
}

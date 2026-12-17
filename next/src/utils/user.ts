import { User } from '@/hooks/useUser'

/** Compute the full name of the user (e.g. "Jean DUPONT"). */
export function computeUserName(user?: User): string {
  return user?.givenName && user?.familyName
    ? `${user.givenName} ${user.familyName.toUpperCase()}`
    : ''
}

/** Compute the initials of the user (e.g. "JD"). */
export function computeUserInitials(user?: User): string {
  return user?.givenName && user?.familyName
    ? `${user.givenName.charAt(0).toUpperCase()}${user.familyName.charAt(0).toUpperCase()}`
    : ''
}

import { computeUserInitials, computeUserName } from './user'

describe('computeUserName', () => {
  it('returns the given name followed by the uppercased family name', () => {
    expect(computeUserName({ givenName: 'Jean', familyName: 'Dupont' })).toBe(
      'Jean DUPONT',
    )
  })

  it('returns an empty string when the user is undefined', () => {
    expect(computeUserName(undefined)).toBe('')
  })

  it('returns an empty string when the given name is missing', () => {
    expect(computeUserName({ familyName: 'Dupont' })).toBe('')
  })

  it('returns an empty string when the family name is missing', () => {
    expect(computeUserName({ givenName: 'Jean' })).toBe('')
  })

  it('returns an empty string when names are empty strings', () => {
    expect(computeUserName({ givenName: '', familyName: '' })).toBe('')
  })
})

describe('computeUserInitials', () => {
  it('returns the uppercased first letters of given and family names', () => {
    expect(
      computeUserInitials({ givenName: 'jean', familyName: 'dupont' }),
    ).toBe('JD')
  })

  it('returns an empty string when the user is undefined', () => {
    expect(computeUserInitials(undefined)).toBe('')
  })

  it('returns an empty string when the given name is missing', () => {
    expect(computeUserInitials({ familyName: 'Dupont' })).toBe('')
  })

  it('returns an empty string when the family name is missing', () => {
    expect(computeUserInitials({ givenName: 'Jean' })).toBe('')
  })
})

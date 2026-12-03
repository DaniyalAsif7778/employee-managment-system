import { create } from 'zustand'

import type { Organization } from '../types/signupTypes.js'

export const useOrganizationSlice = create<Organization>((set) => ({
  orgName: '',
  address: '',
  industry: '',
  companySize: '  ',
}))

export const setOrgFormData = (data: Organization) =>
  useOrganizationSlice.setState((state) => ({ ...state, ...data }))

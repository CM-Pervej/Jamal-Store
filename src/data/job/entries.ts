export type EntryType = 'company' | 'job_portal'

export interface Entry {
  id: number
  name: string
  url: string
  type: EntryType
}

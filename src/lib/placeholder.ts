// A value still marked TODO by the owner. Placeholders never reach structured data or read as real copy.
export const isPlaceholder = (value: string | null | undefined): boolean =>
  !value || value.includes('TODO')

/** The value when it is confirmed, otherwise undefined (JSON.stringify then drops the field). */
export const confirmed = <T extends string>(value: T): T | undefined =>
  isPlaceholder(value) ? undefined : value

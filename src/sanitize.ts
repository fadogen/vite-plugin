/**
 * Sanitize a string to create a valid RFC 1123 hostname
 *
 * RFC 1123 rules:
 * - Characters allowed: a-z (case-insensitive), 0-9, hyphen (-)
 * - Must start with alphanumeric character
 * - Must end with alphanumeric character
 * - Length: 1-63 characters
 */
export function sanitizeHostname(input: string): string | null {
  // 1. Convert to lowercase
  let result = input.toLowerCase()

  // 2. Replace spaces and underscores with hyphens
  result = result.replace(/ /g, '-')
  result = result.replace(/_/g, '-')

  // 3. Keep only allowed characters: a-z, 0-9, -
  result = result.replace(/[^a-z0-9-]/g, '')

  // 4. Collapse consecutive hyphens into single hyphen
  while (result.includes('--')) {
    result = result.replace(/--/g, '-')
  }

  // 5. Trim leading and trailing hyphens
  result = result.replace(/^-+|-+$/g, '')

  // 6. Validate length (1-63 characters)
  if (result.length === 0 || result.length > 63) {
    return null
  }

  // 7. Validate format: must start and end with alphanumeric
  const first = result[0]
  const last = result[result.length - 1]

  if (!/[a-z0-9]/.test(first) || !/[a-z0-9]/.test(last)) {
    return null
  }

  return result
}

import { createHash } from 'node:crypto'
import { existsSync, statSync, writeFileSync } from 'node:fs'

export function sameFileSize(
  buffer: Buffer,
  filePath: string, update: 'all' | 'changed' | 'default' | 'missing' | 'none',
  maxSizeDiffRatio?: number
): boolean {
  if (update === 'all' || !existsSync(filePath)) {
    writeFileSync(filePath, buffer)

    return true
  }

  const fileStat = statSync(filePath)

  if (maxSizeDiffRatio) {
    return Math.abs(fileStat.size - buffer.length) / fileStat.size < maxSizeDiffRatio
  }

  return buffer.length === fileStat.size
}

/**
 * Hex SHA-1 of a string, matching Playwright's internal `calculateSha1`.
 *
 * @param s - Text to hash.
 * @returns The 40-character hex digest.
 */
export function calculateSha1(s: string): string {
  return createHash('sha1').update(s).digest('hex')
}

/**
 * Replaces runs of characters unsafe in file names with `-`, matching
 * Playwright's internal `sanitizeForFilePath` so snapshot names stay stable.
 *
 * @param s - Snapshot name derived from the test title.
 * @returns A string safe to use as a file name.
 */
export function sanitizeForFilePath(s: string): string {
  // eslint-disable-next-line no-control-regex
  return s.replace(/[\x00-\x2C\x2E-\x2F\x3A-\x40\x5B-\x60\x7B-\x7F]+/g, '-')
}

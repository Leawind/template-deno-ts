/**
 * Adds two numbers together
 *
 * ```ts
 * import { assertEquals } from '@std/assert'
 *
 * const result = add(1, 2)
 * assertEquals(result, 3)
 *
 * console.log('doc test pass')
 * ```
 *
 * @param a - First number
 * @param b - Second number
 * @returns Sum of the two numbers
 */
export function add(a: number, b: number): number {
  return a + b
}

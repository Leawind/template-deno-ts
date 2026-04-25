import { assertEquals } from '@std/assert'
import { add } from '../src/main/index.ts'

Deno.test('test add', async () => {
  assertEquals(add(1, 2), 3)
})

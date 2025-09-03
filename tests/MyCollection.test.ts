import { getPayload } from 'payload'
import { test, expect } from 'vitest'
import config from '@/payload.config'

test('whatever', async function () {
  const payload = await getPayload({ config })
  const rows = payload.find({ collection: 'my-collections', sort: ['id'] })
  console.log(rows)
})

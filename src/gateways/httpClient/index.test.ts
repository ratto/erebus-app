import axios from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createHttpClient } from './index.ts'

describe('createHttpClient', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('creates an Axios instance for the given base URL', () => {
    const create = vi.spyOn(axios, 'create')

    const client = createHttpClient('http://api.test')

    expect(create).toHaveBeenCalledWith({ baseURL: 'http://api.test' })
    expect(client.defaults.baseURL).toBe('http://api.test')
  })
})

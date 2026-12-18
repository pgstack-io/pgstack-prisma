import { pgStackMiddleware, currentPgStackContext } from './index'

describe('pgStackMiddleware', () => {
  it('runs next inside the async context returned by the callback', () => {
    const context = { endpoint: '/todos', userId: 1 }
    let seen: any
    const next = jest.fn(() => { seen = currentPgStackContext() })

    pgStackMiddleware(() => context)({} as any, {} as any, next)

    expect(next).toHaveBeenCalledTimes(1)
    expect(seen).toEqual(context)
  })

  it('passes the request to the callback', () => {
    const callback = jest.fn(() => ({}))
    const req = { url: '/x' } as any

    pgStackMiddleware(callback)(req, {} as any, jest.fn())

    expect(callback).toHaveBeenCalledWith(req)
  })
})

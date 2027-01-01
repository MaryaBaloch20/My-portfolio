// Sign-in and saving for the editor. Vercel sends every /api/keystatic/...
// request here (see vercel.json), with the rest of the path in ?path=.
import { makeGenericAPIRouteHandler } from '@keystatic/core/api/generic'
import config from '../keystatic.config'

let handler: ReturnType<typeof makeGenericAPIRouteHandler> | undefined

async function handle(request: Request) {
  const incoming = new URL(request.url)
  const rest = incoming.searchParams.get('path') ?? ''
  incoming.searchParams.delete('path')
  const host = request.headers.get('x-forwarded-host') ?? incoming.host
  const url = new URL(`https://${host}/api/keystatic/${rest}${incoming.search}`)

  try {
    handler ??= makeGenericAPIRouteHandler({ config })
  } catch (err) {
    return new Response(`The editor isn't set up yet: ${(err as Error).message}`, { status: 500 })
  }
  const res = await handler({
    url: url.toString(),
    method: request.method,
    headers: request.headers,
    json: () => request.json(),
  })
  return new Response(res.body as BodyInit | null, { status: res.status, headers: res.headers })
}

export { handle as GET, handle as POST }

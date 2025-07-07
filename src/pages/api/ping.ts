import type { APIRoute } from 'astro'

export const GET: APIRoute = () => {
  return new Response('Pong!', {
    headers: {
      'Content-Type': 'application/json',
    },
    status: 200,
  })
}

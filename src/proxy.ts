import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const apiKey = request.cookies.get('misp_key')
  const envApiKey = process.env.MISP_API_KEY
  const isLoginPage = request.nextUrl.pathname === '/login'

  if (!apiKey && !envApiKey && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if ((apiKey || envApiKey) && isLoginPage) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}

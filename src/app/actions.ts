'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const url = formData.get('url') as string
  const apiKey = formData.get('apiKey') as string

  if (!url || !apiKey) {
    throw new Error('Missing URL or API Key')
  }

  const cookieStore = await cookies()
  const isDev = process.env.NODE_ENV === 'development'
  cookieStore.set('misp_url', url, { secure: !isDev, httpOnly: true })
  cookieStore.set('misp_key', apiKey, { secure: !isDev, httpOnly: true })

  redirect('/')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('misp_url')
  cookieStore.delete('misp_key')
  redirect('/login')
}

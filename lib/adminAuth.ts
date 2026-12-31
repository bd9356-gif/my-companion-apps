// Website admin sign-in check, shared by the /api/admin routes. Every request must carry the
// admin's Supabase session token; it is verified server-side and must be the owner's account ID.

import { NextRequest, NextResponse } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { serviceClient, OWNER_USER_ID } from '@/lib/publishing'

export type Admin = { sb: SupabaseClient; userId: string }

export async function requireAdmin(req: NextRequest): Promise<Admin | NextResponse> {
  const sb = serviceClient()
  if (!sb) return NextResponse.json({ error: 'Server missing SUPABASE_SERVICE_ROLE_KEY' }, { status: 500 })
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'Not signed in' }, { status: 401 })
  const { data, error } = await sb.auth.getUser(token)
  const user = data?.user
  if (error || !user || String(user.id).toLowerCase() !== OWNER_USER_ID) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
  }
  return { sb, userId: user.id }
}

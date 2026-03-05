import { NextResponse } from 'next/server'
import { query } from '@/lib/neon'
export async function GET () {
  try {
    const res = await query('SELECT NOW()')
    return NextResponse.json({ now: res.rows?.[0] || res })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

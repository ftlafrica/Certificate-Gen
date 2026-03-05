import { NextResponse } from 'next/server'
export async function POST () {
  return NextResponse.json(
    {
      message:
        'This endpoint is deprecated. Use /api/upload-csv to upload AI Ignition Trail graduates data.',
      redirect: '/api/upload-csv'
    },
    { status: 301 }
  )
}

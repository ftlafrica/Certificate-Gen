import { Client } from '@neondatabase/serverless'

const connectionString = process.env.NEON_DB_URL

if (!connectionString) {
  throw new Error('NEON_DB_URL is not set in environment')
}

export async function query(sql: string, params: any[] = []) {
  const client = new Client({ connectionString })
  await client.connect()
  try {
    const res = await client.query(sql, params)
    return res
  } finally {
    await client.end()
  }
}

export interface Certificate {
  id: number
  certification_id: string
  full_name: string
  email: string
  phone: string
  issue_date: string
  track: string
  programme: string
  nova: string
  created_at: string
  updated_at: string
}

export async function findCertificateByEmailAndPhone(
  email: string,
  phone: string
): Promise<Certificate | null> {
  const res = await query(
    'SELECT * FROM certificates WHERE email = $1 AND phone = $2',
    [email, phone]
  )
  return res.rows?.[0] || null
}

export async function findCertificateById(
  certificationId: string
): Promise<Certificate | null> {
  const res = await query(
    'SELECT * FROM certificates WHERE certification_id = $1',
    [certificationId]
  )
  return res.rows?.[0] || null
}

export async function createCertificate(
  data: Omit<Certificate, 'id' | 'created_at' | 'updated_at'>
): Promise<Certificate> {
  const res = await query(
    `INSERT INTO certificates (certification_id, full_name, email, phone, issue_date, track, programme, nova)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      data.certification_id,
      data.full_name,
      data.email,
      data.phone,
      data.issue_date,
      data.track,
      data.programme,
      data.nova
    ]
  )
  return res.rows[0]
}

export async function bulkInsertCertificates(
  certificates: Omit<Certificate, 'id' | 'created_at' | 'updated_at'>[]
): Promise<Certificate[]> {
  const results: Certificate[] = []

  for (const cert of certificates) {
    try {
      const created = await createCertificate(cert)
      results.push(created)
    } catch (error: any) {
      if (!error.message.includes('duplicate key')) {
        console.error('Error inserting certificate:', cert.email, error.message)
      }
    }
  }

  return results
}

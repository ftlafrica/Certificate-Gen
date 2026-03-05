import { NextResponse } from 'next/server'
import { bulkInsertCertificates, query } from '@/lib/neon'
import fs from 'fs'
import path from 'path'
function parseCsvData () {
  const csvPath = path.join(
    process.cwd(),
    'Copy of AI igntion Trail Graduates - Sheet1.csv'
  )
  const csvContent = fs.readFileSync(csvPath, 'utf-8')
  const lines = csvContent.split('\n').filter(line => line.trim())
  const headers = lines[0].split(',').map(h => h.trim())
  return lines.slice(1).map((line, index) => {
    const values = line.split(',').map(v => v.trim())
    const row: any = {}
    headers.forEach((header, i) => {
      row[header] = values[i] || ''
    })
    const novaNumber = row.nova === 'NOVA 1' ? '1' : '2'
    const existingNova1Count = lines
      .slice(1, index + 1)
      .filter(l => l.includes('NOVA 1')).length
    const existingNova2Count = lines
      .slice(1, index + 1)
      .filter(l => l.includes('NOVA 2')).length
    const sequenceNumber =
      row.nova === 'NOVA 1' ? existingNova1Count : existingNova2Count
    const certId = `AIT-NOVA${novaNumber}-${String(sequenceNumber).padStart(
      3,
      '0'
    )}`
    let formattedDate = row.issue_date
    if (formattedDate.includes('26th October 2025')) {
      formattedDate = '2025-10-26'
    } else if (formattedDate.includes('14th September 2025')) {
      formattedDate = '2025-09-14'
    }
    return {
      certification_id: certId,
      full_name: row.full_name,
      email: row.email,
      phone: row.phone,
      track: row.track,
      programme: row.programme,
      nova: row.nova,
      issue_date: formattedDate
    }
  })
}
export async function POST () {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS certificates (
        id SERIAL PRIMARY KEY,
        certification_id VARCHAR(255) UNIQUE NOT NULL,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        issue_date VARCHAR(255) NOT NULL,
        track VARCHAR(255) NOT NULL,
        programme VARCHAR(255) NOT NULL,
        nova VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    await query(`
      CREATE INDEX IF NOT EXISTS idx_certificates_certification_id ON certificates(certification_id)
    `)
    await query(`
      CREATE INDEX IF NOT EXISTS idx_certificates_email_phone ON certificates(email, phone)
    `)
    const csvData = parseCsvData()
    const results = await bulkInsertCertificates(csvData)
    return NextResponse.json({
      message: 'CSV data uploaded successfully',
      certificatesCreated: results.length,
      totalRecords: csvData.length,
      certificates: results
    })
  } catch (err: any) {
    console.error('CSV upload error:', err)
    return NextResponse.json(
      { error: 'Failed to upload CSV data', details: err.message },
      { status: 500 }
    )
  }
}

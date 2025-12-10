import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

// Campos que devuelve esta API
const FIELDS = ["version", "description", "script", "checksum", "execution_time", "success"]

export async function GET() {
  try {
    // Query SQL generada para este dashboard
    const sql = `SELECT version, description, script, checksum, execution_time, success FROM flyway_schema_history ORDER BY installed_rank`

    const data = await query(sql)

    return NextResponse.json({
      data,
      metadata: {
        table: 'flyway_schema_history',
        fields: FIELDS,
        count: Array.isArray(data) ? data.length : 0
      }
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json(
      { error: 'Error fetching data from database' },
      { status: 500 }
    )
  }
}

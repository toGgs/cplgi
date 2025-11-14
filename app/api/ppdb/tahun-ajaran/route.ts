import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentTahunAjaran, generateTahunAjaranList } from '@/lib/tahunAjaran'

export async function GET() {
  try {
    // Ambil semua tahun ajaran yang ada di database
    const ppdbData = await prisma.pPDB.findMany({
      select: { tahunAjaran: true },
      distinct: ['tahunAjaran'],
      orderBy: { tahunAjaran: 'desc' }
    })

    const tahunAjaranFromDB = ppdbData.map(item => item.tahunAjaran)

    // Generate list tahun ajaran dari 2020 sampai sekarang
    const allTahunAjaran = generateTahunAjaranList(2020)

    // Gabungkan dan deduplicate
    const uniqueTahunAjaran = Array.from(new Set([...allTahunAjaran, ...tahunAjaranFromDB]))
      .sort((a, b) => {
        const [yearA] = a.split('/').map(Number)
        const [yearB] = b.split('/').map(Number)
        return yearB - yearA // Descending
      })

    return NextResponse.json({
      current: getCurrentTahunAjaran(),
      available: uniqueTahunAjaran
    })
  } catch (error) {
    console.error('Error getting tahun ajaran:', error)
    return NextResponse.json({ error: 'Gagal mengambil data tahun ajaran' }, { status: 500 })
  }
}

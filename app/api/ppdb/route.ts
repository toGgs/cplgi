import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentTahunAjaran } from '@/lib/tahunAjaran'
import { getDefaultGelombang, isDateInRange } from '@/lib/gelombangPPDB'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tahunAjaran = searchParams.get('tahunAjaran')

    // Filter berdasarkan tahun ajaran jika ada
    const whereClause = tahunAjaran ? { tahunAjaran } : {}

    const ppdb = await prisma.pPDB.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(ppdb)
  } catch (error) {
    return NextResponse.json({ error: 'Gagal mengambil data pendaftaran' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Cek apakah pendaftaran sedang dibuka
    const tahunAjaran = getCurrentTahunAjaran()
    const today = new Date()
    
    const gelombangAktif = await prisma.gelombangPPDB.findFirst({
      where: {
        tahunAjaran,
        aktif: true
      }
    })

    if (gelombangAktif) {
      const isInRange = isDateInRange(today, gelombangAktif.tanggalMulai, gelombangAktif.tanggalSelesai)
      
      if (!isInRange) {
        return NextResponse.json({ 
          error: `Pendaftaran ${gelombangAktif.gelombang} belum dibuka. Periode pendaftaran: ${new Date(gelombangAktif.tanggalMulai).toLocaleDateString('id-ID')} - ${new Date(gelombangAktif.tanggalSelesai).toLocaleDateString('id-ID')}` 
        }, { status: 400 })
      }

      // Cek kuota jika ada
      if (gelombangAktif.kuota !== null) {
        const jumlahPendaftar = await prisma.pPDB.count({
          where: {
            tahunAjaran,
            gelombang: gelombangAktif.gelombang
          }
        })

        if (jumlahPendaftar >= gelombangAktif.kuota) {
          return NextResponse.json({ 
            error: `Maaf, kuota pendaftaran ${gelombangAktif.gelombang} sudah penuh (${gelombangAktif.kuota} siswa). Silakan tunggu pengumuman gelombang berikutnya.` 
          }, { status: 400 })
        }
      }
    }

    const formData = await request.formData()
    
    // Extract data
    const namaLengkap = formData.get('namaLengkap') as string
    const tempatLahir = formData.get('tempatLahir') as string
    const tanggalLahir = formData.get('tanggalLahir') as string
    const jenisKelamin = formData.get('jenisKelamin') as string
    const agama = formData.get('agama') as string
    const anakKe = formData.get('anakKe') as string
    const jumlahSaudara = formData.get('jumlahSaudara') as string
    
    const namaAyah = formData.get('namaAyah') as string
    const pekerjaanAyah = formData.get('pekerjaanAyah') as string
    const namaIbu = formData.get('namaIbu') as string
    const pekerjaanIbu = formData.get('pekerjaanIbu') as string
    const namaOrangTua = formData.get('namaOrangTua') as string
    const teleponOrangTua = formData.get('teleponOrangTua') as string
    const email = formData.get('email') as string
    const alamat = formData.get('alamat') as string
    
    const asalSekolah = formData.get('asalSekolah') as string
    const nomorIjazah = formData.get('nomorIjazah') as string
    
    const fotoSiswa = formData.get('fotoSiswa') as File
    const fotoKK = formData.get('fotoKK') as File
    const fotoAktaLahir = formData.get('fotoAktaLahir') as File

    // Validasi
    if (!namaLengkap || !tempatLahir || !tanggalLahir || !jenisKelamin || !agama ||
        !namaAyah || !namaIbu || !namaOrangTua || !teleponOrangTua || !email || !alamat) {
      return NextResponse.json({ error: 'Semua field wajib diisi' }, { status: 400 })
    }

    // Validasi umur minimal 6.5 tahun
    const birth = new Date(tanggalLahir)
    const cutoffDate = new Date(new Date().getFullYear(), 6, 1) // 1 Juli tahun ini
    const ageInYears = (cutoffDate.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
    
    if (ageInYears < 6.5) {
      return NextResponse.json({ 
        error: `Calon siswa harus berusia minimal 6,5 tahun pada 1 Juli ${new Date().getFullYear()}. Usia saat ini: ${ageInYears.toFixed(1)} tahun` 
      }, { status: 400 })
    }

    // Upload files
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'ppdb')
    await mkdir(uploadDir, { recursive: true })

    let fotoSiswaPath = ''
    let fotoKKPath = ''
    let fotoAktaLahirPath = ''

    if (fotoSiswa) {
      const bytes = await fotoSiswa.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `siswa_${Date.now()}_${fotoSiswa.name}`
      const filepath = join(uploadDir, filename)
      await writeFile(filepath, buffer)
      fotoSiswaPath = `/uploads/ppdb/${filename}`
    }

    if (fotoKK) {
      const bytes = await fotoKK.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `kk_${Date.now()}_${fotoKK.name}`
      const filepath = join(uploadDir, filename)
      await writeFile(filepath, buffer)
      fotoKKPath = `/uploads/ppdb/${filename}`
    }

    if (fotoAktaLahir) {
      const bytes = await fotoAktaLahir.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `akta_${Date.now()}_${fotoAktaLahir.name}`
      const filepath = join(uploadDir, filename)
      await writeFile(filepath, buffer)
      fotoAktaLahirPath = `/uploads/ppdb/${filename}`
    }

    const finalTahunAjaran = getCurrentTahunAjaran()
    
    // Ambil gelombang dari setting atau gunakan default
    let gelombang = getDefaultGelombang()
    if (gelombangAktif) {
      gelombang = gelombangAktif.gelombang
    }

    const ppdb = await prisma.pPDB.create({
      data: {
        namaLengkap,
        tempatLahir,
        tanggalLahir,
        jenisKelamin,
        agama,
        anakKe: anakKe ? parseInt(anakKe) : null,
        jumlahSaudara: jumlahSaudara ? parseInt(jumlahSaudara) : null,
        namaAyah,
        pekerjaanAyah,
        namaIbu,
        pekerjaanIbu,
        namaOrangTua,
        teleponOrangTua,
        email,
        alamat,
        asalSekolah,
        nomorIjazah,
        fotoSiswa: fotoSiswaPath,
        fotoKK: fotoKKPath,
        fotoAktaLahir: fotoAktaLahirPath,
        tahunAjaran: finalTahunAjaran,
        gelombang,
        status: 'pending'
      }
    })

    return NextResponse.json(ppdb, { status: 201 })
  } catch (error) {
    console.error('Error creating PPDB:', error)
    return NextResponse.json({ error: 'Gagal menyimpan pendaftaran' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()

    if (!id) {
      return NextResponse.json({ error: 'ID tidak ditemukan' }, { status: 400 })
    }

    const ppdb = await prisma.pPDB.update({
      where: { id },
      data: body
    })

    return NextResponse.json(ppdb)
  } catch (error) {
    return NextResponse.json({ error: 'Gagal mengupdate data' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID tidak ditemukan' }, { status: 400 })
    }

    await prisma.pPDB.delete({ where: { id } })
    return NextResponse.json({ message: 'Data pendaftaran berhasil dihapus' })
  } catch (error) {
    return NextResponse.json({ error: 'Gagal menghapus data' }, { status: 500 })
  }
}

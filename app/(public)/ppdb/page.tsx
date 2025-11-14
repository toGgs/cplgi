'use client'

import { useState, useEffect } from 'react'
import Card from '@/components/Card'
import { getCurrentTahunAjaran } from '@/lib/tahunAjaran'

interface FormData {
  // Data Siswa
  namaLengkap: string
  tempatLahir: string
  tanggalLahir: string
  jenisKelamin: string
  agama: string
  anakKe: string
  jumlahSaudara: string
  // Data Orang Tua
  namaAyah: string
  pekerjaanAyah: string
  namaIbu: string
  pekerjaanIbu: string
  namaOrangTua: string
  teleponOrangTua: string
  email: string
  alamat: string
  // Data Administrasi
  asalSekolah: string
  nomorIjazah: string
  fotoSiswa: File | null
  fotoKK: File | null
  fotoAktaLahir: File | null
}

interface KuotaInfo {
  total: number
  terisi: number
  sisa: number
  penuh: boolean
}

interface PendaftaranStatus {
  isOpen: boolean
  gelombangAktif: any
  message: string
  kuotaInfo: KuotaInfo | null
}

export default function PPDBPage() {
  const [tahunAjaran, setTahunAjaran] = useState('')
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [checkingStatus, setCheckingStatus] = useState(true)
  const [pendaftaranStatus, setPendaftaranStatus] = useState<PendaftaranStatus | null>(null)
  const [message, setMessage] = useState('')
  const [ageError, setAgeError] = useState('')
  
  const [formData, setFormData] = useState<FormData>({
    namaLengkap: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    agama: '',
    anakKe: '',
    jumlahSaudara: '',
    namaAyah: '',
    pekerjaanAyah: '',
    namaIbu: '',
    pekerjaanIbu: '',
    namaOrangTua: '',
    teleponOrangTua: '',
    email: '',
    alamat: '',
    asalSekolah: '',
    nomorIjazah: '',
    fotoSiswa: null,
    fotoKK: null,
    fotoAktaLahir: null
  })

  useEffect(() => {
    setTahunAjaran(getCurrentTahunAjaran())
    checkPendaftaranStatus()
  }, [])

  const checkPendaftaranStatus = async () => {
    try {
      const res = await fetch('/api/gelombang-ppdb?checkStatus=true')
      const data = await res.json()
      setPendaftaranStatus(data)
    } catch (error) {
      console.error('Error checking status:', error)
    } finally {
      setCheckingStatus(false)
    }
  }

  // Validasi umur minimal 6.5 tahun
  const validateAge = (birthDate: string): boolean => {
    if (!birthDate) return false
    
    const birth = new Date(birthDate)
    const cutoffDate = new Date(new Date().getFullYear(), 6, 1) // 1 Juli tahun ini
    const ageInYears = (cutoffDate.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
    
    if (ageInYears < 6.5) {
      setAgeError(`Maaf, calon siswa harus berusia minimal 6,5 tahun pada 1 Juli ${new Date().getFullYear()}. Usia saat ini: ${ageInYears.toFixed(1)} tahun`)
      return false
    }
    
    setAgeError('')
    return true
  }

  const handleDateChange = (date: string) => {
    setFormData({...formData, tanggalLahir: date})
    validateAge(date)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'fotoSiswa' | 'fotoKK' | 'fotoAktaLahir') => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file maksimal 5MB')
        return
      }
      setFormData({...formData, [field]: file})
    }
  }

  const nextStep = () => {
    if (currentStep === 1) {
      // Validasi step 1
      if (!formData.namaLengkap || !formData.tempatLahir || !formData.tanggalLahir || 
          !formData.jenisKelamin || !formData.agama) {
        alert('Mohon lengkapi semua data calon siswa')
        return
      }
      if (!validateAge(formData.tanggalLahir)) {
        return
      }
    } else if (currentStep === 2) {
      // Validasi step 2
      if (!formData.namaAyah || !formData.namaIbu || !formData.namaOrangTua || 
          !formData.teleponOrangTua || !formData.email || !formData.alamat) {
        alert('Mohon lengkapi semua data orang tua')
        return
      }
    }
    setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validasi step 3
    if (!formData.fotoSiswa || !formData.fotoKK || !formData.fotoAktaLahir) {
      alert('Mohon upload semua dokumen yang diperlukan')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const submitData = new FormData()
      
      // Data Siswa
      submitData.append('namaLengkap', formData.namaLengkap)
      submitData.append('tempatLahir', formData.tempatLahir)
      submitData.append('tanggalLahir', formData.tanggalLahir)
      submitData.append('jenisKelamin', formData.jenisKelamin)
      submitData.append('agama', formData.agama)
      submitData.append('anakKe', formData.anakKe)
      submitData.append('jumlahSaudara', formData.jumlahSaudara)
      
      // Data Orang Tua
      submitData.append('namaAyah', formData.namaAyah)
      submitData.append('pekerjaanAyah', formData.pekerjaanAyah)
      submitData.append('namaIbu', formData.namaIbu)
      submitData.append('pekerjaanIbu', formData.pekerjaanIbu)
      submitData.append('namaOrangTua', formData.namaOrangTua)
      submitData.append('teleponOrangTua', formData.teleponOrangTua)
      submitData.append('email', formData.email)
      submitData.append('alamat', formData.alamat)
      
      // Data Administrasi
      submitData.append('asalSekolah', formData.asalSekolah)
      submitData.append('nomorIjazah', formData.nomorIjazah)
      submitData.append('fotoSiswa', formData.fotoSiswa)
      submitData.append('fotoKK', formData.fotoKK)
      submitData.append('fotoAktaLahir', formData.fotoAktaLahir)

      const res = await fetch('/api/ppdb', {
        method: 'POST',
        body: submitData
      })

      const data = await res.json()

      if (res.ok) {
        setMessage('Pendaftaran berhasil! Kami akan menghubungi Anda segera.')
        // Reset form
        setFormData({
          namaLengkap: '',
          tempatLahir: '',
          tanggalLahir: '',
          jenisKelamin: '',
          agama: '',
          anakKe: '',
          jumlahSaudara: '',
          namaAyah: '',
          pekerjaanAyah: '',
          namaIbu: '',
          pekerjaanIbu: '',
          namaOrangTua: '',
          teleponOrangTua: '',
          email: '',
          alamat: '',
          asalSekolah: '',
          nomorIjazah: '',
          fotoSiswa: null,
          fotoKK: null,
          fotoAktaLahir: null
        })
        setCurrentStep(1)
      } else {
        setMessage(data.error || 'Terjadi kesalahan')
      }
    } catch (error) {
      setMessage('Terjadi kesalahan saat mengirim data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d5016] via-[#3d6b1f] to-[#2d5016] text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#2d5016] px-6 py-2 rounded-full text-sm font-bold shadow-lg">
              📝 Tahun Ajaran {tahunAjaran || '2025/2026'}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">Pendaftaran Siswa Baru</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Bergabunglah bersama kami untuk masa depan yang lebih cerah dan berakhlak mulia
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-10 pb-20 sm:px-6 lg:px-8">
        {checkingStatus ? (
          <Card className="border-t-4 border-[#d4af37]">
            <div className="text-center py-12">
              <svg className="animate-spin h-12 w-12 text-[#2d5016] mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-gray-600">Memeriksa status pendaftaran...</p>
            </div>
          </Card>
        ) : !pendaftaranStatus?.isOpen ? (
          <Card className="border-t-4 border-red-500">
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Pendaftaran Belum Dibuka</h2>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">{pendaftaranStatus?.message}</p>
              
              {pendaftaranStatus?.gelombangAktif && (
                <div className={`border-2 rounded-xl p-6 max-w-md mx-auto mb-6 ${
                  pendaftaranStatus.kuotaInfo?.penuh 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <p className={`text-sm font-semibold mb-2 ${
                    pendaftaranStatus.kuotaInfo?.penuh ? 'text-red-900' : 'text-blue-900'
                  }`}>
                    {pendaftaranStatus.kuotaInfo?.penuh ? '⚠️ Kuota Penuh' : '📅 Informasi Pendaftaran'}
                  </p>
                  <p className={`font-medium ${
                    pendaftaranStatus.kuotaInfo?.penuh ? 'text-red-800' : 'text-blue-800'
                  }`}>
                    {pendaftaranStatus.gelombangAktif.gelombang}
                  </p>
                  <p className={`text-sm mt-2 ${
                    pendaftaranStatus.kuotaInfo?.penuh ? 'text-red-700' : 'text-blue-700'
                  }`}>
                    {new Date(pendaftaranStatus.gelombangAktif.tanggalMulai).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    {' - '}
                    {new Date(pendaftaranStatus.gelombangAktif.tanggalSelesai).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                  
                  {pendaftaranStatus.kuotaInfo && (
                    <div className="mt-4 pt-4 border-t border-current/20">
                      <div className="flex justify-between items-center mb-2">
                        <span className={`text-sm font-semibold ${
                          pendaftaranStatus.kuotaInfo.penuh ? 'text-red-800' : 'text-blue-800'
                        }`}>
                          Kuota Pendaftar
                        </span>
                        <span className={`text-sm font-bold ${
                          pendaftaranStatus.kuotaInfo.penuh ? 'text-red-900' : 'text-blue-900'
                        }`}>
                          {pendaftaranStatus.kuotaInfo.terisi} / {pendaftaranStatus.kuotaInfo.total}
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-white/50 rounded-full h-3 overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-500 ${
                            pendaftaranStatus.kuotaInfo.penuh 
                              ? 'bg-gradient-to-r from-red-500 to-red-600' 
                              : pendaftaranStatus.kuotaInfo.sisa <= 10
                              ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                              : 'bg-gradient-to-r from-green-500 to-green-600'
                          }`}
                          style={{ width: `${(pendaftaranStatus.kuotaInfo.terisi / pendaftaranStatus.kuotaInfo.total) * 100}%` }}
                        />
                      </div>
                      
                      <p className={`text-xs mt-2 font-medium ${
                        pendaftaranStatus.kuotaInfo.penuh 
                          ? 'text-red-700' 
                          : pendaftaranStatus.kuotaInfo.sisa <= 10
                          ? 'text-orange-700'
                          : 'text-green-700'
                      }`}>
                        {pendaftaranStatus.kuotaInfo.penuh 
                          ? '🔴 Kuota sudah penuh' 
                          : pendaftaranStatus.kuotaInfo.sisa <= 10
                          ? `⚠️ Sisa ${pendaftaranStatus.kuotaInfo.sisa} kuota lagi!`
                          : `✅ Tersisa ${pendaftaranStatus.kuotaInfo.sisa} kuota`
                        }
                      </p>
                    </div>
                  )}
                  
                  {!pendaftaranStatus.kuotaInfo && pendaftaranStatus.gelombangAktif.kuota === null && (
                    <p className="text-sm text-blue-700 mt-2">Kuota: Tidak terbatas</p>
                  )}
                </div>
              )}
              
              <div className="flex gap-4 justify-center">
                <a
                  href="/"
                  className="inline-flex items-center px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition-all"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Kembali ke Beranda
                </a>
                <a
                  href="/ppdb/syarat"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#2d5016] to-[#3d6b1f] hover:from-[#3d6b1f] hover:to-[#2d5016] text-white font-semibold rounded-xl transition-all shadow-lg"
                >
                  Lihat Syarat Pendaftaran
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </Card>
        ) : (
        <Card className="border-t-4 border-[#d4af37]">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                    currentStep >= step 
                      ? 'bg-gradient-to-r from-[#2d5016] to-[#3d6b1f] text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step}
                  </div>
                  <div className="flex-1 mx-2">
                    <div className={`h-1 rounded ${
                      currentStep > step ? 'bg-[#2d5016]' : 'bg-gray-200'
                    }`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm">
              <span className={currentStep >= 1 ? 'text-[#2d5016] font-semibold' : 'text-gray-500'}>Data Siswa</span>
              <span className={currentStep >= 2 ? 'text-[#2d5016] font-semibold' : 'text-gray-500'}>Data Orang Tua</span>
              <span className={currentStep >= 3 ? 'text-[#2d5016] font-semibold' : 'text-gray-500'}>Administrasi</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Data Calon Siswa */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#2d5016] mb-2">Data Calon Siswa</h2>
                  <p className="text-gray-600">Lengkapi data pribadi calon siswa</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap *</label>
                  <input
                    type="text"
                    required
                    value={formData.namaLengkap}
                    onChange={(e) => setFormData({...formData, namaLengkap: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tempat Lahir *</label>
                    <input
                      type="text"
                      required
                      value={formData.tempatLahir}
                      onChange={(e) => setFormData({...formData, tempatLahir: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Lahir *</label>
                    <input
                      type="date"
                      required
                      value={formData.tanggalLahir}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    {ageError && (
                      <p className="mt-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                        ⚠️ {ageError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Kelamin *</label>
                    <select
                      required
                      value={formData.jenisKelamin}
                      onChange={(e) => setFormData({...formData, jenisKelamin: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Pilih</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Agama *</label>
                    <select
                      required
                      value={formData.agama}
                      onChange={(e) => setFormData({...formData, agama: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Pilih</option>
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                      <option value="Konghucu">Konghucu</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Anak Ke</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.anakKe}
                      onChange={(e) => setFormData({...formData, anakKe: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Saudara</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.jumlahSaudara}
                      onChange={(e) => setFormData({...formData, jumlahSaudara: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!!ageError}
                    className="bg-gradient-to-r from-[#2d5016] to-[#3d6b1f] hover:from-[#3d6b1f] hover:to-[#2d5016] text-white font-bold py-3 px-8 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center"
                  >
                    <span>Lanjut</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Data Orang Tua */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#2d5016] mb-2">Data Orang Tua/Wali</h2>
                  <p className="text-gray-600">Lengkapi data orang tua atau wali calon siswa</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nama Ayah *</label>
                    <input
                      type="text"
                      required
                      value={formData.namaAyah}
                      onChange={(e) => setFormData({...formData, namaAyah: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pekerjaan Ayah</label>
                    <input
                      type="text"
                      value={formData.pekerjaanAyah}
                      onChange={(e) => setFormData({...formData, pekerjaanAyah: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nama Ibu *</label>
                    <input
                      type="text"
                      required
                      value={formData.namaIbu}
                      onChange={(e) => setFormData({...formData, namaIbu: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pekerjaan Ibu</label>
                    <input
                      type="text"
                      value={formData.pekerjaanIbu}
                      onChange={(e) => setFormData({...formData, pekerjaanIbu: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Orang Tua/Wali (Kontak Utama) *</label>
                  <input
                    type="text"
                    required
                    value={formData.namaOrangTua}
                    onChange={(e) => setFormData({...formData, namaOrangTua: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Nama yang dapat dihubungi"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon/WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={formData.teleponOrangTua}
                      onChange={(e) => setFormData({...formData, teleponOrangTua: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Alamat Lengkap *</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.alamat}
                    onChange={(e) => setFormData({...formData, alamat: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-8 rounded-xl transition-all flex items-center"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                    <span>Kembali</span>
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="bg-gradient-to-r from-[#2d5016] to-[#3d6b1f] hover:from-[#3d6b1f] hover:to-[#2d5016] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center"
                  >
                    <span>Lanjut</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Data Administrasi */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#2d5016] mb-2">Data Administrasi</h2>
                  <p className="text-gray-600">Upload dokumen yang diperlukan</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asal Sekolah (TK/RA)</label>
                    <input
                      type="text"
                      value={formData.asalSekolah}
                      onChange={(e) => setFormData({...formData, asalSekolah: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Ijazah TK (jika ada)</label>
                    <input
                      type="text"
                      value={formData.nomorIjazah}
                      onChange={(e) => setFormData({...formData, nomorIjazah: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800 mb-2">
                      <span className="font-bold">ℹ️ Informasi:</span> Ukuran maksimal file 5MB. Format: JPG, PNG, PDF
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Foto Calon Siswa (3x4) *</label>
                    <input
                      type="file"
                      required
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange(e, 'fotoSiswa')}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    {formData.fotoSiswa && (
                      <p className="mt-1 text-sm text-green-600">✓ {formData.fotoSiswa.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Fotocopy Kartu Keluarga (KK) *</label>
                    <input
                      type="file"
                      required
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange(e, 'fotoKK')}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    {formData.fotoKK && (
                      <p className="mt-1 text-sm text-green-600">✓ {formData.fotoKK.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Fotocopy Akta Kelahiran *</label>
                    <input
                      type="file"
                      required
                      accept="image/*,.pdf"
                      onChange={(e) => handleFileChange(e, 'fotoAktaLahir')}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    {formData.fotoAktaLahir && (
                      <p className="mt-1 text-sm text-green-600">✓ {formData.fotoAktaLahir.name}</p>
                    )}
                  </div>
                </div>

                {message && (
                  <div className={`p-4 rounded-lg ${message.includes('berhasil') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message}
                  </div>
                )}

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-8 rounded-xl transition-all flex items-center"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                    <span>Kembali</span>
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-gradient-to-r from-[#2d5016] to-[#3d6b1f] hover:from-[#3d6b1f] hover:to-[#2d5016] text-white font-bold py-3 px-8 rounded-xl transition-all disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <span>Kirim Pendaftaran</span>
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </Card>
        )}
      </div>
    </div>
  )
}

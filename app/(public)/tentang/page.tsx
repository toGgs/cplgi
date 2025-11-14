import Card from '@/components/Card'
import SchoolLogo from '@/components/SchoolLogo'

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d5016] via-[#3d6b1f] to-[#2d5016] text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#2d5016] px-6 py-2 rounded-full text-sm font-bold shadow-lg">
              🏫 Profil Sekolah
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">Tentang SDIT An-Najm</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Mengenal lebih dekat visi, misi, dan fasilitas sekolah kami
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-10 pb-20 sm:px-6 lg:px-8 relative">
        {/* Floating Ornaments */}
        <div className="hidden lg:block">
          <div className="absolute top-10 right-5 w-3 h-3 bg-[#d4af37]/40 rounded-full animate-pulse shadow-lg shadow-[#d4af37]/20"></div>
          <div className="absolute top-32 left-10 w-2 h-2 bg-[#f4d03f]/50 rounded-full animate-pulse shadow-lg shadow-[#f4d03f]/20" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-40 right-20 w-2.5 h-2.5 bg-[#d4af37]/35 rounded-full animate-pulse shadow-lg shadow-[#d4af37]/15" style={{animationDelay: '1s'}}></div>
        </div>
      
      {/* Profil Sekolah */}
      <section className="mb-20 relative">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#d4af37]/20 to-[#f4d03f]/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#f4d03f]/15 to-transparent rounded-full blur-3xl -z-10"></div>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
            {/* Logo Section */}
            <div className="md:col-span-2 bg-gradient-to-br from-[#2d5016] via-[#3d6b1f] to-[#2d5016] p-10 md:p-12 flex items-center justify-center relative">
              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
              </div>
              
              {/* Decorative circles */}
              <div className="absolute top-5 right-5 w-20 h-20 border-2 border-white/10 rounded-full"></div>
              <div className="absolute bottom-5 left-5 w-16 h-16 border-2 border-[#d4af37]/20 rounded-full"></div>
              
              <div className="text-center relative z-10 space-y-8">
                {/* Logo with glow */}
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-3xl blur-2xl opacity-50"></div>
                  <div className="relative bg-white/10 backdrop-blur-sm p-6 rounded-3xl border-2 border-white/20">
                    <SchoolLogo size="xl" />
                  </div>
                </div>
                
                {/* School Name */}
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white tracking-wide">SDIT AN-NAJM</h3>
                  <div className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] px-6 py-2 rounded-full">
                    <p className="text-[#1a3a0f] font-bold text-lg">Rabbani</p>
                  </div>
                </div>
                
                {/* Established Year */}
                <div className="pt-6 border-t border-white/20">
                  <p className="text-white/80 text-sm mb-2 tracking-wider">BERDIRI SEJAK</p>
                  <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-3 rounded-2xl border border-white/20">
                    <p className="text-5xl font-bold text-[#d4af37]">2017</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="md:col-span-3 p-8 md:p-10">
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-2 rounded-full text-sm font-bold shadow-md">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Profil Sekolah
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-6">Sekolah Dasar Islam Terpadu</h2>
              <div className="space-y-5">
                <p className="text-gray-700 leading-relaxed text-lg">
                  <span className="font-bold text-[#2d5016]">SDIT An-Najm Rabbani</span> adalah Sekolah Dasar Islam Terpadu yang berkomitmen untuk membentuk generasi Qurani yang berakhlak mulia, cerdas, dan berprestasi.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Dengan menggabungkan <span className="font-semibold text-[#2d5016]">kurikulum nasional</span> dan <span className="font-semibold text-[#2d5016]">kurikulum khas Islam</span>, kami menghadirkan pendidikan yang holistik dan seimbang antara ilmu pengetahuan umum dan agama.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border-l-4 border-[#d4af37]">
                    <p className="text-sm text-gray-600 mb-1">Akreditasi</p>
                    <p className="text-2xl font-bold text-[#2d5016]">A</p>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border-l-4 border-[#2d5016]">
                    <p className="text-sm text-gray-600 mb-1">Jumlah Siswa</p>
                    <p className="text-2xl font-bold text-[#2d5016]">200+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="mb-20 relative">
        {/* Decorative Elements */}
        <div className="absolute -top-10 left-10 w-20 h-20 border-4 border-[#d4af37]/30 rounded-full -z-10 animate-pulse shadow-lg shadow-[#d4af37]/10"></div>
        <div className="absolute top-20 right-20 w-32 h-32 border-4 border-[#f4d03f]/20 rounded-full -z-10"></div>
        <div className="absolute bottom-10 left-1/4 w-16 h-16 bg-[#f4d03f]/20 rounded-full -z-10 animate-pulse shadow-xl shadow-[#f4d03f]/20" style={{animationDelay: '0.5s'}}></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visi */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-[#2d5016] hover:shadow-2xl transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2d5016] to-[#3d6b1f] rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-[#2d5016]">Visi Kami</h2>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border-l-4 border-[#d4af37]">
              <p className="text-gray-700 leading-relaxed text-lg">
                Menjadi lembaga pendidikan Islam terpadu yang <span className="font-bold text-[#2d5016]">unggul</span> dalam membentuk generasi Qurani 
                yang berakhlak mulia, cerdas, mandiri, dan berwawasan global.
              </p>
            </div>
          </div>

          {/* Misi */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-[#d4af37] hover:shadow-2xl transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-[#1a3a0f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-[#2d5016]">Misi Kami</h2>
            </div>
            <ul className="space-y-3">
              {[
                'Menyelenggarakan pendidikan berbasis Al-Quran dan As-Sunnah',
                'Mengembangkan potensi akademik dan non-akademik siswa',
                'Membentuk karakter Islami yang kuat',
                'Menciptakan lingkungan belajar yang kondusif'
              ].map((misi, index) => (
                <li key={index} className="flex items-start gap-3 bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border-l-4 border-[#2d5016] hover:shadow-md transition-shadow">
                  <div className="w-7 h-7 bg-gradient-to-br from-[#2d5016] to-[#3d6b1f] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{misi}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fasilitas Sekolah */}
      <section className="relative">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-[#d4af37]/15 to-[#f4d03f]/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-0 w-56 h-56 bg-gradient-to-tl from-[#f4d03f]/20 to-transparent rounded-full blur-3xl -z-10"></div>
        <div className="absolute top-1/2 right-10 w-24 h-24 border-2 border-[#d4af37]/30 rounded-full -z-10 shadow-lg shadow-[#d4af37]/10"></div>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Fasilitas Lengkap
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Fasilitas Sekolah</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Sarana dan prasarana lengkap untuk mendukung pembelajaran optimal</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏫', title: 'Ruang Kelas', desc: 'Ruang kelas ber-AC dengan kapasitas maksimal 25 siswa', color: 'from-[#2d5016] to-[#3d6b1f]' },
              { icon: '🔬', title: 'Laboratorium', desc: 'Lab komputer dan sains yang lengkap', color: 'from-[#3d6b1f] to-[#2d5016]' },
              { icon: '📚', title: 'Perpustakaan', desc: 'Koleksi buku yang beragam dan ruang baca nyaman', color: 'from-[#d4af37] to-[#f4d03f]' },
              { icon: '🕌', title: 'Masjid', desc: 'Masjid sekolah untuk kegiatan ibadah', color: 'from-[#f4d03f] to-[#d4af37]' },
              { icon: '⚽', title: 'Lapangan', desc: 'Lapangan olahraga dan area bermain', color: 'from-[#2d5016] to-[#3d6b1f]' },
              { icon: '🍽️', title: 'Kantin', desc: 'Kantin sehat dengan menu bergizi', color: 'from-[#d4af37] to-[#f4d03f]' }
            ].map((facility, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-100 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${facility.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl">{facility.icon}</span>
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#2d5016]">{facility.title}</h3>
                <p className="text-gray-600 leading-relaxed">{facility.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}

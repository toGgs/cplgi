import Hero from '@/components/Hero'
import Card from '@/components/Card'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import Image from 'next/image'
import TestimoniCarousel from '@/components/TestimoniCarousel'
import GaleriShowcase from '@/components/GaleriShowcase'
import PPDBSection from '@/components/PPDBSection'

export const dynamic = 'force-dynamic'

export default async function Home() {
  // Fetch data
  const [recentBerita, galeriPhotos] = await Promise.all([
    prisma.berita.findMany({
      where: { published: true },
      take: 3,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.galeri.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' }
    })
  ])

  return (
    <div className="bg-gray-50 relative overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamic-pattern-home" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="30" fill="none" stroke="#2d5016" strokeWidth="1"/>
              <circle cx="50" cy="50" r="20" fill="none" stroke="#d4af37" strokeWidth="0.5"/>
              <path d="M 50 20 L 50 80 M 20 50 L 80 50" stroke="#2d5016" strokeWidth="0.5"/>
              <circle cx="50" cy="50" r="3" fill="#d4af37"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern-home)"/>
        </svg>
      </div>
      
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-20 sm:px-6 lg:px-8 relative">
        {/* Floating Ornaments - Hidden on mobile */}
        <div className="hidden lg:block">
          {/* Top ornaments */}
          <div className="absolute top-10 right-5 w-3 h-3 bg-[#d4af37]/40 rounded-full animate-pulse shadow-lg shadow-[#d4af37]/20"></div>
          <div className="absolute top-32 right-20 w-2 h-2 bg-[#f4d03f]/50 rounded-full animate-pulse shadow-lg shadow-[#f4d03f]/20" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-56 right-10 w-2.5 h-2.5 bg-[#d4af37]/35 rounded-full animate-pulse shadow-lg shadow-[#d4af37]/15" style={{animationDelay: '1s'}}></div>
          
          {/* Left ornaments */}
          <div className="absolute top-40 left-5 w-2.5 h-2.5 bg-[#f4d03f]/45 rounded-full animate-pulse shadow-lg shadow-[#f4d03f]/20" style={{animationDelay: '0.3s'}}></div>
          <div className="absolute top-96 left-10 w-2 h-2 bg-[#d4af37]/50 rounded-full animate-pulse shadow-lg shadow-[#d4af37]/20" style={{animationDelay: '0.8s'}}></div>
          
          {/* Middle ornaments */}
          <div className="absolute top-[30rem] right-1/4 w-3 h-3 bg-[#f4d03f]/40 rounded-full animate-pulse shadow-lg shadow-[#f4d03f]/20" style={{animationDelay: '1.2s'}}></div>
          <div className="absolute top-[50rem] left-1/4 w-2 h-2 bg-[#d4af37]/45 rounded-full animate-pulse shadow-lg shadow-[#d4af37]/20" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        {/* Sambutan Kepala Sekolah */}
        <section className="mb-20 relative">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#d4af37]/20 to-[#f4d03f]/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#f4d03f]/15 to-transparent rounded-full blur-3xl -z-10"></div>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
              {/* Foto Kepala Sekolah */}
              <div className="md:col-span-2">
                <div className="relative h-64 md:h-full bg-gradient-to-br from-[#2d5016] via-[#3d6b1f] to-[#2d5016]">
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="text-center text-white">
                      <div className="w-32 h-32 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                        <span className="text-6xl">👨‍🏫</span>
                      </div>
                      <p className="text-base font-bold mb-1">Kepala Sekolah</p>
                      <p className="text-sm text-[#d4af37]">SDIT AN-NAJM Rabbani</p>
                    </div>
                  </div>
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                  </div>
                </div>
              </div>

              {/* Sambutan */}
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <div className="mb-5">
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-2 rounded-full text-sm font-bold shadow-md">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Sambutan Kepala Sekolah
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#2d5016] mb-4">
                  Assalamu'alaikum Warahmatullahi Wabarakatuh
                </h2>
                <div className="space-y-4 mb-6">
                  <p className="text-gray-700 leading-relaxed text-base">
                    <span className="text-[#d4af37] font-bold text-2xl">"</span>
                    Kami berkomitmen mencetak generasi Rabbani yang unggul dalam ilmu dan amal, dengan dasar Al-Qur'an dan akhlak mulia.
                    <span className="text-[#d4af37] font-bold text-2xl">"</span>
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    SDIT AN-NAJM Rabbani hadir sebagai wadah pendidikan yang mengintegrasikan nilai-nilai Islam dalam setiap aspek pembelajaran, 
                    membentuk siswa yang cerdas, berakhlak mulia, dan siap menghadapi tantangan masa depan.
                  </p>
                </div>
                <Link 
                  href="/tentang"
                  className="inline-flex items-center gap-2 text-[#2d5016] hover:text-[#d4af37] font-semibold transition-all group w-fit"
                >
                  <span>Baca Selengkapnya</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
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
          {/* Geometric shapes */}
          <div className="absolute top-1/3 right-10 w-12 h-12 border-2 border-[#d4af37]/25 rotate-45 -z-10 shadow-lg shadow-[#d4af37]/10"></div>
          <div className="absolute bottom-1/4 left-10 w-8 h-8 bg-[#f4d03f]/15 rotate-12 -z-10"></div>
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Visi & Misi Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Arah & Tujuan Pendidikan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Komitmen kami dalam membentuk generasi Qurani yang unggul</p>
          </div>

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
                <h3 className="text-2xl font-bold text-[#2d5016]">Visi</h3>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border-l-4 border-[#d4af37]">
                <p className="text-gray-700 leading-relaxed text-base">
                  Menjadi sekolah unggulan dalam membentuk generasi Qurani yang berprestasi dan berakhlak mulia.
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
                <h3 className="text-2xl font-bold text-[#2d5016]">Misi</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Menanamkan kecintaan terhadap Al-Qur\'an sejak dini',
                  'Mengintegrasikan nilai Islam dalam seluruh kegiatan belajar',
                  'Mengembangkan potensi akademik dan non-akademik siswa'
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

        {/* Program Unggulan */}
        <section className="mb-20 relative">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-[#d4af37]/15 to-[#f4d03f]/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 right-0 w-56 h-56 bg-gradient-to-tl from-[#f4d03f]/20 to-transparent rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-1/2 right-10 w-24 h-24 border-2 border-[#d4af37]/30 rounded-full -z-10 shadow-lg shadow-[#d4af37]/10"></div>
          <div className="absolute bottom-20 left-20 w-12 h-12 bg-[#f4d03f]/20 rounded-full -z-10 shadow-lg shadow-[#f4d03f]/15"></div>
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Program Unggulan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Program Terbaik Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Program-program berkualitas untuk mengembangkan potensi siswa secara optimal</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📖', title: 'Tahfidzul Qur\'an', desc: 'Program hafalan bertahap sejak kelas 1', color: 'from-[#2d5016] to-[#3d6b1f]' },
              { icon: '🧠', title: 'Full Day School', desc: 'Kegiatan belajar terpadu dari pagi sampai sore', color: 'from-[#3d6b1f] to-[#2d5016]' },
              { icon: '🗣️', title: 'Public Speaking Islami', desc: 'Melatih siswa berani berbicara dengan adab', color: 'from-[#d4af37] to-[#f4d03f]' },
              { icon: '🕌', title: 'Shalat Berjamaah', desc: 'Pembiasaan ibadah Dhuha & Dzuhur harian', color: 'from-[#f4d03f] to-[#d4af37]' }
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 p-6 border border-gray-100 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl">{program.icon}</span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-[#2d5016]">{program.title}</h3>
                <p className="text-gray-600 leading-relaxed">{program.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Galeri Sekolah */}
        <section className="mb-20 relative">
          {/* Decorative Elements */}
          <div className="absolute -top-10 right-1/4 w-40 h-40 bg-gradient-to-br from-[#d4af37]/20 to-[#f4d03f]/10 rounded-full blur-2xl -z-10"></div>
          <div className="absolute top-20 left-10 w-28 h-28 border-4 border-[#d4af37]/25 rounded-full -z-10 shadow-lg shadow-[#d4af37]/10"></div>
          <div className="absolute bottom-0 right-10 w-20 h-20 bg-[#f4d03f]/25 rounded-full -z-10 shadow-xl shadow-[#f4d03f]/20"></div>
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Galeri Sekolah
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Dokumentasi Kegiatan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Momen berharga dan suasana belajar di SDIT An-Najm Rabbani</p>
          </div>

          <GaleriShowcase photos={galeriPhotos} />
        </section>

        {/* Prestasi */}
        <section className="mb-20 relative">
          {/* Decorative Elements */}
          <div className="absolute top-10 right-0 w-64 h-64 bg-gradient-to-bl from-[#f4d03f]/20 to-[#d4af37]/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-10 left-0 w-48 h-48 bg-gradient-to-tr from-[#d4af37]/15 to-transparent rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-1/3 left-10 w-16 h-16 border-2 border-[#d4af37]/35 rounded-full -z-10 animate-pulse shadow-lg shadow-[#d4af37]/15"></div>
          <div className="absolute bottom-1/4 right-20 w-24 h-24 bg-[#f4d03f]/15 rounded-full -z-10 shadow-lg shadow-[#f4d03f]/10"></div>
          {/* Star ornaments */}
          <div className="absolute top-20 left-1/4 text-[#d4af37]/40 text-2xl -z-10 animate-pulse drop-shadow-lg" style={{animationDelay: '0.3s'}}>✦</div>
          <div className="absolute bottom-20 right-1/3 text-[#f4d03f]/35 text-xl -z-10 animate-pulse drop-shadow-lg" style={{animationDelay: '0.7s'}}>✦</div>
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Prestasi Siswa
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Pencapaian Membanggakan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Prestasi gemilang siswa-siswi SDIT An-Najm Rabbani</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏆', title: 'Juara 1 Lomba Tahfidz', desc: 'Lomba Tahfidz Tingkat Kota 2024', color: 'from-[#d4af37] to-[#f4d03f]' },
              { icon: '🥇', title: 'Juara Umum Olimpiade', desc: 'Olimpiade Matematika SD 2024', color: 'from-[#2d5016] to-[#3d6b1f]' },
              { icon: '🥈', title: 'Best Presentation', desc: 'Kompetisi Presentasi Islami 2024', color: 'from-[#3d6b1f] to-[#2d5016]' }
            ].map((prestasi, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 p-8 border border-gray-100 text-center group">
                <div className={`w-24 h-24 bg-gradient-to-br ${prestasi.color} rounded-2xl flex items-center justify-center mb-5 shadow-xl mx-auto group-hover:scale-110 transition-transform`}>
                  <span className="text-5xl">{prestasi.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#2d5016]">{prestasi.title}</h3>
                <p className="text-gray-600">{prestasi.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Berita & Kegiatan */}
        <section className="mb-20 relative">
          {/* Decorative Elements */}
          <div className="absolute -top-20 left-1/4 w-56 h-56 bg-gradient-to-br from-[#d4af37]/15 to-[#f4d03f]/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-40 right-0 w-40 h-40 border-4 border-[#d4af37]/25 rounded-full -z-10 shadow-lg shadow-[#d4af37]/10"></div>
          <div className="absolute bottom-20 left-10 w-32 h-32 bg-[#f4d03f]/20 rounded-full blur-2xl -z-10 shadow-xl shadow-[#f4d03f]/15"></div>
          <div className="absolute bottom-0 right-1/3 w-20 h-20 border-2 border-[#d4af37]/30 rounded-full -z-10 shadow-lg shadow-[#d4af37]/10"></div>
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Berita & Kegiatan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Informasi Terbaru</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Update kegiatan dan berita terkini dari SDIT An-Najm Rabbani</p>
          </div>

          {recentBerita.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recentBerita.map((berita) => (
                  <div key={berita.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden border border-gray-100 group">
                    <div className="relative aspect-video bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                      {berita.gambar && (
                        <Image
                          src={berita.gambar}
                          alt={berita.judul}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      <div className="absolute top-3 left-3">
                        <span className="bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-3 py-1 rounded-full text-xs font-bold">
                          {berita.kategori}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{new Date(berita.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#2d5016] line-clamp-2 group-hover:text-[#d4af37] transition-colors">{berita.judul}</h3>
                      <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">{berita.konten.substring(0, 120)}...</p>
                      <Link 
                        href={`/berita/${berita.slug}`}
                        className="inline-flex items-center gap-2 text-[#2d5016] hover:text-[#d4af37] font-semibold text-sm transition-all group/link"
                      >
                        <span>Baca Selengkapnya</span>
                        <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-10">
                <Link 
                  href="/berita"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2d5016] to-[#3d6b1f] hover:from-[#3d6b1f] hover:to-[#2d5016] text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <span>Lihat Semua Berita</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <Card className="text-center py-12">
              <span className="text-6xl mb-4 block">📰</span>
              <p className="text-gray-500">Berita akan segera hadir</p>
            </Card>
          )}
        </section>

        {/* Testimoni */}
        <section className="mb-20 relative">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-[#d4af37]/20 to-[#f4d03f]/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-20 right-20 w-48 h-48 bg-gradient-to-tl from-[#f4d03f]/15 to-transparent rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-10 left-1/3 w-28 h-28 border-4 border-[#d4af37]/30 rounded-full -z-10 shadow-lg shadow-[#d4af37]/15"></div>
          <div className="absolute top-1/2 right-10 w-16 h-16 bg-[#f4d03f]/20 rounded-full -z-10 shadow-lg shadow-[#f4d03f]/15"></div>
          <div className="text-center mb-12">
            <span className="inline-block bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#1a3a0f] px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              Testimoni
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-3">Kata Wali Murid</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Pengalaman dan kepercayaan orang tua terhadap SDIT An-Najm Rabbani</p>
          </div>

          <TestimoniCarousel />
        </section>

        {/* CTA PPDB */}
        <PPDBSection />
      </div>
    </div>
  )
}

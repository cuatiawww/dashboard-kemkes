"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { tenagaKesehatan } from '@/data';

const healthWorkersData = tenagaKesehatan.petaResponTenaga;

export default function PetaResponPage() {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = healthWorkersData.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen">
       {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-8">
            {/* Title */}
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                DASHBOARD PENANGANAN KESEHATAN<br />
                <span className="text-primary">PROVINSI ACEH, SUMATERA UTARA, SUMATERA BARAT</span><br />
                <span className="text-gray-700">TAHUN 2025</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
                Dashboard ini menyajikan pemantauan terpadu kondisi kesehatan, respons kedaruratan, dan capaian layanan di Provinsi Aceh, Sumatera Utara, dan Sumatera Barat sebagai dasar pengambilan keputusan strategis penanganan kesehatan tahun 2025.
              </p>
            </div>

            {/* Info Card */}
            <Card className="border-2 border-primary/30 bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Peta Sebaran Respon
                    </h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Visualisasi distribusi tim respon kesehatan dan tenaga medis di tiga provinsi terdampak untuk koordinasi penanganan krisis kesehatan secara efektif.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* PETA RESPON Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
              {/* Left Content */}
              <div className="p-12 lg:p-16 text-white">
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6">
                  Informasi Peta Respon
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  PETA RESPON
                </h2>

                <p className="text-xl text-white/90 mb-10 leading-relaxed">
                  Visualisasi distribusi tim respon kesehatan dan tenaga medis di tiga provinsi terdampak untuk koordinasi penanganan krisis kesehatan secara efektif.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <button className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className="text-sm">Total EMT: 45</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="text-sm">Total HEOC: 12</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-sm">Total Tenaga Cadangan Kesehatan: 850</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span className="text-sm">Total Relawan: 1,523</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors col-span-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm">Total PSC 119: 28</span>
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative h-[400px] lg:h-[600px] bg-gradient-to-br from-primary/5 to-transparent">
                <div className="absolute inset-0 p-8 lg:p-12">
                  <img
                    src="/assets-dashboard/presiden.jpeg"
                    alt="Peta Respon"
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PETA SEBARAN RESPON Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              PETA SEBARAN RESPON
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Peta interaktif ini menunjukkan lokasi pasti tim respon, fasilitas kesehatan darurat, dan posko bantuan di setiap provinsi. Informasi ini sangat penting untuk koordinasi lapangan, alokasi sumber daya, dan memastikan respons kesehatan dapat menjangkau seluruh area terdampak secara efisien.
            </p>
            <button className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 mt-3 rounded-lg transition-colors">
              Lihat Peta Lengkap
            </button>
          </div>

          {/* Map */}
          <Card className="border-2 border-gray-200 shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-100 to-blue-50">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4072553.9929394857!2d96.5!3d2.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDAnMDAuMCJOIDk4wrAwMCcwMC4wIkU!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* TENAGA KESEHATAN Table Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                TENAGA KESEHATAN
              </h3>

              {/* Table Controls */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Show</span>
                  <select
                    value={entriesPerPage}
                    onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                    className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <span className="text-sm text-gray-600">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Search:</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari tenaga kesehatan..."
                    className="border border-gray-300 rounded px-4 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-bold text-gray-700">
                        TENAGA KESEHATAN
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        PROVINSI ACEH
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        PROVINSI SUMUT
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        PROVINSI SUMBAR
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.length > 0 ? (
                      filteredData.slice(0, entriesPerPage).map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 text-sm font-medium text-gray-800">
                            {item.category}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                            {item.aceh.toLocaleString()}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                            {item.sumut.toLocaleString()}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                            {item.sumbar.toLocaleString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                          Tidak ada data yang tersedia
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Info */}
              <div className="mt-4 text-sm text-gray-600">
                Showing {Math.min(entriesPerPage, filteredData.length)} of {filteredData.length} entries
                {searchQuery && ` (filtered from ${healthWorkersData.length} total entries)`}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
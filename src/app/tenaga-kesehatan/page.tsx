/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { tenagaKesehatan } from '@/data';

const tenagaKesehatanProvinsiData = tenagaKesehatan.tenagaPerProvinsi;
const rasioTenagaKesehatanData = tenagaKesehatan.rasioPerPenduduk;
const spesialisData = tenagaKesehatan.spesialisData;
const ketersediaanData = tenagaKesehatan.ketersediaanData;
const trendRekrutmenData = tenagaKesehatan.trendRekrutmen;
const detailTenagaKesehatanData = tenagaKesehatan.detailKategori;
const lokasiPenempatanData = tenagaKesehatan.lokasiPenempatan;

export default function TenagaKesehatanPage() {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredData = detailTenagaKesehatanData.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalEntries = filteredData.length;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="bg-gray-50 min-h-screen">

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
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            TENAGA KESEHATAN
                          </h3>
                          <p className="text-base text-gray-700 leading-relaxed">
                           Dashboard komprehensif untuk monitoring ketersediaan, distribusi, dan kualifikasi tenaga kesehatan di tiga provinsi, memastikan pemerataan SDM kesehatan dan respons optimal terhadap kebutuhan pelayanan.
               </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

      {/* TENAGA KESEHATAN Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
              {/* Left Content */}
              <div className="p-12 lg:p-16 text-white">
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6">
                  Informasi Tenaga Kesehatan
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  TENAGA KESEHATAN
                </h2>

                <p className="text-xl text-white/90 mb-10 leading-relaxed">
                  Sistem monitoring terpadu untuk memastikan ketersediaan dan distribusi tenaga kesehatan yang memadai dalam memberikan pelayanan optimal kepada masyarakat di wilayah terdampak.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <button className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-sm">Total Dokter: 1,468</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-sm">Total Perawat: 3,899</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span className="text-sm">Total Bidan: 1,743</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    <span className="text-sm">Total Spesialis: 1,090</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors col-span-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">Total SDM Kesehatan: 8,983</span>
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative h-[400px] lg:h-[600px] bg-gradient-to-br from-primary/5 to-transparent">
                <div className="absolute inset-0 p-8 lg:p-12">
                  <img
                    src="/assets-dashboard/presiden.jpeg"
                    alt="Tenaga Kesehatan"
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DISTRIBUSI TENAGA KESEHATAN Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              DISTRIBUSI TENAGA KESEHATAN PER PROVINSI
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Visualisasi distribusi berbagai kategori tenaga kesehatan di tiga provinsi untuk memastikan pemerataan SDM kesehatan.
            </p>
          </div>

          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={tenagaKesehatanProvinsiData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="provinsi" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="dokter" fill="#047D78" name="Dokter" />
                  <Bar dataKey="perawat" fill="#00B0AA" name="Perawat" />
                  <Bar dataKey="bidan" fill="#60D5D0" name="Bidan" />
                  <Bar dataKey="farmasi" fill="#2DD4BF" name="Farmasi" />
                  <Bar dataKey="kesmas" fill="#F59E0B" name="Kesmas" />
                  <Bar dataKey="spesialis" fill="#8B5CF6" name="Spesialis" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* RASIO & KETERSEDIAAN Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              RASIO & TINGKAT KETERSEDIAAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Analisis rasio tenaga kesehatan per 10,000 penduduk dan tingkat ketersediaan untuk evaluasi kecukupan SDM kesehatan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Rasio Bar Chart */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Rasio per 10,000 Penduduk
                </h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={rasioTenagaKesehatanData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="kategori" angle={-15} textAnchor="end" height={80} style={{ fontSize: '12px' }} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="aceh" fill="#047D78" name="Aceh" />
                    <Bar dataKey="sumut" fill="#00B0AA" name="Sumut" />
                    <Bar dataKey="sumbar" fill="#60D5D0" name="Sumbar" />
                    <Bar dataKey="standar" fill="#EF4444" name="Standar WHO" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Radar Chart Ketersediaan */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Tingkat Ketersediaan (%)
                </h3>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart data={ketersediaanData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" style={{ fontSize: '12px' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="Ketersediaan" dataKey="A" stroke="#047D78" fill="#047D78" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* DISTRIBUSI SPESIALIS Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              DISTRIBUSI DOKTER SPESIALIS
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Breakdown distribusi dokter spesialis berdasarkan bidang keahlian untuk identifikasi kebutuhan spesialisasi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pie Chart */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6 text-center">
                  Distribusi Spesialis
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={spesialisData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {spesialisData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any, name: any) => {
                        const total = spesialisData.reduce((sum, item) => sum + item.value, 0);
                        const percentage = ((Number(value) / total) * 100).toFixed(1);
                        return [`${value} (${percentage}%)`, name];
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Legend */}
                <div className="mt-4 space-y-2">
                  {spesialisData.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{item.value} orang</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Lokasi Penempatan */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Distribusi Berdasarkan Lokasi Penempatan
                </h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={lokasiPenempatanData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="lokasi" type="category" width={120} />
                    <Tooltip />
                    <Bar dataKey="jumlah" fill="#047D78" name="Jumlah Tenaga" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* TREN REKRUTMEN Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              TREN REKRUTMEN TENAGA KESEHATAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Monitoring tren rekrutmen tenaga kesehatan dalam 6 bulan terakhir untuk evaluasi strategi penambahan SDM.
            </p>
          </div>

          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={trendRekrutmenData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bulan" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="dokter" stroke="#047D78" strokeWidth={3} name="Dokter" />
                  <Line type="monotone" dataKey="perawat" stroke="#00B0AA" strokeWidth={3} name="Perawat" />
                  <Line type="monotone" dataKey="bidan" stroke="#60D5D0" strokeWidth={3} name="Bidan" />
                  <Line type="monotone" dataKey="spesialis" stroke="#8B5CF6" strokeWidth={3} name="Spesialis" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* DETAIL TENAGA KESEHATAN Table Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              DETAIL TENAGA KESEHATAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Data lengkap distribusi tenaga kesehatan berdasarkan kategori dan provinsi untuk analisis mendalam kebutuhan SDM.
            </p>
          </div>

          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              {/* Table Controls */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Show</span>
                  <select
                    value={entriesPerPage}
                    onChange={(e) => {
                      setEntriesPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                  <span className="text-sm text-gray-600">entries</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Search:</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Cari kategori tenaga kesehatan..."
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
                        KATEGORI TENAGA KESEHATAN
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        ACEH
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        SUMUT
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        SUMBAR
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                        TOTAL
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.map((item) => (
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
                        <td className="border border-gray-300 px-4 py-3 text-sm text-center font-bold text-primary">
                          {item.total.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Info and Controls */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1} to {endIndex} of {totalEntries} entries
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>
                  
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-4 py-2 border rounded text-sm font-medium transition-colors ${
                        currentPage === i + 1
                          ? 'bg-primary text-white border-primary'
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
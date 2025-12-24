"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Brush
} from 'recharts';
import { korban, penyakit, bencanaInfo } from '@/data';

export default function DampakKesehatanPage() {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState<'aceh' | 'sumut' | 'sumbar'>('aceh');

  // Data dari JSON
  const { meninggal, lukaBerat, lukaRingan, hilang, pengungsi } = korban.totalKorban;
  const kabupatenAcehData = korban.kabupatenData.aceh;
  const kabupatenSumutData = korban.kabupatenData.sumut;
  const kabupatenSumbarData = korban.kabupatenData.sumbar;
  const penyakitDataList = penyakit.penyakitPerProvinsi;

  // Filter data penyakit 
  const filteredData = penyakitDataList.filter((item) =>
    item.penyakit.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Page
  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentData = filteredData.slice(startIndex, endIndex);


  const getTop10Penyakit = (provinsiKey: 'aceh' | 'sumut' | 'sumbar') => {
    return penyakitDataList
      .filter(p => typeof p[provinsiKey] === 'number' && p[provinsiKey] > 0)
      .sort((a, b) => (b[provinsiKey] as number) - (a[provinsiKey] as number))
      .slice(0, 10)
      .map((p, index) => ({
        rank: index + 1,
        penyakit: p.penyakit,
        jumlah: p[provinsiKey]
      }));
  };

  const top10Data = getTop10Penyakit(activeTab);

  // Format tanggal
  const tanggalData = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-8">
            {/* Title */}
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {bencanaInfo.heroContent.title}<br />
                <span className="text-primary">{bencanaInfo.heroContent.provinsi}</span><br />
                <span className="text-gray-700">{bencanaInfo.heroContent.tahun}</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
                {bencanaInfo.heroContent.subtitle}
              </p>
            </div>

            {/* Info Card */}
            <Card className="border-2 border-primary/30 bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Dampak Kesehatan
                    </h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Monitoring dampak krisis terhadap kondisi kesehatan masyarakat di tiga provinsi terdampak untuk respons cepat dan penanganan yang tepat sasaran.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* DAMPAK KESEHATAN Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
              {/* Left Content */}
              <div className="p-12 lg:p-16 text-white">
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6">
                  Informasi Dampak Kesehatan
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  DAMPAK KESEHATAN
                </h2>

                <p className="text-xl text-white/90 mb-10 leading-relaxed">
                  Krisis yang terjadi telah memberikan dampak signifikan terhadap sektor kesehatan. Data berikut menunjukkan jumlah korban jiwa, luka-luka, dan pengungsi yang memerlukan perhatian medis segera.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <button className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-sm">Korban Meninggal: {meninggal}</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-sm">Luka Berat: {lukaBerat}</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-sm">Luka Ringan: {lukaRingan.toLocaleString()}</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">Hilang: {hilang}</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors col-span-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="text-sm">Pengungsi: {pengungsi.toLocaleString()}</span>
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative h-[400px] lg:h-[600px] bg-gradient-to-br from-primary/5 to-transparent">
                <div className="absolute inset-0 p-8 lg:p-12">
                  <img
                    src={bencanaInfo.heroContent.gambar}
                    alt="Dampak Kesehatan"
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TREND PANTAUAN HARIAN KORBAN Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              TREN PANTAUAN HARIAN KORBAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed mb-2">
              Pemantauan harian secara real-time terhadap jumlah korban sejak hari bencana (20 November 2025) hingga hari ini untuk mengidentifikasi tren, mengevaluasi efektivitas respons, dan mengantisipasi kebutuhan sumber daya medis di masa depan.
            </p>
            <p className="text-sm text-gray-500 italic">
              Data per tanggal: {tanggalData}
            </p>
          </div>

  
          <div className="mb-8">
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Tren Harian Korban (20 November 2025 - Hari Ini)
                </h3>
                <ResponsiveContainer width="100%" height={500}>
                  <LineChart
                    data={korban.trendHarian}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis
                      dataKey="tanggal"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      style={{ fontSize: '10px' }}
                    />
                  
                    <YAxis
                      yAxisId="left"
                      label={{ value: 'Jumlah Korban', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                      style={{ fontSize: '11px' }}
                    />
                   
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      label={{ value: 'Jumlah Pengungsi', angle: 90, position: 'insideRight', style: { fontSize: '12px' } }}
                      style={{ fontSize: '11px' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid #ccc',
                        borderRadius: '8px',
                        padding: '10px'
                      }}
                      formatter={(value) => new Intl.NumberFormat('id-ID').format(Number(value))}
                    />
                    <Legend
                      wrapperStyle={{ paddingTop: '20px' }}
                      iconType="line"
                    />
                    <Brush
                      dataKey="tanggal"
                      height={30}
                      stroke="#047D78"
                      fill="#f0f0f0"
                      y={420}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="meninggal"
                      stroke="#EF4444"
                      strokeWidth={3}
                      name="Korban Meninggal"
                      dot={{ r: 3 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="lukaBerat"
                      stroke="#F97316"
                      strokeWidth={3}
                      name="Luka Berat"
                      dot={{ r: 3 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="lukaRingan"
                      stroke="#FBBF24"
                      strokeWidth={3}
                      name="Luka Ringan"
                      dot={{ r: 3 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="hilang"
                      stroke="#6B7280"
                      strokeWidth={3}
                      name="Hilang"
                      dot={{ r: 3 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="pengungsi"
                      stroke="#047D78"
                      strokeWidth={3}
                      name="Pengungsi"
                      dot={{ r: 3 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Provinsi Aceh - Kabupaten */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  KASUS PER KABUPATEN/KOTA - PROVINSI ACEH
                </h3>
                <div className="overflow-x-auto">
                  <div style={{ minWidth: '800px' }}>
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={kabupatenAcehData} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="kabupaten" angle={-45} textAnchor="end" height={120} interval={0} style={{ fontSize: '12px' }} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="kasus" fill="#047D78" barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Provinsi Sumatera Utara - Kabupaten */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  KASUS PER KABUPATEN/KOTA - PROVINSI SUMATERA UTARA
                </h3>
                <div className="overflow-x-auto">
                  <div style={{ minWidth: '1000px' }}>
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={kabupatenSumutData} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="kabupaten" angle={-45} textAnchor="end" height={120} interval={0} style={{ fontSize: '12px' }} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="kasus" fill="#00B0AA" barSize={35} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Provinsi Sumatera Barat - Kabupaten */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  KASUS PER KABUPATEN/KOTA - PROVINSI SUMATERA BARAT
                </h3>
                <div className="overflow-x-auto">
                  <div style={{ minWidth: '900px' }}>
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={kabupatenSumbarData} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="kabupaten" angle={-45} textAnchor="end" height={120} interval={0} style={{ fontSize: '12px' }} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="kasus" fill="#60D5D0" barSize={38} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* TREN PANTAUAN KASUS KESEHATAN Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Left - Content */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                TREN PANTAUAN KASUS KESEHATAN
              </h2>
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Analisis mendalam tentang tren penyakit yang muncul pasca-krisis, serta tingkat keberhasilan penanganan di fasilitas kesehatan untuk memastikan respons yang efektif.
              </p>
              <p className="text-sm text-gray-500 italic mb-6">
                Data diambil tanggal: {tanggalData}
              </p>
            </div>

            {/* Right - 2 Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tingkat Kesembuhan */}
              <Card className="border-2 border-secondary/30 bg-gradient-to-br from-secondary/10 to-secondary/5 hover:shadow-xl transition-all hover:scale-105">
                <CardContent className="p-8">
                  <div className="text-center">
                    <p className="text-6xl font-bold text-secondary mb-2">{penyakit.statistikPenyakit.totalPenyakit}%</p>
                    <p className="text-base text-secondary font-semibold mb-4">TOTAL PENYAKIT</p>

                    {/* Trend Indicator */}
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                      </svg>
                      <span className="text-sm font-semibold text-red-600">+15.3%</span>
                    </div>

                    <p className="text-xs text-gray-600">Sebelumnya: 56%</p>
                  </div>
                </CardContent>
              </Card>

              {/* Faskes Berfungsional */}
              <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 hover:shadow-xl transition-all hover:scale-105">
                <CardContent className="p-8">
                  <div className="text-center">
                    <p className="text-6xl font-bold text-primary-dark mb-2">{penyakit.statistikPenyakit.totalKasusDitangani}%</p>
                    <p className="text-base text-primary font-semibold mb-4">TOTAL KASUS DITANGANI</p>

                    {/* Trend Indicator */}
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-sm font-semibold text-green-600">+8.7%</span>
                    </div>

                    <p className="text-xs text-gray-600">Sebelumnya: 84%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Informasi Data dalam Tabel */}
          <Card className="border-2 border-primary/30 bg-white shadow-lg mb-8">
            <CardContent className="p-0">
              <table className="w-full">
                <tbody>
                  <tr className="border-b-2 border-primary/20">
                    <td className="p-6 bg-gradient-to-r from-primary/5 to-transparent">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        INFORMASI DATA PENYAKIT
                      </h3>
                      <p className="text-base text-gray-600 leading-relaxed mb-3">
                        Data penyakit yang tercatat dari fasilitas kesehatan di 3 provinsi terdampak bencana.
                        Informasi ini diperbarui secara berkala untuk monitoring kesehatan masyarakat.
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="font-semibold text-gray-700">Data terakhir diperbarui:</span>
                        <span className="text-primary font-bold">{tanggalData}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-6">
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => setActiveTab('aceh')}
                          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                            activeTab === 'aceh'
                              ? 'bg-red-500 text-white shadow-lg scale-105'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Provinsi Aceh
                        </button>
                        <button
                          onClick={() => setActiveTab('sumut')}
                          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                            activeTab === 'sumut'
                              ? 'bg-orange-500 text-white shadow-lg scale-105'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Provinsi Sumatera Utara
                        </button>
                        <button
                          onClick={() => setActiveTab('sumbar')}
                          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                            activeTab === 'sumbar'
                              ? 'bg-green-500 text-white shadow-lg scale-105'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Provinsi Sumatera Barat
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>

          
          <Card className="border-2 border-gray-200 shadow-lg mb-8">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                10 BESAR PENYAKIT - {activeTab.toUpperCase() === 'ACEH' ? 'PROVINSI ACEH' : activeTab.toUpperCase() === 'SUMUT' ? 'PROVINSI SUMATERA UTARA' : 'PROVINSI SUMATERA BARAT'}
              </h3>

              {/* Table Top 10 */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700 w-20">
                        RANK
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left text-sm font-bold text-gray-700">
                        JENIS PENYAKIT
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700 w-32">
                        JUMLAH KASUS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {top10Data.map((item) => (
                      <tr key={item.rank} className="hover:bg-gray-50 transition-colors">
                        <td className="border border-gray-300 px-4 py-3 text-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-white ${
                            item.rank === 1 ? 'bg-yellow-500' :
                            item.rank === 2 ? 'bg-gray-400' :
                            item.rank === 3 ? 'bg-orange-600' :
                            'bg-gray-600'
                          }`}>
                            {item.rank}
                          </span>
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-sm font-medium text-gray-800">
                          {item.penyakit}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-sm text-center font-bold text-primary">
                          {typeof item.jumlah === 'number' ? item.jumlah.toLocaleString() : item.jumlah}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Table Lengkap Semua Penyakit */}
          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                DATA LENGKAP PENYAKIT
              </h3>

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
                    placeholder="Cari penyakit..."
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
                        Jenis Penyakit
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
                    {currentData.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="border border-gray-300 px-4 py-3 text-sm font-medium text-gray-800">
                          {item.penyakit}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                          {typeof item.aceh === 'number' ? item.aceh.toLocaleString() : item.aceh}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                          {typeof item.sumut === 'number' ? item.sumut.toLocaleString() : item.sumut}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                          {typeof item.sumbar === 'number' ? item.sumbar.toLocaleString() : item.sumbar}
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

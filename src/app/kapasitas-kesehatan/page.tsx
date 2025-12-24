/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
const kapasitasTempTidurData = [
  { provinsi: 'Aceh', tersedia: 2450, terpakai: 1890, persentase: 77 },
  { provinsi: 'Sumut', tersedia: 3200, terpakai: 2680, persentase: 84 },
  { provinsi: 'Sumbar', tersedia: 1850, terpakai: 1420, persentase: 77 },
];

const fasilitasKesehatanData = [
  { provinsi: 'Aceh', rumahSakit: 45, puskesmas: 234, klinik: 156, posyandu: 890 },
  { provinsi: 'Sumut', rumahSakit: 58, puskesmas: 312, klinik: 198, posyandu: 1120 },
  { provinsi: 'Sumbar', rumahSakit: 38, puskesmas: 189, klinik: 145, posyandu: 756 },
];

const alatMedisData = [
  { kategori: 'Ventilator', aceh: 145, sumut: 198, sumbar: 123 },
  { kategori: 'Alat Monitoring', aceh: 289, sumut: 345, sumbar: 234 },
  { kategori: 'Alat Diagnostik', aceh: 312, sumut: 398, sumbar: 267 },
  { kategori: 'Alat Bedah', aceh: 178, sumut: 234, sumbar: 189 },
  { kategori: 'Ambulans', aceh: 67, sumut: 89, sumbar: 54 },
];

const obatEsensialData = [
  { name: 'Stok Tersedia', value: 68, color: '#047D78' },
  { name: 'Stok Menipis', value: 22, color: '#F59E0B' },
  { name: 'Stok Habis', value: 10, color: '#EF4444' },
];

const tenagaMedisShiftData = [
  { shift: 'Shift Pagi', dokter: 145, perawat: 312, bidan: 89 },
  { shift: 'Shift Siang', dokter: 123, perawat: 289, bidan: 76 },
  { shift: 'Shift Malam', dokter: 98, perawat: 234, bidan: 67 },
];

const kesiapsiagaanData = [
  { kabupaten: 'Banda Aceh', tingkat: 95 },
  { kabupaten: 'Medan', tingkat: 92 },
  { kabupaten: 'Padang', tingkat: 88 },
  { kabupaten: 'Aceh Besar', tingkat: 85 },
  { kabupaten: 'Deli Serdang', tingkat: 87 },
  { kabupaten: 'Padang Pariaman', tingkat: 83 },
  { kabupaten: 'Pidie', tingkat: 78 },
  { kabupaten: 'Langkat', tingkat: 81 },
];


export default function KapasitasKesehatanPage() {
  return (
    <div className="bg-gray-50 min-h-screen">

       <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                DASHBOARD PENANGANAN KESEHATAN<br />
                <span className="text-primary">PROVINSI ACEH, SUMATERA UTARA, SUMATERA BARAT</span><br />
                <span className="text-gray-700">TAHUN 2025</span>
              </h1>

              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
                Dashboard ini menyajikan pemantauan terpadu kondisi kesehatan, respons kedaruratan, dan capaian layanan di Provinsi Aceh, Sumatera Utara, dan Sumatera Barat sebagai dasar pengambilan keputusan strategis penanganan kesehatan tahun 2025.
              </p>
            </div>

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
                      KAPASITAS KESEHATAN
                    </h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Monitoring komprehensif kapasitas fasilitas kesehatan, ketersediaan sumber daya medis, dan kesiapsiagaan sistem kesehatan di tiga provinsi untuk memastikan respons optimal terhadap kebutuhan masyarakat.
              </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
              <div className="p-12 lg:p-16 text-white">
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6">
                  Informasi Kapasitas Kesehatan
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  KAPASITAS KESEHATAN
                </h2>

                <p className="text-xl text-white/90 mb-10 leading-relaxed">
                  Sistem pemantauan terpadu untuk memastikan kapasitas layanan kesehatan memadai dalam menghadapi lonjakan kebutuhan akibat krisis. Data real-time membantu pengambilan keputusan strategis dalam alokasi sumber daya.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <button className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="text-sm">Fasilitas Kesehatan: 141</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span className="text-sm">Tempat Tidur: 7,500</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                    <span className="text-sm">Alat Medis: 2,156</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-sm">Tenaga Medis: 3,845</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors col-span-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">Tingkat Kesiapsiagaan: 86%</span>
                  </button>
                </div>
              </div>

              <div className="relative h-[400px] lg:h-[600px] bg-gradient-to-br from-primary/5 to-transparent">
                <div className="absolute inset-0 p-8 lg:p-12">
                  <img
                    src="/assets-dashboard/presiden.jpeg"
                    alt="Kapasitas Kesehatan"
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              KAPASITAS TEMPAT TIDUR
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Monitoring ketersediaan dan utilisasi tempat tidur di fasilitas kesehatan untuk memastikan kapasitas mencukupi kebutuhan pasien.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Ketersediaan vs Terpakai per Provinsi
                </h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={kapasitasTempTidurData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="provinsi" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="tersedia" fill="#047D78" name="Tersedia" />
                    <Bar dataKey="terpakai" fill="#F59E0B" name="Terpakai" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {kapasitasTempTidurData.map((item, index) => (
                <Card key={index} className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">{item.provinsi}</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Tersedia</p>
                        <p className="text-2xl font-bold text-primary">{item.tersedia.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Terpakai</p>
                        <p className="text-2xl font-bold text-orange-600">{item.terpakai.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Utilisasi</p>
                        <p className="text-2xl font-bold text-secondary">{item.persentase}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              SEBARAN FASILITAS KESEHATAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Distribusi berbagai jenis fasilitas kesehatan di tiga provinsi untuk memastikan pemerataan akses layanan kesehatan.
            </p>
          </div>

          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={fasilitasKesehatanData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="provinsi" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="rumahSakit" fill="#047D78" name="Rumah Sakit" />
                  <Bar dataKey="puskesmas" fill="#00B0AA" name="Puskesmas" />
                  <Bar dataKey="klinik" fill="#60D5D0" name="Klinik" />
                  <Bar dataKey="posyandu" fill="#F59E0B" name="Posyandu" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              KETERSEDIAAN ALAT MEDIS & OBAT-OBATAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Monitoring ketersediaan alat medis esensial dan stok obat-obatan untuk memastikan kontinuitas pelayanan kesehatan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Ketersediaan Alat Medis
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left text-sm font-bold text-gray-700">
                          Kategori
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                          Aceh
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                          Sumut
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-700">
                          Sumbar
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {alatMedisData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 text-sm font-medium text-gray-800">
                            {item.kategori}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                            {item.aceh}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                            {item.sumut}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-sm text-center text-gray-700">
                            {item.sumbar}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">
                  Status Stok Obat Esensial
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={obatEsensialData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {obatEsensialData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any) => `${value}%`}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="mt-4 space-y-2">
                  {obatEsensialData.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              DISTRIBUSI TENAGA MEDIS PER SHIFT
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Monitoring distribusi tenaga medis di setiap shift untuk memastikan ketersediaan SDM 24/7.
            </p>
          </div>

          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={tenagaMedisShiftData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="shift" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="dokter" fill="#047D78" name="Dokter" />
                  <Bar dataKey="perawat" fill="#00B0AA" name="Perawat" />
                  <Bar dataKey="bidan" fill="#60D5D0" name="Bidan" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              TINGKAT KESIAPSIAGAAN PER KABUPATEN/KOTA
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Evaluasi tingkat kesiapsiagaan sistem kesehatan di berbagai kabupaten/kota untuk identifikasi area yang memerlukan penguatan kapasitas.
            </p>
          </div>

          <Card className="border-2 border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <div style={{ minWidth: '800px' }}>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={kesiapsiagaanData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="kabupaten" angle={-45} textAnchor="end" height={120} interval={0} style={{ fontSize: '12px' }} />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="tingkat" fill="#047D78" name="Tingkat Kesiapsiagaan (%)" barSize={50}>
                        {kesiapsiagaanData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.tingkat >= 90 ? '#047D78' : entry.tingkat >= 80 ? '#00B0AA' : '#F59E0B'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="mt-6 flex justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-[#047D78]"></div>
                  <span className="text-sm text-gray-600">Tinggi (≥90%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-[#00B0AA]"></div>
                  <span className="text-sm text-gray-600">Sedang (80-89%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-[#F59E0B]"></div>
                  <span className="text-sm text-gray-600">Rendah (80%)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
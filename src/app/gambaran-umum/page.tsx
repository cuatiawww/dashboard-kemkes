/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import '../leaflet-custom.css';
import Modal from '@/components/Modal';
import PetaDetailTable from '@/components/tables/PetaDetailTable';
import WilayahDetailTable from '@/components/tables/WilayahDetailTable';
import KorbanDetailTable from '@/components/tables/KorbanDetailTable';
import FasilitasDetailTable from '@/components/tables/FasilitasDetailTable';
import { fasilitasKesehatan } from '@/data';

const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center rounded-lg">
      <div className="text-gray-500 flex flex-col items-center gap-2">
        <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Loading map...</span>
      </div>
    </div>
  ),
});

const rumahSakitOperasionalData = fasilitasKesehatan.rumahSakitOperasional;
const rumahSakitKerusakanData = fasilitasKesehatan.rumahSakitKerusakan;
const puskesmasOperasionalData = fasilitasKesehatan.puskesmasOperasional;
const puskesmasKerusakanData = fasilitasKesehatan.puskesmasKerusakan;

export default function GambaranUmumPage() {
  const [openModal, setOpenModal] = useState<string | null>(null);

  const handleOpenModal = (modalName: string) => {
    setOpenModal(modalName);
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };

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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Informasi Dashboard
                    </h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Data real-time yang terintegrasi dari sistem informasi kesehatan di tiga provinsi untuk monitoring komprehensif status kesehatan, kapasitas layanan, dan respons terhadap kedaruratan kesehatan masyarakat.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* GAMBARAN UMUM Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
              {/* Left Content */}
              <div className="p-12 lg:p-16 text-white">
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-6">
                  Informasi Krisis Kesehatan
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  GAMBARAN UMUM
                </h2>

                <p className="text-xl text-white/90 mb-10 leading-relaxed">
                  Menjelang akhir November 2025, terjadi bencana Banjir dan Tanah Longsor yang melanda di tiga Provinsi di Pulau Sumatera. Kejadian ini berdampak korban jiwa hingga warga mengungsi, kemudian permasalahan kesehatan dan kerusakan infrastruktur.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <button className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-sm">Jenis Bencana: Banjir dan Tanah Longsor</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm">26 November 2025</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors col-span-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">Wilayah Terdampak: Provinsi Aceh, Sumatera Utara, dan Sumatera Barat</span>
                  </button>

                  <button className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-4 rounded-xl border-2 border-white/30 hover:bg-white/20 transition-colors col-span-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span className="text-sm">Total Jiwa Terdampak: 1.2 Juta Jiwa</span>
                  </button>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative h-[400px] lg:h-[600px] bg-gradient-to-br from-primary/5 to-transparent">
                <div className="absolute inset-0 p-8 lg:p-12">
                  <img 
                    src="/assets-dashboard/presiden.jpeg" 
                    alt="Gambaran Umum" 
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PETA SEBARAN KRISIS KESEHATAN Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              PETA SEBARAN KRISIS KESEHATAN
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Peta interaktif ini menunjukkan sebaran geografis area-area yang terkena dampak krisis kesehatan, membantu tim respons untuk memprioritaskan distribusi bantuan dan layanan medis ke lokasi yang paling membutuhkan.
            </p>
            {/* MODIFIED BUTTON */}
            <button onClick={() => handleOpenModal('peta')} className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 mt-3 rounded-lg transition-colors">
              Lihat Detail Peta
            </button>
          </div>

          {/* Map */}
          <Card className="border-2 border-gray-200 shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <MapComponent />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* WILAYAH TERDAMPAK Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              WILAYAH TERDAMPAK
            </h2>
            <p className="text-base text-gray-600 mb-6 leading-relaxed">
              Rincian cakupan wilayah administratif yang terdampak, mulai dari tingkat provinsi hingga kecamatan, untuk memahami skala luasnya area yang memerlukan intervensi.
            </p>
            {/* MODIFIED BUTTON */}
            <button onClick={() => handleOpenModal('wilayah')} className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors">
              Lihat Rincian Wilayah
            </button>
          </div>

          {/* Grid yang sudah disesuaikan untuk 4 kartu */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {/* Total Provinsi */}
            <Card className="border-2 border-red-200 bg-red-50 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-red-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/Provinsi.svg" alt="Total Provinsi" width={28} height={28} />
                </div>
                <p className="text-sm text-red-600 font-semibold mb-2">TOTAL PROVINSI</p>
                <p className="text-3xl font-bold text-red-700 mb-2">3</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-xs font-semibold text-green-600">0%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 3</p>
              </CardContent>
            </Card>

            {/* Total Kabupaten */}
            <Card className="border-2 border-orange-200 bg-orange-50 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-orange-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/Kabupaten Kota.svg" alt="Total Kabupaten" width={28} height={28} />
                </div>
                <p className="text-sm text-orange-600 font-semibold mb-2">TOTAL KABUPATEN/KOTA</p>
                <p className="text-3xl font-bold text-orange-700 mb-2">49</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                  <span className="text-xs font-semibold text-red-600">+8.9%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 45</p>
              </CardContent>
            </Card>

            {/* Total Penduduk */}
            <Card className="border-2 border-primary/30 bg-primary/5 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/Korban.svg" alt="Total Penduduk" width={28} height={28} />
                </div>
                <p className="text-sm text-primary font-semibold mb-2">TOTAL PENDUDUK TERDAMPAK</p>
                <p className="text-3xl font-bold text-primary-dark mb-2">1,282,662</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                  <span className="text-xs font-semibold text-red-600">+12.5%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 1,140,000</p>
              </CardContent>
            </Card>

            {/* Total Pengungsian */}
            <Card className="border-2 border-gray-300 bg-gray-100 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/Pengungsian.svg" alt="Total Pengungsian" width={28} height={28} />
                </div>
                <p className="text-sm text-gray-600 font-semibold mb-2">TOTAL PENGUNGSIAN</p>
                <p className="text-3xl font-bold text-gray-700 mb-2">214</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                  <span className="text-xs font-semibold text-red-600">+7.5%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 199</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* KORBAN Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              KORBAN
            </h2>
            <p className="text-base text-gray-600 mb-6 leading-relaxed">
              Data kumulatif mengenai kondisi korban sebagai dampak dari bencana, yang dipantau secara real-time untuk memastikan evakuasi dan penanganan medis berjalan efektif.
            </p>
            {/* MODIFIED BUTTON */}
            <button onClick={() => handleOpenModal('korban')} className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors">
              Lihat Detail Korban
            </button>
          </div>

          {/* 5 Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {/* Korban Meninggal */}
            <Card className="border-2 border-red-200 bg-red-50 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-red-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/assets-dashboard/Meninggal.svg" alt="Korban Meninggal" width={28} height={28} />
                </div>
                <p className="text-sm text-red-600 font-semibold mb-2">Korban Meninggal</p>
                <p className="text-3xl font-bold text-red-700 mb-2">525</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                  <span className="text-xs font-semibold text-red-600">+5.0%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 500</p>
              </CardContent>
            </Card>

            {/* Luka Berat */}
            <Card className="border-2 border-orange-200 bg-orange-50 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-orange-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/assets-dashboard/Luka Berat.svg" alt="Luka Berat" width={28} height={28} />
                </div>
                <p className="text-sm text-orange-600 font-semibold mb-2">Luka Berat</p>
                <p className="text-3xl font-bold text-orange-700 mb-2">126</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-xs font-semibold text-green-600">-16.0%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 150</p>
              </CardContent>
            </Card>

            {/* Luka Ringan */}
            <Card className="border-2 border-yellow-200 bg-yellow-50 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-yellow-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/assets-dashboard/Luka Ringan.svg" alt="Luka Ringan" width={28} height={28} />
                </div>
                <p className="text-sm text-yellow-600 font-semibold mb-2">Luka Ringan</p>
                <p className="text-3xl font-bold text-yellow-700 mb-2">2,159</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-xs font-semibold text-green-600">-7.9%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 2,344</p>
              </CardContent>
            </Card>

            {/* Hilang */}
            <Card className="border-2 border-gray-300 bg-gray-100 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/assets-dashboard/Hilang.svg" alt="Hilang" width={28} height={28} />
                </div>
                <p className="text-sm text-gray-600 font-semibold mb-2">Hilang</p>
                <p className="text-3xl font-bold text-gray-700 mb-2">0</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-xs font-semibold text-green-600">-100%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 15</p>
              </CardContent>
            </Card>

            {/* Pengungsian */}
            <Card className="border-2 border-primary/30 bg-primary/5 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image src="/assets-dashboard/Pengungsian.svg" alt="Pengungsian" width={28} height={28} />
                </div>
                <p className="text-sm text-primary font-semibold mb-2">Pengungsi</p>
                <p className="text-3xl font-bold text-primary-dark mb-2">483,975</p>

                {/* Trend Indicator */}
                <div className="flex items-center justify-center gap-1 mb-1">
                  <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                  <span className="text-xs font-semibold text-red-600">+7.3%</span>
                </div>
                <p className="text-xs text-gray-600">Sebelumnya: 451,000</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FASKES TERDAMPAK Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Left - Content */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                FASKES TERDAMPAK
              </h2>
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Pemantauan kondisi fasilitas kesehatan (rumah sakit dan puskesmas) untuk mengevaluasi kapasitas layanan yang tersedia dan mengidentifikasi fasilitas yang memerlukan bantuan perbaikan atau suplai medis segera.
              </p>
              {/* MODIFIED BUTTON */}
              <button onClick={() => handleOpenModal('fasilitas')} className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors">
                Lihat Detail Fasilitas
              </button>
            </div>

            {/* Right - 2 Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Persentase Faskes Berfungsional */}
              <Card className="border-2 border-secondary/30 bg-gradient-to-br from-secondary/10 to-secondary/5 hover:shadow-xl transition-all hover:scale-105">
                <CardContent className="p-8">
                  <div className="text-center">
                    <p className="text-6xl font-bold text-secondary mb-2">97.8%</p>
                    <p className="text-base text-secondary font-semibold mb-4">PERSENTASI FASKES BERFUNGSIONAL</p>

                    {/* Trend Indicator */}
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-sm font-semibold text-green-600">+2.3%</span>
                    </div>

                    <p className="text-xs text-gray-600">Sebelumnya: 95.5%</p>
                  </div>
                </CardContent>
              </Card>

              {/* Persentase Faskes Terdampak */}
              <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 hover:shadow-xl transition-all hover:scale-105">
                <CardContent className="p-8">
                  <div className="text-center">
                    <p className="text-6xl font-bold text-primary-dark mb-2">26.42%</p>
                    <p className="text-base text-primary font-semibold mb-4">PERSENTASE FASKES TERDAMPAK</p>

                    {/* Trend Indicator */}
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                      </svg>
                      <span className="text-sm font-semibold text-red-600">-1.8%</span>
                    </div>

                    <p className="text-xs text-gray-600">Sebelumnya: 28.22%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Detail Charts - 2 Big Cards with 2 Charts Each */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* SEBARAN RUMAH SAKIT CARD */}
            <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  SEBARAN RUMAH SAKIT
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Status Operasional */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 text-center">
                      Status Operasional
                    </h4>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie
                          data={rumahSakitOperasionalData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={70}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {rumahSakitOperasionalData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: any, name: any) => {
                            const total = rumahSakitOperasionalData.reduce((sum, item) => sum + item.value, 0);
                            const percentage = ((Number(value) / total) * 100).toFixed(1);
                            return [`${value} (${percentage}%)`, name];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-3 space-y-1">
                      {rumahSakitOperasionalData.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-1">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-gray-700">{item.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tingkat Kerusakan */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 text-center">
                      Tingkat Kerusakan
                    </h4>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie
                          data={rumahSakitKerusakanData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={70}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {rumahSakitKerusakanData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: any, name: any) => {
                            const total = rumahSakitKerusakanData.reduce((sum, item) => sum + item.value, 0);
                            const percentage = ((Number(value) / total) * 100).toFixed(1);
                            return [`${value} (${percentage}%)`, name];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-3 space-y-1">
                      {rumahSakitKerusakanData.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-1">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-gray-700">{item.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SEBARAN PUSKESMAS CARD */}
            <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  SEBARAN PUSKESMAS
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Status Operasional */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 text-center">
                      Status Operasional
                    </h4>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie
                          data={puskesmasOperasionalData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={70}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {puskesmasOperasionalData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: any, name: any) => {
                            const total = puskesmasOperasionalData.reduce((sum, item) => sum + item.value, 0);
                            const percentage = ((Number(value) / total) * 100).toFixed(1);
                            return [`${value} (${percentage}%)`, name];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-3 space-y-1">
                      {puskesmasOperasionalData.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-1">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-gray-700">{item.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tingkat Kerusakan */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 text-center">
                      Tingkat Kerusakan
                    </h4>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie
                          data={puskesmasKerusakanData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={70}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {puskesmasKerusakanData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: any, name: any) => {
                            const total = puskesmasKerusakanData.reduce((sum, item) => sum + item.value, 0);
                            const percentage = ((Number(value) / total) * 100).toFixed(1);
                            return [`${value} (${percentage}%)`, name];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-3 space-y-1">
                      {puskesmasKerusakanData.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-1">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-gray-700">{item.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* MODALS */}
      <Modal isOpen={openModal === 'peta'} onClose={handleCloseModal} title="Detail Peta Sebaran Krisis Kesehatan">
        <PetaDetailTable />
      </Modal>

      <Modal isOpen={openModal === 'wilayah'} onClose={handleCloseModal} title="Rincian Wilayah Terdampak">
        <WilayahDetailTable />
      </Modal>

      <Modal isOpen={openModal === 'korban'} onClose={handleCloseModal} title="Detail Data Korban">
        <KorbanDetailTable />
      </Modal>

      <Modal isOpen={openModal === 'fasilitas'} onClose={handleCloseModal} title="Detail Fasilitas Kesehatan Terdampak">
        <FasilitasDetailTable />
      </Modal>
    </div>
  );
}
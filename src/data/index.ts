// Import semua data JSON
import provinsiData from './provinsi.json';
import korbanData from './korban.json';
import tenagaKesehatanData from './tenaga-kesehatan.json';
import fasilitasKesehatanData from './fasilitas-kesehatan.json';
import penyakitData from './penyakit.json';
import bencanaInfoData from './bencana-info.json';

// Export semua data
export const provinsi = provinsiData;
export const korban = korbanData;
export const tenagaKesehatan = tenagaKesehatanData;
export const fasilitasKesehatan = fasilitasKesehatanData;
export const penyakit = penyakitData;
export const bencanaInfo = bencanaInfoData;

// Helper function untuk mendapatkan data provinsi berdasarkan ID
export const getProvinsiById = (id: string) => {
  return provinsiData.provinsi.find(p => p.id === id);
};

// Helper function untuk mendapatkan warna provinsi berdasarkan ID
export const getProvinsiColor = (id: string): string => {
  const prov = getProvinsiById(id);
  return prov?.warna || '#047D78';
};

// Helper function untuk mendapatkan nama provinsi berdasarkan ID
export const getProvinsiNama = (id: string): string => {
  const prov = getProvinsiById(id);
  return prov?.nama || '';
};

export default {
  provinsi,
  korban,
  tenagaKesehatan,
  fasilitasKesehatan,
  penyakit,
  bencanaInfo,
  getProvinsiById,
  getProvinsiColor,
  getProvinsiNama
};

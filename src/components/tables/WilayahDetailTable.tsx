const WilayahDetailTable = () => {
  const data = [
    { id: 1, provinsi: 'Aceh', kabupatenKota: 'Aceh Barat', kecamatan: 12, desa: 138, pendudukTerdampak: '45,230' },
    { id: 2, provinsi: 'Aceh', kabupatenKota: 'Aceh Jaya', kecamatan: 9, desa: 112, pendudukTerdampak: '38,150' },
    { id: 3, provinsi: 'Sumatera Utara', kabupatenKota: 'Langkat', kecamatan: 23, desa: 281, pendudukTerdampak: '210,500' },
    { id: 4, provinsi: 'Sumatera Utara', kabupatenKota: 'Deli Serdang', kecamatan: 22, desa: 414, pendudukTerdampak: '390,100' },
    { id: 5, provinsi: 'Sumatera Barat', kabupatenKota: 'Agam', kecamatan: 16, desa: 164, pendudukTerdampak: '95,200' },
    { id: 6, provinsi: 'Sumatera Barat', kabupatenKota: 'Padang Pariaman', kecamatan: 17, desa: 103, pendudukTerdampak: '85,300' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provinsi</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kabupaten/Kota</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Kecamatan</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Desa</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penduduk Terdampak</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.provinsi}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.kabupatenKota}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.kecamatan}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.desa}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.pendudukTerdampak}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WilayahDetailTable;
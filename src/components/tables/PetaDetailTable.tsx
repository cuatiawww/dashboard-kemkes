const PetaDetailTable = () => {
  const data = [
    { id: 1, provinsi: 'Aceh', kabupaten: 'Aceh Barat', kecamatan: 'Kaway XVI', status: 'Tinggi', koordinat: '4.7180, 95.8451' },
    { id: 2, provinsi: 'Aceh', kabupaten: 'Aceh Jaya', kecamatan: 'Krueng Sabee', status: 'Sedang', koordinat: '4.6879, 95.6066' },
    { id: 3, provinsi: 'Sumatera Utara', kabupaten: 'Langkat', kecamatan: 'Sei Bingai', status: 'Tinggi', koordinat: '3.6321, 98.0993' },
    { id: 4, provinsi: 'Sumatera Barat', kabupaten: 'Agam', kecamatan: 'Tanjung Mutiara', status: 'Rendah', koordinat: '-0.5270, 100.3735' },
    { id: 5, provinsi: 'Sumatera Barat', kabupaten: 'Padang Pariaman', kecamatan: 'Sintuk Toboh Gadang', status: 'Sedang', koordinat: '-0.4588, 100.3842' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provinsi</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kabupaten/Kota</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kecamatan</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status Dampak</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Koordinat</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.provinsi}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.kabupaten}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.kecamatan}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  row.status === 'Tinggi' ? 'bg-red-100 text-red-800' :
                  row.status === 'Sedang' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.koordinat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PetaDetailTable;
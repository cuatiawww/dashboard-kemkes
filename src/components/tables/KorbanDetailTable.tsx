const KorbanDetailTable = () => {
  const data = [
    { id: 1, provinsi: 'Aceh', kabupaten: 'Aceh Barat', meninggal: 120, lukaBerat: 30, lukaRingan: 450, hilang: 0, mengungsi: '120,000' },
    { id: 2, provinsi: 'Sumatera Utara', kabupaten: 'Langkat', meninggal: 250, lukaBerat: 60, lukaRingan: 900, hilang: 0, mengungsi: '210,000' },
    { id: 3, provinsi: 'Sumatera Barat', kabupaten: 'Agam', meninggal: 155, lukaBerat: 36, lukaRingan: 809, hilang: 0, mengungsi: '153,975' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provinsi</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kabupaten/Kota</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meninggal</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Luka Berat</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Luka Ringan</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hilang</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mengungsi</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.provinsi}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.kabupaten}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{row.meninggal}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{row.lukaBerat}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{row.lukaRingan}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{row.hilang}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{row.mengungsi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default KorbanDetailTable;
const FasilitasDetailTable = () => {
  const data = [
    { id: 1, provinsi: 'Aceh', tipeFaskes: 'Rumah Sakit', nama: 'RSU Cut Nyak Dhien', status: 'Berfungsi', kapasitas: '200/200' },
    { id: 2, provinsi: 'Aceh', tipeFaskes: 'Puskesmas', nama: 'Puskesmas Kaway XVI', status: 'Rusak Ringan', kapasitas: 'Tidak Tersedia' },
    { id: 3, provinsi: 'Sumatera Utara', tipeFaskes: 'Rumah Sakit', nama: 'RSU St. Elisabeth', status: 'Berfungsi', kapasitas: '150/150' },
    { id: 4, provinsi: 'Sumatera Utara', tipeFaskes: 'Puskesmas', nama: 'Puskesmas Sei Bingai', status: 'Rusak Berat', kapasitas: 'Tidak Tersedia' },
    { id: 5, provinsi: 'Sumatera Barat', tipeFaskes: 'Rumah Sakit', nama: 'RSU Lubuk Basung', status: 'Berfungsi Terbatas', kapasitas: '75/100' },
    { id: 6, provinsi: 'Sumatera Barat', tipeFaskes: 'Puskesmas', nama: 'Puskesmas Tanjung Mutiara', status: 'Berfungsi', kapasitas: 'Tersedia' },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provinsi</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipe Faskes</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Fasilitas</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status Kondisi</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kapasitas Terpakai/Total</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.provinsi}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.tipeFaskes}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.nama}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  row.status === 'Berfungsi' ? 'bg-green-100 text-green-800' :
                  row.status === 'Rusak Ringan' || row.status === 'Berfungsi Terbatas' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.kapasitas}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FasilitasDetailTable;
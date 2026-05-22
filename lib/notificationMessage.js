function formatCoordinate(value) {
  return Number.isFinite(value) ? String(value) : 'Tidak tersedia';
}

function buildUploadNotificationContent({ status, latitude, longitude }) {
  const isSuccess = status === 'success';

  return {
    title: isSuccess ? 'Upload Berhasil' : 'Upload Gagal',
    body: `Data ${isSuccess ? 'berhasil' : 'gagal'} masuk ke database. Latitude: ${formatCoordinate(latitude)}, Longitude: ${formatCoordinate(longitude)}`,
  };
}

module.exports = { buildUploadNotificationContent };

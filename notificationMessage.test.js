const test = require('node:test');
const assert = require('node:assert/strict');

const { buildUploadNotificationContent } = require('./lib/notificationMessage');

test('builds a success notification with latitude and longitude', () => {
  const content = buildUploadNotificationContent({
    status: 'success',
    latitude: -6.2567,
    longitude: 106.6186,
  });

  assert.deepEqual(content, {
    title: 'Upload Berhasil',
    body: 'Data berhasil masuk ke database. Latitude: -6.2567, Longitude: 106.6186',
  });
});

test('builds a failure notification with latitude and longitude', () => {
  const content = buildUploadNotificationContent({
    status: 'failure',
    latitude: -6.2567,
    longitude: 106.6186,
  });

  assert.deepEqual(content, {
    title: 'Upload Gagal',
    body: 'Data gagal masuk ke database. Latitude: -6.2567, Longitude: 106.6186',
  });
});

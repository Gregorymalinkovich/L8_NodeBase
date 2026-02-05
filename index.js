const os = require('os');

function getOSInfo() {
  return {
    platform: os.platform(),
    freeMemory: `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
    totalMemory: `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
    homeDir: os.homedir(),
    hostname: os.hostname(),
    networkInterfaces: os.networkInterfaces()
  };
}

function checkMemory() {
  const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
  const isMoreThan4GB = freeMemGB > 4;
  return {
    freeMemoryGB: freeMemGB.toFixed(2),
    isMoreThan4GB: isMoreThan4GB,
    message: isMoreThan4GB ? 'Памяти > 4GB' : 'Памяти < 4GB'
  };
}

function getOSInfoIfAllowed() {
  require('dotenv').config();
  const mode = process.env.MODE || '';
  if (mode === 'admin' || mode === 'user') {
    console.log('Доступ разрешен. Режим:', mode);
    return getOSInfo();
  } else {
    return {
      error: 'Доступ запрещён',
      message: 'Требуется MODE=admin или MODE=user в .env файле',
      currentMode: mode
    };
  }
}

module.exports = {
  getOSInfo,
  checkMemory,
  getOSInfoIfAllowed
};

if (require.main === module) {
  console.log('Информация о операционной системе\n');
  console.log('1. Основная информация о ОС:');
  console.log(getOSInfo());
  console.log('\n2. Проверка памяти:');
  console.log(checkMemory());
  console.log('\n3. Проверка доступа:');
  console.log(getOSInfoIfAllowed());
}
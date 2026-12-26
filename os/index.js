const os = require('os');

function printOSInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память (GB):', (os.freemem() / 1024 ** 3).toFixed(2));
  console.log('Главная директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сетевые интерфейсы:', Object.keys(os.networkInterfaces()));
}

function hasEnoughMemory() {
  const GB = 1024 ** 3;
  return os.freemem() > 4 * GB;
}

function printIfAllowed() {
  if (process.env.MODE === 'admin') {
    printOSInfo();
  } else {
    console.log('Доступ запрещён. Режим:', process.env.MODE);
  }
}

module.exports = { printOSInfo, hasEnoughMemory, printIfAllowed };
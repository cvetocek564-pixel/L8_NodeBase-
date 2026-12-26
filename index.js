require('dotenv').config();

console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.LIST_NUMBER);
console.log('Режим:', process.env.MODE);
const { printIfAllowed, hasEnoughMemory } = require('./os');

printIfAllowed();
console.log('Свободной памяти > 4GB:', hasEnoughMemory());
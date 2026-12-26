const { fetchData } = require('./modules/fetchModule');
const { sortStrings } = require('./modules/sortModule');
const { createFolderSync, writeFileSync } = require('./modules/fsModule');

(async () => {
  const { data: users, error } = await fetchData(
    'https://jsonplaceholder.typicode.com/users'
  );
  if (error) {
    console.error('Ошибка загрузки:', error.message);
    return;
  }

  const names = sortStrings(users.map(u => u.name));
  const emails = users.map(u => u.email);

  createFolderSync('users');
  writeFileSync('users/names.txt', names.join('\n'));
  writeFileSync('users/emails.txt', emails.join('\n'));

  console.log('Готово. Пользователей:', users.length);
})();
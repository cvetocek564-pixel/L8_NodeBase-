const bcrypt = require('bcrypt');

const passwords = [
  'password1', 'password2', 'password3', 'password4', 'password5',
  'password6', 'password7', 'password8', 'password9', 'password10',
  'password11', 'password12', 'password13',
];

(async () => {
  for (const pwd of passwords) {
    const start = Date.now();
    await bcrypt.hash(pwd, 10);
    console.log(`${pwd}: ${Date.now() - start} ms`);
  }

})();
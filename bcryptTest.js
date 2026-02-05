const bcrypt = require('bcrypt');

async function hashPasswords() {
  console.log('=== Тестирование bcrypt ===\n');
  
  const passwords = [
    'password1', 'admin123', 'qwerty123', 'letmein',
    'welcome', 'm1', 'm2', 'm3',
    'q1', 'q2', 'q3', 'q4',
    'q5'
  ];
  
  const results = [];
  
  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    
    try {
      const hash = await bcrypt.hash(passwords[i], 10);
      const end = Date.now();
      const time = end - start;
      
      results.push({
        password: passwords[i],
        time: time,
        hash: hash.substring(0, 20) + '...'
      });
      
      console.log(`Пароль ${i + 1}: "${passwords[i]}" - ${time}ms`);
    } catch (error) {
      console.error(`Ошибка с паролем ${i + 1}:`, error.message);
    }
  }
  

  console.log('\n=== Статистика ===');
  const totalTime = results.reduce((sum, r) => sum + r.time, 0);
  const avgTime = totalTime / results.length;
  
  console.log(`Всего паролей: ${results.length}`);
  console.log(`Общее время: ${totalTime}ms`);
  console.log(`Среднее время: ${avgTime.toFixed(2)}ms`);
  
  console.log('\n=== Вывод о времени ===');
  console.log('1. Время хеширования зависит от сложности (salt rounds)');
  console.log('2. Каждый вызов bcrypt.hash() использует уникальную соль');
  console.log('3. Время может варьироваться из-за:');
  console.log('   - Загрузки CPU');
  console.log('   - Асинхронной природы Node.js');
  console.log('   - Разной длины паролей');
  console.log('4. Salt rounds = 10 означает 2^10 = 1024 итераций хеширования');
}

if (typeof bcrypt.hash !== 'function') {
  console.log('Установите bcrypt: npm install bcrypt');
  console.log('Затем запустите: node bcryptTest.js');
} else {
  hashPasswords();
}
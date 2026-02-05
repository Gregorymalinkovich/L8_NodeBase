function getCurrentMode() {
  let envFile = '.env.development';
  
  if (process.env.NODE_ENV === 'production') {
    envFile = '.env.production';
  } else if (process.env.NODE_ENV === 'domain') {
    envFile = '.env.domain';
  }
  
  require('dotenv').config({ path: envFile });
  
  console.log('========================================');
  console.log('Текущий режим работы:', process.env.MODE);
  console.log('Используется файл:', envFile);
  console.log('========================================\n');
  
  return process.env.MODE;
}

const { fetchData } = require('./modules/dataLoader');
const { sortStringsIgnoreSpaces } = require('./modules/stringSorter');
const { 
  createDirAsync, 
  writeFileAsync,
  getAllFilesAsync 
} = require('./modules/fileSystem');

async function main() {
  try {
  
    getCurrentMode();
    
    console.log('Загружаем пользователей с JSONPlaceholder...');
    const usersResult = await fetchData('https://jsonplaceholder.typicode.com/users');
    
    if (usersResult.error) {
      console.error('Ошибка загрузки:', usersResult.error);
      return;
    }
    
    console.log(`Загружено ${usersResult.data.length} пользователей\n`);
    
    const names = usersResult.data.map(user => user.name);
    console.log('Сортируем имена (игнорируя пробелы)...');
    const sortedNames = sortStringsIgnoreSpaces(names);
 
    const emails = usersResult.data.map(user => user.email);

    console.log('Создаем структуру папок и файлов...');
    
    const dirResult = await createDirAsync('users');
    if (!dirResult.success) {
      console.error('Ошибка создания папки:', dirResult.error);
      return;
    }
    
    const namesResult = await writeFileAsync(
      'users/names.txt', 
      sortedNames.join('\n')
    );
    if (namesResult.success) {
      console.log('names.txt создан');
    }
    
    const emailsResult = await writeFileAsync(
      'users/emails.txt', 
      emails.join('\n')
    );
    if (emailsResult.success) {
      console.log('emails.txt создан');
    }
    
    console.log('\nСодержимое names.txt:');
    console.log(sortedNames.join(', '));
    
    console.log('\nСодержимое emails.txt:');
    console.log(emails.join(', '));
    

    console.log('\nВсе файлы проекта (кроме служебных):');
    const allFiles = await getAllFilesAsync(__dirname);
    allFiles.forEach((file, index) => {
      console.log(`${index + 1}. ${file}`);
    });
    
    console.log('\nЗадание выполнено успешно');
    
  } catch (error) {
    console.error('Критическая ошибка:', error);
  }
}

main();
async function fetchData(url, options = {}) {
  const result = {
    data: null,
    isLoading: true,
    error: null
  };
  
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    result.data = await response.json();
    result.isLoading = false;
    
  } catch (error) {
    result.error = error.message;
    result.isLoading = false;
  }
  
  return result;
}

module.exports = { fetchData };

if (require.main === module) {
  console.log('Тестирование загрузки данных');
  
  fetchData('https://jsonplaceholder.typicode.com/users')
    .then(result => {
      console.log('Загрузка завершена');
      console.log('isLoading:', result.isLoading);
      console.log('error:', result.error);
      console.log('Количество пользователей:', result.data?.length || 0);
    })
    .catch(err => {
      console.error('Ошибка теста:', err);
    });
}
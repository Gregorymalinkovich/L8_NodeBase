function sortStringsIgnoreSpaces(stringsArray) {
  if (!Array.isArray(stringsArray)) {
    throw new Error('Входные данные должны быть массивом строк');
  }
  
  const sorted = [...stringsArray];
  
  sorted.sort((a, b) => {
    const aWithoutSpaces = a.replace(/\s+/g, '');
    const bWithoutSpaces = b.replace(/\s+/g, '');
    
    return aWithoutSpaces.localeCompare(bWithoutSpaces, undefined, { 
      sensitivity: 'base' 
    });
  });
  
  return sorted;
}

module.exports = { sortStringsIgnoreSpaces };

if (require.main === module) {
  const testArray = [
    'Malinkovich Greg',
    'Al Ai',
    'XU Xl',
    '  Amalinkovich Gregory',
    'Z Grisha',
    'Gri Gerik'
  ];
  
  console.log('Исходный массив:', testArray);
  console.log('Отсортированный:', sortStringsIgnoreSpaces(testArray));
}
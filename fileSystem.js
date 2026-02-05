const fs = require('fs');
const path = require('path');


async function writeFileAsync(filePath, data) {
  try {
    await fs.promises.writeFile(filePath, data);
    return { success: true, message: `Файл ${filePath} записан` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function readFileAsync(filePath) {
  try {
    const data = await fs.promises.readFile(filePath, 'utf8');
    return { success: true, data: data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function updateFileAsync(filePath, newData) {
  return writeFileAsync(filePath, newData);
}

async function deleteFileContentAsync(filePath) {
  return writeFileAsync(filePath, '');
}

async function cleanFileAsync(filePath) {
  try {
    const result = await readFileAsync(filePath);
    if (!result.success) return result;
    
    let cleaned = result.data.replace(/\d/g, ''); 
    cleaned = cleaned.toLowerCase(); 
    
    return await writeFileAsync(filePath, cleaned);
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function copyFileAsync(source, dest) {
  try {
    const result = await readFileAsync(source);
    if (!result.success) return result;
    
    return await writeFileAsync(dest, result.data);
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function createDirAsync(dirPath) {
  try {
    await fs.promises.mkdir(dirPath, { recursive: true });
    return { success: true, message: `Директория ${dirPath} создана` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function removeDirAsync(dirPath) {
  try {
    await fs.promises.rm(dirPath, { recursive: true, force: true });
    return { success: true, message: `Директория ${dirPath} удалена` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function getAllFilesAsync(rootPath = __dirname) {
  const files = [];
  
  async function scan(dir) {
    try {
      const items = await fs.promises.readdir(dir, { withFileTypes: true });
      
      for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.name === 'node_modules' || item.name === '.git') {
          continue;
        }
        
        if (item.isDirectory()) {
          await scan(fullPath);
        } else {
          files.push(fullPath);
        }
      }
    } catch (error) {
      console.error('Ошибка при сканировании:', error.message);
    }
  }
  
  await scan(rootPath);
  return files;
}

async function cleanProjectAsync(rootPath = __dirname) {
  try {
    const items = await fs.promises.readdir(rootPath, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(rootPath, item.name);
      
      if (
        item.name === 'node_modules' || 
        item.name === '.git' || 
        item.name === '.env' ||
        item.name === 'package.json' ||
        item.name === 'package-lock.json'
      ) {
        continue;
      }
      
      if (item.isDirectory()) {
        await removeDirAsync(fullPath);
      } else {
        await fs.promises.unlink(fullPath);
      }
    }
    
    return { success: true, message: 'Проект очищен' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}


function writeFileSync(filePath, data) {
  try {
    fs.writeFileSync(filePath, data);
    return { success: true, message: `Файл ${filePath} записан` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function readFileSync(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return { success: true, data: data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function updateFileSync(filePath, newData) {
  return writeFileSync(filePath, newData);
}

function deleteFileContentSync(filePath) {
  return writeFileSync(filePath, '');
}

function cleanFileSync(filePath) {
  try {
    const result = readFileSync(filePath);
    if (!result.success) return result;
    
    let cleaned = result.data.replace(/\d/g, '');
    cleaned = cleaned.toLowerCase();
    
    return writeFileSync(filePath, cleaned);
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function copyFileSync(source, dest) {
  try {
    const result = readFileSync(source);
    if (!result.success) return result;
    
    return writeFileSync(dest, result.data);
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function createDirSync(dirPath) {
  try {
    fs.mkdirSync(dirPath, { recursive: true });
    return { success: true, message: `Директория ${dirPath} создана` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function removeDirSync(dirPath) {
  try {
    fs.rmSync(dirPath, { recursive: true, force: true });
    return { success: true, message: `Директория ${dirPath} удалена` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function getAllFilesSync(rootPath = __dirname) {
  const files = [];
  
  function scan(dir) {
    try {
      const items = fs.readdirSync(dir, { withFileTypes: true });
      
      for (const item of items) {
        const fullPath = path.join(dir, item.name);
        
        if (item.name === 'node_modules' || item.name === '.git') {
          continue;
        }
        
        if (item.isDirectory()) {
          scan(fullPath);
        } else {
          files.push(fullPath);
        }
      }
    } catch (error) {
      console.error('Ошибка при сканировании:', error.message);
    }
  }
  
  scan(rootPath);
  return files;
}

function cleanProjectSync(rootPath = __dirname) {
  try {
    const items = fs.readdirSync(rootPath, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(rootPath, item.name);
      
      if (
        item.name === 'node_modules' || 
        item.name === '.git' || 
        item.name === '.env' ||
        item.name === 'package.json' ||
        item.name === 'package-lock.json'
      ) {
        continue;
      }
      
      if (item.isDirectory()) {
        removeDirSync(fullPath);
      } else {
        fs.unlinkSync(fullPath);
      }
    }
    
    return { success: true, message: 'Проект очищен' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

module.exports = {
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  deleteFileContentAsync,
  cleanFileAsync,
  copyFileAsync,
  createDirAsync,
  removeDirAsync,
  getAllFilesAsync,
  cleanProjectAsync,
  
  writeFileSync,
  readFileSync,
  updateFileSync,
  deleteFileContentSync,
  cleanFileSync,
  copyFileSync,
  createDirSync,
  removeDirSync,
  getAllFilesSync,
  cleanProjectSync
};

if (require.main === module) {
  console.log('Тест файловой системы\n');
  
  const testDir = './test-dir';
  const testFile = './test-dir/test.txt';
  
  createDirSync(testDir);
  writeFileSync(testFile, 'Hello 123 WORLD 456');
  
  console.log('Содержимое файла:', readFileSync(testFile).data);
  
  cleanFileSync(testFile);
  console.log('После очистки:', readFileSync(testFile).data);
  
  removeDirSync(testDir);
}
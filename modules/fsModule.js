const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');


function writeFileSync(filePath, data) {
  fs.writeFileSync(filePath, data, 'utf8');
}

async function writeFileAsync(filePath, data) {
  await fsp.writeFile(filePath, data, 'utf8');
}


function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

async function readFileAsync(filePath) {
  return await fsp.readFile(filePath, 'utf8');
}


function updateFileSync(filePath, newData) {
  fs.writeFileSync(filePath, newData, 'utf8');
}

async function updateFileAsync(filePath, newData) {
  await fsp.writeFile(filePath, newData, 'utf8');
}


function clearFileSync(filePath) {
  fs.writeFileSync(filePath, '', 'utf8');
}

async function clearFileAsync(filePath) {
  await fsp.writeFile(filePath, '', 'utf8');
}


function cleanNoiseSync(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const cleaned = content.replace(/\d/g, '').toLowerCase();
  fs.writeFileSync(filePath, cleaned, 'utf8');
}

async function cleanNoiseAsync(filePath) {
  const content = await fsp.readFile(filePath, 'utf8');
  const cleaned = content.replace(/\d/g, '').toLowerCase();
  await fsp.writeFile(filePath, cleaned, 'utf8');
}


function copyFileSync(src, dest) {
  fs.copyFileSync(src, dest);
}

async function copyFileAsync(src, dest) {
  await fsp.copyFile(src, dest);
}


function createFolderSync(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

async function createFolderAsync(dirPath) {
  await fsp.mkdir(dirPath, { recursive: true });
}


function deleteFolderSync(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

async function deleteFolderAsync(dirPath) {
  await fsp.rm(dirPath, { recursive: true, force: true });
}


const SERVICE_ITEMS = [
  'node_modules',
  '.git',
  '.gitignore',
  '.env',
  '.env.production',
  '.env.development',
  '.env.domain',
  'package.json',
  'package-lock.json',
];

function getAllFilePathsSync(dir = process.cwd(), result = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (SERVICE_ITEMS.includes(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      getAllFilePathsSync(fullPath, result);
    } else {
      result.push(fullPath);
    }
  }
  return result;
}


function deleteAllExceptServiceSync(dir = process.cwd()) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (SERVICE_ITEMS.includes(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    fs.rmSync(fullPath, { recursive: true, force: true });
  }
}


module.exports = {
  writeFileSync,
  writeFileAsync,
  readFileSync,
  readFileAsync,
  updateFileSync,
  updateFileAsync,
  clearFileSync,
  clearFileAsync,
  cleanNoiseSync,
  cleanNoiseAsync,
  copyFileSync,
  copyFileAsync,
  createFolderSync,
  createFolderAsync,
  deleteFolderSync,
  deleteFolderAsync,
  getAllFilePathsSync,
  deleteAllExceptServiceSync,
};
// Toggle Online Status Script
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const filePath = join(__dirname, 'src', 'playerData.js');

// Read the current file
let fileContent = readFileSync(filePath, 'utf8');

// Toggle the isOnline value
if (fileContent.includes('isOnline: true')) {
  fileContent = fileContent.replace('isOnline: true', 'isOnline: false');
  console.log('✅ Player status changed to: 🔴 OFFLINE');
} else if (fileContent.includes('isOnline: false')) {
  fileContent = fileContent.replace('isOnline: false', 'isOnline: true');
  console.log('✅ Player status changed to: 🟢 ONLINE');
}

// Write back to file
writeFileSync(filePath, fileContent, 'utf8');

// Show current player profile
import('./src/playerData.js').then(({ player }) => {
  console.log(`\nCurrent Profile: ${player.name} | Score: ${player.startingScore} | Level: ${player.currentLevel} | Status: ${player.isOnline ? '🟢 Online' : '🔴 Offline'}`);
});


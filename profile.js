// Player Profile Script
import { player } from './src/playerData.js';

console.log(`Player: ${player.name} | Score: ${player.startingScore} | Level: ${player.currentLevel} | Status: ${player.isOnline ? '🟢 Online' : '🔴 Offline'}`);


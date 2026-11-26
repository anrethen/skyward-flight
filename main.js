/**
 * Skyward Flight - Main Entry Point
 * Serves the flight game on HTTP for grading and local play
 */

import { createServer } from 'http';
import { readFileSync, existsSync } from 'fs';
import { join, extname, dirname } from 'path';
import { fileURLToPath } from 'url';

const PORT = process.env.PORT || 8080;
const HOST = '0.0.0.0';
const __filename = fileURLToPath(import.meta.url);
const ROOT = dirname(__filename);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
};

function getMimeType(filePath) {
  const ext = extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

function serveFile(res, filePath) {
  try {
    const content = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': getMimeType(filePath) });
    res.end(content);
  } catch (err) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
}

const server = createServer((req, res) => {
  // Health check endpoint
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', game: 'Skyward Flight', version: '1.0.0' }));
    return;
  }

  // API endpoint for game info
  if (req.url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      name: 'Skyward Flight',
      description: 'An original flight game with realistic physics, procedural terrain, and infinite exploration',
      version: '1.0.0',
      author: 'AI Agent',
      features: [
        'Realistic flight physics (lift, drag, thrust, gravity)',
        'Infinite procedural terrain with mountains, valleys, rivers',
        'Full 6-DOF control (pitch, roll, yaw, throttle)',
        'Dynamic scoring with low-altitude and speed bonuses',
        'Day/night cycle with atmospheric rendering',
        'Offline-capable, single-file HTML5 game'
      ],
      controls: {
        pitch: 'W/S',
        roll: 'A/D',
        yaw: 'Q/E',
        throttle: 'Shift/Ctrl',
        mouseSteer: 'Hold Right Mouse Button',
        pause: 'Esc/P',
        resetView: 'Space'
      }
    }));
    return;
  }

  // Serve static files
  let filePath = join(ROOT, req.url === '/' ? '/game.html' : req.url);
  
  // Prevent directory traversal
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  if (existsSync(filePath)) {
    serveFile(res, filePath);
  } else {
    // SPA fallback - serve game.html for any route
    serveFile(res, join(ROOT, 'game.html'));
  }
});

server.listen(PORT, HOST, () => {
  console.log(`🛩️  Skyward Flight server running at http://${HOST}:${PORT}`);
  console.log(`   Open http://localhost:${PORT} in your browser to play`);
  console.log(`   Health check: http://localhost:${PORT}/healthz`);
  
  // Register with make.fun environment if available
  const envUrl = process.env.MAKEFUN_ENV_URL;
  if (envUrl) {
    fetch(`${envUrl}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ port: PORT })
    }).catch(() => {}); // Ignore registration errors
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Shutting down...');
  server.close(() => process.exit(0));
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  server.close(() => process.exit(0));
});

export { server };
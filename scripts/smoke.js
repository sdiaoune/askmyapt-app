#!/usr/bin/env node
const http = require('http');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;

function get(path) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: HOST, port: PORT, path, method: 'GET' }, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', reject);
    req.end();
  });
}

(async () => {
  try {
    const home = await get('/');
    if (home.status !== 308 && home.status !== 307) {
      console.error('Expected redirect from / to /login, got', home.status);
      process.exit(1);
    }
    const login = await get('/login');
    if (login.status !== 200) {
      console.error('Expected 200 on /login, got', login.status);
      process.exit(1);
    }
    console.log('Smoke OK: / redirects and /login renders');
  } catch (err) {
    console.error('Smoke failed:', err.message || err);
    process.exit(1);
  }
})();

const { spawn } = require('child_process');
const http = require('http');
const WebSocket = require('ws'); // If ws not installed, we can write a tiny native WS client or install/use Node built-in WebSocket (available in Node 21+)

// Check if WebSocket is available globally in Node 26
console.log('Global WebSocket available:', typeof WebSocket !== 'undefined' || typeof global.WebSocket !== 'undefined');

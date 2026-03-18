#!/usr/bin/env node

/**
 * Playwright MCP Server Starter
 * Use this script to start the Playwright MCP server for use with Claude/Copilot Chat
 */

const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

console.log('Starting Playwright MCP Server...');
console.log('This server enables Claude/GitHub Copilot to interact with your Playwright tests');
console.log('Connected capabilities:');
console.log('  - Browser automation and control');
console.log('  - Test execution and reporting');
console.log('  - Web content inspection and interaction');
console.log('');

const mcpScript = path.join(__dirname, 'node_modules', '.bin', 'playwright-mcp');
const isWindows = os.platform() === 'win32';
const command = isWindows ? mcpScript + '.cmd' : mcpScript;

const server = spawn(command, [], {
  stdio: 'inherit',
  shell: isWindows
});

server.on('error', (error) => {
  console.error('Error starting Playwright MCP server:', error);
  process.exit(1);
});

server.on('close', (code) => {
  console.log('Playwright MCP server stopped with code:', code);
  process.exit(code);
});

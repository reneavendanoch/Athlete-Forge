const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Watch all files in the monorepo
config.watchFolders = [workspaceRoot];

// 2. Resolve modules from the project root and the workspace root
config.resolver.nodeModulesPaths = [
    path.resolve(projectRoot, 'node_modules'),
    path.resolve(workspaceRoot, 'node_modules'),
];

// 3. Force resolution of .web.ts / .web.tsx extensions for web builds
config.resolver.sourceExts = [
    'web.ts',
    'web.tsx',
    'web.js',
    'web.jsx',
    ...config.resolver.sourceExts
];

module.exports = config;

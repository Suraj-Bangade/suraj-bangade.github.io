import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const { render } = await import(pathToFileURL('dist-server/entry-server.js').href);
const template = readFileSync('dist/index.html', 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('dist/index.html is missing the <!--app-html--> placeholder');
writeFileSync('dist/index.html', template.replace('<!--app-html-->', render()));
rmSync('dist-server', { recursive: true, force: true });

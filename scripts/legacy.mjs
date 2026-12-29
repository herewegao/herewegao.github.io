import { mkdir, copyFile } from 'node:fs/promises';

const originalPaths = [
  '2022/10/21/dictionary',
  '2022/10/21/img',
  '2022/10/21/shitai',
  '2024/07/03/deploy',
  '2024/07/06/python',
  '2024/07/19/sovits',
  '2024/12/06/hello-world',
  '2024/12/06/mcu1',
];

for (const path of originalPaths) {
  const slug = path.split('/').at(-1);
  const section = slug === 'sovits' ? 'dailies' : 'insight';
  await mkdir(`dist/${path}`, { recursive: true });
  await copyFile(`dist/${section}/${slug}/index.html`, `dist/${path}/index.html`);
}
console.log(`Preserved ${originalPaths.length} original post URLs.`);

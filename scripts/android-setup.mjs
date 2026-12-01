import { existsSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const androidDir = path.join(root, 'android');
const run = (cmd, args) => {
  const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

if (!existsSync(androidDir)) {
  console.log('Adding the Capacitor Android platform...');
  run('npx', ['cap', 'add', 'android']);
}

run('npx', ['cap', 'sync', 'android']);

const res = path.join(androidDir, 'app', 'src', 'main', 'res');
const source = path.join(root, 'resources', 'android-icons');
const folders = ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
for (const folder of folders) {
  const target = path.join(res, folder);
  mkdirSync(target, { recursive: true });
  for (const file of ['ic_launcher.png', 'ic_launcher_round.png']) {
    const from = path.join(source, folder, file);
    if (existsSync(from)) copyFileSync(from, path.join(target, file));
  }
}
const anydpi = path.join(res, 'mipmap-anydpi-v26');
mkdirSync(anydpi, { recursive: true });
writeFileSync(path.join(anydpi, 'ic_launcher.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background" />\n    <foreground android:drawable="@drawable/ic_launcher_foreground" />\n</adaptive-icon>\n`);
writeFileSync(path.join(anydpi, 'ic_launcher_round.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background" />\n    <foreground android:drawable="@drawable/ic_launcher_foreground" />\n</adaptive-icon>\n`);
const colors = path.join(res, 'values');
mkdirSync(colors, { recursive: true });
writeFileSync(path.join(colors, 'ic_launcher_background.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#172d26</color></resources>\n`);
const drawable = path.join(res, 'drawable');
mkdirSync(drawable, { recursive: true });
const fg = path.join(source, 'drawable', 'ic_launcher_foreground.png');
if (existsSync(fg)) copyFileSync(fg, path.join(drawable, 'ic_launcher_foreground.png'));
console.log('Android project synced and the custom Axis logo has been applied as the launcher icon.');

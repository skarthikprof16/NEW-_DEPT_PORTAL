// copies the college logo into the Android launcher icons (runs after "cap sync")
const fs = require('fs'), path = require('path');
const res = 'android/app/src/main/res';
if (fs.existsSync(res)) {
  for (const f of fs.readdirSync('www/icons')) {
    const m = f.match(/^([a-z]+dpi)_(ic_launcher.*\.png)$/);
    if (m) fs.copyFileSync(path.join('www/icons', f), path.join(res, 'mipmap-' + m[1], m[2]));
  }
  console.log('App icon updated');
}

// parcel-transformer-vue2 0.1.7 edits the descriptor that @vue/component-compiler-utils keeps in its cache: each
// new parse of a .vue file strips "//\n" again, a line ending with "//" then swallows the next one, and a build
// without .parcel-cache fails ("Unexpected token") in random plugin files. Edit copies instead. Runs after
// npm install; does nothing once patched, or if the transformer changed.
const fs = require('fs');
const path = require('path');

let file;
try {
  file = path.join(path.dirname(require.resolve('parcel-transformer-vue2/package.json')), 'lib', 'compiler.js');
} catch (e) {
  process.exit(0);
}
let src = fs.readFileSync(file, 'utf8');
if (src.includes('descriptor.script = Object.assign({}, descriptor.script)')) process.exit(0);
const parse = '  const descriptor = parse({';
const strip = "    descriptor.script.content = descriptor.script.content.replace(/\\/\\/\\n/g, '');";
if (!src.includes(parse) || !src.includes(strip)) {
  console.warn('fix-parcel-transformer-vue2: unknown version of the transformer, not patched');
  process.exit(0);
}
src = src.replace(parse, '  const descriptor = Object.assign({}, parse({');
src = src.replace('    needMap: sourceMap\n  });', '    needMap: sourceMap\n  }));');
src = src.replace(strip, '    descriptor.script = Object.assign({}, descriptor.script);\n' + strip);
fs.writeFileSync(file, src);
console.log('fix-parcel-transformer-vue2: patched');

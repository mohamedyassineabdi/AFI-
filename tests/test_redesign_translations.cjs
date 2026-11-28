const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('redesign/public/app.js','utf8');
const end = source.indexOf('/* end-of-translations');
assert.ok(end > 0, 'translation marker missing');
const prefix = source.slice(0, end);
const translations = vm.runInNewContext(prefix + ';text');
for (const language of ['fr','en','ar']) {
  for (const key of Object.keys(translations.fr)) {
    assert.ok(translations[language][key], `${language}.${key} is missing`);
    assert.ok(!/\?{2,}|\ufffd/.test(translations[language][key]), `${language}.${key} is corrupted`);
  }
  assert.ok(translations[language].priceMax.includes('²'));
  assert.ok(translations[language].lotTitle.includes('{n}'), `${language}.lotTitle lacks its placeholder`);
}
assert.match(translations.ar.news, /[\u0600-\u06ff]/);
console.log('Translation coverage and encoding checks passed');

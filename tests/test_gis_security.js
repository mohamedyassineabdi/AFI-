const assert = require('node:assert/strict');
const { escapeHtml, localImage, numericId } = require('../gis/public/security.js');
const { modalId } = require('../gis/public/dialogs.js');

assert.equal(escapeHtml(`<img src=x onerror="alert('x')">&`), '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;');
assert.equal(escapeHtml(null), '');
assert.equal(escapeHtml(42), '42');
assert.equal(numericId('123'), '123');
assert.equal(numericId('1, #other'), '');
assert.equal(modalId('#modal_123'), 'modal_123');
assert.equal(modalId('#modal_123, #other'), '');
assert.equal(localImage('/img/example.png'), '/img/example.png');
assert.equal(localImage('img/example.png'), 'img/example.png');
assert.equal(localImage('data:image/png;base64,aGVsbG8='), 'data:image/png;base64,aGVsbG8=');
assert.equal(localImage('data:image/svg+xml;base64,PHN2Zz4='), '');
for (const input of ['https://evil.example/a.png', '//evil.example/a', 'javascript:alert(1)', '../private', '/img/a.svg?x=1', 'img/a" onerror="alert(1)']) {
  assert.equal(localImage(input), '');
}
console.log('GIS escaping and image URL checks passed');

// Exercise the actual legacy map renderers, including attribute contexts.
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../gis/public/map-app.js'), 'utf8');
const zoneFunction = source.slice(source.indexOf('function EachZone('), source.indexOf('function show_zones('));
const lotFunction = source.slice(source.indexOf('function onEachLot('), source.indexOf('function addLotToMap('));
assert.ok(zoneFunction && lotFunction);
const captured = [];
const context = { AfiSecurity: {escapeHtml, localImage, numericId}, layers_filtre: {}, console,
  $: () => ({append: value => captured.push(value)}) };
vm.createContext(context);
vm.runInContext(zoneFunction + '\n' + lotFunction, context);
const attack = `"><img src=x onerror=alert(1)>`;
context.EachZone({bindPopup: value => captured.push(value)}, {ZONE_NAME_FR: attack, ZONE_ID: 1});
const feature = {properties:{LOT_ETAPE: 1, LOT_ID: 123, LOT_NUM: attack, LOT_LIB_ETAPE: attack, LOT_SUP_LOTIS: 1, LOT_PRIX: 2}};
const layer = {feature, bindPopup: value => captured.push(value), bindTooltip: value => captured.push(value), setStyle: () => {}};
context.onEachLot(feature, layer);
assert.ok(captured.length >= 4);
for (const html of captured) assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
assert.ok(captured.some(html => html.includes('&lt;img src=x onerror=alert(1)&gt;')));
console.log('GIS popup and modal injection checks passed');

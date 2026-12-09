// „Importă pedigree”: după o citire din poză (sau căsuțe scrise de mână), plecarea din pagină fără „Adaugă pedigree-ul”
// întreabă întâi (un crescător a citit 3 pedigree-uri și a plecat fără să salveze: citirile s-au numărat degeaba).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');
const LANGS = ['ro', 'hu', 'en', 'pl', 'pt', 'ja'];
const dict = (l) => JSON.parse(read('i18n', `${l}.json`));
const text = (v) => (typeof v === 'string' ? v : v?.text ?? v?.other);

test('pedigree nesalvat: garda pe rutele din poză și de mână, plus închiderea filei', () => {
  const routes = read('web', 'src', 'app', 'app.routes.ts');
  for (const mod of ['poza', 'manual']) {
    assert.match(routes, new RegExp(`path: 'porumbei/pedigree/${mod}',[^\\n]*canDeactivate: \\[leaveUnsaved\\]`), mod);
  }
  const page = read('web', 'src', 'app', 'pages', 'pedigree-hartie', 'pedigree-hartie.ts');
  // Nesalvat = ceva completat, fără ciornă (de mână) sau cu corecturi încă netrimise ciornei.
  assert.match(page, /readonly unsaved = computed\(\(\) => !this\.result\(\) && this\.count\(\) > 0 && \(!this\.draftId\(\) \|\| /);
  assert.match(page, /if \(this\.draftId\(\)\) await this\.flushDraft\(\);/);
  assert.match(page, /async canLeave\(\): Promise<boolean>/);
  assert.match(page, /'\(window:beforeunload\)': 'onBeforeUnload\(\$event\)'/);
});

test('pedigree nesalvat: textele există în toate limbile', () => {
  for (const l of LANGS) {
    const d = dict(l);
    for (const k of ['titlu', 'citit', 'text', 'cum', 'pleci', 'raman']) assert.ok(text(d[`hartie.nesalvat_${k}`]), `${l}: hartie.nesalvat_${k}`);
  }
});

test('după citire și în avertisment: numele butonului de salvare, ca pe buton', () => {
  for (const l of LANGS) {
    const d = dict(l);
    const button = text(d['hartie.adauga_n']).replace(/\s*[（(]\{n\}.*$/, '');
    assert.ok(button.length > 3, l);
    assert.ok(text(d['hartie.nesalvat_cum']).includes(button), `${l}: hartie.nesalvat_cum fără „${button}”`);
    for (const [form, v] of Object.entries(d['cititor.completat'])) {
      if (form !== 'sens') assert.ok(v.includes(button), `${l}: cititor.completat.${form} fără „${button}”`);
    }
  }
});

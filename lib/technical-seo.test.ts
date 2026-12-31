import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const source = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('homepage and concussion page carry locally relevant canonical metadata and visible headings', () => {
  assert.match(source('app/page.tsx'), /title: 'Physiotherapy and Injury Management in Edmonton'/);
  assert.match(source('app/page.tsx'), /path: '\/'/);
  assert.match(source('app/page.tsx'), /<h1[^>]*>\s*Physiotherapy and Injury Management in Edmonton\s*<\/h1>/);
  assert.match(source('app/services/concussion-rehabilitation/page.tsx'), /title: 'Concussion Rehabilitation in Edmonton'/);
  assert.match(source('app/services/concussion-rehabilitation/page.tsx'), /headline="Concussion Rehabilitation in Edmonton"/);
  assert.doesNotMatch(source('app/page.tsx'), /Appointments are often available within a day or two|Multiple clinic locations across Alberta/);
  assert.match(source('components/blocks/service-page.tsx'), /headline=\{headline \?\? service.name\}/);
  assert.match(source('lib/seo.tsx'), /alternates: \{ canonical: url \}/);
});
test('location schema contains stable verified address and phone, not disputed postal code or invented hours', () => {
  const main = source('app/locations/edmonton-main-hub/page.tsx');
  const schema = main.slice(main.indexOf('const jsonLd'), main.indexOf('return ('));
  assert.match(schema, /"@type": "MedicalClinic"/);
  assert.match(schema, /"@id": "https:\/\/aimphysiotherapy.ca\/locations\/edmonton-main-hub#clinic"/);
  assert.match(schema, /"streetAddress": "Unit 100, 4936 87 Street NW"/);
  assert.match(schema, /"telephone": "\+1-780-250-8188"/);
  assert.doesNotMatch(schema, /postalCode|openingHours/);
});
test('service conditions link uses existing reverse content relationships', () => {
  const component = source('components/blocks/service-page.tsx');
  assert.match(component, /conditions\.filter\(\(condition\) => condition\.relatedServices\.includes\(service\.slug\)\)/);
  assert.match(component, /href=\{\x60\/conditions\/\$\{condition\.slug\}\x60\}/);
});
test('sitemap uses dated published content only and includes verified operation/programs', () => {
  const sitemap = source('app/sitemap.ts');
  assert.doesNotMatch(sitemap, /lastModified: new Date\(\)/);
  assert.match(sitemap, /new Date\(p\.lastUpdated\)/);
  assert.match(sitemap, /webinars\.filter\(w => w.status === 'published'\)/);
  assert.match(sitemap, /'\/programs\/wcb'/);
  assert.match(sitemap, /'\/programs\/mva'/);
  assert.match(sitemap, /\['edmonton-main-hub'\]/);
  assert.doesNotMatch(sitemap, /publicLocations\(\)/);
  assert.match(sitemap, /Array\.from\(new Map\(routes\.map/);
});

#!/usr/bin/env node
// Assemble le site dans _site : node construire.mjs [--sortie=_site] [--refontes=refontes]
// GitHub le lance à chaque changement de main. Une refonte = un dossier dans refontes/, rien d'autre à toucher.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const D = dirname(fileURLToPath(import.meta.url)), o = (n, d) => process.argv.find(a => a.startsWith(`--${n}=`))?.slice(n.length + 3) || d, S = resolve(o('sortie', join(D, '_site'))), F = resolve(o('refontes', join(D, 'refontes'))), R = [], js = x => JSON.stringify(x).replace(/</g, '\\u003c'), lire = f => JSON.parse(readFileSync(f, 'utf8'));
rmSync(S, { recursive: true, force: true }); mkdirSync(join(S, 'refontes'), { recursive: true });
for (const id of readdirSync(F)) {
  const d = join(F, id), f = join(d, 'fiche.json'); if (!existsSync(f)) continue; const x = lire(f), manque = ['nom', 'quoi', 'date', 'vues'].filter(k => !x[k]);
  if (!/^[a-z0-9-]+$/.test(id) || manque.length) throw new Error(`refontes/${id} : ${manque.length ? 'il manque ' + manque.join(', ') : 'nom de dossier en minuscules, chiffres et tirets'}`);
  if (x.accord !== true) { console.log(`${id} : pas d'accord noté, laissée de côté.`); continue; }
  cpSync(d, join(S, 'refontes', id), { recursive: true, filter: s => !s.endsWith('fiche.json') }); /* l'empreinte dans l'adresse : après une mise à jour, personne ne garde un ancien fichier à côté d'un nouveau */ const u = n => existsSync(join(d, n)) ? `refontes/${id}/${n}?v=${createHash('sha256').update(readFileSync(join(d, n))).digest('hex').slice(0, 8)}` : undefined, images = {};
  const vues = x.vues.map(v => { const c = v.cle; for (const n of [`${c}.html`, `${c}-apres.jpg`]) if (!u(n)) throw new Error(`refontes/${id} : ${n} est absent`); images[c] = [u(`${c}-avant.jpg`) || u(`${c}-apres.jpg`), u(`${c}-apres.jpg`), u(`${c}-avant-p.jpg`), u(`${c}-apres-p.jpg`), u(`${c}-avant-page.jpg`)]; return { nom: v.nom, cle: c, taille: v.taille, page: u(`${c}.html`), avant: u('avant.html') }; });
  R.push({ id, nom: x.nom, quoi: x.quoi, note: x.note, mieux: x.mieux, credit: x.credit, date: x.date, enFin: x.enFin, pages: x.pages, ancienne: x.ancienne, images, vues });
}
R.sort((a, b) => !!a.enFin - !!b.enFin || b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
cpSync(join(D, 'lecons'), join(S, 'lecons'), { recursive: true }); cpSync(join(D, 'polices'), join(S, 'polices'), { recursive: true });
const page = readFileSync(join(D, 'site.html'), 'utf8').replace('/*REFONTES*/[]', () => js(R)).replace('/*LECONS*/[]', () => js(lire(join(D, 'lecons.json')))).replace('/*DEPOT*/', 'https://github.com/edatronique/unslope-ui-vitrine');
new Function(page.match(/<script>([\s\S]*)<\/script>/)[1]); // une faute de frappe arrête tout ici, avant que le site ne parte
writeFileSync(join(S, 'index.html'), page);
console.log(`${R.length} refonte(s) dans ${S} : ${R.map(r => r.nom).join(', ')}`);

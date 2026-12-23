import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const context = { window: {} };
vm.runInNewContext(readFileSync(new URL('../projects.js', import.meta.url), 'utf8'), context);
const projects = context.window.OCARINA_PROJECTS;
assert.ok(Array.isArray(projects) && projects.length >= 40, 'El catálogo debe contener al menos 40 proyectos.');

const repos = new Set();
for (const project of projects) {
  assert.ok(project.repo && !repos.has(project.repo), 'Cada repositorio debe existir una sola vez: ' + project.repo);
  repos.add(project.repo);
  assert.ok(project.title && project.description, 'Faltan título o descripción: ' + project.repo);
  assert.ok(/^https:\/\/github\.com\/eliasmartinezcultural-glitch\//.test(project.url), 'URL fuera del espacio de Ocarina: ' + project.repo);
  assert.ok(['audiovisual','naturaleza','cultura','juegos','comunidad','territorio','tecnologia','universos','herramientas','colaboraciones'].includes(project.category), 'Categoría desconocida: ' + project.category);
  assert.ok(['Núcleo','Archivo','Colaboraciones'].includes(project.group), 'Grupo desconocido: ' + project.group);
}
console.log('Catálogo validado: ' + projects.length + ' proyectos, sin repositorios duplicados.');

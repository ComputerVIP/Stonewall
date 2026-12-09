// Checks the story graph: broken links, unreachable scenes, dead ends, unknown people.
// Run with:  node tools/validate.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'story.js'), 'utf8'), sandbox);
const { NODES, PEOPLE, START } = sandbox.window.STORY;

const errors = [];
const seen = new Set();
const queue = [START];
while (queue.length) {
  const id = queue.pop();
  if (seen.has(id)) continue;
  seen.add(id);
  const n = NODES[id];
  if (!n) { errors.push('Missing node: ' + id); continue; }
  (n.meet || []).forEach(k => { if (!PEOPLE[k]) errors.push(`${id}: unknown person "${k}"`); });
  if (!n.ending && !(n.choices && n.choices.length)) errors.push(`${id}: no choices and not an ending`);
  if (n.ending && n.choices) errors.push(`${id}: ending has choices`);
  (n.choices || []).forEach(c => queue.push(c.next));
}
Object.keys(NODES).forEach(id => { if (!seen.has(id)) errors.push('Unreachable node: ' + id); });

const endings = Object.keys(NODES).filter(k => NODES[k].ending);
console.log(`Scenes: ${Object.keys(NODES).length}, endings: ${endings.length}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Story graph OK');

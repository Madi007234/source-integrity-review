import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,mkdir,symlink,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {run} from '../src/core/registry.js'
const examples=JSON.parse(await readFile(new URL('../examples/fixtures.json',import.meta.url),'utf8'))
test('source comparisons return numeric overlap, include query matches, and reject authorship claims',()=>{
 const r=run('sources',examples.sources)
 assert.equal(r.metrics.Matches,1);assert.equal(r.related[0].title,'Reference A (sample)')
 assert.ok(r.findings[0].score>0);assert.equal(r.findings[1].score,0);assert.match(r.note,/not.*AI-authorship/)
})
test('short drafts do not create false four-word overlaps',()=>{
 assert.equal(run('sources',{draft:'just three words',sources:[{title:'A',text:'just three words'}]}).metrics.Matches,0)
})

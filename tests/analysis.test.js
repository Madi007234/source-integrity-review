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
test('matching length changes results, supports Unicode, and preserves excerpt punctuation',()=>{
 const input={draft:'Before: Сөз алма өрік! After.',sources:[{title:'Sample',text:'Intro: сөз алма өрік. End.'}]}
 const short=run('sources',{...input,matchLength:3}),long=run('sources',{...input,matchLength:4})
 const hit=short.findings[0].evidence[0]
 assert.equal(short.metrics.Matches,1)
 assert.equal(long.metrics.Matches,0)
 assert.equal(hit.phrase,'сөз алма өрік')
 assert.equal(hit.draft.word,2)
 assert.equal(hit.source.word,2)
 assert.match(hit.draft.excerpt,/Сөз алма өрік!/)
})
test('matching length rejects non-integers and oversized windows',()=>{
 for(const matchLength of [2,13,3.5,'4'])assert.throws(()=>run('sources',{...examples.sources,matchLength}),/whole number/)
})
test('score and evidence remain bounded for highly repeated input',()=>{
 const sentence='one two three four five six seven eight nine ten eleven twelve'
 const r=run('sources',{draft:sentence,sources:[{title:'Sample',text:sentence}],matchLength:3})
 assert.equal(r.findings[0].score,100)
 assert.equal(r.findings[0].evidence.length,3)
 assert.equal(r.findings[0].evidence[0].draft.word,1)
})

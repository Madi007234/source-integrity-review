import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {execFileSync} from 'node:child_process'
import {mkdtemp,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {run} from '../src/core/registry.js'
import {makeServer} from '../src/server.js'

const draft='alpha beta gamma alpha beta gamma'
const texts=[{title:'Repeated source',text:'intro alpha beta gamma tail alpha beta gamma end'}]
const check=(input={})=>run('sources',{draft,sources:texts,...input})

test('counts each distinct window once and reports the first occurrence in both inputs',()=>{
 const match=check({matchLength:3}).findings[0]
 assert.equal(match.score,33.33)
 assert.equal(match.evidence.length,1)
 assert.equal(match.evidence[0].phrase,'alpha beta gamma')
 assert.equal(match.evidence[0].draft.word,1)
 assert.equal(match.evidence[0].source.word,2)
})

test('a twelve-word window can match once, but an eleven-word draft cannot satisfy it',()=>{
 const sample='one two three four five six seven eight nine ten eleven twelve'
 const input={matchLength:12,sources:[{title:'Twelve words',text:sample}]}
 const exact=check({...input,draft:sample})
 assert.equal(exact.metrics['Words per match'],12)
 assert.equal(exact.findings[0].score,100)
 assert.equal(exact.findings[0].evidence.length,1)
 const shorter=check({...input,draft:sample.replace(' twelve','')})
 assert.equal(shorter.findings[0].score,0)
 assert.deepEqual(shorter.findings[0].evidence,[])
})

test('ranked ties retain caller order, and unmatched sources expose no evidence',()=>{
 const same='alpha beta gamma'
 const found=check({matchLength:3,draft:same,sources:[
  {title:'Unrelated',text:'one two three'},
  {title:'Second supplied',text:'intro '+same},
  {title:'Third supplied',text:same+' tail'}
 ]}).findings
 assert.deepEqual(found.map(x=>x.title),['Second supplied','Third supplied','Unrelated'])
 assert.deepEqual(found.map(x=>x.status),['review','review','no match'])
 assert.deepEqual(found.at(-1).evidence,[])
})

test('long words do not cause oversized evidence excerpts or excerpts with the wrong position',()=>{
 const long='a'.repeat(800)
 const finding=check({draft:'before '+long+' beta gamma after',sources:[{title:'Long',text:long+' beta gamma'}],matchLength:3}).findings[0]
 const evidence=finding.evidence[0]
 assert.equal(evidence.draft.word,2)
 assert.equal(evidence.source.word,1)
 assert.ok(evidence.phrase.length<=240)
 assert.ok(evidence.draft.excerpt.length<=362)
 assert.ok(evidence.source.excerpt.length<=362)
})

test('CLI accepts custom lengths and matches the corresponding non-default report',async t=>{
 const root=await mkdtemp(join(tmpdir(),'source-regression-'))
 t.after(()=>rm(root,{recursive:true,force:true}))
 const path=join(root,'review sample.json')
 const input={draft,sources:texts,matchLength:3}
 await writeFile(path,JSON.stringify(input))
 const cli=fileURLToPath(new URL('../src/cli.js',import.meta.url))
 const actual=JSON.parse(execFileSync(process.execPath,[cli,path],{encoding:'utf8'}))
 assert.deepEqual(actual,check({matchLength:3}))
})

test('local API honors custom lengths and rejects a string length with a 400 response',async t=>{
 const server=makeServer({model:''}).listen(0,'127.0.0.1')
 t.after(()=>new Promise(resolve=>server.close(resolve)))
 await once(server,'listening')
 const url='http://127.0.0.1:'+server.address().port+'/api/run/sources'
 const post=matchLength=>fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({input:{draft,sources:texts,matchLength}})})
 const response=await post(3)
 assert.equal(response.status,200)
 assert.deepEqual(await response.json(),check({matchLength:3}))
 const invalid=await post('3')
 assert.equal(invalid.status,400)
 assert.match((await invalid.json()).error,/whole number/)
})

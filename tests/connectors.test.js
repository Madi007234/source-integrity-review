import {test} from 'node:test'
import assert from 'node:assert/strict'
import {crossref} from '../src/connectors/public-api.js'
test('Crossref sends only a bounded keyword query to Crossref and validates DOI links',async()=>{
 const a=await crossref('biometric privacy',async(url,opts)=>{
  assert.equal(url.origin,'https://api.crossref.org');assert.equal(url.searchParams.get('query.bibliographic'),'biometric privacy')
  assert.equal(opts.credentials,'omit');assert.equal(opts.redirect,'error')
  return {ok:true,json:async()=>({message:{items:[{title:['A title'],DOI:'10.1000/ref-1'},{title:['Bad'],DOI:'javascript:invalid'}]}})}
 })
 assert.equal(a[0].href,'https://doi.org/10.1000/ref-1');assert.equal(a[1].href,null)
})

import {str} from '../core/input.js'
const field=(v,length=300)=>typeof v==='string'?v.slice(0,length):''
async function json(url,fetcher){
 const res=await fetcher(url,{headers:{accept:'application/json'},signal:AbortSignal.timeout(10000),credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error('Provider returned HTTP '+res.status+'. Try again later.')
 return res.json()
}
export async function crossref(query,fetcher=fetch){
 const url=new URL('https://api.crossref.org/works')
 url.search=new URLSearchParams({'query.bibliographic':str(query,'topic',180),rows:'6',select:'DOI,title,published,container-title'}).toString()
 const records=(await json(url,fetcher)).message?.items
 if(!Array.isArray(records))throw Error('Unexpected Crossref response.')
 return records.slice(0,6).map(x=>{
  const doi=field(x.DOI,180);return {title:field(x.title?.[0])||'Untitled',journal:field(x['container-title']?.[0]),year:x.published?.['date-parts']?.[0]?.[0],href:/^10\.\d{4,9}\/[^\s]+$/.test(doi)?'https://doi.org/'+doi.split('/').map(encodeURIComponent).join('/'):null}
 })
}

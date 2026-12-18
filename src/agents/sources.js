import {arr,obj,str,tokens,summary,round} from '../core/input.js'
function shingles(s){const t=tokens(s);return new Set(t.slice(0,-3).map((_,i)=>t.slice(i,i+4).join(' ')))}
export function sources(input){
 const draft=str(input.draft,'draft'),q=shingles(draft)
 const query=input.query?new Set(tokens(str(input.query,'source search',200))):null
 const related=[]
 const findings=arr(input.sources,'sources',30).map(x=>{
  obj(x,'source');const title=str(x.title,'title',160),text=str(x.text,'source text'),original=shingles(text),overlap=[...q].filter(t=>original.has(t))
  if(query){const t=new Set(tokens(title+' '+text));const hits=[...query].filter(word=>t.has(word)).length;if(hits)related.push({title,hits})}
  const score=q.size?round(overlap.length/q.size*100):0
  return {title,detail:overlap.length+' shared four-word phrases ('+score+'% of unique draft phrases).'+(overlap.length?' Examples: '+overlap.slice(0,3).join(' | '):''),status:overlap.length?'review':'no match',score}
 }).sort((a,b)=>b.score-a.score)
 return {...summary('Source overlap',{Sources:findings.length,Matches:findings.filter(f=>f.score>0).length},findings,'Compares supplied sources only. Similarity is not a plagiarism finding or an AI-authorship score. Check quotations and citations manually.'),related:related.sort((a,b)=>b.hits-a.hits)}
}

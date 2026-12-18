const text=(key,label,max=24000)=>({key,label,max,type:'text'})
const number=(key,label)=>({key,label,type:'number',min:3,max:12,step:1,optional:true})
const lines=(key,label)=>({key,label,type:'lines'})
const structured=(key,label)=>({key,label,type:'rows'})
export const fields={
 sources:[text('query','Keywords to find in supplied sources (optional)',180),text('draft','Draft text'),number('matchLength','Words per match (3-12, default 4)'),structured('sources','Text sources (JSON)')]
}
export function decode(spec,value){
 if(spec.type==='number'){if(!value.trim()){if(spec.optional)return undefined;throw Error(spec.label+' is required.')}return Number(value)}
 if(spec.type==='lines')return value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
 if(spec.type==='rows'){try{return JSON.parse(value)}catch{throw Error(spec.label+': invalid JSON.')}}
 return value
}
export function encode(spec,value){
 if(value==null)return ''
 if(spec.type==='lines')return Array.isArray(value)?value.join('\n'):String(value)
 if(spec.type==='rows')return JSON.stringify(value,null,2)
 return String(value)
}

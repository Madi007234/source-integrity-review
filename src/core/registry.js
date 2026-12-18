import {InputError,obj} from './input.js'
import {sources} from '../agents/sources.js'
const rows=[
 ['sources','Source Integrity','Research','Find overlapping passages in drafts and supplied sources.','⧉',sources]
]
export const agents=rows.map(([id,name,category,description,icon])=>({id,name,category,description,icon}))
export function run(id,input){
 if(id!==agents[0].id)throw new InputError('Unknown workflow.')
 return sources(obj(input))
}

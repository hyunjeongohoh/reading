const filled = value => typeof value === 'string' && value.trim().length > 0
export function readLessons(raw){
  let data
  try { data=JSON.parse(raw) } catch { return {lessons:[],error:'지문 파일의 JSON 형식을 확인해 주세요.'} }
  if(!Array.isArray(data)||!data.length) return {lessons:[],error:'등록된 지문이 없습니다.'}
  const lessons=data.filter(p=>{
    if(!p || ![p.id,p.title,p.text].every(filled) || data.filter(x=>x?.id===p.id).length!==1) return false
    const qs=p.questions
    return Array.isArray(qs) && qs.length>=2 &&
      qs.every(q=>q && [q.id,q.english,q.korean,q.hint,q.explanation].every(filled) && p.text.includes(q.english)) &&
      ['id','english','korean'].every(k=>new Set(qs.map(q=>q[k].trim())).size===qs.length)
  })
  return {lessons,error:lessons.length<data.length?'누락되거나 중복된 자료가 있는 지문을 제외했어요. 선생님께 알려 주세요.':''}
}
export function score(s){
  return Math.round(100*(s.ids.length-s.missed.length)/s.ids.length)
}
export function start(ids,total=ids.length){
  const order = [...ids]
  if(ids.length===1 && total>1) order.push((ids[0]+1)%total)
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return {ids, order, revealed:[], done:[], missed:[], en:null, ko:null, feedback:null}
}
export function select(s, side, id){
  if(!(side==='en'?s.ids:s.order).includes(id)||s.done.includes(id)||s.feedback) return s
  const next={...s,[side]:id}
  const {en,ko}=next
  if(en===null||ko===null) return next
  const correct=en===ko
  const reveal=!correct && s.missed.includes(en)
  if(correct||reveal) next.done=[...s.done,en]
  else next.missed=[...s.missed,en]
  if(reveal) next.revealed=[...s.revealed,en]
  return {...next,feedback:correct?'correct':reveal?'answer':'hint'}
}
export function resume(s){
  return {...s,en:s.feedback==='hint'?s.en:null,ko:null,feedback:null}
}

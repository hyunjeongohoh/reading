export const items = [
  ["Our school turned an empty parking lot into a small garden.", "우리 학교는 빈 주차장을 작은 정원으로 바꾸었다.", "turn A into B는 A를 B로 바꾼다는 뜻이에요.", "바뀌기 전의 공간은 an empty parking lot이고, 바뀐 뒤의 공간은 a small garden이에요."],
  ["At first, few students noticed the plants growing there.", "처음에는 그곳에서 자라는 식물에 주목한 학생이 거의 없었다.", "few는 수가 거의 없다는 뜻이에요.", "growing there는 바로 앞의 the plants를 꾸며요. 식물이 적었던 게 아니라 관심을 보인 학생이 적었어요."],
  ["That changed when a teacher placed two benches under a tree.", "한 선생님이 나무 아래에 벤치 두 개를 놓자 상황이 달라졌다.", "when 뒤에 변화가 일어난 계기가 나와요.", "That은 학생들이 식물에 별 관심이 없었던 상황을 가리켜요. placed는 ‘놓았다’라는 뜻이에요."],
  ["Students who came to rest began to talk about the flowers.", "쉬러 온 학생들은 꽃에 대해 이야기하기 시작했다.", "who came to rest가 어떤 학생들인지 설명해요.", "주어는 Students이고 중심 동사는 began이에요. to rest는 온 목적을, to talk는 시작한 행동을 나타내요."],
  ["Sometimes, a place to sit is all we need to see what is around us.", "때로는 주변에 무엇이 있는지 보려면 앉을 곳만 있으면 된다.", "all we need는 ‘우리에게 필요한 전부’라는 뜻이에요.", "a place to sit이 주어예요. 앉아서 쉬는 것만으로도 주변을 발견할 수 있다는 의미예요."]
]
export function start(){
  const order = items.map((_,i)=>i)
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return {order, done:[], missed:[], en:null, ko:null, feedback:null}
}
export function select(s, side, id){
  if(s.done.includes(id)||s.feedback) return s
  const next={...s,[side]:id}
  const {en,ko}=next
  if(en===null||ko===null) return next
  const correct=en===ko
  const reveal=!correct && s.missed.includes(en)
  if(correct||reveal) next.done=[...s.done,en]
  else next.missed=[...s.missed,en]
  return {...next,feedback:correct?'correct':reveal?'answer':'hint'}
}
export function resume(s){
  return {...s,en:s.feedback==='hint'?s.en:null,ko:null,feedback:null}
}

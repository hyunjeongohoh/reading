import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {BookOpen, CircleHelp, ArrowRight, ShieldCheck, KeyRound, X, Check, RotateCcw, Link2, Lightbulb, ListChecks} from 'lucide-react'
import {readLessons,score,start,select,resume} from './lesson'
import './style.css'

const files=import.meta.glob('./passages.json',{eager:true,query:'?raw',import:'default'})
const {lessons,error}=readLessons(files['./passages.json']??'')

function App(){
 const [index,choose]=useState(0)
 const [first,saveFirst]=useState(null)
 const passage=lessons[index]
 const items=passage?.questions??[]
 const ids=items.map((_,i)=>i)
 const [page,go]=useState('home'),[code,type]=useState(''),[s,set]=useState(null)
 const {done,missed,en,feedback}=s??{}
 const current=items[en]
 function begin(retry=false){
   if(!passage||!code.trim()) return
   if(!retry) saveFirst(null)
   set(start(retry?first.missed:ids,items.length))
   go('play')
   window.scrollTo(0,0)
 }
 function advance(){
   if(done.length===s.ids.length){
     if(!first) saveFirst(s)
     go('result')
     window.scrollTo(0,0)
   }else set(resume(s))
 }
 function column(side,title,order){
   return <section><h3>{title}</h3>{order.map((i,n)=>{
     const used=done.includes(i)
     const status=s.revealed.includes(i)?'정답 공개':'정답 연결'
     return <button key={i} className={'choice '+(used?'used':'')} disabled={used||!!feedback} aria-pressed={s[side]===i}
       onClick={()=>set(prev=>select(prev,side,i))}>
       <b>{side==='en'?i+1:'K'+(n+1)}</b>
       <span>{used&&<em><Check size={15}/>{status} · {i+1}번</em>}<span lang={side}>{items[i][side==='en'?'english':'korean']}</span></span></button>
   })}</section>
 }
 return <>
 <header><div className="bar"><strong><BookOpen/>Reading Link</strong>
 <button className="help" onClick={()=>document.querySelector('#help').showModal()}><CircleHelp size={18}/>학습 방법</button></div></header>
 <dialog id="help"><button aria-label="닫기" onClick={()=>document.querySelector('#help').close()}><X/></button>
 <h2>학습 방법</h2>
 <p><BookOpen/>지문을 읽고 전체 흐름을 파악하세요.</p>
 <p><Link2/>영어 문장과 뜻이 같은 한글 해석을 하나씩 선택하세요. 어느 쪽부터 시작해도 좋아요.</p>
 <p><Lightbulb/>두 번 틀리면 정답이 나와요. 단서와 해설은 선생님이 검토한 문항에만 표시돼요.</p>
 <p><ListChecks/>학습을 마치면 처음에 맞힌 비율과 오답을 확인할 수 있어요.</p></dialog>
 {page==='home'?<main className="home"><div className="panel">
 <div className="art"><img src="./book.svg" alt=""/></div>
 <form autoComplete="off" onSubmit={e=>{e.preventDefault();if(code.trim())begin()}}>
 <small>고1 영어 모의고사</small>
 <h1>문장 연결하기</h1>
 <p>영어 지문을 읽고 주요 문장 {items.length}개를<br/>알맞은 한글 해석과 연결해 보세요.</p>
 {error&&<p role="alert" className="red">{error}</p>}
 <label htmlFor="passage">학습 지문</label>
 <select id="passage" disabled={!passage} value={index} onChange={e=>choose(Number(e.target.value))}>
 {lessons.map((p,i)=><option key={p.id} value={i}>{i+1}. {p.title}</option>)}
 </select>
 <label htmlFor="code">학습 코드</label>
 <div className="field"><KeyRound size={20}/><input id="code" placeholder="예시  green27" required maxLength={20} pattern=".*\S.*" title="공백 이외의 문자를 입력하세요" value={code} onChange={e=>type(e.target.value)}/></div>
 <aside>이름 대신 원하는 코드를 입력하세요.</aside>
 <button disabled={!passage||!code.trim()} className="primary">학습 시작하기 <ArrowRight size={21}/></button>
 </form></div>
 <footer><ShieldCheck size={17}/>학습 코드와 기록은 저장되지 않으며 새로고침하면 사라져요.</footer></main>
 :page==='play'?<main className="play">
 <div className="row"><small>학습 코드 · {code}</small><strong>{first?"재도전 · ":""}{done.length} / {s.ids.length} 완료</strong></div>
 <progress value={done.length} max={s.ids.length} aria-label="학습 진행률"/>
 <article><h2>{passage.title}</h2><div lang="en">{current?passage.text.split(current.english).map((part,i)=><React.Fragment key={i}>{i>0&&<span className="green">{current.english}</span>}{part}</React.Fragment>):passage.text}</div></article>
 <h2>{first?'오답 다시 풀기':'문장 연결하기'}</h2>
 <div className="cols">{column('en','영어 문장',s.ids)}{column('ko','한글 해석',s.order)}</div>
 {feedback&&<div className="veil"><article role="alertdialog" aria-modal="true" aria-label="풀이 결과">
 <h2 className={feedback==='correct'?'green':'red'}>{feedback==='correct'?'정답이에요!':feedback==='hint'?'오답 · 다시 도전해 보세요':'오답 · 정답 공개'}</h2>
 <div lang="en">{current.english}</div>
 {feedback!=='hint'&&<p className="green">{current.korean}</p>}
 {feedback!=='correct'&&current.reviewed===true&&<p>{feedback==='hint'?current.hint:current.explanation}</p>}
 <button autoFocus className="primary" onClick={advance}>{done.length===s.ids.length?'결과 보기':feedback==='hint'?'다시 선택하기':'계속하기'}<ArrowRight/></button>
 </article></div>}
 </main>:<main className="result"><small>학습 완료 · {code}</small><h2>{passage.title}</h2>
 <h1>최초 정답률 <span className="green">{score(first)}%</span></h1>
 <p>{items.length}문장 중 {items.length-first.missed.length}문장을 처음에 맞혔어요.</p>
 {first!==s&&<h2>재도전 점수 <span className="green">{score(s)}%</span> ({s.ids.length-missed.length}/{s.ids.length})</h2>}
 {first.missed.length>0&&<button className="primary" onClick={()=>begin(true)}><RotateCcw size={19}/>오답만 다시 풀기 ({first.missed.length})</button>}
 <div className="actions"><button className="help" onClick={()=>begin()}>전체 다시 풀기</button>
 <button className="help" onClick={()=>{go('home');window.scrollTo(0,0)}}>지문 선택</button></div>
 <h2>최초 오답 문항 · {first.missed.length}</h2>
 {!first.missed.length&&<p>모든 문장을 한 번에 연결했어요!</p>}
 {first.missed.map(i=><article key={i}>
 {first!==s&&<strong>{missed.includes(i)?'재도전 오답':'재도전 정답'}</strong>}
 <div lang="en">{i+1}. {items[i].english}</div><p className="green">{items[i].korean}</p>{items[i].reviewed===true&&items[i].explanation}</article>)}</main>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)

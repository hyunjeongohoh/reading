import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {BookOpen, CircleHelp, ArrowRight, ShieldCheck, KeyRound, X, Check, RotateCcw, Link2, Lightbulb, ListChecks} from 'lucide-react'
import {items,start,select,resume} from './lesson'
import './style.css'

function App(){
 const [page,go]=useState('home'),[code,type]=useState(''),[s,set]=useState(start)
 const {done,missed,en,ko,feedback}=s
 function begin(){set(start());go('play');window.scrollTo(0,0)}
 function column(side,title,order){
   return <section><h3>{title}</h3>{order.map((i,n)=>{
     const used=done.includes(i)
     return <button key={i} className={'choice '+(used?'used':'')} disabled={used||!!feedback} aria-pressed={s[side]===i}
       onClick={()=>set(prev=>select(prev,side,i))}>
       <b>{used?<Check size={16}/>:side==='en'?n+1:String.fromCharCode(65+n)}</b>
       <span lang={side}>{items[i][side==='en'?0:1]}</span></button>
   })}</section>
 }
 return <>
 <header><div className="bar"><strong><BookOpen/>Reading Link</strong>
 <button className="help" onClick={()=>document.querySelector('#help').showModal()}><CircleHelp size={18}/>학습 방법</button></div></header>
 <dialog id="help"><button aria-label="닫기" onClick={()=>document.querySelector('#help').close()}><X/></button>
 <h2>학습 방법</h2>
 <p><BookOpen/>지문을 읽고 전체 흐름을 파악하세요.</p>
 <p><Link2/>영어 문장과 뜻이 같은 한글 해석을 하나씩 선택하세요. 어느 쪽부터 시작해도 좋아요.</p>
 <p><Lightbulb/>한 번 틀리면 힌트가, 두 번 틀리면 정답과 해설이 나와요.</p>
 <p><ListChecks/>다섯 문장을 마치면 처음에 맞힌 비율과 오답을 확인할 수 있어요.</p></dialog>
 {page==='home'?<main className="home"><div className="panel">
 <div className="art"><img src="./book.svg" alt=""/></div>
 <form autoComplete="off" onSubmit={e=>{e.preventDefault();if(code.trim())begin()}}>
 <small>고1 영어 모의고사</small>
 <h1>문장 연결하기</h1>
 <p>영어 지문을 읽고 주요 문장 5개를<br/>알맞은 한글 해석과 연결해 보세요.</p>
 <label htmlFor="code">학습 코드</label>
 <div className="field"><KeyRound size={20}/><input id="code" placeholder="예시  green27" required maxLength={20} pattern=".*\S.*" title="공백 이외의 문자를 입력하세요" value={code} onChange={e=>type(e.target.value)}/></div>
 <aside>이름 대신 원하는 코드를 입력하세요.</aside>
 <button className="primary">학습 시작하기 <ArrowRight size={21}/></button>
 </form></div>
 <footer><ShieldCheck size={17}/>학습 코드와 기록은 저장되지 않으며 새로고침하면 사라져요.</footer></main>
 :page==='play'?<main className="play">
 <div className="row"><small>학습 코드 · {code}</small><strong>{done.length} / 5 완료</strong></div>
 <progress value={done.length} max="5" aria-label="학습 진행률"/>
 <article><h2>A Place to Sit</h2><div lang="en">{items.map(([line],i)=><span key={i} className={en===i?'green':''}>{line} </span>)}</div></article>
 <h2>문장 연결하기</h2>
 <div className="cols">{column('en','영어 문장',items.map((_,i)=>i))}{column('ko','한글 해석',s.order)}</div>
 {feedback&&<div className="veil"><article role="alertdialog" aria-modal="true" aria-label="풀이 결과">
 <h2 className={feedback==='correct'?'green':'red'}>{feedback==='correct'?'정답이에요!':feedback==='hint'?'힌트를 보고 다시 도전해 보세요':'정답과 해설'}</h2>
 <div lang="en">{items[en][0]}</div>
 {feedback==='hint'?<p>{items[en][2]}</p>:<><p className="green">{items[en][1]}</p>{feedback==='answer'&&<p>{items[en][3]}</p>}</>}
 <button autoFocus className="primary" onClick={()=>{if(done.length===5){go('result');window.scrollTo(0,0)}else set(resume(s))}}>{done.length===5?'결과 보기':feedback==='hint'?'다시 선택하기':'계속하기'}<ArrowRight/></button>
 </article></div>}
 </main>:<main className="result"><small>학습 완료 · {code}</small><h1>최초 정답률 <span className="green">{(5-missed.length)*20}%</span></h1>
 <p>5문장 중 {5-missed.length}문장을 처음에 맞혔어요.</p>
 <button className="primary" onClick={begin}><RotateCcw size={19}/>다시 풀기</button>
 <h2>오답 문항 · {missed.length}</h2>
 {!missed.length&&<p>모든 문장을 한 번에 연결했어요!</p>}
 {missed.map(i=><article key={i}><div lang="en">{i+1}. {items[i][0]}</div><p className="green">{items[i][1]}</p>{items[i][3]}</article>)}</main>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)

import test from 'node:test'
import assert from 'node:assert/strict'
import {select,start,resume,score,readLessons} from './lesson.js'
const pair=(s,i,j)=>select(select(s,'ko',j),'en',i)
test('retry, lock and finish',()=>{
 let s=start([0,1,2,3,4])
 assert.deepEqual([...s.order].sort(),[0,1,2,3,4])
 s=pair(s,0,2)
 assert.equal(s.feedback,'hint')
 assert.equal(select(s,'ko',0),s)
 s=select(resume(s),'ko',0)
 assert.equal(s.feedback,'correct')
 s=resume(s)
 assert.equal(select(s,'en',0),s)
 s=select(resume(pair(s,1,2)),'ko',3)
 assert.equal(s.feedback,'answer')
 for(let i=2;i<5;i++)s=pair(resume(s),i,i)
 assert.deepEqual(s.done,[0,1,2,3,4])
 assert.deepEqual(s.missed,[0,1])
 assert.equal(score(s),60)
 const retry=pair(pair(start(s.missed),0,0),1,1)
 assert.equal(retry.done.length,1)
 assert.equal(score(pair(resume(retry),1,1)),100)
 assert.equal(score(s),60)
})
test('single retry has a distractor and only one scored sentence',()=>{
 const s=start([3],5)
 assert.equal(s.order.length,2)
 assert.equal(select(s,'en',4),s)
 assert.equal(score(pair(s,3,4)),0)
})
test('broken data is excluded',()=>{
 for(const raw of ['{','[]','null','[{}]','[{"questions":[]}]']) assert.ok(readLessons(raw).error)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {select,start,resume} from './lesson.js'
const pair=(s,i,j)=>select(select(s,'ko',j),'en',i)
test('retry, lock and finish',()=>{
 let s=start()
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
 assert.deepEqual(start().missed,[])
})

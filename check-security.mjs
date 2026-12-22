import {randomBytes} from 'node:crypto';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const token=randomBytes(32).toString('hex');
const root='http://127.0.0.1:3054';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','-p','3054'],{env:{...process.env,PARCEL_READ_TOKEN:token,PARCEL_API_QUOTA:'3'},stdio:'inherit'});
try{
 for(let n=0;n<60;n++){
   try{if((await fetch(root)).ok)break}catch{}
   await new Promise(r=>setTimeout(r,500));
 }
 for (const path of ['/','/parcels','/evidence','/parcels/PP-1001','/missing']){
   const res=await fetch(root+path);
   assert.equal(res.status,path==='/missing'?404:200);
   assert.equal(res.headers.get('x-frame-options'),'DENY');
   assert.match(await res.text(),/SP24-BCS-067/);
   console.log(path,res.status);
 }
 async function check(query,status,auth=true){
  const r=await fetch(root+'/api/parcels'+query,{headers:auth?{Authorization:'Bearer '+token}:{}});
  console.log(query||'default',r.status);
  assert.equal(r.status,status);assert.match(r.headers.get('cache-control'),/no-store/);
  if(status===429)assert.ok(Number(r.headers.get('retry-after'))>0);
  if(status===200){let j=await r.json();assert.equal(j.count,2);assert.deepEqual(Object.keys(j.parcels[0]).sort(),['courier','id','status']);}
 }
 await check('',401,false);
 for(const q of ['?limit=abc','?limit=0','?limit=16','?limit=1&limit=2','?other=1'])await check(q,400);
 for(const c of [200,200,200,429])await check('?limit=2',c);
 console.log('All checks passed');
}finally{server.kill()}

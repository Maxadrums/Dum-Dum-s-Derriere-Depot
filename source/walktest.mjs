// node walktest.mjs   walks every route on the collision mesh of the .glb, as a person and as the dog
import fs from 'fs';import {Vector3} from 'three';import {collider,step} from './walk.mjs';
const b=fs.readFileSync(new URL('../SM_D_dumdum.glb',import.meta.url)),jl=b.readUInt32LE(12),J=JSON.parse(b.subarray(20,20+jl)),bin=b.subarray(28+jl);
const rd=a=>{const A=J.accessors[a],v=J.bufferViews[A.bufferView],n=A.count*{SCALAR:1,VEC3:3}[A.type],o=(v.byteOffset||0)+(A.byteOffset||0);return Array.from({length:n},(_,i)=>A.componentType==5126?bin.readFloatLE(o+i*4):A.componentType==5125?bin.readUInt32LE(o+i*4):bin.readUInt16LE(o+i*2))};
const pr=J.meshes.find(m=>m.name=='SM_D_dumdum_col').primitives[0],col=collider({p:rd(pr.attributes.POSITION),i:rd(pr.indices)});
const E=.17,U=3.75,routes={
 'street, door, aisle 1, fitting room right':[[4.5,0,0],[-1.2,0,E],[-2.4,-.6,E],[-8.3,-.6,E],[-10.3,-1.32,E],[-11.9,-1.45,E]],
 'aisle 2, fitting room left':[[4.5,0,0],[-1.1,0,E],[-1.35,2.0,E],[-3,2.03,E],[-8.3,2.03,E],[-10.3,1.94,E],[-11.7,2.3,E]],
 'aisle 3, invisible range':[[-1,0,E],[-1.4,2.0,E],[-1.75,4.75,E],[-8.4,4.75,E],[-9.1,4.75,E]],
 'counter and Dum Dum':[[-1,0,E],[-3.6,-1.5,E],[-6,-1.6,E],[-3.9,-2.6,E],[-4.5,-3.6,E]],
 'patience nook':[[-1,0,E],[-2.4,-2.2,E],[-2.4,-4.1,E]],
 'aisle 1 to the back door and the yard':[[-1,0,E],[-2.4,-.6,E],[-8.3,-1,E],[-10.2,-3,E],[-10.4,-4.68,E],[-12.2,-4.68,E],[-14.6,-4.68,0],[-15.6,-.5,0]],
 'stairs, loft, machine, cutting table':[[-1,0,E],[-2.8,-2.3,E],[-3.0,-4.2,E],[-3.4,-4.95,E],[-9.4,-4.95,U],[-9.3,-3.6,U],[-9.0,0,U],[-9.0,2.9,U]],
 'stairs, loft front, the Moon':[[-1,0,E],[-2.8,-2.3,E],[-3.0,-4.2,E],[-3.4,-4.95,E],[-9.4,-4.95,U],[-9.2,-3.3,U],[-5,-3.3,U],[-3.4,-3.9,U],[-2.45,-4.75,U],[-2.35,-5.3,U]],
 'round the house':[[4.5,0,0],[4,8.5,0],[-6,9,0],[-15,6,0],[-15.6,-5,0],[-8,-9,0],[3,-7,0]]};
let bad=0;for(const[who,r,h]of[['person',.24,1.7],['dog',.17,.33]])for(const n in routes){const R=routes[n],f=new Vector3(R[0][0],R[0][2]??(R[0][0]>0?0:E),R[0][1]);let ok=true;for(const[x,z,y]of R.slice(1)){let last=1e9,stuck=0;for(let i=0;i<900;i++){const dx=x-f.x,dz=z-f.z,d=Math.hypot(dx,dz);if(d<.12)break;const s=Math.min(.05,d);step(col,f,dx/d*s,dz/d*s,r,h);if(last-d<.002)stuck++;else stuck=0;last=d;if(stuck>40)break}
 if(Math.hypot(x-f.x,z-f.z)>.2||Math.abs(f.y-y)>.06){ok=false;console.log('  STOPPED',who,n,'wanted',x,z,y,'at',f.x.toFixed(2),f.z.toFixed(2),f.y.toFixed(2));break}}if(!ok)bad++;console.log(ok?'ok  ':'FAIL',who,'-',n)}
console.log(bad?bad+' routes failed':'all routes walkable');

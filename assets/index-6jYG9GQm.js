(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mf="174",Ha={ROTATE:0,DOLLY:1,PAN:2},Va={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rg=0,Md=1,lg=2,Yp=1,cg=2,jo=3,Ro=0,Ys=1,io=2,Wa=0,pr=1,ur=2,yd=3,wd=4,Zp=5,ha=100,hg=101,ug=102,fg=103,dg=104,pg=200,jp=201,mg=202,gg=203,$c=204,kl=205,xg=206,_g=207,vg=208,Mg=209,yg=210,wg=211,Sg=212,bg=213,Eg=214,Mu=0,yu=1,wu=2,rl=3,Su=4,bu=5,Eu=6,Tu=7,Kp=0,Tg=1,Ag=2,Xa=0,Cg=1,Pg=2,Rg=3,$p=4,Lg=5,Ig=6,Dg=7,Qp=300,ll=301,cl=302,Au=303,Cu=304,sh=306,fa=1e3,Cs=1001,Pu=1002,Rs=1003,Ug=1004,ac=1005,ds=1006,Ah=1007,Ga=1008,Ho=1009,Jp=1010,t0=1011,Vl=1012,gf=1013,qa=1014,Qo=1015,dl=1016,xf=1017,_f=1018,hl=1020,e0=35902,n0=1021,i0=1022,xo=1023,s0=1024,o0=1025,mr=1026,ul=1027,oh=1028,vf=1029,a0=1030,Mf=1031,yf=1033,Wc=33776,Xc=33777,qc=33778,Yc=33779,Ru=35840,Lu=35841,Iu=35842,Du=35843,Uu=36196,zu=37492,Nu=37496,Fu=37808,Bu=37809,Ou=37810,ku=37811,Vu=37812,Gu=37813,Hu=37814,Wu=37815,Xu=37816,qu=37817,Yu=37818,Zu=37819,ju=37820,Ku=37821,Zc=36492,$u=36494,Qu=36495,r0=36283,Ju=36284,tf=36285,ef=36286,zg=3200,l0=3201,c0=0,h0=1,go="",Ps="srgb",Ya="srgb-linear",Qc="linear",Ii="srgb",Ur=7680,Sd=519,Ng=512,Fg=513,Bg=514,u0=515,Og=516,kg=517,Vg=518,Gg=519,nf=35044,po=35048,bd="300 es",da=2e3,Jc=2001;class gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const Ns=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ed=1234567;const Bl=Math.PI/180,Gl=180/Math.PI;function pa(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ns[i&255]+Ns[i>>8&255]+Ns[i>>16&255]+Ns[i>>24&255]+"-"+Ns[t&255]+Ns[t>>8&255]+"-"+Ns[t>>16&15|64]+Ns[t>>24&255]+"-"+Ns[e&63|128]+Ns[e>>8&255]+"-"+Ns[e>>16&255]+Ns[e>>24&255]+Ns[n&255]+Ns[n>>8&255]+Ns[n>>16&255]+Ns[n>>24&255]).toLowerCase()}function ti(i,t,e){return Math.max(t,Math.min(e,i))}function wf(i,t){return(i%t+t)%t}function Hg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ol(i,t,e){return(1-e)*i+e*t}function Xg(i,t,e,n){return Ol(i,t,1-Math.exp(-e*n))}function qg(i,t=1){return t-Math.abs(wf(i,t*2)-t)}function Yg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kg(i,t){return i+Math.random()*(t-i)}function $g(i){return i*(.5-Math.random())}function Qg(i){i!==void 0&&(Ed=i);let t=Ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(i){return i*Bl}function tx(i){return i*Gl}function ex(i){return(i&i-1)===0&&i!==0}function nx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ix(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sx(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),c=o((t+n)/2),u=a((t+n)/2),f=o((t-n)/2),g=a((t-n)/2),x=o((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(r*u,l*f,l*g,r*c);break;case"YZY":i.set(l*g,r*u,l*f,r*c);break;case"ZXZ":i.set(l*f,l*g,r*u,r*c);break;case"XZX":i.set(r*u,l*_,l*x,r*c);break;case"YXY":i.set(l*x,r*u,l*_,r*c);break;case"ZYZ":i.set(l*_,l*x,r*u,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Go(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ue={DEG2RAD:Bl,RAD2DEG:Gl,generateUUID:pa,clamp:ti,euclideanModulo:wf,mapLinear:Hg,inverseLerp:Wg,lerp:Ol,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Zg,randInt:jg,randFloat:Kg,randFloatSpread:$g,seededRandom:Qg,degToRad:Jg,radToDeg:tx,isPowerOfTwo:ex,ceilPowerOfTwo:nx,floorPowerOfTwo:ix,setQuaternionFromProperEuler:sx,normalize:Ci,denormalize:Go};class ln{constructor(t=0,e=0){ln.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ti(this.x,t.x,e.x),this.y=ti(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ti(this.x,t,e),this.y=ti(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ti(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ti(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zn{constructor(t,e,n,s,o,a,r,l,c){Zn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c)}set(t,e,n,s,o,a,r,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=r,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],u=n[4],f=n[7],g=n[2],x=n[5],_=n[8],v=s[0],d=s[3],m=s[6],A=s[1],C=s[4],w=s[7],P=s[2],R=s[5],z=s[8];return o[0]=a*v+r*A+l*P,o[3]=a*d+r*C+l*R,o[6]=a*m+r*w+l*z,o[1]=c*v+u*A+f*P,o[4]=c*d+u*C+f*R,o[7]=c*m+u*w+f*z,o[2]=g*v+x*A+_*P,o[5]=g*d+x*C+_*R,o[8]=g*m+x*w+_*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*r*c-n*o*u+n*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],f=u*a-r*c,g=r*l-u*o,x=c*o-a*l,_=e*f+n*g+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(r*n-s*a)*v,t[3]=g*v,t[4]=(u*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=x*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ch=new Zn;function f0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ox(){const i=Hl("canvas");return i.style.display="block",i}const Td={};function cr(i){i in Td||(Td[i]=!0,console.warn(i))}function ax(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function rx(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lx(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ad=new Zn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new Zn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){const i={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ii&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ii&&(s.r=ol(s.r),s.g=ol(s.g),s.b=ol(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===go?Qc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ya]:{primaries:t,whitePoint:n,transfer:Qc,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ps},outputColorSpaceConfig:{drawingBufferColorSpace:Ps}},[Ps]:{primaries:t,whitePoint:n,transfer:Ii,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ps}}}),i}const vi=cx();function ma(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ol(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zr;class hx{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zr===void 0&&(zr=Hl("canvas")),zr.width=t.width,zr.height=t.height;const n=zr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ma(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ma(e[n]/255)*255):e[n]=ma(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ux=0;class Sf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Ph(s[a].image)):o.push(Ph(s[a]))}else o=Ph(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fx=0;class Ls extends gr{constructor(t=Ls.DEFAULT_IMAGE,e=Ls.DEFAULT_MAPPING,n=Cs,s=Cs,o=ds,a=Ga,r=xo,l=Ho,c=Ls.DEFAULT_ANISOTROPY,u=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=pa(),this.name="",this.source=new Sf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ln(0,0),this.repeat=new ln(1,1),this.center=new ln(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case Cs:t.x=t.x<0?0:1;break;case Pu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case Cs:t.y=t.y<0?0:1;break;case Pu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ls.DEFAULT_IMAGE=null;Ls.DEFAULT_MAPPING=Qp;Ls.DEFAULT_ANISOTROPY=1;class Ri{constructor(t=0,e=0,n=0,s=1){Ri.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],f=l[8],g=l[1],x=l[5],_=l[9],v=l[2],d=l[6],m=l[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,w=(x+1)/2,P=(m+1)/2,R=(u+g)/4,z=(f+v)/4,L=(_+d)/4;return C>w&&C>P?C<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(C),s=R/n,o=z/n):w>P?w<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),n=R/s,o=L/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=z/o,s=L/o),this.set(n,s,o,e),this}let A=Math.sqrt((d-_)*(d-_)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(d-_)/A,this.y=(f-v)/A,this.z=(g-u)/A,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ti(this.x,t.x,e.x),this.y=ti(this.y,t.y,e.y),this.z=ti(this.z,t.z,e.z),this.w=ti(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ti(this.x,t,e),this.y=ti(this.y,t,e),this.z=ti(this.z,t,e),this.w=ti(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ti(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dx extends gr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ri(0,0,t,e),this.scissorTest=!1,this.viewport=new Ri(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ds,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ls(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ga extends dx{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class d0 extends Ls{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rs,this.minFilter=Rs,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class px extends Ls{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rs,this.minFilter=Rs,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3];const g=o[a+0],x=o[a+1],_=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(r===1){t[e+0]=g,t[e+1]=x,t[e+2]=_,t[e+3]=v;return}if(f!==v||l!==g||c!==x||u!==_){let d=1-r;const m=l*g+c*x+u*_+f*v,A=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const P=Math.sqrt(C),R=Math.atan2(P,m*A);d=Math.sin(d*R)/P,r=Math.sin(r*R)/P}const w=r*A;if(l=l*d+g*w,c=c*d+x*w,u=u*d+_*w,f=f*d+v*w,d===1-r){const P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=o[a],g=o[a+1],x=o[a+2],_=o[a+3];return t[e]=r*_+u*f+l*x-c*g,t[e+1]=l*_+u*g+c*f-r*x,t[e+2]=c*_+u*x+r*g-l*f,t[e+3]=u*_-r*f-l*g-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(s/2),f=r(o/2),g=l(n/2),x=l(s/2),_=l(o/2);switch(a){case"XYZ":this._x=g*u*f+c*x*_,this._y=c*x*f-g*u*_,this._z=c*u*_+g*x*f,this._w=c*u*f-g*x*_;break;case"YXZ":this._x=g*u*f+c*x*_,this._y=c*x*f-g*u*_,this._z=c*u*_-g*x*f,this._w=c*u*f+g*x*_;break;case"ZXY":this._x=g*u*f-c*x*_,this._y=c*x*f+g*u*_,this._z=c*u*_+g*x*f,this._w=c*u*f-g*x*_;break;case"ZYX":this._x=g*u*f-c*x*_,this._y=c*x*f+g*u*_,this._z=c*u*_-g*x*f,this._w=c*u*f+g*x*_;break;case"YZX":this._x=g*u*f+c*x*_,this._y=c*x*f+g*u*_,this._z=c*u*_-g*x*f,this._w=c*u*f-g*x*_;break;case"XZY":this._x=g*u*f-c*x*_,this._y=c*x*f-g*u*_,this._z=c*u*_+g*x*f,this._w=c*u*f+g*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],u=e[6],f=e[10],g=n+r+f;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(u-l)*x,this._y=(o-c)*x,this._z=(a-s)*x}else if(n>r&&n>f){const x=2*Math.sqrt(1+n-r-f);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+c)/x}else if(r>f){const x=2*Math.sqrt(1+r-n-f);this._w=(o-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{const x=2*Math.sqrt(1+f-n-r);this._w=(a-s)/x,this._x=(o+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ti(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*r+s*c-o*l,this._y=s*u+a*l+o*r-n*c,this._z=o*u+a*c+n*l-s*r,this._w=a*u-n*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const x=1-e;return this._w=x*a+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),f=Math.sin((1-e)*u)/c,g=Math.sin(e*u)/c;return this._w=a*f+this._w*g,this._x=n*f+this._x*g,this._y=s*f+this._y*g,this._z=o*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*n),u=2*(r*e-o*s),f=2*(o*n-a*e);return this.x=e+l*c+a*f-r*u,this.y=n+l*u+r*c-o*f,this.z=s+l*f+o*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ti(this.x,t.x,e.x),this.y=ti(this.y,t.y,e.y),this.z=ti(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ti(this.x,t,e),this.y=ti(this.y,t,e),this.z=ti(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ti(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ti(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rh=new y,Pd=new Vi;class Lo{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oo.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oo.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Oo.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Oo):Oo.fromBufferAttribute(o,a),Oo.applyMatrix4(t.matrixWorld),this.expandByPoint(Oo);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oo),Oo.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(El),lc.subVectors(this.max,El),Nr.subVectors(t.a,El),Fr.subVectors(t.b,El),Br.subVectors(t.c,El),La.subVectors(Fr,Nr),Ia.subVectors(Br,Fr),Qa.subVectors(Nr,Br);let e=[0,-La.z,La.y,0,-Ia.z,Ia.y,0,-Qa.z,Qa.y,La.z,0,-La.x,Ia.z,0,-Ia.x,Qa.z,0,-Qa.x,-La.y,La.x,0,-Ia.y,Ia.x,0,-Qa.y,Qa.x,0];return!Lh(e,Nr,Fr,Br,lc)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,Nr,Fr,Br,lc))?!1:(cc.crossVectors(La,Ia),e=[cc.x,cc.y,cc.z],Lh(e,Nr,Fr,Br,lc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oo).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oo).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const sa=[new y,new y,new y,new y,new y,new y,new y,new y],Oo=new y,rc=new Lo,Nr=new y,Fr=new y,Br=new y,La=new y,Ia=new y,Qa=new y,El=new y,lc=new y,cc=new y,Ja=new y;function Lh(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Ja.fromArray(i,o);const r=s.x*Math.abs(Ja.x)+s.y*Math.abs(Ja.y)+s.z*Math.abs(Ja.z),l=t.dot(Ja),c=e.dot(Ja),u=n.dot(Ja);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const mx=new Lo,Tl=new y,Ih=new y;class Wo{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mx.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tl.subVectors(t,this.center);const e=Tl.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tl.copy(t.center).add(Ih)),this.expandByPoint(Tl.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oa=new y,Dh=new y,hc=new y,Da=new y,Uh=new y,uc=new y,zh=new y;class ah{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oa)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oa.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oa.copy(this.origin).addScaledVector(this.direction,e),oa.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dh.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(Dh);const o=t.distanceTo(e)*.5,a=-this.direction.dot(hc),r=Da.dot(this.direction),l=-Da.dot(hc),c=Da.lengthSq(),u=Math.abs(1-a*a);let f,g,x,_;if(u>0)if(f=a*l-r,g=a*r-l,_=o*u,f>=0)if(g>=-_)if(g<=_){const v=1/u;f*=v,g*=v,x=f*(f+a*g+2*r)+g*(a*f+g+2*l)+c}else g=o,f=Math.max(0,-(a*g+r)),x=-f*f+g*(g+2*l)+c;else g=-o,f=Math.max(0,-(a*g+r)),x=-f*f+g*(g+2*l)+c;else g<=-_?(f=Math.max(0,-(-a*o+r)),g=f>0?-o:Math.min(Math.max(-o,-l),o),x=-f*f+g*(g+2*l)+c):g<=_?(f=0,g=Math.min(Math.max(-o,-l),o),x=g*(g+2*l)+c):(f=Math.max(0,-(a*o+r)),g=f>0?o:Math.min(Math.max(-o,-l),o),x=-f*f+g*(g+2*l)+c);else g=a>0?-o:o,f=Math.max(0,-(a*g+r)),x=-f*f+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Dh).addScaledVector(hc,g),x}intersectSphere(t,e){oa.subVectors(t.center,this.origin);const n=oa.dot(this.direction),s=oa.dot(oa)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),u>=0?(o=(t.min.y-g.y)*u,a=(t.max.y-g.y)*u):(o=(t.max.y-g.y)*u,a=(t.min.y-g.y)*u),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),f>=0?(r=(t.min.z-g.z)*f,l=(t.max.z-g.z)*f):(r=(t.max.z-g.z)*f,l=(t.min.z-g.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oa)!==null}intersectTriangle(t,e,n,s,o){Uh.subVectors(e,t),uc.subVectors(n,t),zh.crossVectors(Uh,uc);let a=this.direction.dot(zh),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Da.subVectors(this.origin,t);const l=r*this.direction.dot(uc.crossVectors(Da,uc));if(l<0)return null;const c=r*this.direction.dot(Uh.cross(Da));if(c<0||l+c>a)return null;const u=-r*Da.dot(zh);return u<0?null:this.at(u/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ln{constructor(t,e,n,s,o,a,r,l,c,u,f,g,x,_,v,d){Ln.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c,u,f,g,x,_,v,d)}set(t,e,n,s,o,a,r,l,c,u,f,g,x,_,v,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=g,m[3]=x,m[7]=_,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ln().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),o=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const g=a*u,x=a*f,_=r*u,v=r*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=x+_*c,e[5]=g-v*c,e[9]=-r*l,e[2]=v-g*c,e[6]=_+x*c,e[10]=a*l}else if(t.order==="YXZ"){const g=l*u,x=l*f,_=c*u,v=c*f;e[0]=g+v*r,e[4]=_*r-x,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-r,e[2]=x*r-_,e[6]=v+g*r,e[10]=a*l}else if(t.order==="ZXY"){const g=l*u,x=l*f,_=c*u,v=c*f;e[0]=g-v*r,e[4]=-a*f,e[8]=_+x*r,e[1]=x+_*r,e[5]=a*u,e[9]=v-g*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const g=a*u,x=a*f,_=r*u,v=r*f;e[0]=l*u,e[4]=_*c-x,e[8]=g*c+v,e[1]=l*f,e[5]=v*c+g,e[9]=x*c-_,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const g=a*l,x=a*c,_=r*l,v=r*c;e[0]=l*u,e[4]=v-g*f,e[8]=_*f+x,e[1]=f,e[5]=a*u,e[9]=-r*u,e[2]=-c*u,e[6]=x*f+_,e[10]=g-v*f}else if(t.order==="XZY"){const g=a*l,x=a*c,_=r*l,v=r*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=g*f+v,e[5]=a*u,e[9]=x*f-_,e[2]=_*f-x,e[6]=r*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gx,t,xx)}lookAt(t,e,n){const s=this.elements;return uo.subVectors(t,e),uo.lengthSq()===0&&(uo.z=1),uo.normalize(),Ua.crossVectors(n,uo),Ua.lengthSq()===0&&(Math.abs(n.z)===1?uo.x+=1e-4:uo.z+=1e-4,uo.normalize(),Ua.crossVectors(n,uo)),Ua.normalize(),fc.crossVectors(uo,Ua),s[0]=Ua.x,s[4]=fc.x,s[8]=uo.x,s[1]=Ua.y,s[5]=fc.y,s[9]=uo.y,s[2]=Ua.z,s[6]=fc.z,s[10]=uo.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],u=n[1],f=n[5],g=n[9],x=n[13],_=n[2],v=n[6],d=n[10],m=n[14],A=n[3],C=n[7],w=n[11],P=n[15],R=s[0],z=s[4],L=s[8],b=s[12],S=s[1],U=s[5],Y=s[9],Z=s[13],Q=s[2],nt=s[6],j=s[10],lt=s[14],X=s[3],N=s[7],B=s[11],G=s[15];return o[0]=a*R+r*S+l*Q+c*X,o[4]=a*z+r*U+l*nt+c*N,o[8]=a*L+r*Y+l*j+c*B,o[12]=a*b+r*Z+l*lt+c*G,o[1]=u*R+f*S+g*Q+x*X,o[5]=u*z+f*U+g*nt+x*N,o[9]=u*L+f*Y+g*j+x*B,o[13]=u*b+f*Z+g*lt+x*G,o[2]=_*R+v*S+d*Q+m*X,o[6]=_*z+v*U+d*nt+m*N,o[10]=_*L+v*Y+d*j+m*B,o[14]=_*b+v*Z+d*lt+m*G,o[3]=A*R+C*S+w*Q+P*X,o[7]=A*z+C*U+w*nt+P*N,o[11]=A*L+C*Y+w*j+P*B,o[15]=A*b+C*Z+w*lt+P*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],u=t[2],f=t[6],g=t[10],x=t[14],_=t[3],v=t[7],d=t[11],m=t[15];return _*(+o*l*f-s*c*f-o*r*g+n*c*g+s*r*x-n*l*x)+v*(+e*l*x-e*c*g+o*a*g-s*a*x+s*c*u-o*l*u)+d*(+e*c*f-e*r*x-o*a*f+n*a*x+o*r*u-n*c*u)+m*(-s*r*u-e*l*f+e*r*g+s*a*f-n*a*g+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],f=t[9],g=t[10],x=t[11],_=t[12],v=t[13],d=t[14],m=t[15],A=f*d*c-v*g*c+v*l*x-r*d*x-f*l*m+r*g*m,C=_*g*c-u*d*c-_*l*x+a*d*x+u*l*m-a*g*m,w=u*v*c-_*f*c+_*r*x-a*v*x-u*r*m+a*f*m,P=_*f*l-u*v*l-_*r*g+a*v*g+u*r*d-a*f*d,R=e*A+n*C+s*w+o*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/R;return t[0]=A*z,t[1]=(v*g*o-f*d*o-v*s*x+n*d*x+f*s*m-n*g*m)*z,t[2]=(r*d*o-v*l*o+v*s*c-n*d*c-r*s*m+n*l*m)*z,t[3]=(f*l*o-r*g*o-f*s*c+n*g*c+r*s*x-n*l*x)*z,t[4]=C*z,t[5]=(u*d*o-_*g*o+_*s*x-e*d*x-u*s*m+e*g*m)*z,t[6]=(_*l*o-a*d*o-_*s*c+e*d*c+a*s*m-e*l*m)*z,t[7]=(a*g*o-u*l*o+u*s*c-e*g*c-a*s*x+e*l*x)*z,t[8]=w*z,t[9]=(_*f*o-u*v*o-_*n*x+e*v*x+u*n*m-e*f*m)*z,t[10]=(a*v*o-_*r*o+_*n*c-e*v*c-a*n*m+e*r*m)*z,t[11]=(u*r*o-a*f*o-u*n*c+e*f*c+a*n*x-e*r*x)*z,t[12]=P*z,t[13]=(u*v*s-_*f*s+_*n*g-e*v*g-u*n*d+e*f*d)*z,t[14]=(_*r*s-a*v*s-_*n*l+e*v*l+a*n*d-e*r*d)*z,t[15]=(a*f*s-u*r*s+u*n*l-e*f*l-a*n*g+e*r*g)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,u=o*r;return this.set(c*a+n,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+n,u*l-s*a,0,c*l-s*r,u*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,u=a+a,f=r+r,g=o*c,x=o*u,_=o*f,v=a*u,d=a*f,m=r*f,A=l*c,C=l*u,w=l*f,P=n.x,R=n.y,z=n.z;return s[0]=(1-(v+m))*P,s[1]=(x+w)*P,s[2]=(_-C)*P,s[3]=0,s[4]=(x-w)*R,s[5]=(1-(g+m))*R,s[6]=(d+A)*R,s[7]=0,s[8]=(_+C)*z,s[9]=(d-A)*z,s[10]=(1-(g+v))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Or.set(s[0],s[1],s[2]).length();const a=Or.set(s[4],s[5],s[6]).length(),r=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ko.copy(this);const c=1/o,u=1/a,f=1/r;return ko.elements[0]*=c,ko.elements[1]*=c,ko.elements[2]*=c,ko.elements[4]*=u,ko.elements[5]*=u,ko.elements[6]*=u,ko.elements[8]*=f,ko.elements[9]*=f,ko.elements[10]*=f,e.setFromRotationMatrix(ko),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=da){const l=this.elements,c=2*o/(e-t),u=2*o/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s);let x,_;if(r===da)x=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(r===Jc)x=-a/(a-o),_=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=da){const l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-o),g=(e+t)*c,x=(n+s)*u;let _,v;if(r===da)_=(a+o)*f,v=-2*f;else if(r===Jc)_=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-g,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Or=new y,ko=new Ln,gx=new y(0,0,0),xx=new y(1,1,1),Ua=new y,fc=new y,uo=new y,Rd=new Ln,Ld=new Vi;class Os{constructor(t=0,e=0,n=0,s=Os.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],u=s[9],f=s[2],g=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ti(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ti(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ti(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ti(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(r,x));break;case"XZY":this._z=Math.asin(-ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Os.DEFAULT_ORDER="XYZ";class bf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _x=0;const Id=new y,kr=new Vi,aa=new Ln,dc=new y,Al=new y,vx=new y,Mx=new Vi,Dd=new y(1,0,0),Ud=new y(0,1,0),zd=new y(0,0,1),Nd={type:"added"},yx={type:"removed"},Vr={type:"childadded",child:null},Nh={type:"childremoved",child:null};class ns extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ns.DEFAULT_UP.clone();const t=new y,e=new Os,n=new Vi,s=new y(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ln},normalMatrix:{value:new Zn}}),this.matrix=new Ln,this.matrixWorld=new Ln,this.matrixAutoUpdate=ns.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dc.copy(t):dc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(Al,dc,this.up):aa.lookAt(dc,Al,this.up),this.quaternion.setFromRotationMatrix(aa),s&&(aa.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(aa),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yx),Nh.child=t,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),aa.multiply(t.parent.matrixWorld)),t.applyMatrix4(aa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),g=a(t.skeletons),x=a(t.animations),_=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ns.DEFAULT_UP=new y(0,1,0);ns.DEFAULT_MATRIX_AUTO_UPDATE=!0;ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vo=new y,ra=new y,Fh=new y,la=new y,Gr=new y,Hr=new y,Fd=new y,Bh=new y,Oh=new y,kh=new y,Vh=new Ri,Gh=new Ri,Hh=new Ri;class Co{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vo.subVectors(t,e),s.cross(Vo);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Vo.subVectors(s,e),ra.subVectors(n,e),Fh.subVectors(t,e);const a=Vo.dot(Vo),r=Vo.dot(ra),l=Vo.dot(Fh),c=ra.dot(ra),u=ra.dot(Fh),f=a*c-r*r;if(f===0)return o.set(0,0,0),null;const g=1/f,x=(c*l-r*u)*g,_=(a*u-r*l)*g;return o.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,la)===null?!1:la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,la)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,la.x),l.addScaledVector(a,la.y),l.addScaledVector(r,la.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return Vh.setScalar(0),Gh.setScalar(0),Hh.setScalar(0),Vh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,n),Hh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vh,o.x),a.addScaledVector(Gh,o.y),a.addScaledVector(Hh,o.z),a}static isFrontFacing(t,e,n,s){return Vo.subVectors(n,e),ra.subVectors(t,e),Vo.cross(ra).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vo.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),Vo.cross(ra).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Co.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Co.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Co.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Co.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Co.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Gr.subVectors(s,n),Hr.subVectors(o,n),Bh.subVectors(t,n);const l=Gr.dot(Bh),c=Hr.dot(Bh);if(l<=0&&c<=0)return e.copy(n);Oh.subVectors(t,s);const u=Gr.dot(Oh),f=Hr.dot(Oh);if(u>=0&&f<=u)return e.copy(s);const g=l*f-u*c;if(g<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Gr,a);kh.subVectors(t,o);const x=Gr.dot(kh),_=Hr.dot(kh);if(_>=0&&x<=_)return e.copy(o);const v=x*c-l*_;if(v<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(n).addScaledVector(Hr,r);const d=u*_-x*f;if(d<=0&&f-u>=0&&x-_>=0)return Fd.subVectors(o,s),r=(f-u)/(f-u+(x-_)),e.copy(s).addScaledVector(Fd,r);const m=1/(d+v+g);return a=v*m,r=g*m,e.copy(n).addScaledVector(Gr,a).addScaledVector(Hr,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},za={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ps){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,vi.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=vi.workingColorSpace){return this.r=t,this.g=e,this.b=n,vi.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=vi.workingColorSpace){if(t=wf(t,1),e=ti(e,0,1),n=ti(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Wh(a,o,t+1/3),this.g=Wh(a,o,t),this.b=Wh(a,o,t-1/3)}return vi.toWorkingColorSpace(this,s),this}setStyle(t,e=Ps){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ps){const n=p0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}copyLinearToSRGB(t){return this.r=ol(t.r),this.g=ol(t.g),this.b=ol(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ps){return vi.fromWorkingColorSpace(Fs.copy(this),t),Math.round(ti(Fs.r*255,0,255))*65536+Math.round(ti(Fs.g*255,0,255))*256+Math.round(ti(Fs.b*255,0,255))}getHexString(t=Ps){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=vi.workingColorSpace){vi.fromWorkingColorSpace(Fs.copy(this),e);const n=Fs.r,s=Fs.g,o=Fs.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,c;const u=(r+a)/2;if(r===a)l=0,c=0;else{const f=a-r;switch(c=u<=.5?f/(a+r):f/(2-a-r),a){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=vi.workingColorSpace){return vi.fromWorkingColorSpace(Fs.copy(this),e),t.r=Fs.r,t.g=Fs.g,t.b=Fs.b,t}getStyle(t=Ps){vi.fromWorkingColorSpace(Fs.copy(this),t);const e=Fs.r,n=Fs.g,s=Fs.b;return t!==Ps?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(za),this.setHSL(za.h+t,za.s+e,za.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(za),t.getHSL(pc);const n=Ol(za.h,pc.h,e),s=Ol(za.s,pc.s,e),o=Ol(za.l,pc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fs=new Ut;Ut.NAMES=p0;let wx=0;class Za extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=pr,this.side=Ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=kl,this.blendEquation=ha,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==Ro&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==ha&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $o extends Za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.combine=Kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const os=new y,mc=new ln;let Sx=0;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=Qo,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyMatrix3(t),this.setXYZ(e,os.x,os.y,os.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyMatrix4(t),this.setXYZ(e,os.x,os.y,os.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyNormalMatrix(t),this.setXYZ(e,os.x,os.y,os.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.transformDirection(t),this.setXYZ(e,os.x,os.y,os.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Go(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ci(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Go(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Go(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Go(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Go(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ci(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ci(e,this.array),n=Ci(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ci(e,this.array),n=Ci(n,this.array),s=Ci(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ci(e,this.array),n=Ci(n,this.array),s=Ci(s,this.array),o=Ci(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nf&&(t.usage=this.usage),t}}class m0 extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class g0 extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class hi extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bx=0;const Eo=new Ln,Xh=new ns,Wr=new y,fo=new Lo,Cl=new Lo,ws=new y;class li extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(f0(t)?g0:m0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Zn().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Eo.makeRotationFromQuaternion(t),this.applyMatrix4(Eo),this}rotateX(t){return Eo.makeRotationX(t),this.applyMatrix4(Eo),this}rotateY(t){return Eo.makeRotationY(t),this.applyMatrix4(Eo),this}rotateZ(t){return Eo.makeRotationZ(t),this.applyMatrix4(Eo),this}translate(t,e,n){return Eo.makeTranslation(t,e,n),this.applyMatrix4(Eo),this}scale(t,e,n){return Eo.makeScale(t,e,n),this.applyMatrix4(Eo),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hi(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(ws.addVectors(this.boundingBox.min,fo.min),this.boundingBox.expandByPoint(ws),ws.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ws)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(fo.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Cl.setFromBufferAttribute(r),this.morphTargetsRelative?(ws.addVectors(fo.min,Cl.min),fo.expandByPoint(ws),ws.addVectors(fo.max,Cl.max),fo.expandByPoint(ws)):(fo.expandByPoint(Cl.min),fo.expandByPoint(Cl.max))}fo.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)ws.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(ws));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)ws.fromBufferAttribute(r,c),l&&(Wr.fromBufferAttribute(t,c),ws.add(Wr)),s=Math.max(s,n.distanceToSquared(ws))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let L=0;L<n.count;L++)r[L]=new y,l[L]=new y;const c=new y,u=new y,f=new y,g=new ln,x=new ln,_=new ln,v=new y,d=new y;function m(L,b,S){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),g.fromBufferAttribute(o,L),x.fromBufferAttribute(o,b),_.fromBufferAttribute(o,S),u.sub(c),f.sub(c),x.sub(g),_.sub(g);const U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(U),d.copy(f).multiplyScalar(x.x).addScaledVector(u,-_.x).multiplyScalar(U),r[L].add(v),r[b].add(v),r[S].add(v),l[L].add(d),l[b].add(d),l[S].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,b=A.length;L<b;++L){const S=A[L],U=S.start,Y=S.count;for(let Z=U,Q=U+Y;Z<Q;Z+=3)m(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const C=new y,w=new y,P=new y,R=new y;function z(L){P.fromBufferAttribute(s,L),R.copy(P);const b=r[L];C.copy(b),C.sub(P.multiplyScalar(P.dot(b))).normalize(),w.crossVectors(R,b);const U=w.dot(l[L])<0?-1:1;a.setXYZW(L,C.x,C.y,C.z,U)}for(let L=0,b=A.length;L<b;++L){const S=A[L],U=S.start,Y=S.count;for(let Z=U,Q=U+Y;Z<Q;Z+=3)z(t.getX(Z+0)),z(t.getX(Z+1)),z(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);const s=new y,o=new y,a=new y,r=new y,l=new y,c=new y,u=new y,f=new y;if(t)for(let g=0,x=t.count;g<x;g+=3){const _=t.getX(g+0),v=t.getX(g+1),d=t.getX(g+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),r.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),r.add(u),l.add(u),c.add(u),n.setXYZ(_,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let g=0,x=e.count;g<x;g+=3)s.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ws.fromBufferAttribute(t,e),ws.normalize(),t.setXYZ(e,ws.x,ws.y,ws.z)}toNonIndexed(){function t(r,l){const c=r.array,u=r.itemSize,f=r.normalized,g=new c.constructor(l.length*u);let x=0,_=0;for(let v=0,d=l.length;v<d;v++){r.isInterleavedBufferAttribute?x=l[v]*r.data.stride+r.offset:x=l[v]*u;for(let m=0;m<u;m++)g[_++]=c[x++]}return new Ye(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new li,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let u=0,f=c.length;u<f;u++){const g=c[u],x=t(g,n);l.push(x)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,g=c.length;f<g;f++){const x=c[f];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],f=o[c];for(let g=0,x=f.length;g<x;g++)u.push(f[g].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bd=new Ln,tr=new ah,gc=new Wo,Od=new y,xc=new y,_c=new y,vc=new y,qh=new y,Mc=new y,kd=new y,yc=new y;class nn extends ns{constructor(t=new li,e=new $o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Mc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=r[l],f=o[l];u!==0&&(qh.fromBufferAttribute(f,t),a?Mc.addScaledVector(qh,u):Mc.addScaledVector(qh.sub(e),u))}e.add(Mc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(o),tr.copy(t.ray).recast(t.near),!(gc.containsPoint(tr.origin)===!1&&(tr.intersectSphere(gc,Od)===null||tr.origin.distanceToSquared(Od)>(t.far-t.near)**2))&&(Bd.copy(o).invert(),tr.copy(t.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,g=o.groups,x=o.drawRange;if(r!==null)if(Array.isArray(a))for(let _=0,v=g.length;_<v;_++){const d=g[_],m=a[d.materialIndex],A=Math.max(d.start,x.start),C=Math.min(r.count,Math.min(d.start+d.count,x.start+x.count));for(let w=A,P=C;w<P;w+=3){const R=r.getX(w),z=r.getX(w+1),L=r.getX(w+2);s=wc(this,m,t,n,c,u,f,R,z,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,x.start),v=Math.min(r.count,x.start+x.count);for(let d=_,m=v;d<m;d+=3){const A=r.getX(d),C=r.getX(d+1),w=r.getX(d+2);s=wc(this,a,t,n,c,u,f,A,C,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=g.length;_<v;_++){const d=g[_],m=a[d.materialIndex],A=Math.max(d.start,x.start),C=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let w=A,P=C;w<P;w+=3){const R=w,z=w+1,L=w+2;s=wc(this,m,t,n,c,u,f,R,z,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let d=_,m=v;d<m;d+=3){const A=d,C=d+1,w=d+2;s=wc(this,a,t,n,c,u,f,A,C,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Ex(i,t,e,n,s,o,a,r){let l;if(t.side===Ys?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Ro,r),l===null)return null;yc.copy(r),yc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(yc);return c<e.near||c>e.far?null:{distance:c,point:yc.clone(),object:i}}function wc(i,t,e,n,s,o,a,r,l,c){i.getVertexPosition(r,xc),i.getVertexPosition(l,_c),i.getVertexPosition(c,vc);const u=Ex(i,t,e,n,xc,_c,vc,kd);if(u){const f=new y;Co.getBarycoord(kd,xc,_c,vc,f),s&&(u.uv=Co.getInterpolatedAttribute(s,r,l,c,f,new ln)),o&&(u.uv1=Co.getInterpolatedAttribute(o,r,l,c,f,new ln)),a&&(u.normal=Co.getInterpolatedAttribute(a,r,l,c,f,new y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const g={a:r,b:l,c,normal:new y,materialIndex:0};Co.getNormal(xc,_c,vc,g.normal),u.face=g,u.barycoord=f}return u}class He extends li{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],u=[],f=[];let g=0,x=0;_("z","y","x",-1,-1,n,e,t,a,o,0),_("z","y","x",1,-1,n,e,-t,a,o,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(u,3)),this.setAttribute("uv",new hi(f,2));function _(v,d,m,A,C,w,P,R,z,L,b){const S=w/z,U=P/L,Y=w/2,Z=P/2,Q=R/2,nt=z+1,j=L+1;let lt=0,X=0;const N=new y;for(let B=0;B<j;B++){const G=B*U-Z;for(let ot=0;ot<nt;ot++){const st=ot*S-Y;N[v]=st*A,N[d]=G*C,N[m]=Q,c.push(N.x,N.y,N.z),N[v]=0,N[d]=0,N[m]=R>0?1:-1,u.push(N.x,N.y,N.z),f.push(ot/z),f.push(1-B/L),lt+=1}}for(let B=0;B<L;B++)for(let G=0;G<z;G++){const ot=g+G+nt*B,st=g+G+nt*(B+1),K=g+(G+1)+nt*(B+1),W=g+(G+1)+nt*B;l.push(ot,st,W),l.push(st,K,W),X+=6}r.addGroup(x,X,b),x+=X,g+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fl(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qs(i){const t={};for(let e=0;e<i.length;e++){const n=fl(i[e]);for(const s in n)t[s]=n[s]}return t}function Tx(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function x0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vi.workingColorSpace}const _0={clone:fl,merge:qs};var Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends Za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fl(t.uniforms),this.uniformsGroups=Tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class v0 extends ns{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ln,this.projectionMatrix=new Ln,this.projectionMatrixInverse=new Ln,this.coordinateSystem=da}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Na=new y,Vd=new ln,Gd=new ln;class mo extends v0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Na.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Na.x,Na.y).multiplyScalar(-t/Na.z),Na.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Na.x,Na.y).multiplyScalar(-t/Na.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Gd),e.subVectors(Gd,Vd)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xr=-90,qr=1;class Px extends ns{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mo(Xr,qr,t,e);s.layers=this.layers,this.add(s);const o=new mo(Xr,qr,t,e);o.layers=this.layers,this.add(o);const a=new mo(Xr,qr,t,e);a.layers=this.layers,this.add(a);const r=new mo(Xr,qr,t,e);r.layers=this.layers,this.add(r);const l=new mo(Xr,qr,t,e);l.layers=this.layers,this.add(l);const c=new mo(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===da)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,g,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class M0 extends Ls{constructor(t,e,n,s,o,a,r,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ll,super(t,e,n,s,o,a,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rx extends ga{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new M0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ds}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new He(5,5,5),o=new ps({name:"CubemapFromEquirect",uniforms:fl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ys,blending:Wa});o.uniforms.tEquirect.value=e;const a=new nn(s,o),r=e.minFilter;return e.minFilter===Ga&&(e.minFilter=ds),new Px(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class rs extends ns{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lx={type:"move"};class Yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,n),m=this._getHandJoint(c,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],g=u.position.distanceTo(f.position),x=.02,_=.005;c.inputState.pinching&&g>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new rs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ef{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Ef(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class y0 extends ns{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Os,this.environmentIntensity=1,this.environmentRotation=new Os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ix{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nf,this.updateRanges=[],this.version=0,this.uuid=pa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xs=new y;class th{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix4(t),this.setXYZ(e,Xs.x,Xs.y,Xs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyNormalMatrix(t),this.setXYZ(e,Xs.x,Xs.y,Xs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.transformDirection(t),this.setXYZ(e,Xs.x,Xs.y,Xs.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Go(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ci(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ci(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ci(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ci(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ci(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Go(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Go(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Go(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Go(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ci(e,this.array),n=Ci(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ci(e,this.array),n=Ci(n,this.array),s=Ci(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ci(e,this.array),n=Ci(n,this.array),s=Ci(s,this.array),o=Ci(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new th(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class w0 extends Za{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yr;const Pl=new y,Zr=new y,jr=new y,Kr=new ln,Rl=new ln,S0=new Ln,Sc=new y,Ll=new y,bc=new y,Hd=new ln,Zh=new ln,Wd=new ln;class Dx extends ns{constructor(t=new w0){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new li;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ix(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new th(n,3,0,!1)),Yr.setAttribute("uv",new th(n,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new ln(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),S0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-jr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const a=this.center;Ec(Sc.set(-.5,-.5,0),jr,a,Zr,s,o),Ec(Ll.set(.5,-.5,0),jr,a,Zr,s,o),Ec(bc.set(.5,.5,0),jr,a,Zr,s,o),Hd.set(0,0),Zh.set(1,0),Wd.set(1,1);let r=t.ray.intersectTriangle(Sc,Ll,bc,!1,Pl);if(r===null&&(Ec(Ll.set(-.5,.5,0),jr,a,Zr,s,o),Zh.set(0,1),r=t.ray.intersectTriangle(Sc,bc,Ll,!1,Pl),r===null))return;const l=t.ray.origin.distanceTo(Pl);l<t.near||l>t.far||e.push({distance:l,point:Pl.clone(),uv:Co.getInterpolation(Pl,Sc,Ll,bc,Hd,Zh,Wd,new ln),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ec(i,t,e,n,s,o){Kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Rl.x=o*Kr.x-s*Kr.y,Rl.y=s*Kr.x+o*Kr.y):Rl.copy(Kr),i.copy(t),i.x+=Rl.x,i.y+=Rl.y,i.applyMatrix4(S0)}class sf extends Ls{constructor(t=null,e=1,n=1,s,o,a,r,l,c=Rs,u=Rs,f,g){super(null,a,r,l,c,u,s,o,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $r=new Ln,Xd=new Ln,Tc=[],qd=new Lo,Ux=new Ln,Il=new nn,Dl=new Wo;class ui extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ux)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Lo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),qd.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(qd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),Dl.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Dl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Il.geometry=this.geometry,Il.material=this.material,Il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(n),t.ray.intersectsSphere(Dl)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,$r),Xd.multiplyMatrices(n,$r),Il.matrixWorld=Xd,Il.raycast(t,Tc);for(let a=0,r=Tc.length;a<r;a++){const l=Tc[a];l.instanceId=o,l.object=this,e.push(l)}Tc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sf(new Float32Array(s*this.count),s,this.count,oh,Qo));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jh=new y,zx=new y,Nx=new Zn;class Oa{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=jh.subVectors(n,e).cross(zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nx.getNormalMatrix(t),s=this.coplanarPoint(jh).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const er=new Wo,Ac=new y;class al{constructor(t=new Oa,e=new Oa,n=new Oa,s=new Oa,o=new Oa,a=new Oa){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=da){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],u=s[5],f=s[6],g=s[7],x=s[8],_=s[9],v=s[10],d=s[11],m=s[12],A=s[13],C=s[14],w=s[15];if(n[0].setComponents(l-o,g-c,d-x,w-m).normalize(),n[1].setComponents(l+o,g+c,d+x,w+m).normalize(),n[2].setComponents(l+a,g+u,d+_,w+A).normalize(),n[3].setComponents(l-a,g-u,d-_,w-A).normalize(),n[4].setComponents(l-r,g-f,d-v,w-C).normalize(),e===da)n[5].setComponents(l+r,g+f,d+v,w+C).normalize();else if(e===Jc)n[5].setComponents(r,f,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ac.x=s.normal.x>0?t.max.x:t.min.x,Ac.y=s.normal.y>0?t.max.y:t.min.y,Ac.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class b0 extends Za{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yd=new Ln,of=new ah,Cc=new Wo,Pc=new y;class E0 extends ns{constructor(t=new li,e=new b0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=o,t.ray.intersectsSphere(Cc)===!1)return;Yd.copy(s).invert(),of.copy(t.ray).applyMatrix4(Yd);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,f=n.attributes.position;if(c!==null){const g=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let _=g,v=x;_<v;_++){const d=c.getX(_);Pc.fromBufferAttribute(f,d),Zd(Pc,d,l,s,t,e,this)}}else{const g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=g,v=x;_<v;_++)Pc.fromBufferAttribute(f,_),Zd(Pc,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Zd(i,t,e,n,s,o,a){const r=of.distanceSqToPoint(i);if(r<e){const l=new y;of.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class eh extends Ls{constructor(t,e,n,s,o,a,r,l,c){super(t,e,n,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tf extends Ls{constructor(t,e,n,s,o,a,r,l,c,u=mr){if(u!==mr&&u!==ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===mr&&(n=qa),n===void 0&&u===ul&&(n=hl),super(null,s,o,a,r,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Rs,this.minFilter=l!==void 0?l:Rs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fx{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const u=n[s],g=n[s+1]-u,x=(a-u)/g;return(s+x)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new ln:new y);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new y,s=[],o=[],a=[],r=new y,l=new Ln;for(let x=0;x<=t;x++){const _=x/t;s[x]=this.getTangentAt(_,new y)}o[0]=new y,a[0]=new y;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),g<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),a[x]=a[x-1].clone(),r.crossVectors(s[x-1],s[x]),r.length()>Number.EPSILON){r.normalize();const _=Math.acos(ti(s[x-1].dot(s[x]),-1,1));o[x].applyMatrix4(l.makeRotationAxis(r,_))}a[x].crossVectors(s[x],o[x])}if(e===!0){let x=Math.acos(ti(o[0].dot(o[t]),-1,1));x/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(x=-x);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(s[_],x*_)),a[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Af(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,u,f){let g=(a-o)/c-(r-o)/(c+u)+(r-a)/u,x=(r-a)/u-(l-a)/(u+f)+(l-r)/f;g*=u,x*=u,s(a,r,g,x)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Rc=new y,Kh=new Af,$h=new Af,Qh=new Af;class Bx extends Fx{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new y){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,u;this.closed||r>0?c=s[(r-1)%o]:(Rc.subVectors(s[0],s[1]).add(s[0]),c=Rc);const f=s[r%o],g=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(Rc.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),x),v=Math.pow(f.distanceToSquared(g),x),d=Math.pow(g.distanceToSquared(u),x);v<1e-4&&(v=1),_<1e-4&&(_=v),d<1e-4&&(d=v),Kh.initNonuniformCatmullRom(c.x,f.x,g.x,u.x,_,v,d),$h.initNonuniformCatmullRom(c.y,f.y,g.y,u.y,_,v,d),Qh.initNonuniformCatmullRom(c.z,f.z,g.z,u.z,_,v,d)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,f.x,g.x,u.x,this.tension),$h.initCatmullRom(c.y,f.y,g.y,u.y,this.tension),Qh.initCatmullRom(c.z,f.z,g.z,u.z,this.tension));return n.set(Kh.calc(l),$h.calc(l),Qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Cf extends li{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],c=new y,u=new ln;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){const x=n+f/e*s;c.x=t*Math.cos(x),c.y=t*Math.sin(x),a.push(c.x,c.y,c.z),r.push(0,0,1),u.x=(a[g]/t+1)/2,u.y=(a[g+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new hi(a,3)),this.setAttribute("normal",new hi(r,3)),this.setAttribute("uv",new hi(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pi extends li{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],g=[],x=[];let _=0;const v=[],d=n/2;let m=0;A(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new hi(f,3)),this.setAttribute("normal",new hi(g,3)),this.setAttribute("uv",new hi(x,2));function A(){const w=new y,P=new y;let R=0;const z=(e-t)/n;for(let L=0;L<=o;L++){const b=[],S=L/o,U=S*(e-t)+t;for(let Y=0;Y<=s;Y++){const Z=Y/s,Q=Z*l+r,nt=Math.sin(Q),j=Math.cos(Q);P.x=U*nt,P.y=-S*n+d,P.z=U*j,f.push(P.x,P.y,P.z),w.set(nt,z,j).normalize(),g.push(w.x,w.y,w.z),x.push(Z,1-S),b.push(_++)}v.push(b)}for(let L=0;L<s;L++)for(let b=0;b<o;b++){const S=v[b][L],U=v[b+1][L],Y=v[b+1][L+1],Z=v[b][L+1];(t>0||b!==0)&&(u.push(S,U,Z),R+=3),(e>0||b!==o-1)&&(u.push(U,Y,Z),R+=3)}c.addGroup(m,R,0),m+=R}function C(w){const P=_,R=new ln,z=new y;let L=0;const b=w===!0?t:e,S=w===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,d*S,0),g.push(0,S,0),x.push(.5,.5),_++;const U=_;for(let Y=0;Y<=s;Y++){const Q=Y/s*l+r,nt=Math.cos(Q),j=Math.sin(Q);z.x=b*j,z.y=d*S,z.z=b*nt,f.push(z.x,z.y,z.z),g.push(0,S,0),R.x=nt*.5+.5,R.y=j*.5*S+.5,x.push(R.x,R.y),_++}for(let Y=0;Y<s;Y++){const Z=P+Y,Q=U+Y;w===!0?u.push(Q,Q+1,Z):u.push(Q+1,Q,Z),L+=3}c.addGroup(m,L,w===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends Pi{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Ao(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rh extends li{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),c(n),u(),this.setAttribute("position",new hi(o,3)),this.setAttribute("normal",new hi(o.slice(),3)),this.setAttribute("uv",new hi(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(A){const C=new y,w=new y,P=new y;for(let R=0;R<e.length;R+=3)x(e[R+0],C),x(e[R+1],w),x(e[R+2],P),l(C,w,P,A)}function l(A,C,w,P){const R=P+1,z=[];for(let L=0;L<=R;L++){z[L]=[];const b=A.clone().lerp(w,L/R),S=C.clone().lerp(w,L/R),U=R-L;for(let Y=0;Y<=U;Y++)Y===0&&L===R?z[L][Y]=b:z[L][Y]=b.clone().lerp(S,Y/U)}for(let L=0;L<R;L++)for(let b=0;b<2*(R-L)-1;b++){const S=Math.floor(b/2);b%2===0?(g(z[L][S+1]),g(z[L+1][S]),g(z[L][S])):(g(z[L][S+1]),g(z[L+1][S+1]),g(z[L+1][S]))}}function c(A){const C=new y;for(let w=0;w<o.length;w+=3)C.x=o[w+0],C.y=o[w+1],C.z=o[w+2],C.normalize().multiplyScalar(A),o[w+0]=C.x,o[w+1]=C.y,o[w+2]=C.z}function u(){const A=new y;for(let C=0;C<o.length;C+=3){A.x=o[C+0],A.y=o[C+1],A.z=o[C+2];const w=d(A)/2/Math.PI+.5,P=m(A)/Math.PI+.5;a.push(w,1-P)}_(),f()}function f(){for(let A=0;A<a.length;A+=6){const C=a[A+0],w=a[A+2],P=a[A+4],R=Math.max(C,w,P),z=Math.min(C,w,P);R>.9&&z<.1&&(C<.2&&(a[A+0]+=1),w<.2&&(a[A+2]+=1),P<.2&&(a[A+4]+=1))}}function g(A){o.push(A.x,A.y,A.z)}function x(A,C){const w=A*3;C.x=t[w+0],C.y=t[w+1],C.z=t[w+2]}function _(){const A=new y,C=new y,w=new y,P=new y,R=new ln,z=new ln,L=new ln;for(let b=0,S=0;b<o.length;b+=9,S+=6){A.set(o[b+0],o[b+1],o[b+2]),C.set(o[b+3],o[b+4],o[b+5]),w.set(o[b+6],o[b+7],o[b+8]),R.set(a[S+0],a[S+1]),z.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),P.copy(A).add(C).add(w).divideScalar(3);const U=d(P);v(R,S+0,A,U),v(z,S+2,C,U),v(L,S+4,w,U)}}function v(A,C,w,P){P<0&&A.x===1&&(a[C]=A.x-1),w.x===0&&w.z===0&&(a[C]=P/2/Math.PI+.5)}function d(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.vertices,t.indices,t.radius,t.details)}}class Po extends rh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Po(t.radius,t.detail)}}class Pf extends rh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pf(t.radius,t.detail)}}class Xl extends li{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,u=l+1,f=t/r,g=e/l,x=[],_=[],v=[],d=[];for(let m=0;m<u;m++){const A=m*g-a;for(let C=0;C<c;C++){const w=C*f-o;_.push(w,-A,0),v.push(0,0,1),d.push(C/r),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<r;A++){const C=A+c*m,w=A+c*(m+1),P=A+1+c*(m+1),R=A+1+c*m;x.push(C,w,R),x.push(w,P,R)}this.setIndex(x),this.setAttribute("position",new hi(_,3)),this.setAttribute("normal",new hi(v,3)),this.setAttribute("uv",new hi(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.width,t.height,t.widthSegments,t.heightSegments)}}class ql extends li{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const u=[],f=new y,g=new y,x=[],_=[],v=[],d=[];for(let m=0;m<=n;m++){const A=[],C=m/n;let w=0;m===0&&a===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let P=0;P<=e;P++){const R=P/e;f.x=-t*Math.cos(s+R*o)*Math.sin(a+C*r),f.y=t*Math.cos(a+C*r),f.z=t*Math.sin(s+R*o)*Math.sin(a+C*r),_.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),d.push(R+w,1-C),A.push(c++)}u.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){const C=u[m][A+1],w=u[m][A],P=u[m+1][A],R=u[m+1][A+1];(m!==0||a>0)&&x.push(C,w,R),(m!==n-1||l<Math.PI)&&x.push(w,P,R)}this.setIndex(x),this.setAttribute("position",new hi(_,3)),this.setAttribute("normal",new hi(v,3)),this.setAttribute("uv",new hi(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rf extends li{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],c=[],u=new y,f=new y,g=new y;for(let x=0;x<=n;x++)for(let _=0;_<=s;_++){const v=_/s*o,d=x/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),r.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),l.push(g.x,g.y,g.z),c.push(_/s),c.push(x/n)}for(let x=1;x<=n;x++)for(let _=1;_<=s;_++){const v=(s+1)*x+_-1,d=(s+1)*(x-1)+_-1,m=(s+1)*(x-1)+_,A=(s+1)*x+_;a.push(v,d,A),a.push(d,m,A)}this.setIndex(a),this.setAttribute("position",new hi(r,3)),this.setAttribute("normal",new hi(l,3)),this.setAttribute("uv",new hi(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jn extends Za{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=c0,this.normalScale=new ln(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class T0 extends Za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ox extends Za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class kx{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){r++,o===!1&&s.onStart!==void 0&&s.onStart(u,a,r),o=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=c.length;f<g;f+=2){const x=c[f],_=c[f+1];if(x.global&&(x.lastIndex=0),x.test(u))return _}return null}}}const Vx=new kx;class Lf{constructor(t){this.manager=t!==void 0?t:Vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Lf.DEFAULT_MATERIAL_NAME="__DEFAULT";class Gx extends Lf{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=jd.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Hl("img");function l(){u(),jd.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(f){u(),s&&s(f),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Hx extends Lf{constructor(t){super(t)}load(t,e,n,s){const o=new Ls,a=new Gx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class If extends ns{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wx extends If{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ns.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jh=new Ln,Kd=new y,$d=new y;class A0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ln(512,512),this.map=null,this.mapPass=null,this.matrix=new Ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new ln(1,1),this._viewportCount=1,this._viewports=[new Ri(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),$d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($d),e.updateMatrixWorld(),Jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qd=new Ln,Ul=new y,tu=new y;class Xx extends A0{constructor(){super(new mo(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ln(4,2),this._viewportCount=6,this._viewports=[new Ri(2,1,1,1),new Ri(0,1,1,1),new Ri(3,1,1,1),new Ri(1,1,1,1),new Ri(3,0,1,1),new Ri(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ul.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ul),tu.copy(n.position),tu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(tu),n.updateMatrixWorld(),s.makeTranslation(-Ul.x,-Ul.y,-Ul.z),Qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd)}}class qx extends If{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lh extends v0{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yx extends A0{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends If{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ns.DEFAULT_UP),this.updateMatrix(),this.target=new ns,this.shadow=new Yx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zx extends li{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class jx extends mo{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const tp=new Ln;class Df{constructor(t,e,n=0,s=1/0){this.ray=new ah(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(t,e=!0,n=[]){return af(t,this,n,e),n.sort(ep),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)af(t[s],this,n,e);return n.sort(ep),n}}function ep(i,t){return i.distance-t.distance}function af(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let a=0,r=o.length;a<r;a++)af(o[a],t,e,!0)}}class nh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ti(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ti(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kx extends gr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function np(i,t,e,n){const s=$x(n);switch(e){case n0:return i*t;case s0:return i*t;case o0:return i*t*2;case oh:return i*t/s.components*s.byteLength;case vf:return i*t/s.components*s.byteLength;case a0:return i*t*2/s.components*s.byteLength;case Mf:return i*t*2/s.components*s.byteLength;case i0:return i*t*3/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case yf:return i*t*4/s.components*s.byteLength;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lu:case Du:return Math.max(i,16)*Math.max(t,8)/4;case Ru:case Iu:return Math.max(i,8)*Math.max(t,8)/2;case Uu:case zu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ou:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ku:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ju:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case $u:case Qu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case r0:case Ju:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tf:case ef:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $x(i){switch(i){case Ho:case Jp:return{byteLength:1,components:1};case Vl:case t0:case dl:return{byteLength:2,components:1};case xf:case _f:return{byteLength:2,components:4};case qa:case gf:case Qo:return{byteLength:4,components:1};case e0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function C0(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Qx(i){const t=new WeakMap;function e(r,l){const c=r.array,u=r.usage,f=c.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,c,u),r.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,r),f.length===0)i.bufferSubData(c,0,u);else{f.sort((x,_)=>x.start-_.start);let g=0;for(let x=1;x<f.length;x++){const _=f[g],v=f[x];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++g,f[g]=v)}f.length=g+1;for(let x=0,_=f.length;x<_;x++){const v=f[x];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,e_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,f_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,b_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,X_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Q_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ev=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,o1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,r1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,x1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,v1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,M1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,R1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yn={alphahash_fragment:Jx,alphahash_pars_fragment:t_,alphamap_fragment:e_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:o_,aomap_pars_fragment:a_,batching_pars_vertex:r_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:f_,bumpmap_pars_fragment:d_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:x_,color_fragment:__,color_pars_fragment:v_,color_pars_vertex:M_,color_vertex:y_,common:w_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:b_,displacementmap_pars_vertex:E_,displacementmap_vertex:T_,emissivemap_fragment:A_,emissivemap_pars_fragment:C_,colorspace_fragment:P_,colorspace_pars_fragment:R_,envmap_fragment:L_,envmap_common_pars_fragment:I_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:X_,envmap_vertex:z_,fog_vertex:N_,fog_pars_vertex:F_,fog_fragment:B_,fog_pars_fragment:O_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:V_,lights_lambert_fragment:G_,lights_lambert_pars_fragment:H_,lights_pars_begin:W_,lights_toon_fragment:q_,lights_toon_pars_fragment:Y_,lights_phong_fragment:Z_,lights_phong_pars_fragment:j_,lights_physical_fragment:K_,lights_physical_pars_fragment:$_,lights_fragment_begin:Q_,lights_fragment_maps:J_,lights_fragment_end:tv,logdepthbuf_fragment:ev,logdepthbuf_pars_fragment:nv,logdepthbuf_pars_vertex:iv,logdepthbuf_vertex:sv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:rv,map_particle_pars_fragment:lv,metalnessmap_fragment:cv,metalnessmap_pars_fragment:hv,morphinstance_vertex:uv,morphcolor_vertex:fv,morphnormal_vertex:dv,morphtarget_pars_vertex:pv,morphtarget_vertex:mv,normal_fragment_begin:gv,normal_fragment_maps:xv,normal_pars_fragment:_v,normal_pars_vertex:vv,normal_vertex:Mv,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Ev,opaque_fragment:Tv,packing:Av,premultiplied_alpha_fragment:Cv,project_vertex:Pv,dithering_fragment:Rv,dithering_pars_fragment:Lv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:zv,shadowmap_vertex:Nv,shadowmask_pars_fragment:Fv,skinbase_vertex:Bv,skinning_pars_vertex:Ov,skinning_vertex:kv,skinnormal_vertex:Vv,specularmap_fragment:Gv,specularmap_pars_fragment:Hv,tonemapping_fragment:Wv,tonemapping_pars_fragment:Xv,transmission_fragment:qv,transmission_pars_fragment:Yv,uv_pars_fragment:Zv,uv_pars_vertex:jv,uv_vertex:Kv,worldpos_vertex:$v,background_vert:Qv,background_frag:Jv,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:o1,distanceRGBA_vert:a1,distanceRGBA_frag:r1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:x1,meshnormal_vert:_1,meshnormal_frag:v1,meshphong_vert:M1,meshphong_frag:y1,meshphysical_vert:w1,meshphysical_frag:S1,meshtoon_vert:b1,meshtoon_frag:E1,points_vert:T1,points_frag:A1,shadow_vert:C1,shadow_frag:P1,sprite_vert:R1,sprite_frag:L1},qe={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zn},alphaMap:{value:null},alphaMapTransform:{value:new Zn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zn}},envmap:{envMap:{value:null},envMapRotation:{value:new Zn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zn},normalScale:{value:new ln(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zn},alphaTest:{value:0},uvTransform:{value:new Zn}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ln(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zn},alphaMap:{value:null},alphaMapTransform:{value:new Zn},alphaTest:{value:0}}},Ko={basic:{uniforms:qs([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Yn.meshbasic_vert,fragmentShader:Yn.meshbasic_frag},lambert:{uniforms:qs([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Yn.meshlambert_vert,fragmentShader:Yn.meshlambert_frag},phong:{uniforms:qs([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Yn.meshphong_vert,fragmentShader:Yn.meshphong_frag},standard:{uniforms:qs([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yn.meshphysical_vert,fragmentShader:Yn.meshphysical_frag},toon:{uniforms:qs([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Yn.meshtoon_vert,fragmentShader:Yn.meshtoon_frag},matcap:{uniforms:qs([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Yn.meshmatcap_vert,fragmentShader:Yn.meshmatcap_frag},points:{uniforms:qs([qe.points,qe.fog]),vertexShader:Yn.points_vert,fragmentShader:Yn.points_frag},dashed:{uniforms:qs([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yn.linedashed_vert,fragmentShader:Yn.linedashed_frag},depth:{uniforms:qs([qe.common,qe.displacementmap]),vertexShader:Yn.depth_vert,fragmentShader:Yn.depth_frag},normal:{uniforms:qs([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Yn.meshnormal_vert,fragmentShader:Yn.meshnormal_frag},sprite:{uniforms:qs([qe.sprite,qe.fog]),vertexShader:Yn.sprite_vert,fragmentShader:Yn.sprite_frag},background:{uniforms:{uvTransform:{value:new Zn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yn.background_vert,fragmentShader:Yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zn}},vertexShader:Yn.backgroundCube_vert,fragmentShader:Yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yn.cube_vert,fragmentShader:Yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yn.equirect_vert,fragmentShader:Yn.equirect_frag},distanceRGBA:{uniforms:qs([qe.common,qe.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yn.distanceRGBA_vert,fragmentShader:Yn.distanceRGBA_frag},shadow:{uniforms:qs([qe.lights,qe.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Yn.shadow_vert,fragmentShader:Yn.shadow_frag}};Ko.physical={uniforms:qs([Ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zn},clearcoatNormalScale:{value:new ln(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zn},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zn},transmissionSamplerSize:{value:new ln},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zn},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zn},anisotropyVector:{value:new ln},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zn}}]),vertexShader:Yn.meshphysical_vert,fragmentShader:Yn.meshphysical_frag};const Lc={r:0,b:0,g:0},nr=new Os,I1=new Ln;function D1(i,t,e,n,s,o,a){const r=new Ut(0);let l=o===!0?0:1,c,u,f=null,g=0,x=null;function _(C){let w=C.isScene===!0?C.background:null;return w&&w.isTexture&&(w=(C.backgroundBlurriness>0?e:t).get(w)),w}function v(C){let w=!1;const P=_(C);P===null?m(r,l):P&&P.isColor&&(m(P,1),w=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(C,w){const P=_(w);P&&(P.isCubeTexture||P.mapping===sh)?(u===void 0&&(u=new nn(new He(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:fl(Ko.backgroundCube.uniforms),vertexShader:Ko.backgroundCube.vertexShader,fragmentShader:Ko.backgroundCube.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,z,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),nr.copy(w.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(nr)),u.material.toneMapped=vi.getTransfer(P.colorSpace)!==Ii,(f!==P||g!==P.version||x!==i.toneMapping)&&(u.material.needsUpdate=!0,f=P,g=P.version,x=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new nn(new Xl(2,2),new ps({name:"BackgroundMaterial",uniforms:fl(Ko.background.uniforms),vertexShader:Ko.background.vertexShader,fragmentShader:Ko.background.fragmentShader,side:Ro,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=vi.getTransfer(P.colorSpace)!==Ii,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||g!==P.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,f=P,g=P.version,x=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function m(C,w){C.getRGB(Lc,x0(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,w,a)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(C,w=1){r.set(C),l=w,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,m(r,l)},render:v,addToRenderList:d,dispose:A}}function U1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null);let o=s,a=!1;function r(S,U,Y,Z,Q){let nt=!1;const j=f(Z,Y,U);o!==j&&(o=j,c(o.object)),nt=x(S,Z,Y,Q),nt&&_(S,Z,Y,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,w(S,U,Y,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,U,Y){const Z=Y.wireframe===!0;let Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let nt=Q[U.id];nt===void 0&&(nt={},Q[U.id]=nt);let j=nt[Z];return j===void 0&&(j=g(l()),nt[Z]=j),j}function g(S){const U=[],Y=[],Z=[];for(let Q=0;Q<e;Q++)U[Q]=0,Y[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:Z,object:S,attributes:{},index:null}}function x(S,U,Y,Z){const Q=o.attributes,nt=U.attributes;let j=0;const lt=Y.getAttributes();for(const X in lt)if(lt[X].location>=0){const B=Q[X];let G=nt[X];if(G===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;j++}return o.attributesNum!==j||o.index!==Z}function _(S,U,Y,Z){const Q={},nt=U.attributes;let j=0;const lt=Y.getAttributes();for(const X in lt)if(lt[X].location>=0){let B=nt[X];B===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(B=S.instanceColor));const G={};G.attribute=B,B&&B.data&&(G.data=B.data),Q[X]=G,j++}o.attributes=Q,o.attributesNum=j,o.index=Z}function v(){const S=o.newAttributes;for(let U=0,Y=S.length;U<Y;U++)S[U]=0}function d(S){m(S,0)}function m(S,U){const Y=o.newAttributes,Z=o.enabledAttributes,Q=o.attributeDivisors;Y[S]=1,Z[S]===0&&(i.enableVertexAttribArray(S),Z[S]=1),Q[S]!==U&&(i.vertexAttribDivisor(S,U),Q[S]=U)}function A(){const S=o.newAttributes,U=o.enabledAttributes;for(let Y=0,Z=U.length;Y<Z;Y++)U[Y]!==S[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function C(S,U,Y,Z,Q,nt,j){j===!0?i.vertexAttribIPointer(S,U,Y,Q,nt):i.vertexAttribPointer(S,U,Y,Z,Q,nt)}function w(S,U,Y,Z){v();const Q=Z.attributes,nt=Y.getAttributes(),j=U.defaultAttributeValues;for(const lt in nt){const X=nt[lt];if(X.location>=0){let N=Q[lt];if(N===void 0&&(lt==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),lt==="instanceColor"&&S.instanceColor&&(N=S.instanceColor)),N!==void 0){const B=N.normalized,G=N.itemSize,ot=t.get(N);if(ot===void 0)continue;const st=ot.buffer,K=ot.type,W=ot.bytesPerElement,rt=K===i.INT||K===i.UNSIGNED_INT||N.gpuType===gf;if(N.isInterleavedBufferAttribute){const _t=N.data,dt=_t.stride,bt=N.offset;if(_t.isInstancedInterleavedBuffer){for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht,_t.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ht=0;ht<X.locationSize;ht++)d(X.location+ht);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ht=0;ht<X.locationSize;ht++)C(X.location+ht,G/X.locationSize,K,B,dt*W,(bt+G/X.locationSize*ht)*W,rt)}else{if(N.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t,N.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let _t=0;_t<X.locationSize;_t++)d(X.location+_t);i.bindBuffer(i.ARRAY_BUFFER,st);for(let _t=0;_t<X.locationSize;_t++)C(X.location+_t,G/X.locationSize,K,B,G*W,G/X.locationSize*_t*W,rt)}}else if(j!==void 0){const B=j[lt];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(X.location,B);break;case 3:i.vertexAttrib3fv(X.location,B);break;case 4:i.vertexAttrib4fv(X.location,B);break;default:i.vertexAttrib1fv(X.location,B)}}}}A()}function P(){L();for(const S in n){const U=n[S];for(const Y in U){const Z=U[Y];for(const Q in Z)u(Z[Q].object),delete Z[Q];delete U[Y]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;const U=n[S.id];for(const Y in U){const Z=U[Y];for(const Q in Z)u(Z[Q].object),delete Z[Q];delete U[Y]}delete n[S.id]}function z(S){for(const U in n){const Y=n[U];if(Y[S.id]===void 0)continue;const Z=Y[S.id];for(const Q in Z)u(Z[Q].object),delete Z[Q];delete Y[S.id]}}function L(){b(),a=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:z,initAttributes:v,enableAttribute:d,disableUnusedAttributes:A}}function z1(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function r(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_];e.update(x,n,1)}function l(c,u,f,g){if(f===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<c.length;_++)a(c[_],u[_],g[_]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,u,0,g,0,f);let _=0;for(let v=0;v<f;v++)_+=u[v]*g[v];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function N1(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==xo&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(z){const L=z===dl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Ho&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Qo&&!L)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:P,maxSamples:R}}function F1(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new Oa,r=new Zn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){const x=f.length!==0||g||n!==0||s;return s=g,n=f.length,x},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,x){const _=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||o&&!d)o?u(null):c();else{const A=o?0:n,C=A*4;let w=m.clippingState||null;l.value=w,w=u(_,g,C,x);for(let P=0;P!==C;++P)w[P]=e[P];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,g,x,_){const v=f!==null?f.length:0;let d=null;if(v!==0){if(d=l.value,_!==!0||d===null){const m=x+v*4,A=g.matrixWorldInverse;r.getNormalMatrix(A),(d===null||d.length<m)&&(d=new Float32Array(m));for(let C=0,w=x;C!==v;++C,w+=4)a.copy(f[C]).applyMatrix4(A,r),a.normal.toArray(d,w),d[w+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function B1(i){let t=new WeakMap;function e(a,r){return r===Au?a.mapping=ll:r===Cu&&(a.mapping=cl),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Au||r===Cu)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rx(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const sl=4,ip=[.125,.215,.35,.446,.526,.582],fr=20,eu=new lh,sp=new Ut;let nu=null,iu=0,su=0,ou=!1;const hr=(1+Math.sqrt(5))/2,Qr=1/hr,op=[new y(-hr,Qr,0),new y(hr,Qr,0),new y(-Qr,0,hr),new y(Qr,0,hr),new y(0,hr,-Qr),new y(0,hr,Qr),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)],O1=new y;class ap{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=O1}=o;nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ou,t.scissorTest=!1,Ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ll||t.mapping===cl?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ds,minFilter:ds,generateMipmaps:!1,type:dl,format:xo,colorSpace:Ya,depthBuffer:!1},s=rp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k1(o)),this._blurMaterial=V1(o,t,e)}return s}_compileMaterial(t){const e=new nn(this._lodPlanes[0],t);this._renderer.compile(e,eu)}_sceneToCubeUV(t,e,n,s,o){const l=new mo(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,x=f.toneMapping;f.getClearColor(sp),f.toneMapping=Xa,f.autoClear=!1;const _=new $o({name:"PMREM.Background",side:Ys,depthWrite:!1,depthTest:!1}),v=new nn(new He,_);let d=!1;const m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,d=!0):(_.color.copy(sp),d=!0);for(let A=0;A<6;A++){const C=A%3;C===0?(l.up.set(0,c[A],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[A],o.y,o.z)):C===1?(l.up.set(0,0,c[A]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[A],o.z)):(l.up.set(0,c[A],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[A]));const w=this._cubeSize;Ic(s,C*w,A>2?w:0,w,w),f.setRenderTarget(s),d&&f.render(v,l),f.render(t,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=x,f.autoClear=g,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ll||t.mapping===cl;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new nn(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;Ic(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,eu)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=op[(s-o-1)%op.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new nn(this._lodPlanes[s],c),g=c.uniforms,x=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*fr-1),v=o/_,d=isFinite(o)?1+Math.floor(u*v):fr;d>fr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${fr}`);const m=[];let A=0;for(let z=0;z<fr;++z){const L=z/v,b=Math.exp(-L*L/2);m.push(b),z===0?A+=b:z<d&&(A+=2*b)}for(let z=0;z<m.length;z++)m[z]=m[z]/A;g.envMap.value=t.texture,g.samples.value=d,g.weights.value=m,g.latitudinal.value=a==="latitudinal",r&&(g.poleAxis.value=r);const{_lodMax:C}=this;g.dTheta.value=_,g.mipInt.value=C-n;const w=this._sizeLods[s],P=3*w*(s>C-sl?s-C+sl:0),R=4*(this._cubeSize-w);Ic(e,P,R,3*w,2*w),l.setRenderTarget(e),l.render(f,eu)}}function k1(i){const t=[],e=[],n=[];let s=i;const o=i-sl+1+ip.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-sl?l=ip[a-i+sl-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),u=-c,f=1+c,g=[u,u,f,u,f,f,u,u,f,f,u,f],x=6,_=6,v=3,d=2,m=1,A=new Float32Array(v*_*x),C=new Float32Array(d*_*x),w=new Float32Array(m*_*x);for(let R=0;R<x;R++){const z=R%3*2/3-1,L=R>2?0:-1,b=[z,L,0,z+2/3,L,0,z+2/3,L+1,0,z,L,0,z+2/3,L+1,0,z,L+1,0];A.set(b,v*_*R),C.set(g,d*_*R);const S=[R,R,R,R,R,R];w.set(S,m*_*R)}const P=new li;P.setAttribute("position",new Ye(A,v)),P.setAttribute("uv",new Ye(C,d)),P.setAttribute("faceIndex",new Ye(w,m)),t.push(P),s>sl&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rp(i,t,e){const n=new ga(i,t,e);return n.texture.mapping=sh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ic(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function V1(i,t,e){const n=new Float32Array(fr),s=new y(0,1,0);return new ps({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function lp(){return new ps({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function cp(){return new ps({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wa,depthTest:!1,depthWrite:!1})}function Uf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function G1(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Au||l===Cu,u=l===ll||l===cl;if(c||u){let f=t.get(r);const g=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==g)return e===null&&(e=new ap(i)),f=c?e.fromEquirectangular(r,f):e.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const x=r.image;return c&&x&&x.height>0||u&&x&&s(x)?(e===null&&(e=new ap(i)),f=c?e.fromEquirectangular(r):e.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",o),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function H1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W1(i,t,e,n){const s={},o=new WeakMap;function a(f){const g=f.target;g.index!==null&&t.remove(g.index);for(const _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete s[g.id];const x=o.get(g);x&&(t.remove(x),o.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function r(f,g){return s[g.id]===!0||(g.addEventListener("dispose",a),s[g.id]=!0,e.memory.geometries++),g}function l(f){const g=f.attributes;for(const x in g)t.update(g[x],i.ARRAY_BUFFER)}function c(f){const g=[],x=f.index,_=f.attributes.position;let v=0;if(x!==null){const A=x.array;v=x.version;for(let C=0,w=A.length;C<w;C+=3){const P=A[C+0],R=A[C+1],z=A[C+2];g.push(P,R,R,z,z,P)}}else if(_!==void 0){const A=_.array;v=_.version;for(let C=0,w=A.length/3-1;C<w;C+=3){const P=C+0,R=C+1,z=C+2;g.push(P,R,R,z,z,P)}}else return;const d=new(f0(g)?g0:m0)(g,1);d.version=v;const m=o.get(f);m&&t.remove(m),o.set(f,d)}function u(f){const g=o.get(f);if(g){const x=f.index;x!==null&&g.version<x.version&&c(f)}else c(f);return o.get(f)}return{get:r,update:l,getWireframeAttribute:u}}function X1(i,t,e){let n;function s(g){n=g}let o,a;function r(g){o=g.type,a=g.bytesPerElement}function l(g,x){i.drawElements(n,x,o,g*a),e.update(x,n,1)}function c(g,x,_){_!==0&&(i.drawElementsInstanced(n,x,o,g*a,_),e.update(x,n,_))}function u(g,x,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,g,0,_);let d=0;for(let m=0;m<_;m++)d+=x[m];e.update(d,n,1)}function f(g,x,_,v){if(_===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<g.length;m++)c(g[m]/a,x[m],v[m]);else{d.multiDrawElementsInstancedWEBGL(n,x,0,o,g,0,v,0,_);let m=0;for(let A=0;A<_;A++)m+=x[A]*v[A];e.update(m,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function q1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y1(i,t,e){const n=new WeakMap,s=new Ri;function o(a,r,l){const c=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let g=n.get(r);if(g===void 0||g.count!==f){let S=function(){L.dispose(),n.delete(r),r.removeEventListener("dispose",S)};var x=S;g!==void 0&&g.texture.dispose();const _=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,d=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],A=r.morphAttributes.normal||[],C=r.morphAttributes.color||[];let w=0;_===!0&&(w=1),v===!0&&(w=2),d===!0&&(w=3);let P=r.attributes.position.count*w,R=1;P>t.maxTextureSize&&(R=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const z=new Float32Array(P*R*4*f),L=new d0(z,P,R,f);L.type=Qo,L.needsUpdate=!0;const b=w*4;for(let U=0;U<f;U++){const Y=m[U],Z=A[U],Q=C[U],nt=P*R*4*U;for(let j=0;j<Y.count;j++){const lt=j*b;_===!0&&(s.fromBufferAttribute(Y,j),z[nt+lt+0]=s.x,z[nt+lt+1]=s.y,z[nt+lt+2]=s.z,z[nt+lt+3]=0),v===!0&&(s.fromBufferAttribute(Z,j),z[nt+lt+4]=s.x,z[nt+lt+5]=s.y,z[nt+lt+6]=s.z,z[nt+lt+7]=0),d===!0&&(s.fromBufferAttribute(Q,j),z[nt+lt+8]=s.x,z[nt+lt+9]=s.y,z[nt+lt+10]=s.z,z[nt+lt+11]=Q.itemSize===4?s.w:1)}}g={count:f,texture:L,size:new ln(P,R)},n.set(r,g),r.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const v=r.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function Z1(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==c&&(g.update(),s.set(g,c))}return f}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}const P0=new Ls,hp=new Tf(1,1),R0=new d0,L0=new px,I0=new M0,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function pl(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=up[s];if(o===void 0&&(o=new Float32Array(s),up[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function ms(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gs(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ch(i,t){let e=fp[t];e===void 0&&(e=new Int32Array(t),fp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ms(e,t))return;i.uniform2fv(this.addr,t),gs(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ms(e,t))return;i.uniform3fv(this.addr,t),gs(e,t)}}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ms(e,t))return;i.uniform4fv(this.addr,t),gs(e,t)}}function J1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ms(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gs(e,t)}else{if(ms(e,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),gs(e,n)}}function tM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ms(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gs(e,t)}else{if(ms(e,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),gs(e,n)}}function eM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ms(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gs(e,t)}else{if(ms(e,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),gs(e,n)}}function nM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ms(e,t))return;i.uniform2iv(this.addr,t),gs(e,t)}}function sM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ms(e,t))return;i.uniform3iv(this.addr,t),gs(e,t)}}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ms(e,t))return;i.uniform4iv(this.addr,t),gs(e,t)}}function aM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ms(e,t))return;i.uniform2uiv(this.addr,t),gs(e,t)}}function lM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ms(e,t))return;i.uniform3uiv(this.addr,t),gs(e,t)}}function cM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ms(e,t))return;i.uniform4uiv(this.addr,t),gs(e,t)}}function hM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(hp.compareFunction=u0,o=hp):o=P0,e.setTexture2D(t||o,s)}function uM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||L0,s)}function fM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||I0,s)}function dM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||R0,s)}function pM(i){switch(i){case 5126:return j1;case 35664:return K1;case 35665:return $1;case 35666:return Q1;case 35674:return J1;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return rM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}function mM(i,t){i.uniform1fv(this.addr,t)}function gM(i,t){const e=pl(t,this.size,2);i.uniform2fv(this.addr,e)}function xM(i,t){const e=pl(t,this.size,3);i.uniform3fv(this.addr,e)}function _M(i,t){const e=pl(t,this.size,4);i.uniform4fv(this.addr,e)}function vM(i,t){const e=pl(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function MM(i,t){const e=pl(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yM(i,t){const e=pl(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wM(i,t){i.uniform1iv(this.addr,t)}function SM(i,t){i.uniform2iv(this.addr,t)}function bM(i,t){i.uniform3iv(this.addr,t)}function EM(i,t){i.uniform4iv(this.addr,t)}function TM(i,t){i.uniform1uiv(this.addr,t)}function AM(i,t){i.uniform2uiv(this.addr,t)}function CM(i,t){i.uniform3uiv(this.addr,t)}function PM(i,t){i.uniform4uiv(this.addr,t)}function RM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ms(n,o)||(i.uniform1iv(this.addr,o),gs(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||P0,o[a])}function LM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ms(n,o)||(i.uniform1iv(this.addr,o),gs(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||L0,o[a])}function IM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ms(n,o)||(i.uniform1iv(this.addr,o),gs(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||I0,o[a])}function DM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ms(n,o)||(i.uniform1iv(this.addr,o),gs(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||R0,o[a])}function UM(i){switch(i){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return _M;case 35674:return vM;case 35675:return MM;case 35676:return yM;case 5124:case 35670:return wM;case 35667:case 35671:return SM;case 35668:case 35672:return bM;case 35669:case 35673:return EM;case 5125:return TM;case 36294:return AM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return DM}}class zM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pM(e.type)}}class NM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=UM(e.type)}}class FM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const au=/(\w+)(\])?(\[|\.)?/g;function gp(i,t){i.seq.push(t),i.map[t.id]=t}function BM(i,t,e){const n=i.name,s=n.length;for(au.lastIndex=0;;){const o=au.exec(n),a=au.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){gp(e,c===void 0?new zM(r,i,t):new NM(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new FM(r),gp(e,f)),e=f}}}class jc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);BM(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function xp(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const OM=37297;let kM=0;function VM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const _p=new Zn;function GM(i){vi._getMatrix(_p,vi.workingColorSpace,i);const t=`mat3( ${_p.elements.map(e=>e.toFixed(4))} )`;switch(vi.getTransfer(i)){case Qc:return[t,"LinearTransferOETF"];case Ii:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vp(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+VM(i.getShaderSource(t),a)}else return s}function HM(i,t){const e=GM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function WM(i,t){let e;switch(t){case Cg:e="Linear";break;case Pg:e="Reinhard";break;case Rg:e="Cineon";break;case $p:e="ACESFilmic";break;case Ig:e="AgX";break;case Dg:e="Neutral";break;case Lg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Dc=new y;function XM(){vi.getLuminanceCoefficients(Dc);const i=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function YM(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ZM(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function Fl(i){return i!==""}function Mp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(i){return i.replace(jM,$M)}const KM=new Map;function $M(i,t){let e=Yn[t];if(e===void 0){const n=KM.get(t);if(n!==void 0)e=Yn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rf(e)}const QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(QM,JM)}function JM(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Sp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ty(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jo&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ll:case cl:t="ENVMAP_TYPE_CUBE";break;case sh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ny(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cl:t="ENVMAP_MODE_REFRACTION";break}return t}function iy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kp:t="ENVMAP_BLENDING_MULTIPLY";break;case Tg:t="ENVMAP_BLENDING_MIX";break;case Ag:t="ENVMAP_BLENDING_ADD";break}return t}function sy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function oy(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=ty(e),c=ey(e),u=ny(e),f=iy(e),g=sy(e),x=qM(e),_=YM(o),v=s.createProgram();let d,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Fl).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Fl).join(`
`),m.length>0&&(m+=`
`)):(d=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),m=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xa?"#define TONE_MAPPING":"",e.toneMapping!==Xa?Yn.tonemapping_pars_fragment:"",e.toneMapping!==Xa?WM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yn.colorspace_pars_fragment,HM("linearToOutputTexel",e.outputColorSpace),XM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fl).join(`
`)),a=rf(a),a=Mp(a,e),a=yp(a,e),r=rf(r),r=Mp(r,e),r=yp(r,e),a=wp(a),r=wp(r),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,d=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=A+d+a,w=A+m+r,P=xp(s,s.VERTEX_SHADER,C),R=xp(s,s.FRAGMENT_SHADER,w);s.attachShader(v,P),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function z(U){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(v).trim(),Z=s.getShaderInfoLog(P).trim(),Q=s.getShaderInfoLog(R).trim();let nt=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,R);else{const lt=vp(s,P,"vertex"),X=vp(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+lt+`
`+X)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Z===""||Q==="")&&(j=!1);j&&(U.diagnostics={runnable:nt,programLog:Y,vertexShader:{log:Z,prefix:d},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(P),s.deleteShader(R),L=new jc(s,v),b=ZM(s,v)}let L;this.getUniforms=function(){return L===void 0&&z(this),L};let b;this.getAttributes=function(){return b===void 0&&z(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,OM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}let ay=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ly(t),e.set(t,n)),n}}class ly{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}}function cy(i,t,e,n,s,o,a){const r=new bf,l=new ry,c=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures;let x=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,S,U,Y,Z){const Q=Y.fog,nt=Z.geometry,j=b.isMeshStandardMaterial?Y.environment:null,lt=(b.isMeshStandardMaterial?e:t).get(b.envMap||j),X=lt&&lt.mapping===sh?lt.image.height:null,N=_[b.type];b.precision!==null&&(x=s.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));const B=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,G=B!==void 0?B.length:0;let ot=0;nt.morphAttributes.position!==void 0&&(ot=1),nt.morphAttributes.normal!==void 0&&(ot=2),nt.morphAttributes.color!==void 0&&(ot=3);let st,K,W,rt;if(N){const We=Ko[N];st=We.vertexShader,K=We.fragmentShader}else st=b.vertexShader,K=b.fragmentShader,l.update(b),W=l.getVertexShaderID(b),rt=l.getFragmentShaderID(b);const _t=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),bt=Z.isInstancedMesh===!0,ht=Z.isBatchedMesh===!0,tt=!!b.map,te=!!b.matcap,V=!!lt,E=!!b.aoMap,Mt=!!b.lightMap,yt=!!b.bumpMap,Et=!!b.normalMap,Ft=!!b.displacementMap,qt=!!b.emissiveMap,Gt=!!b.metalnessMap,I=!!b.roughnessMap,T=b.anisotropy>0,H=b.clearcoat>0,O=b.dispersion>0,at=b.iridescence>0,D=b.sheen>0,it=b.transmission>0,mt=T&&!!b.anisotropyMap,pt=H&&!!b.clearcoatMap,Ht=H&&!!b.clearcoatNormalMap,wt=H&&!!b.clearcoatRoughnessMap,oe=at&&!!b.iridescenceMap,Me=at&&!!b.iridescenceThicknessMap,Re=D&&!!b.sheenColorMap,ce=D&&!!b.sheenRoughnessMap,ie=!!b.specularMap,fe=!!b.specularColorMap,Ee=!!b.specularIntensityMap,q=it&&!!b.transmissionMap,Yt=it&&!!b.thicknessMap,vt=!!b.gradientMap,Xt=!!b.alphaMap,ae=b.alphaTest>0,Jt=!!b.alphaHash,Ie=!!b.extensions;let on=Xa;b.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(on=i.toneMapping);const gn={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:K,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:ht,batchingColor:ht&&Z._colorsTexture!==null,instancing:bt,instancingColor:bt&&Z.instanceColor!==null,instancingMorph:bt&&Z.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ya,alphaToCoverage:!!b.alphaToCoverage,map:tt,matcap:te,envMap:V,envMapMode:V&&lt.mapping,envMapCubeUVHeight:X,aoMap:E,lightMap:Mt,bumpMap:yt,normalMap:Et,displacementMap:g&&Ft,emissiveMap:qt,normalMapObjectSpace:Et&&b.normalMapType===h0,normalMapTangentSpace:Et&&b.normalMapType===c0,metalnessMap:Gt,roughnessMap:I,anisotropy:T,anisotropyMap:mt,clearcoat:H,clearcoatMap:pt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:wt,dispersion:O,iridescence:at,iridescenceMap:oe,iridescenceThicknessMap:Me,sheen:D,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:ie,specularColorMap:fe,specularIntensityMap:Ee,transmission:it,transmissionMap:q,thicknessMap:Yt,gradientMap:vt,opaque:b.transparent===!1&&b.blending===pr&&b.alphaToCoverage===!1,alphaMap:Xt,alphaTest:ae,alphaHash:Jt,combine:b.combine,mapUv:tt&&v(b.map.channel),aoMapUv:E&&v(b.aoMap.channel),lightMapUv:Mt&&v(b.lightMap.channel),bumpMapUv:yt&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:Ft&&v(b.displacementMap.channel),emissiveMapUv:qt&&v(b.emissiveMap.channel),metalnessMapUv:Gt&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:mt&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(b.sheenRoughnessMap.channel),specularMapUv:ie&&v(b.specularMap.channel),specularColorMapUv:fe&&v(b.specularColorMap.channel),specularIntensityMapUv:Ee&&v(b.specularIntensityMap.channel),transmissionMapUv:q&&v(b.transmissionMap.channel),thicknessMapUv:Yt&&v(b.thicknessMap.channel),alphaMapUv:Xt&&v(b.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Et||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!nt.attributes.uv&&(tt||Xt),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:dt,skinning:Z.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:on,decodeVideoTexture:tt&&b.map.isVideoTexture===!0&&vi.getTransfer(b.map.colorSpace)===Ii,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&vi.getTransfer(b.emissiveMap.colorSpace)===Ii,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===io,flipSided:b.side===Ys,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gn.vertexUv1s=c.has(1),gn.vertexUv2s=c.has(2),gn.vertexUv3s=c.has(3),c.clear(),gn}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const U in b.defines)S.push(U),S.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(A(S,b),C(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function A(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function C(b,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),b.push(r.mask)}function w(b){const S=_[b.type];let U;if(S){const Y=Ko[S];U=_0.clone(Y.uniforms)}else U=b.uniforms;return U}function P(b,S){let U;for(let Y=0,Z=u.length;Y<Z;Y++){const Q=u[Y];if(Q.cacheKey===S){U=Q,++U.usedTimes;break}}return U===void 0&&(U=new oy(i,S,b,o),u.push(U)),U}function R(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function z(b){l.remove(b)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:w,acquireProgram:P,releaseProgram:R,releaseShaderCache:z,programs:u,dispose:L}}function hy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ep(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(f,g,x,_,v,d){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:g,material:x,groupOrder:_,renderOrder:f.renderOrder,z:v,group:d},i[t]=m):(m.id=f.id,m.object=f,m.geometry=g,m.material=x,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=v,m.group=d),t++,m}function r(f,g,x,_,v,d){const m=a(f,g,x,_,v,d);x.transmission>0?n.push(m):x.transparent===!0?s.push(m):e.push(m)}function l(f,g,x,_,v,d){const m=a(f,g,x,_,v,d);x.transmission>0?n.unshift(m):x.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,g){e.length>1&&e.sort(f||uy),n.length>1&&n.sort(g||bp),s.length>1&&s.sort(g||bp)}function u(){for(let f=t,g=i.length;f<g;f++){const x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:u,sort:c}}function fy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Ep,i.set(n,[a])):s>=o.length?(a=new Ep,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new Ut};break;case"SpotLight":e={position:new y,direction:new y,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function py(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){const t=new dy,e=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const s=new y,o=new Ln,a=new Ln;function r(c){let u=0,f=0,g=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let x=0,_=0,v=0,d=0,m=0,A=0,C=0,w=0,P=0,R=0,z=0;c.sort(gy);for(let b=0,S=c.length;b<S;b++){const U=c[b],Y=U.color,Z=U.intensity,Q=U.distance,nt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=Y.r*Z,f+=Y.g*Z,g+=Y.b*Z;else if(U.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(U.sh.coefficients[j],Z);z++}else if(U.isDirectionalLight){const j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const lt=U.shadow,X=e.get(U);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=nt,n.directionalShadowMatrix[x]=U.shadow.matrix,A++}n.directional[x]=j,x++}else if(U.isSpotLight){const j=t.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(Y).multiplyScalar(Z),j.distance=Q,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[v]=j;const lt=U.shadow;if(U.map&&(n.spotLightMap[P]=U.map,P++,lt.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[v]=lt.matrix,U.castShadow){const X=e.get(U);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=nt,w++}v++}else if(U.isRectAreaLight){const j=t.get(U);j.color.copy(Y).multiplyScalar(Z),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[d]=j,d++}else if(U.isPointLight){const j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){const lt=U.shadow,X=e.get(U);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,X.shadowCameraNear=lt.camera.near,X.shadowCameraFar=lt.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=nt,n.pointShadowMatrix[_]=U.shadow.matrix,C++}n.point[_]=j,_++}else if(U.isHemisphereLight){const j=t.get(U);j.skyColor.copy(U.color).multiplyScalar(Z),j.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[m]=j,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=g;const L=n.hash;(L.directionalLength!==x||L.pointLength!==_||L.spotLength!==v||L.rectAreaLength!==d||L.hemiLength!==m||L.numDirectionalShadows!==A||L.numPointShadows!==C||L.numSpotShadows!==w||L.numSpotMaps!==P||L.numLightProbes!==z)&&(n.directional.length=x,n.spot.length=v,n.rectArea.length=d,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=w+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=z,L.directionalLength=x,L.pointLength=_,L.spotLength=v,L.rectAreaLength=d,L.hemiLength=m,L.numDirectionalShadows=A,L.numPointShadows=C,L.numSpotShadows=w,L.numSpotMaps=P,L.numLightProbes=z,n.version=my++)}function l(c,u){let f=0,g=0,x=0,_=0,v=0;const d=u.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){const C=c[m];if(C.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),f++}else if(C.isSpotLight){const w=n.spot[x];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(C.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(d),a.identity(),o.copy(C.matrixWorld),o.premultiply(d),a.extractRotation(o),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){const w=n.point[g];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(d),g++}else if(C.isHemisphereLight){const w=n.hemi[v];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:r,setupView:l,state:n}}function Tp(i){const t=new xy(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function r(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function _y(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Tp(i),t.set(s,[r])):o>=a.length?(r=new Tp(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function yy(i,t,e){let n=new al;const s=new ln,o=new ln,a=new Ri,r=new T0({depthPacking:l0}),l=new Ox,c={},u=e.maxTextureSize,f={[Ro]:Ys,[Ys]:Ro,[io]:io},g=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ln},radius:{value:4}},vertexShader:vy,fragmentShader:My}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const _=new li;_.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nn(_,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yp;let m=this.type;this.render=function(R,z,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Wa),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const Z=m!==jo&&this.type===jo,Q=m===jo&&this.type!==jo;for(let nt=0,j=R.length;nt<j;nt++){const lt=R[nt],X=lt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const N=X.getFrameExtents();if(s.multiply(N),o.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/N.x),s.x=o.x*N.x,X.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/N.y),s.y=o.y*N.y,X.mapSize.y=o.y)),X.map===null||Z===!0||Q===!0){const G=this.type!==jo?{minFilter:Rs,magFilter:Rs}:{};X.map!==null&&X.map.dispose(),X.map=new ga(s.x,s.y,G),X.map.texture.name=lt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const B=X.getViewportCount();for(let G=0;G<B;G++){const ot=X.getViewport(G);a.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),Y.viewport(a),X.updateMatrices(lt,G),n=X.getFrustum(),w(z,L,X.camera,lt,this.type)}X.isPointLightShadow!==!0&&this.type===jo&&A(X,L),X.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(b,S,U)};function A(R,z){const L=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ga(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(z,null,L,g,v,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value=R.mapSize,x.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(z,null,L,x,v,null)}function C(R,z,L,b){let S=null;const U=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)S=U;else if(S=L.isPointLight===!0?l:r,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const Y=S.uuid,Z=z.uuid;let Q=c[Y];Q===void 0&&(Q={},c[Y]=Q);let nt=Q[Z];nt===void 0&&(nt=S.clone(),Q[Z]=nt,z.addEventListener("dispose",P)),S=nt}if(S.visible=z.visible,S.wireframe=z.wireframe,b===jo?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:f[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Y=i.properties.get(S);Y.light=L}return S}function w(R,z,L,b,S){if(R.visible===!1)return;if(R.layers.test(z.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===jo)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const Z=t.update(R),Q=R.material;if(Array.isArray(Q)){const nt=Z.groups;for(let j=0,lt=nt.length;j<lt;j++){const X=nt[j],N=Q[X.materialIndex];if(N&&N.visible){const B=C(R,N,b,S);R.onBeforeShadow(i,R,z,L,Z,B,X),i.renderBufferDirect(L,null,Z,B,R,X),R.onAfterShadow(i,R,z,L,Z,B,X)}}}else if(Q.visible){const nt=C(R,Q,b,S);R.onBeforeShadow(i,R,z,L,Z,nt,null),i.renderBufferDirect(L,null,Z,nt,R,null),R.onAfterShadow(i,R,z,L,Z,nt,null)}}const Y=R.children;for(let Z=0,Q=Y.length;Z<Q;Z++)w(Y[Z],z,L,b,S)}function P(R){R.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],S=R.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const wy={[Mu]:yu,[wu]:Eu,[Su]:Tu,[rl]:bu,[yu]:Mu,[Eu]:wu,[Tu]:Su,[bu]:rl};function Sy(i,t){function e(){let q=!1;const Yt=new Ri;let vt=null;const Xt=new Ri(0,0,0,0);return{setMask:function(ae){vt!==ae&&!q&&(i.colorMask(ae,ae,ae,ae),vt=ae)},setLocked:function(ae){q=ae},setClear:function(ae,Jt,Ie,on,gn){gn===!0&&(ae*=on,Jt*=on,Ie*=on),Yt.set(ae,Jt,Ie,on),Xt.equals(Yt)===!1&&(i.clearColor(ae,Jt,Ie,on),Xt.copy(Yt))},reset:function(){q=!1,vt=null,Xt.set(-1,0,0,0)}}}function n(){let q=!1,Yt=!1,vt=null,Xt=null,ae=null;return{setReversed:function(Jt){if(Yt!==Jt){const Ie=t.get("EXT_clip_control");Yt?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);const on=ae;ae=null,this.setClear(on)}Yt=Jt},getReversed:function(){return Yt},setTest:function(Jt){Jt?_t(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Jt){vt!==Jt&&!q&&(i.depthMask(Jt),vt=Jt)},setFunc:function(Jt){if(Yt&&(Jt=wy[Jt]),Xt!==Jt){switch(Jt){case Mu:i.depthFunc(i.NEVER);break;case yu:i.depthFunc(i.ALWAYS);break;case wu:i.depthFunc(i.LESS);break;case rl:i.depthFunc(i.LEQUAL);break;case Su:i.depthFunc(i.EQUAL);break;case bu:i.depthFunc(i.GEQUAL);break;case Eu:i.depthFunc(i.GREATER);break;case Tu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Jt}},setLocked:function(Jt){q=Jt},setClear:function(Jt){ae!==Jt&&(Yt&&(Jt=1-Jt),i.clearDepth(Jt),ae=Jt)},reset:function(){q=!1,vt=null,Xt=null,ae=null,Yt=!1}}}function s(){let q=!1,Yt=null,vt=null,Xt=null,ae=null,Jt=null,Ie=null,on=null,gn=null;return{setTest:function(We){q||(We?_t(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(We){Yt!==We&&!q&&(i.stencilMask(We),Yt=We)},setFunc:function(We,ke,Se){(vt!==We||Xt!==ke||ae!==Se)&&(i.stencilFunc(We,ke,Se),vt=We,Xt=ke,ae=Se)},setOp:function(We,ke,Se){(Jt!==We||Ie!==ke||on!==Se)&&(i.stencilOp(We,ke,Se),Jt=We,Ie=ke,on=Se)},setLocked:function(We){q=We},setClear:function(We){gn!==We&&(i.clearStencil(We),gn=We)},reset:function(){q=!1,Yt=null,vt=null,Xt=null,ae=null,Jt=null,Ie=null,on=null,gn=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,c=new WeakMap;let u={},f={},g=new WeakMap,x=[],_=null,v=!1,d=null,m=null,A=null,C=null,w=null,P=null,R=null,z=new Ut(0,0,0),L=0,b=!1,S=null,U=null,Y=null,Z=null,Q=null;const nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,lt=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=lt>=1):X.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=lt>=2);let N=null,B={};const G=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),st=new Ri().fromArray(G),K=new Ri().fromArray(ot);function W(q,Yt,vt,Xt){const ae=new Uint8Array(4),Jt=i.createTexture();i.bindTexture(q,Jt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<vt;Ie++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Yt,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(Yt+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Jt}const rt={};rt[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),_t(i.DEPTH_TEST),a.setFunc(rl),yt(!1),Et(Md),_t(i.CULL_FACE),E(Wa);function _t(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function dt(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function bt(q,Yt){return f[q]!==Yt?(i.bindFramebuffer(q,Yt),f[q]=Yt,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Yt),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Yt),!0):!1}function ht(q,Yt){let vt=x,Xt=!1;if(q){vt=g.get(Yt),vt===void 0&&(vt=[],g.set(Yt,vt));const ae=q.textures;if(vt.length!==ae.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Jt=0,Ie=ae.length;Jt<Ie;Jt++)vt[Jt]=i.COLOR_ATTACHMENT0+Jt;vt.length=ae.length,Xt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(vt)}function tt(q){return _!==q?(i.useProgram(q),_=q,!0):!1}const te={[ha]:i.FUNC_ADD,[hg]:i.FUNC_SUBTRACT,[ug]:i.FUNC_REVERSE_SUBTRACT};te[fg]=i.MIN,te[dg]=i.MAX;const V={[pg]:i.ZERO,[jp]:i.ONE,[mg]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[yg]:i.SRC_ALPHA_SATURATE,[vg]:i.DST_COLOR,[xg]:i.DST_ALPHA,[gg]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Mg]:i.ONE_MINUS_DST_COLOR,[_g]:i.ONE_MINUS_DST_ALPHA,[wg]:i.CONSTANT_COLOR,[Sg]:i.ONE_MINUS_CONSTANT_COLOR,[bg]:i.CONSTANT_ALPHA,[Eg]:i.ONE_MINUS_CONSTANT_ALPHA};function E(q,Yt,vt,Xt,ae,Jt,Ie,on,gn,We){if(q===Wa){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(_t(i.BLEND),v=!0),q!==Zp){if(q!==d||We!==b){if((m!==ha||w!==ha)&&(i.blendEquation(i.FUNC_ADD),m=ha,w=ha),We)switch(q){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.ONE,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}A=null,C=null,P=null,R=null,z.set(0,0,0),L=0,d=q,b=We}return}ae=ae||Yt,Jt=Jt||vt,Ie=Ie||Xt,(Yt!==m||ae!==w)&&(i.blendEquationSeparate(te[Yt],te[ae]),m=Yt,w=ae),(vt!==A||Xt!==C||Jt!==P||Ie!==R)&&(i.blendFuncSeparate(V[vt],V[Xt],V[Jt],V[Ie]),A=vt,C=Xt,P=Jt,R=Ie),(on.equals(z)===!1||gn!==L)&&(i.blendColor(on.r,on.g,on.b,gn),z.copy(on),L=gn),d=q,b=!1}function Mt(q,Yt){q.side===io?dt(i.CULL_FACE):_t(i.CULL_FACE);let vt=q.side===Ys;Yt&&(vt=!vt),yt(vt),q.blending===pr&&q.transparent===!1?E(Wa):E(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),o.setMask(q.colorWrite);const Xt=q.stencilWrite;r.setTest(Xt),Xt&&(r.setMask(q.stencilWriteMask),r.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),r.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),qt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(q){S!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),S=q)}function Et(q){q!==rg?(_t(i.CULL_FACE),q!==U&&(q===Md?i.cullFace(i.BACK):q===lg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),U=q}function Ft(q){q!==Y&&(j&&i.lineWidth(q),Y=q)}function qt(q,Yt,vt){q?(_t(i.POLYGON_OFFSET_FILL),(Z!==Yt||Q!==vt)&&(i.polygonOffset(Yt,vt),Z=Yt,Q=vt)):dt(i.POLYGON_OFFSET_FILL)}function Gt(q){q?_t(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function I(q){q===void 0&&(q=i.TEXTURE0+nt-1),N!==q&&(i.activeTexture(q),N=q)}function T(q,Yt,vt){vt===void 0&&(N===null?vt=i.TEXTURE0+nt-1:vt=N);let Xt=B[vt];Xt===void 0&&(Xt={type:void 0,texture:void 0},B[vt]=Xt),(Xt.type!==q||Xt.texture!==Yt)&&(N!==vt&&(i.activeTexture(vt),N=vt),i.bindTexture(q,Yt||rt[q]),Xt.type=q,Xt.texture=Yt)}function H(){const q=B[N];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function O(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function D(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Re(q){st.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),st.copy(q))}function ce(q){K.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function ie(q,Yt){let vt=c.get(Yt);vt===void 0&&(vt=new WeakMap,c.set(Yt,vt));let Xt=vt.get(q);Xt===void 0&&(Xt=i.getUniformBlockIndex(Yt,q.name),vt.set(q,Xt))}function fe(q,Yt){const Xt=c.get(Yt).get(q);l.get(Yt)!==Xt&&(i.uniformBlockBinding(Yt,Xt,q.__bindingPointIndex),l.set(Yt,Xt))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},N=null,B={},f={},g=new WeakMap,x=[],_=null,v=!1,d=null,m=null,A=null,C=null,w=null,P=null,R=null,z=new Ut(0,0,0),L=0,b=!1,S=null,U=null,Y=null,Z=null,Q=null,st.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:_t,disable:dt,bindFramebuffer:bt,drawBuffers:ht,useProgram:tt,setBlending:E,setMaterial:Mt,setFlipSided:yt,setCullFace:Et,setLineWidth:Ft,setPolygonOffset:qt,setScissorTest:Gt,activeTexture:I,bindTexture:T,unbindTexture:H,compressedTexImage2D:O,compressedTexImage3D:at,texImage2D:oe,texImage3D:Me,updateUBOMapping:ie,uniformBlockBinding:fe,texStorage2D:Ht,texStorage3D:wt,texSubImage2D:D,texSubImage3D:it,compressedTexSubImage2D:mt,compressedTexSubImage3D:pt,scissor:Re,viewport:ce,reset:Ee}}function by(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ln,u=new WeakMap;let f;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,T){return x?new OffscreenCanvas(I,T):Hl("canvas")}function v(I,T,H){let O=1;const at=Gt(I);if((at.width>H||at.height>H)&&(O=H/Math.max(at.width,at.height)),O<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const D=Math.floor(O*at.width),it=Math.floor(O*at.height);f===void 0&&(f=_(D,it));const mt=T?_(D,it):f;return mt.width=D,mt.height=it,mt.getContext("2d").drawImage(I,0,0,D,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+D+"x"+it+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function d(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,T,H,O,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let D=T;if(T===i.RED&&(H===i.FLOAT&&(D=i.R32F),H===i.HALF_FLOAT&&(D=i.R16F),H===i.UNSIGNED_BYTE&&(D=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.R8UI),H===i.UNSIGNED_SHORT&&(D=i.R16UI),H===i.UNSIGNED_INT&&(D=i.R32UI),H===i.BYTE&&(D=i.R8I),H===i.SHORT&&(D=i.R16I),H===i.INT&&(D=i.R32I)),T===i.RG&&(H===i.FLOAT&&(D=i.RG32F),H===i.HALF_FLOAT&&(D=i.RG16F),H===i.UNSIGNED_BYTE&&(D=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.RG8UI),H===i.UNSIGNED_SHORT&&(D=i.RG16UI),H===i.UNSIGNED_INT&&(D=i.RG32UI),H===i.BYTE&&(D=i.RG8I),H===i.SHORT&&(D=i.RG16I),H===i.INT&&(D=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.RGB8UI),H===i.UNSIGNED_SHORT&&(D=i.RGB16UI),H===i.UNSIGNED_INT&&(D=i.RGB32UI),H===i.BYTE&&(D=i.RGB8I),H===i.SHORT&&(D=i.RGB16I),H===i.INT&&(D=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),H===i.UNSIGNED_INT&&(D=i.RGBA32UI),H===i.BYTE&&(D=i.RGBA8I),H===i.SHORT&&(D=i.RGBA16I),H===i.INT&&(D=i.RGBA32I)),T===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),T===i.RGBA){const it=at?Qc:vi.getTransfer(O);H===i.FLOAT&&(D=i.RGBA32F),H===i.HALF_FLOAT&&(D=i.RGBA16F),H===i.UNSIGNED_BYTE&&(D=it===Ii?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function w(I,T){let H;return I?T===null||T===qa||T===hl?H=i.DEPTH24_STENCIL8:T===Qo?H=i.DEPTH32F_STENCIL8:T===Vl&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qa||T===hl?H=i.DEPTH_COMPONENT24:T===Qo?H=i.DEPTH_COMPONENT32F:T===Vl&&(H=i.DEPTH_COMPONENT16),H}function P(I,T){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rs&&I.minFilter!==ds?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){const T=I.target;T.removeEventListener("dispose",R),L(T),T.isVideoTexture&&u.delete(T)}function z(I){const T=I.target;T.removeEventListener("dispose",z),S(T)}function L(I){const T=n.get(I);if(T.__webglInit===void 0)return;const H=I.source,O=g.get(H);if(O){const at=O[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(I),Object.keys(O).length===0&&g.delete(H)}n.remove(I)}function b(I){const T=n.get(I);i.deleteTexture(T.__webglTexture);const H=I.source,O=g.get(H);delete O[T.__cacheKey],a.memory.textures--}function S(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(T.__webglFramebuffer[O]))for(let at=0;at<T.__webglFramebuffer[O].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[O][at]);else i.deleteFramebuffer(T.__webglFramebuffer[O]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[O])}else{if(Array.isArray(T.__webglFramebuffer))for(let O=0;O<T.__webglFramebuffer.length;O++)i.deleteFramebuffer(T.__webglFramebuffer[O]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let O=0;O<T.__webglColorRenderbuffer.length;O++)T.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[O]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=I.textures;for(let O=0,at=H.length;O<at;O++){const D=n.get(H[O]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(H[O])}n.remove(I)}let U=0;function Y(){U=0}function Z(){const I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function Q(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function nt(I,T){const H=n.get(I);if(I.isVideoTexture&&Ft(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){const O=I.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,I,T);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function j(I,T){const H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function lt(I,T){const H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function X(I,T){const H=n.get(I);if(I.version>0&&H.__version!==I.version){W(H,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}const N={[fa]:i.REPEAT,[Cs]:i.CLAMP_TO_EDGE,[Pu]:i.MIRRORED_REPEAT},B={[Rs]:i.NEAREST,[Ug]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[ds]:i.LINEAR,[Ah]:i.LINEAR_MIPMAP_NEAREST,[Ga]:i.LINEAR_MIPMAP_LINEAR},G={[Ng]:i.NEVER,[Gg]:i.ALWAYS,[Fg]:i.LESS,[u0]:i.LEQUAL,[Bg]:i.EQUAL,[Vg]:i.GEQUAL,[Og]:i.GREATER,[kg]:i.NOTEQUAL};function ot(I,T){if(T.type===Qo&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ds||T.magFilter===Ah||T.magFilter===ac||T.magFilter===Ga||T.minFilter===ds||T.minFilter===Ah||T.minFilter===ac||T.minFilter===Ga)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,N[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,B[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rs||T.minFilter!==ac&&T.minFilter!==Ga||T.type===Qo&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function st(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));const O=T.source;let at=g.get(O);at===void 0&&(at={},g.set(O,at));const D=Q(T);if(D!==I.__cacheKey){at[D]===void 0&&(at[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),at[D].usedTimes++;const it=at[I.__cacheKey];it!==void 0&&(at[I.__cacheKey].usedTimes--,it.usedTimes===0&&b(T)),I.__cacheKey=D,I.__webglTexture=at[D].texture}return H}function K(I,T,H){let O=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=i.TEXTURE_3D);const at=st(I,T),D=T.source;e.bindTexture(O,I.__webglTexture,i.TEXTURE0+H);const it=n.get(D);if(D.version!==it.__version||at===!0){e.activeTexture(i.TEXTURE0+H);const mt=vi.getPrimaries(vi.workingColorSpace),pt=T.colorSpace===go?null:vi.getPrimaries(T.colorSpace),Ht=T.colorSpace===go||mt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let wt=v(T.image,!1,s.maxTextureSize);wt=qt(T,wt);const oe=o.convert(T.format,T.colorSpace),Me=o.convert(T.type);let Re=C(T.internalFormat,oe,Me,T.colorSpace,T.isVideoTexture);ot(O,T);let ce;const ie=T.mipmaps,fe=T.isVideoTexture!==!0,Ee=it.__version===void 0||at===!0,q=D.dataReady,Yt=P(T,wt);if(T.isDepthTexture)Re=w(T.format===ul,T.type),Ee&&(fe?e.texStorage2D(i.TEXTURE_2D,1,Re,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Re,wt.width,wt.height,0,oe,Me,null));else if(T.isDataTexture)if(ie.length>0){fe&&Ee&&e.texStorage2D(i.TEXTURE_2D,Yt,Re,ie[0].width,ie[0].height);for(let vt=0,Xt=ie.length;vt<Xt;vt++)ce=ie[vt],fe?q&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ce.width,ce.height,oe,Me,ce.data):e.texImage2D(i.TEXTURE_2D,vt,Re,ce.width,ce.height,0,oe,Me,ce.data);T.generateMipmaps=!1}else fe?(Ee&&e.texStorage2D(i.TEXTURE_2D,Yt,Re,wt.width,wt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,oe,Me,wt.data)):e.texImage2D(i.TEXTURE_2D,0,Re,wt.width,wt.height,0,oe,Me,wt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,Re,ie[0].width,ie[0].height,wt.depth);for(let vt=0,Xt=ie.length;vt<Xt;vt++)if(ce=ie[vt],T.format!==xo)if(oe!==null)if(fe){if(q)if(T.layerUpdates.size>0){const ae=np(ce.width,ce.height,T.format,T.type);for(const Jt of T.layerUpdates){const Ie=ce.data.subarray(Jt*ae/ce.data.BYTES_PER_ELEMENT,(Jt+1)*ae/ce.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Jt,ce.width,ce.height,1,oe,Ie)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ce.width,ce.height,wt.depth,oe,ce.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Re,ce.width,ce.height,wt.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ce.width,ce.height,wt.depth,oe,Me,ce.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Re,ce.width,ce.height,wt.depth,0,oe,Me,ce.data)}else{fe&&Ee&&e.texStorage2D(i.TEXTURE_2D,Yt,Re,ie[0].width,ie[0].height);for(let vt=0,Xt=ie.length;vt<Xt;vt++)ce=ie[vt],T.format!==xo?oe!==null?fe?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,ce.width,ce.height,oe,ce.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Re,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?q&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ce.width,ce.height,oe,Me,ce.data):e.texImage2D(i.TEXTURE_2D,vt,Re,ce.width,ce.height,0,oe,Me,ce.data)}else if(T.isDataArrayTexture)if(fe){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,Re,wt.width,wt.height,wt.depth),q)if(T.layerUpdates.size>0){const vt=np(wt.width,wt.height,T.format,T.type);for(const Xt of T.layerUpdates){const ae=wt.data.subarray(Xt*vt/wt.data.BYTES_PER_ELEMENT,(Xt+1)*vt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,wt.width,wt.height,1,oe,Me,ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,oe,Me,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,wt.width,wt.height,wt.depth,0,oe,Me,wt.data);else if(T.isData3DTexture)fe?(Ee&&e.texStorage3D(i.TEXTURE_3D,Yt,Re,wt.width,wt.height,wt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,oe,Me,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Re,wt.width,wt.height,wt.depth,0,oe,Me,wt.data);else if(T.isFramebufferTexture){if(Ee)if(fe)e.texStorage2D(i.TEXTURE_2D,Yt,Re,wt.width,wt.height);else{let vt=wt.width,Xt=wt.height;for(let ae=0;ae<Yt;ae++)e.texImage2D(i.TEXTURE_2D,ae,Re,vt,Xt,0,oe,Me,null),vt>>=1,Xt>>=1}}else if(ie.length>0){if(fe&&Ee){const vt=Gt(ie[0]);e.texStorage2D(i.TEXTURE_2D,Yt,Re,vt.width,vt.height)}for(let vt=0,Xt=ie.length;vt<Xt;vt++)ce=ie[vt],fe?q&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,oe,Me,ce):e.texImage2D(i.TEXTURE_2D,vt,Re,oe,Me,ce);T.generateMipmaps=!1}else if(fe){if(Ee){const vt=Gt(wt);e.texStorage2D(i.TEXTURE_2D,Yt,Re,vt.width,vt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Me,wt)}else e.texImage2D(i.TEXTURE_2D,0,Re,oe,Me,wt);d(T)&&m(O),it.__version=D.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function W(I,T,H){if(T.image.length!==6)return;const O=st(I,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);const D=n.get(at);if(at.version!==D.__version||O===!0){e.activeTexture(i.TEXTURE0+H);const it=vi.getPrimaries(vi.workingColorSpace),mt=T.colorSpace===go?null:vi.getPrimaries(T.colorSpace),pt=T.colorSpace===go||it===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Ht=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let Xt=0;Xt<6;Xt++)!Ht&&!wt?oe[Xt]=v(T.image[Xt],!0,s.maxCubemapSize):oe[Xt]=wt?T.image[Xt].image:T.image[Xt],oe[Xt]=qt(T,oe[Xt]);const Me=oe[0],Re=o.convert(T.format,T.colorSpace),ce=o.convert(T.type),ie=C(T.internalFormat,Re,ce,T.colorSpace),fe=T.isVideoTexture!==!0,Ee=D.__version===void 0||O===!0,q=at.dataReady;let Yt=P(T,Me);ot(i.TEXTURE_CUBE_MAP,T);let vt;if(Ht){fe&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,ie,Me.width,Me.height);for(let Xt=0;Xt<6;Xt++){vt=oe[Xt].mipmaps;for(let ae=0;ae<vt.length;ae++){const Jt=vt[ae];T.format!==xo?Re!==null?fe?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,0,0,Jt.width,Jt.height,Re,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,ie,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,0,0,Jt.width,Jt.height,Re,ce,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,ie,Jt.width,Jt.height,0,Re,ce,Jt.data)}}}else{if(vt=T.mipmaps,fe&&Ee){vt.length>0&&Yt++;const Xt=Gt(oe[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,ie,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(wt){fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,oe[Xt].width,oe[Xt].height,Re,ce,oe[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,ie,oe[Xt].width,oe[Xt].height,0,Re,ce,oe[Xt].data);for(let ae=0;ae<vt.length;ae++){const Ie=vt[ae].image[Xt].image;fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,0,0,Ie.width,Ie.height,Re,ce,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,ie,Ie.width,Ie.height,0,Re,ce,Ie.data)}}else{fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Re,ce,oe[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,ie,Re,ce,oe[Xt]);for(let ae=0;ae<vt.length;ae++){const Jt=vt[ae];fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,0,0,Re,ce,Jt.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,ie,Re,ce,Jt.image[Xt])}}}d(T)&&m(i.TEXTURE_CUBE_MAP),D.__version=at.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function rt(I,T,H,O,at,D){const it=o.convert(H.format,H.colorSpace),mt=o.convert(H.type),pt=C(H.internalFormat,it,mt,H.colorSpace),Ht=n.get(T),wt=n.get(H);if(wt.__renderTarget=T,!Ht.__hasExternalTextures){const oe=Math.max(1,T.width>>D),Me=Math.max(1,T.height>>D);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,D,pt,oe,Me,T.depth,0,it,mt,null):e.texImage2D(at,D,pt,oe,Me,0,it,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,at,wt.__webglTexture,0,yt(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,at,wt.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){const O=T.depthTexture,at=O&&O.isDepthTexture?O.type:null,D=w(T.stencilBuffer,at),it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=yt(T);Et(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,D,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,D,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,D,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,I)}else{const O=T.textures;for(let at=0;at<O.length;at++){const D=O[at],it=o.convert(D.format,D.colorSpace),mt=o.convert(D.type),pt=C(D.internalFormat,it,mt,D.colorSpace),Ht=yt(T);H&&Et(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,pt,T.width,T.height):Et(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(T.depthTexture);O.__renderTarget=T,(!O.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),nt(T.depthTexture,0);const at=O.__webglTexture,D=yt(T);if(T.depthTexture.format===mr)Et(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(T.depthTexture.format===ul)Et(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function bt(I){const T=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const O=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){const at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",at)};O.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=O}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");dt(T.__webglFramebuffer,I)}else if(H){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=i.createRenderbuffer(),_t(T.__webglDepthbuffer[O],I,!1);else{const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,D)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),_t(T.__webglDepthbuffer,I,!1);else{const O=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,T,H){const O=n.get(I);T!==void 0&&rt(O.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&bt(I)}function tt(I){const T=I.texture,H=n.get(I),O=n.get(T);I.addEventListener("dispose",z);const at=I.textures,D=I.isWebGLCubeRenderTarget===!0,it=at.length>1;if(it||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=T.version,a.memory.textures++),D){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)H.__webglFramebuffer[mt][pt]=i.createFramebuffer()}else H.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)H.__webglFramebuffer[mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(it)for(let mt=0,pt=at.length;mt<pt;mt++){const Ht=n.get(at[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Et(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<at.length;mt++){const pt=at[mt];H.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const Ht=o.convert(pt.format,pt.colorSpace),wt=o.convert(pt.type),oe=C(pt.internalFormat,Ht,wt,pt.colorSpace,I.isXRRenderTarget===!0),Me=yt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,oe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)rt(H.__webglFramebuffer[mt][pt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,pt);else rt(H.__webglFramebuffer[mt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);d(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let mt=0,pt=at.length;mt<pt;mt++){const Ht=at[mt],wt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),ot(i.TEXTURE_2D,Ht),rt(H.__webglFramebuffer,I,Ht,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),d(Ht)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,O.__webglTexture),ot(mt,T),T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)rt(H.__webglFramebuffer[pt],I,T,i.COLOR_ATTACHMENT0,mt,pt);else rt(H.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,mt,0);d(T)&&m(mt),e.unbindTexture()}I.depthBuffer&&bt(I)}function te(I){const T=I.textures;for(let H=0,O=T.length;H<O;H++){const at=T[H];if(d(at)){const D=A(I),it=n.get(at).__webglTexture;e.bindTexture(D,it),m(D),e.unbindTexture()}}}const V=[],E=[];function Mt(I){if(I.samples>0){if(Et(I)===!1){const T=I.textures,H=I.width,O=I.height;let at=i.COLOR_BUFFER_BIT;const D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(I),mt=T.length>1;if(mt)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);const Ht=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,H,O,0,0,H,O,at,i.NEAREST),l===!0&&(V.length=0,E.length=0,V.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(V.push(D),E.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);const Ht=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function yt(I){return Math.min(s.maxSamples,I.samples)}function Et(I){const T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(I){const T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function qt(I,T){const H=I.colorSpace,O=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ya&&H!==go&&(vi.getTransfer(H)===Ii?(O!==xo||at!==Ho)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.setTexture2D=nt,this.setTexture2DArray=j,this.setTexture3D=lt,this.setTextureCube=X,this.rebindTextures=ht,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Et}function Ey(i,t){function e(n,s=go){let o;const a=vi.getTransfer(s);if(n===Ho)return i.UNSIGNED_BYTE;if(n===xf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_f)return i.UNSIGNED_SHORT_5_5_5_1;if(n===e0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jp)return i.BYTE;if(n===t0)return i.SHORT;if(n===Vl)return i.UNSIGNED_SHORT;if(n===gf)return i.INT;if(n===qa)return i.UNSIGNED_INT;if(n===Qo)return i.FLOAT;if(n===dl)return i.HALF_FLOAT;if(n===n0)return i.ALPHA;if(n===i0)return i.RGB;if(n===xo)return i.RGBA;if(n===s0)return i.LUMINANCE;if(n===o0)return i.LUMINANCE_ALPHA;if(n===mr)return i.DEPTH_COMPONENT;if(n===ul)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===vf)return i.RED_INTEGER;if(n===a0)return i.RG;if(n===Mf)return i.RG_INTEGER;if(n===yf)return i.RGBA_INTEGER;if(n===Wc||n===Xc||n===qc||n===Yc)if(a===Ii)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Wc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Wc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ru||n===Lu||n===Iu||n===Du)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ru)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Iu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Du)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uu||n===zu||n===Nu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Uu||n===zu)return a===Ii?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Nu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fu||n===Bu||n===Ou||n===ku||n===Vu||n===Gu||n===Hu||n===Wu||n===Xu||n===qu||n===Yu||n===Zu||n===ju||n===Ku)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Fu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ou)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ku)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zu)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ju)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ku)return a===Ii?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===$u||n===Qu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Zc)return a===Ii?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$u)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===r0||n===Ju||n===tf||n===ef)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Zc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ju)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ef)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Cy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ls,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ps({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new Xl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Py extends gr{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,u=null,f=null,g=null,x=null,_=null;const v=new Cy,d=e.getContextAttributes();let m=null,A=null;const C=[],w=[],P=new ln;let R=null;const z=new mo;z.viewport=new Ri;const L=new mo;L.viewport=new Ri;const b=[z,L],S=new jx;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let W=C[K];return W===void 0&&(W=new Yh,C[K]=W),W.getTargetRaySpace()},this.getControllerGrip=function(K){let W=C[K];return W===void 0&&(W=new Yh,C[K]=W),W.getGripSpace()},this.getHand=function(K){let W=C[K];return W===void 0&&(W=new Yh,C[K]=W),W.getHandSpace()};function Z(K){const W=w.indexOf(K.inputSource);if(W===-1)return;const rt=C[W];rt!==void 0&&(rt.update(K.inputSource,K.frame,c||a),rt.dispatchEvent({type:K.type,data:K.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",nt);for(let K=0;K<C.length;K++){const W=w[K];W!==null&&(w[K]=null,C[K].disconnect(W))}U=null,Y=null,v.reset(),t.setRenderTarget(m),x=null,g=null,f=null,s=null,A=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",nt),d.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,_t=null,dt=null;d.depth&&(dt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=d.stencil?ul:mr,_t=d.stencil?hl:qa);const bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(bt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new ga(g.textureWidth,g.textureHeight,{format:xo,type:Ho,depthTexture:new Tf(g.textureWidth,g.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const rt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new ga(x.framebufferWidth,x.framebufferHeight,{format:xo,type:Ho,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function nt(K){for(let W=0;W<K.removed.length;W++){const rt=K.removed[W],_t=w.indexOf(rt);_t>=0&&(w[_t]=null,C[_t].disconnect(rt))}for(let W=0;W<K.added.length;W++){const rt=K.added[W];let _t=w.indexOf(rt);if(_t===-1){for(let bt=0;bt<C.length;bt++)if(bt>=w.length){w.push(rt),_t=bt;break}else if(w[bt]===null){w[bt]=rt,_t=bt;break}if(_t===-1)break}const dt=C[_t];dt&&dt.connect(rt)}}const j=new y,lt=new y;function X(K,W,rt){j.setFromMatrixPosition(W.matrixWorld),lt.setFromMatrixPosition(rt.matrixWorld);const _t=j.distanceTo(lt),dt=W.projectionMatrix.elements,bt=rt.projectionMatrix.elements,ht=dt[14]/(dt[10]-1),tt=dt[14]/(dt[10]+1),te=(dt[9]+1)/dt[5],V=(dt[9]-1)/dt[5],E=(dt[8]-1)/dt[0],Mt=(bt[8]+1)/bt[0],yt=ht*E,Et=ht*Mt,Ft=_t/(-E+Mt),qt=Ft*-E;if(W.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qt),K.translateZ(Ft),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),dt[10]===-1)K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Gt=ht+Ft,I=tt+Ft,T=yt-qt,H=Et+(_t-qt),O=te*tt/I*Gt,at=V*tt/I*Gt;K.projectionMatrix.makePerspective(T,H,O,at,Gt,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function N(K,W){W===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(W.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let W=K.near,rt=K.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(rt=v.depthFar)),S.near=L.near=z.near=W,S.far=L.far=z.far=rt,(U!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,Y=S.far),z.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,S.layers.mask=z.layers.mask|L.layers.mask;const _t=K.parent,dt=S.cameras;N(S,_t);for(let bt=0;bt<dt.length;bt++)N(dt[bt],_t);dt.length===2?X(S,z,L):S.projectionMatrix.copy(z.projectionMatrix),B(K,S,_t)};function B(K,W,rt){rt===null?K.matrix.copy(W.matrixWorld):(K.matrix.copy(rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(W.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(g===null&&x===null))return l},this.setFoveation=function(K){l=K,g!==null&&(g.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let G=null;function ot(K,W){if(u=W.getViewerPose(c||a),_=W,u!==null){const rt=u.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let _t=!1;rt.length!==S.cameras.length&&(S.cameras.length=0,_t=!0);for(let ht=0;ht<rt.length;ht++){const tt=rt[ht];let te=null;if(x!==null)te=x.getViewport(tt);else{const E=f.getViewSubImage(g,tt);te=E.viewport,ht===0&&(t.setRenderTargetTextures(A,E.colorTexture,g.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(A))}let V=b[ht];V===void 0&&(V=new mo,V.layers.enable(ht),V.viewport=new Ri,b[ht]=V),V.matrix.fromArray(tt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(tt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(te.x,te.y,te.width,te.height),ht===0&&(S.matrix.copy(V.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),_t===!0&&S.cameras.push(V)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const ht=f.getDepthInformation(rt[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let rt=0;rt<C.length;rt++){const _t=w[rt],dt=C[rt];_t!==null&&dt!==void 0&&dt.update(_t,W,c||a)}G&&G(K,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),_=null}const st=new C0;st.setAnimationLoop(ot),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}}const ir=new Os,Ry=new Ln;function Ly(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,x0(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,A,C,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(d,m):m.isMeshToonMaterial?(o(d,m),f(d,m)):m.isMeshPhongMaterial?(o(d,m),u(d,m)):m.isMeshStandardMaterial?(o(d,m),g(d,m),m.isMeshPhysicalMaterial&&x(d,m,w)):m.isMeshMatcapMaterial?(o(d,m),_(d,m)):m.isMeshDepthMaterial?o(d,m):m.isMeshDistanceMaterial?(o(d,m),v(d,m)):m.isMeshNormalMaterial?o(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&r(d,m)):m.isPointsMaterial?l(d,m,A,C):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ys&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ys&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const A=t.get(m),C=A.envMap,w=A.envMapRotation;C&&(d.envMap.value=C,ir.copy(w),ir.x*=-1,ir.y*=-1,ir.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),d.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(ir)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function r(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,A,C){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*A,d.scale.value=C*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function g(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function x(d,m,A){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ys&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){const A=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,C){const w=C.program;n.uniformBlockBinding(A,w)}function c(A,C){let w=s[A.id];w===void 0&&(_(A),w=u(A),s[A.id]=w,A.addEventListener("dispose",d));const P=C.program;n.updateUBOMapping(A,P);const R=t.render.frame;o[A.id]!==R&&(g(A),o[A.id]=R)}function u(A){const C=f();A.__bindingPointIndex=C;const w=i.createBuffer(),P=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,w),w}function f(){for(let A=0;A<r;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const C=s[A.id],w=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let R=0,z=w.length;R<z;R++){const L=Array.isArray(w[R])?w[R]:[w[R]];for(let b=0,S=L.length;b<S;b++){const U=L[b];if(x(U,R,b,P)===!0){const Y=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value];let Q=0;for(let nt=0;nt<Z.length;nt++){const j=Z[nt],lt=v(j);typeof j=="number"||typeof j=="boolean"?(U.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,Y+Q,U.__data)):j.isMatrix3?(U.__data[0]=j.elements[0],U.__data[1]=j.elements[1],U.__data[2]=j.elements[2],U.__data[3]=0,U.__data[4]=j.elements[3],U.__data[5]=j.elements[4],U.__data[6]=j.elements[5],U.__data[7]=0,U.__data[8]=j.elements[6],U.__data[9]=j.elements[7],U.__data[10]=j.elements[8],U.__data[11]=0):(j.toArray(U.__data,Q),Q+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(A,C,w,P){const R=A.value,z=C+"_"+w;if(P[z]===void 0)return typeof R=="number"||typeof R=="boolean"?P[z]=R:P[z]=R.clone(),!0;{const L=P[z];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return P[z]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function _(A){const C=A.uniforms;let w=0;const P=16;for(let z=0,L=C.length;z<L;z++){const b=Array.isArray(C[z])?C[z]:[C[z]];for(let S=0,U=b.length;S<U;S++){const Y=b[S],Z=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,nt=Z.length;Q<nt;Q++){const j=Z[Q],lt=v(j),X=w%P,N=X%lt.boundary,B=X+N;w+=N,B!==0&&P-B<lt.storage&&(w+=P-B),Y.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=lt.storage}}}const R=w%P;return R>0&&(w+=P-R),A.__size=w,A.__cache={},this}function v(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function d(A){const C=A.target;C.removeEventListener("dispose",d);const w=a.indexOf(C.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function m(){for(const A in s)i.deleteBuffer(s[A]);a=[],s={},o={}}return{bind:l,update:c,dispose:m}}class Dy{constructor(t={}){const{canvas:e=ox(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const _=new Uint32Array(4),v=new Int32Array(4);let d=null,m=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ps,this.toneMapping=Xa,this.toneMappingExposure=1;const w=this;let P=!1,R=0,z=0,L=null,b=-1,S=null;const U=new Ri,Y=new Ri;let Z=null;const Q=new Ut(0);let nt=0,j=e.width,lt=e.height,X=1,N=null,B=null;const G=new Ri(0,0,j,lt),ot=new Ri(0,0,j,lt);let st=!1;const K=new al;let W=!1,rt=!1;this.transmissionResolutionScale=1;const _t=new Ln,dt=new Ln,bt=new y,ht=new Ri,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function V(){return L===null?X:1}let E=n;function Mt(F,ft){return e.getContext(F,ft)}try{const F={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mf}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Jt,!1),E===null){const ft="webgl2";if(E=Mt(ft,F),E===null)throw Mt(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let yt,Et,Ft,qt,Gt,I,T,H,O,at,D,it,mt,pt,Ht,wt,oe,Me,Re,ce,ie,fe,Ee,q;function Yt(){yt=new H1(E),yt.init(),fe=new Ey(E,yt),Et=new N1(E,yt,t,fe),Ft=new Sy(E,yt),Et.reverseDepthBuffer&&g&&Ft.buffers.depth.setReversed(!0),qt=new q1(E),Gt=new hy,I=new by(E,yt,Ft,Gt,Et,fe,qt),T=new B1(w),H=new G1(w),O=new Qx(E),Ee=new U1(E,O),at=new W1(E,O,qt,Ee),D=new Z1(E,at,O,qt),Re=new Y1(E,Et,I),wt=new F1(Gt),it=new cy(w,T,H,yt,Et,Ee,wt),mt=new Ly(w,Gt),pt=new fy,Ht=new _y(yt),Me=new D1(w,T,H,Ft,D,x,l),oe=new yy(w,D,Et),q=new Iy(E,qt,Et,Ft),ce=new z1(E,yt,qt),ie=new X1(E,yt,qt),qt.programs=it.programs,w.capabilities=Et,w.extensions=yt,w.properties=Gt,w.renderLists=pt,w.shadowMap=oe,w.state=Ft,w.info=qt}Yt();const vt=new Py(w,E);this.xr=vt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const F=yt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=yt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(F){F!==void 0&&(X=F,this.setSize(j,lt,!1))},this.getSize=function(F){return F.set(j,lt)},this.setSize=function(F,ft,Lt=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=F,lt=ft,e.width=Math.floor(F*X),e.height=Math.floor(ft*X),Lt===!0&&(e.style.width=F+"px",e.style.height=ft+"px"),this.setViewport(0,0,F,ft)},this.getDrawingBufferSize=function(F){return F.set(j*X,lt*X).floor()},this.setDrawingBufferSize=function(F,ft,Lt){j=F,lt=ft,X=Lt,e.width=Math.floor(F*Lt),e.height=Math.floor(ft*Lt),this.setViewport(0,0,F,ft)},this.getCurrentViewport=function(F){return F.copy(U)},this.getViewport=function(F){return F.copy(G)},this.setViewport=function(F,ft,Lt,kt){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,ft,Lt,kt),Ft.viewport(U.copy(G).multiplyScalar(X).round())},this.getScissor=function(F){return F.copy(ot)},this.setScissor=function(F,ft,Lt,kt){F.isVector4?ot.set(F.x,F.y,F.z,F.w):ot.set(F,ft,Lt,kt),Ft.scissor(Y.copy(ot).multiplyScalar(X).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(F){Ft.setScissorTest(st=F)},this.setOpaqueSort=function(F){N=F},this.setTransparentSort=function(F){B=F},this.getClearColor=function(F){return F.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(F=!0,ft=!0,Lt=!0){let kt=0;if(F){let ut=!1;if(L!==null){const ve=L.texture.format;ut=ve===yf||ve===Mf||ve===vf}if(ut){const ve=L.texture.type,we=ve===Ho||ve===qa||ve===Vl||ve===hl||ve===xf||ve===_f,re=Me.getClearColor(),Le=Me.getClearAlpha(),Ke=re.r,cn=re.g,pn=re.b;we?(_[0]=Ke,_[1]=cn,_[2]=pn,_[3]=Le,E.clearBufferuiv(E.COLOR,0,_)):(v[0]=Ke,v[1]=cn,v[2]=pn,v[3]=Le,E.clearBufferiv(E.COLOR,0,v))}else kt|=E.COLOR_BUFFER_BIT}ft&&(kt|=E.DEPTH_BUFFER_BIT),Lt&&(kt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(kt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Jt,!1),Me.dispose(),pt.dispose(),Ht.dispose(),Gt.dispose(),T.dispose(),H.dispose(),D.dispose(),Ee.dispose(),q.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",In),vt.removeEventListener("sessionend",Wn),fn.stop()};function Xt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const F=qt.autoReset,ft=oe.enabled,Lt=oe.autoUpdate,kt=oe.needsUpdate,ut=oe.type;Yt(),qt.autoReset=F,oe.enabled=ft,oe.autoUpdate=Lt,oe.needsUpdate=kt,oe.type=ut}function Jt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ie(F){const ft=F.target;ft.removeEventListener("dispose",Ie),on(ft)}function on(F){gn(F),Gt.remove(F)}function gn(F){const ft=Gt.get(F).programs;ft!==void 0&&(ft.forEach(function(Lt){it.releaseProgram(Lt)}),F.isShaderMaterial&&it.releaseShaderCache(F))}this.renderBufferDirect=function(F,ft,Lt,kt,ut,ve){ft===null&&(ft=tt);const we=ut.isMesh&&ut.matrixWorld.determinant()<0,re=Ui(F,ft,Lt,kt,ut);Ft.setMaterial(kt,we);let Le=Lt.index,Ke=1;if(kt.wireframe===!0){if(Le=at.getWireframeAttribute(Lt),Le===void 0)return;Ke=2}const cn=Lt.drawRange,pn=Lt.attributes.position;let On=cn.start*Ke,qn=(cn.start+cn.count)*Ke;ve!==null&&(On=Math.max(On,ve.start*Ke),qn=Math.min(qn,(ve.start+ve.count)*Ke)),Le!==null?(On=Math.max(On,0),qn=Math.min(qn,Le.count)):pn!=null&&(On=Math.max(On,0),qn=Math.min(qn,pn.count));const wn=qn-On;if(wn<0||wn===1/0)return;Ee.setup(ut,kt,re,Lt,Le);let gi,Tn=ce;if(Le!==null&&(gi=O.get(Le),Tn=ie,Tn.setIndex(gi)),ut.isMesh)kt.wireframe===!0?(Ft.setLineWidth(kt.wireframeLinewidth*V()),Tn.setMode(E.LINES)):Tn.setMode(E.TRIANGLES);else if(ut.isLine){let $e=kt.linewidth;$e===void 0&&($e=1),Ft.setLineWidth($e*V()),ut.isLineSegments?Tn.setMode(E.LINES):ut.isLineLoop?Tn.setMode(E.LINE_LOOP):Tn.setMode(E.LINE_STRIP)}else ut.isPoints?Tn.setMode(E.POINTS):ut.isSprite&&Tn.setMode(E.TRIANGLES);if(ut.isBatchedMesh)if(ut._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tn.renderMultiDrawInstances(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount,ut._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))Tn.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const $e=ut._multiDrawStarts,si=ut._multiDrawCounts,kn=ut._multiDrawCount,xi=Le?O.get(Le).bytesPerElement:1,fi=Gt.get(kt).currentProgram.getUniforms();for(let $=0;$<kn;$++)fi.setValue(E,"_gl_DrawID",$),Tn.render($e[$]/xi,si[$])}else if(ut.isInstancedMesh)Tn.renderInstances(On,wn,ut.count);else if(Lt.isInstancedBufferGeometry){const $e=Lt._maxInstanceCount!==void 0?Lt._maxInstanceCount:1/0,si=Math.min(Lt.instanceCount,$e);Tn.renderInstances(On,wn,si)}else Tn.render(On,wn)};function We(F,ft,Lt){F.transparent===!0&&F.side===io&&F.forceSinglePass===!1?(F.side=Ys,F.needsUpdate=!0,bi(F,ft,Lt),F.side=Ro,F.needsUpdate=!0,bi(F,ft,Lt),F.side=io):bi(F,ft,Lt)}this.compile=function(F,ft,Lt=null){Lt===null&&(Lt=F),m=Ht.get(Lt),m.init(ft),C.push(m),Lt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ft.layers)&&(m.pushLight(ut),ut.castShadow&&m.pushShadow(ut))}),F!==Lt&&F.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ft.layers)&&(m.pushLight(ut),ut.castShadow&&m.pushShadow(ut))}),m.setupLights();const kt=new Set;return F.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const ve=ut.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){const re=ve[we];We(re,Lt,ut),kt.add(re)}else We(ve,Lt,ut),kt.add(ve)}),m=C.pop(),kt},this.compileAsync=function(F,ft,Lt=null){const kt=this.compile(F,ft,Lt);return new Promise(ut=>{function ve(){if(kt.forEach(function(we){Gt.get(we).currentProgram.isReady()&&kt.delete(we)}),kt.size===0){ut(F);return}setTimeout(ve,10)}yt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ke=null;function Se(F){ke&&ke(F)}function In(){fn.stop()}function Wn(){fn.start()}const fn=new C0;fn.setAnimationLoop(Se),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(F){ke=F,vt.setAnimationLoop(F),F===null?fn.stop():fn.start()},vt.addEventListener("sessionstart",In),vt.addEventListener("sessionend",Wn),this.render=function(F,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(ft),ft=vt.getCamera()),F.isScene===!0&&F.onBeforeRender(w,F,ft,L),m=Ht.get(F,C.length),m.init(ft),C.push(m),dt.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),K.setFromProjectionMatrix(dt),rt=this.localClippingEnabled,W=wt.init(this.clippingPlanes,rt),d=pt.get(F,A.length),d.init(),A.push(d),vt.enabled===!0&&vt.isPresenting===!0){const ve=w.xr.getDepthSensingMesh();ve!==null&&Bi(ve,ft,-1/0,w.sortObjects)}Bi(F,ft,0,w.sortObjects),d.finish(),w.sortObjects===!0&&d.sort(N,B),te=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,te&&Me.addToRenderList(d,F),this.info.render.frame++,W===!0&&wt.beginShadows();const Lt=m.state.shadowsArray;oe.render(Lt,F,ft),W===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const kt=d.opaque,ut=d.transmissive;if(m.setupLights(),ft.isArrayCamera){const ve=ft.cameras;if(ut.length>0)for(let we=0,re=ve.length;we<re;we++){const Le=ve[we];Dn(kt,ut,F,Le)}te&&Me.render(F);for(let we=0,re=ve.length;we<re;we++){const Le=ve[we];ni(d,F,Le,Le.viewport)}}else ut.length>0&&Dn(kt,ut,F,ft),te&&Me.render(F),ni(d,F,ft);L!==null&&z===0&&(I.updateMultisampleRenderTarget(L),I.updateRenderTargetMipmap(L)),F.isScene===!0&&F.onAfterRender(w,F,ft),Ee.resetDefaultState(),b=-1,S=null,C.pop(),C.length>0?(m=C[C.length-1],W===!0&&wt.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?d=A[A.length-1]:d=null};function Bi(F,ft,Lt,kt){if(F.visible===!1)return;if(F.layers.test(ft.layers)){if(F.isGroup)Lt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ft);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||K.intersectsSprite(F)){kt&&ht.setFromMatrixPosition(F.matrixWorld).applyMatrix4(dt);const we=D.update(F),re=F.material;re.visible&&d.push(F,we,re,Lt,ht.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||K.intersectsObject(F))){const we=D.update(F),re=F.material;if(kt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ht.copy(F.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ht.copy(we.boundingSphere.center)),ht.applyMatrix4(F.matrixWorld).applyMatrix4(dt)),Array.isArray(re)){const Le=we.groups;for(let Ke=0,cn=Le.length;Ke<cn;Ke++){const pn=Le[Ke],On=re[pn.materialIndex];On&&On.visible&&d.push(F,we,On,Lt,ht.z,pn)}}else re.visible&&d.push(F,we,re,Lt,ht.z,null)}}const ve=F.children;for(let we=0,re=ve.length;we<re;we++)Bi(ve[we],ft,Lt,kt)}function ni(F,ft,Lt,kt){const ut=F.opaque,ve=F.transmissive,we=F.transparent;m.setupLightsView(Lt),W===!0&&wt.setGlobalState(w.clippingPlanes,Lt),kt&&Ft.viewport(U.copy(kt)),ut.length>0&&ii(ut,ft,Lt),ve.length>0&&ii(ve,ft,Lt),we.length>0&&ii(we,ft,Lt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Dn(F,ft,Lt,kt){if((Lt.isScene===!0?Lt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[kt.id]===void 0&&(m.state.transmissionRenderTarget[kt.id]=new ga(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?dl:Ho,minFilter:Ga,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vi.workingColorSpace}));const ve=m.state.transmissionRenderTarget[kt.id],we=kt.viewport||U;ve.setSize(we.z*w.transmissionResolutionScale,we.w*w.transmissionResolutionScale);const re=w.getRenderTarget();w.setRenderTarget(ve),w.getClearColor(Q),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),te&&Me.render(Lt);const Le=w.toneMapping;w.toneMapping=Xa;const Ke=kt.viewport;if(kt.viewport!==void 0&&(kt.viewport=void 0),m.setupLightsView(kt),W===!0&&wt.setGlobalState(w.clippingPlanes,kt),ii(F,Lt,kt),I.updateMultisampleRenderTarget(ve),I.updateRenderTargetMipmap(ve),yt.has("WEBGL_multisampled_render_to_texture")===!1){let cn=!1;for(let pn=0,On=ft.length;pn<On;pn++){const qn=ft[pn],wn=qn.object,gi=qn.geometry,Tn=qn.material,$e=qn.group;if(Tn.side===io&&wn.layers.test(kt.layers)){const si=Tn.side;Tn.side=Ys,Tn.needsUpdate=!0,Mi(wn,Lt,kt,gi,Tn,$e),Tn.side=si,Tn.needsUpdate=!0,cn=!0}}cn===!0&&(I.updateMultisampleRenderTarget(ve),I.updateRenderTargetMipmap(ve))}w.setRenderTarget(re),w.setClearColor(Q,nt),Ke!==void 0&&(kt.viewport=Ke),w.toneMapping=Le}function ii(F,ft,Lt){const kt=ft.isScene===!0?ft.overrideMaterial:null;for(let ut=0,ve=F.length;ut<ve;ut++){const we=F[ut],re=we.object,Le=we.geometry,Ke=kt===null?we.material:kt,cn=we.group;re.layers.test(Lt.layers)&&Mi(re,ft,Lt,Le,Ke,cn)}}function Mi(F,ft,Lt,kt,ut,ve){F.onBeforeRender(w,ft,Lt,kt,ut,ve),F.modelViewMatrix.multiplyMatrices(Lt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ut.onBeforeRender(w,ft,Lt,kt,F,ve),ut.transparent===!0&&ut.side===io&&ut.forceSinglePass===!1?(ut.side=Ys,ut.needsUpdate=!0,w.renderBufferDirect(Lt,ft,kt,ut,F,ve),ut.side=Ro,ut.needsUpdate=!0,w.renderBufferDirect(Lt,ft,kt,ut,F,ve),ut.side=io):w.renderBufferDirect(Lt,ft,kt,ut,F,ve),F.onAfterRender(w,ft,Lt,kt,ut,ve)}function bi(F,ft,Lt){ft.isScene!==!0&&(ft=tt);const kt=Gt.get(F),ut=m.state.lights,ve=m.state.shadowsArray,we=ut.state.version,re=it.getParameters(F,ut.state,ve,ft,Lt),Le=it.getProgramCacheKey(re);let Ke=kt.programs;kt.environment=F.isMeshStandardMaterial?ft.environment:null,kt.fog=ft.fog,kt.envMap=(F.isMeshStandardMaterial?H:T).get(F.envMap||kt.environment),kt.envMapRotation=kt.environment!==null&&F.envMap===null?ft.environmentRotation:F.envMapRotation,Ke===void 0&&(F.addEventListener("dispose",Ie),Ke=new Map,kt.programs=Ke);let cn=Ke.get(Le);if(cn!==void 0){if(kt.currentProgram===cn&&kt.lightsStateVersion===we)return es(F,re),cn}else re.uniforms=it.getUniforms(F),F.onBeforeCompile(re,w),cn=it.acquireProgram(re,Le),Ke.set(Le,cn),kt.uniforms=re.uniforms;const pn=kt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(pn.clippingPlanes=wt.uniform),es(F,re),kt.needsLights=yn(F),kt.lightsStateVersion=we,kt.needsLights&&(pn.ambientLightColor.value=ut.state.ambient,pn.lightProbe.value=ut.state.probe,pn.directionalLights.value=ut.state.directional,pn.directionalLightShadows.value=ut.state.directionalShadow,pn.spotLights.value=ut.state.spot,pn.spotLightShadows.value=ut.state.spotShadow,pn.rectAreaLights.value=ut.state.rectArea,pn.ltc_1.value=ut.state.rectAreaLTC1,pn.ltc_2.value=ut.state.rectAreaLTC2,pn.pointLights.value=ut.state.point,pn.pointLightShadows.value=ut.state.pointShadow,pn.hemisphereLights.value=ut.state.hemi,pn.directionalShadowMap.value=ut.state.directionalShadowMap,pn.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,pn.spotShadowMap.value=ut.state.spotShadowMap,pn.spotLightMatrix.value=ut.state.spotLightMatrix,pn.spotLightMap.value=ut.state.spotLightMap,pn.pointShadowMap.value=ut.state.pointShadowMap,pn.pointShadowMatrix.value=ut.state.pointShadowMatrix),kt.currentProgram=cn,kt.uniformsList=null,cn}function Oi(F){if(F.uniformsList===null){const ft=F.currentProgram.getUniforms();F.uniformsList=jc.seqWithValue(ft.seq,F.uniforms)}return F.uniformsList}function es(F,ft){const Lt=Gt.get(F);Lt.outputColorSpace=ft.outputColorSpace,Lt.batching=ft.batching,Lt.batchingColor=ft.batchingColor,Lt.instancing=ft.instancing,Lt.instancingColor=ft.instancingColor,Lt.instancingMorph=ft.instancingMorph,Lt.skinning=ft.skinning,Lt.morphTargets=ft.morphTargets,Lt.morphNormals=ft.morphNormals,Lt.morphColors=ft.morphColors,Lt.morphTargetsCount=ft.morphTargetsCount,Lt.numClippingPlanes=ft.numClippingPlanes,Lt.numIntersection=ft.numClipIntersection,Lt.vertexAlphas=ft.vertexAlphas,Lt.vertexTangents=ft.vertexTangents,Lt.toneMapping=ft.toneMapping}function Ui(F,ft,Lt,kt,ut){ft.isScene!==!0&&(ft=tt),I.resetTextureUnits();const ve=ft.fog,we=kt.isMeshStandardMaterial?ft.environment:null,re=L===null?w.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ya,Le=(kt.isMeshStandardMaterial?H:T).get(kt.envMap||we),Ke=kt.vertexColors===!0&&!!Lt.attributes.color&&Lt.attributes.color.itemSize===4,cn=!!Lt.attributes.tangent&&(!!kt.normalMap||kt.anisotropy>0),pn=!!Lt.morphAttributes.position,On=!!Lt.morphAttributes.normal,qn=!!Lt.morphAttributes.color;let wn=Xa;kt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wn=w.toneMapping);const gi=Lt.morphAttributes.position||Lt.morphAttributes.normal||Lt.morphAttributes.color,Tn=gi!==void 0?gi.length:0,$e=Gt.get(kt),si=m.state.lights;if(W===!0&&(rt===!0||F!==S)){const ge=F===S&&kt.id===b;wt.setState(kt,F,ge)}let kn=!1;kt.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==si.state.version||$e.outputColorSpace!==re||ut.isBatchedMesh&&$e.batching===!1||!ut.isBatchedMesh&&$e.batching===!0||ut.isBatchedMesh&&$e.batchingColor===!0&&ut.colorTexture===null||ut.isBatchedMesh&&$e.batchingColor===!1&&ut.colorTexture!==null||ut.isInstancedMesh&&$e.instancing===!1||!ut.isInstancedMesh&&$e.instancing===!0||ut.isSkinnedMesh&&$e.skinning===!1||!ut.isSkinnedMesh&&$e.skinning===!0||ut.isInstancedMesh&&$e.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&$e.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&$e.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&$e.instancingMorph===!1&&ut.morphTexture!==null||$e.envMap!==Le||kt.fog===!0&&$e.fog!==ve||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==wt.numPlanes||$e.numIntersection!==wt.numIntersection)||$e.vertexAlphas!==Ke||$e.vertexTangents!==cn||$e.morphTargets!==pn||$e.morphNormals!==On||$e.morphColors!==qn||$e.toneMapping!==wn||$e.morphTargetsCount!==Tn)&&(kn=!0):(kn=!0,$e.__version=kt.version);let xi=$e.currentProgram;kn===!0&&(xi=bi(kt,ft,ut));let fi=!1,$=!1,gt=!1;const It=xi.getUniforms(),_e=$e.uniforms;if(Ft.useProgram(xi.program)&&(fi=!0,$=!0,gt=!0),kt.id!==b&&(b=kt.id,$=!0),fi||S!==F){Ft.buffers.depth.getReversed()?(_t.copy(F.projectionMatrix),rx(_t),lx(_t),It.setValue(E,"projectionMatrix",_t)):It.setValue(E,"projectionMatrix",F.projectionMatrix),It.setValue(E,"viewMatrix",F.matrixWorldInverse);const je=It.map.cameraPosition;je!==void 0&&je.setValue(E,bt.setFromMatrixPosition(F.matrixWorld)),Et.logarithmicDepthBuffer&&It.setValue(E,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(kt.isMeshPhongMaterial||kt.isMeshToonMaterial||kt.isMeshLambertMaterial||kt.isMeshBasicMaterial||kt.isMeshStandardMaterial||kt.isShaderMaterial)&&It.setValue(E,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,$=!0,gt=!0)}if(ut.isSkinnedMesh){It.setOptional(E,ut,"bindMatrix"),It.setOptional(E,ut,"bindMatrixInverse");const ge=ut.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),It.setValue(E,"boneTexture",ge.boneTexture,I))}ut.isBatchedMesh&&(It.setOptional(E,ut,"batchingTexture"),It.setValue(E,"batchingTexture",ut._matricesTexture,I),It.setOptional(E,ut,"batchingIdTexture"),It.setValue(E,"batchingIdTexture",ut._indirectTexture,I),It.setOptional(E,ut,"batchingColorTexture"),ut._colorsTexture!==null&&It.setValue(E,"batchingColorTexture",ut._colorsTexture,I));const Te=Lt.morphAttributes;if((Te.position!==void 0||Te.normal!==void 0||Te.color!==void 0)&&Re.update(ut,Lt,xi),($||$e.receiveShadow!==ut.receiveShadow)&&($e.receiveShadow=ut.receiveShadow,It.setValue(E,"receiveShadow",ut.receiveShadow)),kt.isMeshGouraudMaterial&&kt.envMap!==null&&(_e.envMap.value=Le,_e.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),kt.isMeshStandardMaterial&&kt.envMap===null&&ft.environment!==null&&(_e.envMapIntensity.value=ft.environmentIntensity),$&&(It.setValue(E,"toneMappingExposure",w.toneMappingExposure),$e.needsLights&&Ei(_e,gt),ve&&kt.fog===!0&&mt.refreshFogUniforms(_e,ve),mt.refreshMaterialUniforms(_e,kt,X,lt,m.state.transmissionRenderTarget[F.id]),jc.upload(E,Oi($e),_e,I)),kt.isShaderMaterial&&kt.uniformsNeedUpdate===!0&&(jc.upload(E,Oi($e),_e,I),kt.uniformsNeedUpdate=!1),kt.isSpriteMaterial&&It.setValue(E,"center",ut.center),It.setValue(E,"modelViewMatrix",ut.modelViewMatrix),It.setValue(E,"normalMatrix",ut.normalMatrix),It.setValue(E,"modelMatrix",ut.matrixWorld),kt.isShaderMaterial||kt.isRawShaderMaterial){const ge=kt.uniformsGroups;for(let je=0,Ze=ge.length;je<Ze;je++){const hn=ge[je];q.update(hn,xi),q.bind(hn,xi)}}return xi}function Ei(F,ft){F.ambientLightColor.needsUpdate=ft,F.lightProbe.needsUpdate=ft,F.directionalLights.needsUpdate=ft,F.directionalLightShadows.needsUpdate=ft,F.pointLights.needsUpdate=ft,F.pointLightShadows.needsUpdate=ft,F.spotLights.needsUpdate=ft,F.spotLightShadows.needsUpdate=ft,F.rectAreaLights.needsUpdate=ft,F.hemisphereLights.needsUpdate=ft}function yn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(F,ft,Lt){Gt.get(F.texture).__webglTexture=ft,Gt.get(F.depthTexture).__webglTexture=Lt;const kt=Gt.get(F);kt.__hasExternalTextures=!0,kt.__autoAllocateDepthBuffer=Lt===void 0,kt.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),kt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,ft){const Lt=Gt.get(F);Lt.__webglFramebuffer=ft,Lt.__useDefaultFramebuffer=ft===void 0};const dn=E.createFramebuffer();this.setRenderTarget=function(F,ft=0,Lt=0){L=F,R=ft,z=Lt;let kt=!0,ut=null,ve=!1,we=!1;if(F){const Le=Gt.get(F);if(Le.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(E.FRAMEBUFFER,null),kt=!1;else if(Le.__webglFramebuffer===void 0)I.setupRenderTarget(F);else if(Le.__hasExternalTextures)I.rebindTextures(F,Gt.get(F.texture).__webglTexture,Gt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const pn=F.depthTexture;if(Le.__boundDepthTexture!==pn){if(pn!==null&&Gt.has(pn)&&(F.width!==pn.image.width||F.height!==pn.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(F)}}const Ke=F.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(we=!0);const cn=Gt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(cn[ft])?ut=cn[ft][Lt]:ut=cn[ft],ve=!0):F.samples>0&&I.useMultisampledRTT(F)===!1?ut=Gt.get(F).__webglMultisampledFramebuffer:Array.isArray(cn)?ut=cn[Lt]:ut=cn,U.copy(F.viewport),Y.copy(F.scissor),Z=F.scissorTest}else U.copy(G).multiplyScalar(X).floor(),Y.copy(ot).multiplyScalar(X).floor(),Z=st;if(Lt!==0&&(ut=dn),Ft.bindFramebuffer(E.FRAMEBUFFER,ut)&&kt&&Ft.drawBuffers(F,ut),Ft.viewport(U),Ft.scissor(Y),Ft.setScissorTest(Z),ve){const Le=Gt.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Le.__webglTexture,Lt)}else if(we){const Le=Gt.get(F.texture),Ke=ft;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Le.__webglTexture,Lt,Ke)}else if(F!==null&&Lt!==0){const Le=Gt.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Le.__webglTexture,Lt)}b=-1},this.readRenderTargetPixels=function(F,ft,Lt,kt,ut,ve,we){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Gt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(re=re[we]),re){Ft.bindFramebuffer(E.FRAMEBUFFER,re);try{const Le=F.texture,Ke=Le.format,cn=Le.type;if(!Et.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(cn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=F.width-kt&&Lt>=0&&Lt<=F.height-ut&&E.readPixels(ft,Lt,kt,ut,fe.convert(Ke),fe.convert(cn),ve)}finally{const Le=L!==null?Gt.get(L).__webglFramebuffer:null;Ft.bindFramebuffer(E.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(F,ft,Lt,kt,ut,ve,we){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Gt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(re=re[we]),re){const Le=F.texture,Ke=Le.format,cn=Le.type;if(!Et.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(cn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ft>=0&&ft<=F.width-kt&&Lt>=0&&Lt<=F.height-ut){Ft.bindFramebuffer(E.FRAMEBUFFER,re);const pn=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,pn),E.bufferData(E.PIXEL_PACK_BUFFER,ve.byteLength,E.STREAM_READ),E.readPixels(ft,Lt,kt,ut,fe.convert(Ke),fe.convert(cn),0);const On=L!==null?Gt.get(L).__webglFramebuffer:null;Ft.bindFramebuffer(E.FRAMEBUFFER,On);const qn=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await ax(E,qn,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,pn),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ve),E.deleteBuffer(pn),E.deleteSync(qn),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,ft=null,Lt=0){F.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ft=arguments[0]||null,F=arguments[1]);const kt=Math.pow(2,-Lt),ut=Math.floor(F.image.width*kt),ve=Math.floor(F.image.height*kt),we=ft!==null?ft.x:0,re=ft!==null?ft.y:0;I.setTexture2D(F,0),E.copyTexSubImage2D(E.TEXTURE_2D,Lt,0,0,we,re,ut,ve),Ft.unbindTexture()};const ci=E.createFramebuffer(),wi=E.createFramebuffer();this.copyTextureToTexture=function(F,ft,Lt=null,kt=null,ut=0,ve=null){F.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),kt=arguments[0]||null,F=arguments[1],ft=arguments[2],ve=arguments[3]||0,Lt=null),ve===null&&(ut!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=ut,ut=0):ve=0);let we,re,Le,Ke,cn,pn,On,qn,wn;const gi=F.isCompressedTexture?F.mipmaps[ve]:F.image;if(Lt!==null)we=Lt.max.x-Lt.min.x,re=Lt.max.y-Lt.min.y,Le=Lt.isBox3?Lt.max.z-Lt.min.z:1,Ke=Lt.min.x,cn=Lt.min.y,pn=Lt.isBox3?Lt.min.z:0;else{const Te=Math.pow(2,-ut);we=Math.floor(gi.width*Te),re=Math.floor(gi.height*Te),F.isDataArrayTexture?Le=gi.depth:F.isData3DTexture?Le=Math.floor(gi.depth*Te):Le=1,Ke=0,cn=0,pn=0}kt!==null?(On=kt.x,qn=kt.y,wn=kt.z):(On=0,qn=0,wn=0);const Tn=fe.convert(ft.format),$e=fe.convert(ft.type);let si;ft.isData3DTexture?(I.setTexture3D(ft,0),si=E.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(I.setTexture2DArray(ft,0),si=E.TEXTURE_2D_ARRAY):(I.setTexture2D(ft,0),si=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,ft.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,ft.unpackAlignment);const kn=E.getParameter(E.UNPACK_ROW_LENGTH),xi=E.getParameter(E.UNPACK_IMAGE_HEIGHT),fi=E.getParameter(E.UNPACK_SKIP_PIXELS),$=E.getParameter(E.UNPACK_SKIP_ROWS),gt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,gi.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,gi.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ke),E.pixelStorei(E.UNPACK_SKIP_ROWS,cn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,pn);const It=F.isDataArrayTexture||F.isData3DTexture,_e=ft.isDataArrayTexture||ft.isData3DTexture;if(F.isDepthTexture){const Te=Gt.get(F),ge=Gt.get(ft),je=Gt.get(Te.__renderTarget),Ze=Gt.get(ge.__renderTarget);Ft.bindFramebuffer(E.READ_FRAMEBUFFER,je.__webglFramebuffer),Ft.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let hn=0;hn<Le;hn++)It&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,ut,pn+hn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Gt.get(ft).__webglTexture,ve,wn+hn)),E.blitFramebuffer(Ke,cn,we,re,On,qn,we,re,E.DEPTH_BUFFER_BIT,E.NEAREST);Ft.bindFramebuffer(E.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ut!==0||F.isRenderTargetTexture||Gt.has(F)){const Te=Gt.get(F),ge=Gt.get(ft);Ft.bindFramebuffer(E.READ_FRAMEBUFFER,ci),Ft.bindFramebuffer(E.DRAW_FRAMEBUFFER,wi);for(let je=0;je<Le;je++)It?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Te.__webglTexture,ut,pn+je):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Te.__webglTexture,ut),_e?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ge.__webglTexture,ve,wn+je):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ge.__webglTexture,ve),ut!==0?E.blitFramebuffer(Ke,cn,we,re,On,qn,we,re,E.COLOR_BUFFER_BIT,E.NEAREST):_e?E.copyTexSubImage3D(si,ve,On,qn,wn+je,Ke,cn,we,re):E.copyTexSubImage2D(si,ve,On,qn,Ke,cn,we,re);Ft.bindFramebuffer(E.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else _e?F.isDataTexture||F.isData3DTexture?E.texSubImage3D(si,ve,On,qn,wn,we,re,Le,Tn,$e,gi.data):ft.isCompressedArrayTexture?E.compressedTexSubImage3D(si,ve,On,qn,wn,we,re,Le,Tn,gi.data):E.texSubImage3D(si,ve,On,qn,wn,we,re,Le,Tn,$e,gi):F.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ve,On,qn,we,re,Tn,$e,gi.data):F.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ve,On,qn,gi.width,gi.height,Tn,gi.data):E.texSubImage2D(E.TEXTURE_2D,ve,On,qn,we,re,Tn,$e,gi);E.pixelStorei(E.UNPACK_ROW_LENGTH,kn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xi),E.pixelStorei(E.UNPACK_SKIP_PIXELS,fi),E.pixelStorei(E.UNPACK_SKIP_ROWS,$),E.pixelStorei(E.UNPACK_SKIP_IMAGES,gt),ve===0&&ft.generateMipmaps&&E.generateMipmap(si),Ft.unbindTexture()},this.copyTextureToTexture3D=function(F,ft,Lt=null,kt=null,ut=0){return F.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Lt=arguments[0]||null,kt=arguments[1]||null,F=arguments[2],ft=arguments[3],ut=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,ft,Lt,kt,ut)},this.initRenderTarget=function(F){Gt.get(F).__webglFramebuffer===void 0&&I.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?I.setTextureCube(F,0):F.isData3DTexture?I.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?I.setTexture2DArray(F,0):I.setTexture2D(F,0),Ft.unbindTexture()},this.resetState=function(){R=0,z=0,L=null,Ft.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=vi._getDrawingBufferColorSpace(t),e.unpackColorSpace=vi._getUnpackColorSpace()}}const Ap={type:"change"},zf={type:"start"},D0={type:"end"},Uc=new ah,Cp=new Oa,Uy=Math.cos(70*ue.DEG2RAD),us=new y,no=2*Math.PI,Di={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ru=1e-6;class zy extends Kx{constructor(t,e=null){super(t,e),this.state=Di.NONE,this.enabled=!0,this.target=new y,this.cursor=new y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ha.ROTATE,MIDDLE:Ha.DOLLY,RIGHT:Ha.PAN},this.touches={ONE:Va.ROTATE,TWO:Va.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new y,this._lastQuaternion=new Vi,this._lastTargetPosition=new y,this._quat=new Vi().setFromUnitVectors(t.up,new y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nh,this._sphericalDelta=new nh,this._scale=1,this._panOffset=new y,this._rotateStart=new ln,this._rotateEnd=new ln,this._rotateDelta=new ln,this._panStart=new ln,this._panEnd=new ln,this._panDelta=new ln,this._dollyStart=new ln,this._dollyEnd=new ln,this._dollyDelta=new ln,this._dollyDirection=new y,this._mouse=new ln,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fy.bind(this),this._onPointerDown=Ny.bind(this),this._onPointerUp=By.bind(this),this._onContextMenu=Xy.bind(this),this._onMouseWheel=Vy.bind(this),this._onKeyDown=Gy.bind(this),this._onTouchStart=Hy.bind(this),this._onTouchMove=Wy.bind(this),this._onMouseDown=Oy.bind(this),this._onMouseMove=ky.bind(this),this._interceptControlDown=qy.bind(this),this._interceptControlUp=Yy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ap),this.update(),this.state=Di.NONE}update(t=null){const e=this.object.position;us.copy(e).sub(this.target),us.applyQuaternion(this._quat),this._spherical.setFromVector3(us),this.autoRotate&&this.state===Di.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=no:n>Math.PI&&(n-=no),s<-Math.PI?s+=no:s>Math.PI&&(s-=no),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(us.setFromSpherical(this._spherical),us.applyQuaternion(this._quatInverse),e.copy(this.target).add(us),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=us.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new y(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=us.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<Uy?this.object.lookAt(this.target):(Cp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(Cp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ru||this._lastTargetPosition.distanceToSquared(this.target)>ru?(this.dispatchEvent(Ap),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?no/60*this.autoRotateSpeed*t:no/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){us.setFromMatrixColumn(e,0),us.multiplyScalar(-t),this._panOffset.add(us)}_panUp(t,e){this.screenSpacePanning===!0?us.setFromMatrixColumn(e,1):(us.setFromMatrixColumn(e,0),us.crossVectors(this.object.up,us)),us.multiplyScalar(t),this._panOffset.add(us)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;us.copy(s).sub(this.target);let o=us.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,a=n.width,r=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(no*this._rotateDelta.x/e.clientHeight),this._rotateUp(no*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(no*this._rotateDelta.x/e.clientHeight),this._rotateUp(no*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ln,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ny(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Fy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function By(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(D0),this.state=Di.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Oy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ha.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Di.DOLLY;break;case Ha.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Di.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Di.ROTATE}break;case Ha.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Di.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Di.PAN}break;default:this.state=Di.NONE}this.state!==Di.NONE&&this.dispatchEvent(zf)}function ky(i){switch(this.state){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Di.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Di.NONE||(i.preventDefault(),this.dispatchEvent(zf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(D0))}function Gy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Va.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Di.TOUCH_ROTATE;break;case Va.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Di.TOUCH_PAN;break;default:this.state=Di.NONE}break;case 2:switch(this.touches.TWO){case Va.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Di.TOUCH_DOLLY_PAN;break;case Va.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Di.TOUCH_DOLLY_ROTATE;break;default:this.state=Di.NONE}break;default:this.state=Di.NONE}this.state!==Di.NONE&&this.dispatchEvent(zf)}function Wy(i){switch(this._trackPointer(i),this.state){case Di.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Di.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Di.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Di.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Di.NONE}}function Xy(i){this.enabled!==!1&&i.preventDefault()}function qy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const lu={top:"Summit",seat:"Chairlift",center:"Center",north:"North","west-high":"High West","west-mid":"Mid West","west-low":"Low West"};function Zy({timeMinH:i,timeMaxH:t,getCurrentTimeH:e,getFollowingDog:n,getFollowedSkierId:s,onSelectViewMode:o,onTimeChange:a,onToggleDof:r,onFollowDog:l,onSwitchSeason:c,onToggleLowGraphics:u,onResetMapView:f,onRotateMap:g}){const x=document.getElementById("top-bar"),_=document.getElementById("mode-slider"),v=document.getElementById("mode-thumb"),d=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),m=document.getElementById("locations-mode-btn"),A=document.getElementById("locations-btn-label"),C=document.getElementById("locations-dropdown"),w=Array.from(document.querySelectorAll("#locations-dropdown [data-location]")),P=document.getElementById("dof-toggle-btn"),R=document.getElementById("map-compass-btn"),z=document.getElementById("map-compass-needle"),L=document.getElementById("menu-wrap"),b=document.getElementById("menu-toggle-btn"),S=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),U=document.querySelector('#menu-dropdown [data-action="switch-season"]'),Y=document.querySelector('#menu-dropdown [data-action="low-graphics"]'),Z=document.getElementById("menu-fps"),Q=document.getElementById("season-menu-label"),nt=document.getElementById("time-slider-wrap"),j=document.getElementById("time-knob"),lt=document.getElementById("time-label"),X=document.getElementById("follow-pill"),N=document.getElementById("follow-status"),B=document.getElementById("focus-ping");let G="mount",ot="high",st=!1,K=!1,W=NaN;function rt(O=G,at=ot){return O==="west"?`west-${at}`:Object.prototype.hasOwnProperty.call(lu,O)?O:null}function _t(O){if(st=!!O,st&&dt(!1),C&&m&&x&&st){const at=x.getBoundingClientRect(),D=m.getBoundingClientRect(),it=C.offsetWidth||148,mt=D.left-at.left+(D.width-it)*.5,pt=8-at.left,Ht=Math.max(pt,window.innerWidth-8-at.left-it);C.style.left=`${ue.clamp(mt,pt,Ht)}px`}C&&C.classList.toggle("is-open",st),m&&m.setAttribute("aria-expanded",st?"true":"false")}function dt(O){K=!!O,K&&st&&_t(!1),L&&L.classList.toggle("is-open",K),b&&(b.classList.toggle("is-active",K),b.setAttribute("aria-expanded",K?"true":"false"))}function bt(){dt(!1),_t(!1)}function ht({followingDog:O=n(),mode:at=G,activeWest:D=ot}={}){S&&S.classList.toggle("is-active",O);const it=rt(at,D);for(const mt of w)mt.classList.toggle("is-active",mt.dataset.location===it)}function tt(O,at=ot,D=!0){G=O,ot=at,ht({mode:O,activeWest:at});const it=rt(O,at),mt=it?"locations":O;A&&(A.textContent=it?lu[it]:""),m&&(m.classList.toggle("has-location",!!it),m.setAttribute("aria-label",it?`Locations: ${lu[it]}`:"Locations"));let pt=null;for(const Ht of d){const wt=Ht.dataset.mode===mt;Ht.classList.toggle("is-active",wt),Ht.setAttribute("aria-pressed",wt?"true":"false"),wt&&(pt=Ht)}v&&pt&&(D||(v.style.transition="none"),v.style.width=`${pt.offsetWidth}px`,v.style.transform=`translateX(${pt.offsetLeft}px)`,D||(v.offsetWidth,v.style.transition=""))}function te(){tt(G,ot,!1)}function V(O,at){const D=(O-i)/(t-i);j&&(j.style.left=`${D*100}%`),lt&&(lt.textContent=at),nt&&(nt.setAttribute("aria-valuenow",O.toFixed(2)),nt.setAttribute("aria-valuetext",at))}function E(O){P&&(P.classList.toggle("is-active",!!O),P.setAttribute("aria-pressed",O?"true":"false"))}function Mt(O,at){B&&(B.style.left=`${O}px`,B.style.top=`${at}px`,B.classList.remove("is-pinging"),B.offsetWidth,B.classList.add("is-pinging"))}function yt(O){X&&(X.style.display=O?"inline-flex":"none")}function Et(O){N&&(N.textContent=O)}function Ft(O){S&&(S.style.display=O?"":"none")}function qt(O){Q&&(Q.textContent=O)}function Gt(O){Y&&(Y.classList.toggle("is-active",!!O),Y.setAttribute("aria-checked",O?"true":"false"))}function I(O){Z&&(Z.textContent=O)}function T(O){document.body.classList.toggle("is-map-mode",!!O)}function H(O){z&&(Math.abs(O-W)<=.15||(W=O,z.style.transform=`rotate(${O.toFixed(1)}deg)`))}if(nt){let O=!1;const at=it=>{const mt=nt.getBoundingClientRect();if(mt.width<=1)return;const pt=ue.clamp((it-mt.left)/mt.width,0,1);a(i+pt*(t-i),!1)};nt.addEventListener("pointerdown",it=>{it.stopPropagation(),it.preventDefault(),O=!0,nt.setPointerCapture(it.pointerId),nt.classList.add("is-dragging"),at(it.clientX)}),nt.addEventListener("pointermove",it=>{O&&(it.stopPropagation(),at(it.clientX))});const D=it=>{O&&(it.stopPropagation(),O=!1,nt.classList.remove("is-dragging"),nt.hasPointerCapture(it.pointerId)&&nt.releasePointerCapture(it.pointerId))};nt.addEventListener("pointerup",D),nt.addEventListener("pointercancel",D),nt.addEventListener("keydown",it=>{const mt=it.shiftKey?1:.25;it.key==="ArrowLeft"||it.key==="ArrowDown"?(it.preventDefault(),a(e()-mt,!0)):(it.key==="ArrowRight"||it.key==="ArrowUp")&&(it.preventDefault(),a(e()+mt,!0))})}if(P&&(P.addEventListener("pointerdown",O=>O.stopPropagation()),P.addEventListener("pointerup",O=>O.stopPropagation()),P.addEventListener("click",O=>{O.stopPropagation(),r()})),R){let O=null,at=0,D=0,it=0,mt=!1;R.addEventListener("pointerdown",Ht=>{Ht.stopPropagation(),O=Ht.pointerId,at=Ht.clientX,D=Ht.clientY,it=Ht.clientX,mt=!1;try{R.setPointerCapture(Ht.pointerId)}catch{}}),R.addEventListener("pointermove",Ht=>{if(Ht.pointerId===O&&(Ht.stopPropagation(),!mt&&Math.hypot(Ht.clientX-at,Ht.clientY-D)>4&&(mt=!0,R.classList.add("is-dragging")),mt)){const wt=Ht.clientX-it;it=Ht.clientX,g==null||g(wt*.012)}});const pt=Ht=>{var wt;if(Ht.pointerId===O){Ht.stopPropagation(),O=null,R.classList.remove("is-dragging");try{(wt=R.hasPointerCapture)!=null&&wt.call(R,Ht.pointerId)&&R.releasePointerCapture(Ht.pointerId)}catch{}Ht.type==="pointerup"&&!mt&&(f==null||f())}};R.addEventListener("pointerup",pt),R.addEventListener("pointercancel",pt),R.addEventListener("click",Ht=>{Ht.stopPropagation()})}_&&(_.addEventListener("pointerdown",O=>O.stopPropagation()),_.addEventListener("pointerup",O=>O.stopPropagation()));for(const O of d)O.addEventListener("click",at=>{if(at.stopPropagation(),O.dataset.mode==="locations"){_t(!st);return}o(O.dataset.mode)});C&&(C.addEventListener("pointerdown",O=>O.stopPropagation()),C.addEventListener("pointerup",O=>O.stopPropagation()));for(const O of w)O.addEventListener("click",at=>{at.stopPropagation();const D=O.dataset.location;D.startsWith("west-")?o("west",D.slice(5)):o(D)});return L&&(L.addEventListener("pointerdown",O=>O.stopPropagation()),L.addEventListener("pointerup",O=>O.stopPropagation())),b&&b.addEventListener("click",O=>{O.stopPropagation(),dt(!K)}),S&&S.addEventListener("click",O=>{O.stopPropagation(),dt(!1),l()}),U&&U.addEventListener("click",O=>{O.stopPropagation(),dt(!1),c()}),Y&&Y.addEventListener("click",O=>{O.stopPropagation(),dt(!1),u()}),window.addEventListener("pointerdown",O=>{K&&L&&!L.contains(O.target)&&dt(!1),st&&C&&!C.contains(O.target)&&!(m!=null&&m.contains(O.target))&&_t(!1)}),window.addEventListener("keydown",O=>{var at,D;if(O.key==="Escape"&&(K||st)){bt();return}O.key==="Escape"||O.key==="1"||O.key==="Enter"&&s()!==null&&!((at=document.activeElement)!=null&&at.closest("#mode-slider, #menu-dropdown, #locations-dropdown"))?o("mount"):O.key==="2"?o("top"):O.key==="3"?o("seat"):O.key==="4"?o("center"):O.key==="5"?o("north"):O.key==="6"?o("west"):O.key==="7"?o("follow"):O.key==="8"?o("fly"):(O.key==="9"||(O.key==="m"||O.key==="M")&&!O.metaKey&&!O.ctrlKey&&!O.altKey&&!((D=document.activeElement)!=null&&D.closest("input, textarea")))&&o("map")}),requestAnimationFrame(()=>te()),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>te()),{closeMenus:bt,updateModeUI:tt,repositionThumb:te,setTimeDisplay:V,setDofActive:E,triggerFocusPing:Mt,setFollowPillVisible:yt,setFollowStatus:Et,setDogButtonVisible:Ft,setSeasonLabel:qt,setLowGraphicsActive:Gt,setFpsText:I,setMapModeActive:T,setCompassAngle:H}}function jy(i){const t=new ql(2200,32,24),e=new ps({side:Ys,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new Ut("#2e61ad")},uHorizon:{value:new Ut("#d2e2f2")},uSunGlow:{value:new Ut("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSunGlow;
      uniform float uStarAlpha;
      varying vec3 vDir;

      float starHash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 sky = mix(uHorizon, uZenith, pow(h, 0.58));
        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += uSunGlow * pow(sunAmt, 10.0) * 0.34;
        sky += vec3(1.0, 0.97, 0.9) * smoothstep(0.9985, 0.9997, sunAmt) * 1.4;
        if (uStarAlpha > 0.01 && d.y > 0.06) {
          vec3 sc = floor(d * 210.0);
          float sh = starHash(sc);
          float star = smoothstep(0.994, 0.9995, sh);
          vec3 center = (sc + 0.5) / 210.0;
          float dist = length(d - normalize(center)) * 210.0;
          float dotMask = smoothstep(0.42, 0.12, dist);
          float elevFade = smoothstep(0.06, 0.28, d.y);
          sky += vec3(0.88, 0.93, 1.0) * star * dotMask * elevFade * uStarAlpha * 0.95;
        }
        gl_FragColor = vec4(sky, 1.0);
      }
    `});return new nn(t,e)}function Ky(i,t,e,n,s,o={}){var g,x;i.colorSpace=go,i.wrapS=Cs,i.wrapT=Cs,t.colorSpace=go,t.wrapS=Cs,t.wrapT=Cs,e&&(e.colorSpace=go,e.wrapS=Cs,e.wrapT=Cs);const a=o.streamTex||null;a&&(a.colorSpace=go,a.wrapS=Cs,a.wrapT=Cs,a.minFilter=ds,a.magFilter=ds),n&&(n.colorSpace=Ps,n.wrapS=Cs,n.wrapT=Cs);const r=((g=o.sharedUniforms)==null?void 0:g.sunDirUniform)||{value:s.clone().normalize()},l=((x=o.sharedUniforms)==null?void 0:x.snowMixUniform)||{value:1},c=o.surfUvTransform||new Ri(1,1,0,0),u=!!o.useValleyNormalBlend,f=new Jn({color:16777215,normalMap:i,normalMapType:h0,normalScale:new ln(1,1),roughness:.58,metalness:.02});return f.userData.sunDirUniform=r,f.userData.snowMixUniform=l,f.customProgramCacheKey=()=>u?"snow_terrain_season_v5_valley":"snow_terrain_season_v5",f.onBeforeCompile=_=>{_.uniforms.uSurfaceMap={value:t},_.uniforms.uRoadMap={value:e},_.uniforms.uStreamMap={value:a||e},_.uniforms.uStreamEnabled={value:a?1:0},_.uniforms.uSummerMap={value:n},_.uniforms.uSunDir=r,_.uniforms.uSnowMix=l,_.uniforms.uSurfUvTransform={value:c},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec4 uSurfUvTransform;
        ${u?`attribute float aValleyBlend;
varying float vValleyBlend;
varying vec3 vValleyObjNormal;`:""}
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSurfUv = uv * uSurfUvTransform.xy + uSurfUvTransform.zw;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
        ${u?`vValleyBlend = aValleyBlend;
vValleyObjNormal = normal;`:""}`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uSurfaceMap;
        uniform sampler2D uRoadMap;
        uniform sampler2D uStreamMap;
        uniform float uStreamEnabled;
        uniform sampler2D uSummerMap;
        uniform float uSnowMix;
        ${u?`varying float vValleyBlend;
varying vec3 vValleyObjNormal;`:""}
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;

        float snowHash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        vec2 perlinGrad(vec2 p) {
          float h = fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453) * 6.2831853;
          return vec2(cos(h), sin(h));
        }

        float perlinNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          float a = dot(perlinGrad(i), f);
          float b = dot(perlinGrad(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
          float c = dot(perlinGrad(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
          float d = dot(perlinGrad(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.5 + 0.5;
        }

        float perlinFbm(vec2 p) {
          return perlinNoise(p) * 0.65 + perlinNoise(p * 2.13 + vec2(17.3, 9.1)) * 0.35;
        }

        vec2 cellHash2(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.xx + p3.yz) * p3.zy);
        }

        // Returns vec3(moundHeight [0..1], dHdx, dHdz) for packed bilberry cushions
        vec3 bilberryCells(vec2 p) {
          vec2 ip = floor(p);
          vec2 fp = fract(p);
          float minD2 = 4.0;
          vec2 minDelta = vec2(0.0);
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = vec2(float(i), float(j));
              vec2 o = 0.18 + 0.64 * cellHash2(ip + g);
              vec2 d = g + o - fp;
              float d2 = dot(d, d);
              if (d2 < minD2) {
                minD2 = d2;
                minDelta = d;
              }
            }
          }
          float h = clamp(1.0 - minD2 * 1.45, 0.0, 1.0);
          vec2 grad = (minD2 < 0.689) ? (2.90 * minDelta) : vec2(0.0);
          return vec3(h, grad);
        }

        // Value noise with analytical derivatives -> vec3(h [0..1], dHdx, dHdz)
        vec3 valueNoiseGrad(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          vec2 du = 6.0 * f * (1.0 - f);
          float a = cellHash2(i).x;
          float b = cellHash2(i + vec2(1.0, 0.0)).x;
          float c = cellHash2(i + vec2(0.0, 1.0)).x;
          float d = cellHash2(i + vec2(1.0, 1.0)).x;
          float k0 = a;
          float k1 = b - a;
          float k2 = c - a;
          float k3 = a - b - c + d;
          float h = k0 + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
          vec2 grad = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
          return vec3(h, grad);
        }

        // Anisotropic fibrous grass + gritty soil micro-grain -> vec3(height [0..1], dHdx, dHdz)
        vec3 grassSoilGrain(vec2 p, float grassFactor) {
          vec2 pGrass = vec2(p.x * 1.45 + p.y * 0.35, p.y * 1.45 - p.x * 0.35);
          vec3 g1 = valueNoiseGrad(pGrass);
          vec3 g2 = valueNoiseGrad(p * 2.15 + vec2(11.3, 5.7));
          float h = mix(g2.x, g1.x * 0.58 + g2.x * 0.42, grassFactor);
          float hSharp = smoothstep(0.18, 0.86, h);
          vec2 grad = mix(g2.yz * 2.15, g1.yz * 0.85 + g2.yz * 1.05, grassFactor);
          return vec3(hSharp, grad);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float snowCoverage = uSnowMix;
        if (uSnowMix > 0.001 && uSnowMix < 0.999) {
          float nMelt = perlinFbm(vSnowWorldPos.xz * 0.045);
          float elevBias = smoothstep(5.0, 58.0, vSnowWorldPos.y) * 0.22;
          float meltField = clamp(nMelt + elevBias - 0.11, 0.0, 1.0);
          float thresh = mix(1.18, -0.18, uSnowMix);
          snowCoverage = smoothstep(thresh - 0.14, thresh + 0.14, meltField);
        }

        vec4 surf = texture2D(uSurfaceMap, vSurfUv);
        vec3 roadTex3 = texture2D(uRoadMap, vSurfUv).rgb;
        float mainActive = smoothstep(0.01, 0.05, roadTex3.r);
        float mainDistM = (1.0 - roadTex3.r) * 6.0;
        float mainMask = smoothstep(3.8, 1.9, mainDistM) * mainActive;

        float resActive = smoothstep(0.01, 0.05, roadTex3.g);
        float resDistM = (1.0 - roadTex3.g) * 5.5;
        float resMask = smoothstep(3.15, 1.55, resDistM) * resActive;

        float svcActive = smoothstep(0.01, 0.05, roadTex3.b);
        float svcDistM = (1.0 - roadTex3.b) * 4.5;
        float svcMask = smoothstep(2.45, 1.15, svcDistM) * svcActive;

        float villageMask = max(resMask, svcMask * 0.90) * (1.0 - mainMask * 0.85);
        float anyRoadMask = max(mainMask, villageMask);
        bool useResTrack = resMask >= svcMask * 0.90;
        float vDistM = useResTrack ? resDistM : svcDistM;
        float rutOff = useResTrack ? 0.92 : 0.72;
        vec3 winterCol = vec3(0.0);

        if (snowCoverage > 0.001) {
          float tireRut = exp(-pow((mainDistM - 1.1) / 0.52, 2.0)) * mainActive;
          float roadCenter = exp(-pow(mainDistM / 0.62, 2.0)) * mainActive;

          float pisteMask = surf.r;
          float forestFloor = surf.g;
          float slopeAmt = surf.b;

          // Neutral crisp alpine snow so shadow hue comes naturally from sky/bounce ambient rather than baked blue albedo
          vec3 snowClean = vec3(0.985, 0.99, 1.0);
          vec3 snowForest = vec3(0.84, 0.87, 0.91);
          vec3 rockTint = vec3(0.50, 0.54, 0.59);

          winterCol = mix(snowClean, snowForest, forestFloor * 0.52);
          winterCol = mix(winterCol, snowClean * 1.02, pisteMask * 0.75);
          float cliff = smoothstep(0.68, 0.95, slopeAmt) * (1.0 - pisteMask * 0.85);
          winterCol = mix(winterCol, rockTint, cliff * 0.55);

          // Mountain dirt & crushed gravel road (вулиця Августина Волошина toward Slavsko) with damp wheel ruts
          if (mainMask > 0.005) {
            float pebbleNoise = snowHash(floor(vSnowWorldPos * 26.0));
            vec3 gravelDry = mix(vec3(0.42, 0.37, 0.32), vec3(0.52, 0.48, 0.44), pebbleNoise);
            vec3 gravelRut = vec3(0.24, 0.20, 0.16);
            vec3 roadCol = mix(gravelDry, gravelRut, tireRut * 0.78);
            roadCol = mix(roadCol, vec3(0.66, 0.67, 0.68), roadCenter * (0.28 + 0.18 * pebbleNoise));
            winterCol = mix(winterCol, roadCol, mainMask * 0.94);
          }

          // Residential, unclassified & service Carpathian village streets: compacted slate/snow + damp ruts + frosted crown
          if (villageMask > 0.005) {
            float vMacro = perlinFbm(vSnowWorldPos.xz * 0.14);
            float vGrain = snowHash(floor(vSnowWorldPos * 30.0));
            vec3 vBase = mix(vec3(0.48, 0.46, 0.43), vec3(0.66, 0.67, 0.68), 0.35 + 0.42 * vMacro + 0.23 * vGrain);
            float vRut = exp(-pow((vDistM - rutOff) / 0.42, 2.0));
            float rutWeight = useResTrack ? 0.68 : 0.52;
            vec3 vRutCol = mix(vec3(0.28, 0.25, 0.21), vec3(0.35, 0.31, 0.27), vGrain);
            vec3 vCol = mix(vBase, vRutCol, vRut * rutWeight);
            float vCrown = exp(-pow(vDistM / 0.48, 2.0));
            vCol = mix(vCol, vec3(0.79, 0.81, 0.83), vCrown * (0.45 + 0.18 * vGrain));
            winterCol = mix(winterCol, vCol, villageMask * 0.90);
          }

          float resShoulder = exp(-pow((resDistM - 3.35) / 0.55, 2.0)) * resActive * (1.0 - anyRoadMask);
          winterCol = mix(winterCol, vec3(0.87, 0.89, 0.92), resShoulder * 0.35);
        }

        vec3 summerCol = vec3(0.0);
        float summerWeight = 0.0;
        float summerReliefH = 0.5;
        vec2 summerGrad = vec2(0.0);
        if (snowCoverage < 0.999) {
          summerCol = texture2D(uSummerMap, vSurfUv).rgb;
          summerWeight = 1.0 - snowCoverage;
          float sumSum = max(summerCol.r + summerCol.g + summerCol.b, 0.001);
          float exg = (2.0 * summerCol.g - summerCol.r - summerCol.b) / sumSum;
          float grassFactor = smoothstep(0.06, 0.20, exg) * (1.0 - anyRoadMask);

          float viewDist = length(vViewPosition);
          float midFade = smoothstep(140.0, 26.0, viewDist);
          float fineFade = smoothstep(58.0, 9.0, viewDist);

          vec3 c1 = bilberryCells(vSnowWorldPos.xz * 9.5);
          vec3 c2 = midFade > 0.01 ? bilberryCells(vSnowWorldPos.xz * 28.0 + vec2(3.7, 9.2)) : vec3(0.5, 0.0, 0.0);
          vec3 g3 = fineFade > 0.01 ? grassSoilGrain(vSnowWorldPos.xz * 64.0, grassFactor) : vec3(0.5, 0.0, 0.0);

          float bumpH = c1.x * 0.52 + mix(0.24, c2.x * 0.48, midFade);
          summerReliefH = clamp(mix(bumpH, g3.x, 0.36 * fineFade), 0.0, 1.0);

          float normalStrength = mix(0.52, 0.72, grassFactor);
          summerGrad = (c1.yz * 0.50 + c2.yz * (0.42 * midFade) + g3.yz * (0.34 * fineFade)) * normalStrength;

          float ao = mix(0.82, 1.12, summerReliefH);
          vec3 grassVar = mix(vec3(0.92, 0.96, 0.88), vec3(1.06, 1.08, 0.94), g3.x);
          vec3 soilVar = mix(vec3(0.88, 0.85, 0.82), vec3(1.10, 1.06, 1.00), g3.x);
          vec3 fineTint = mix(vec3(1.0), mix(soilVar, grassVar, grassFactor), 0.55 * fineFade + 0.25);
          summerCol *= mix(1.0, ao, summerWeight) * mix(vec3(1.0), fineTint, summerWeight);

          if (anyRoadMask > 0.005) {
            float sGrain = snowHash(floor(vSnowWorldPos * 28.0));
            float sMacro = perlinFbm(vSnowWorldPos.xz * 0.16);
            vec3 crushedStone = mix(vec3(0.46, 0.44, 0.40), vec3(0.58, 0.55, 0.50), 0.55 * sGrain + 0.45 * sMacro);
            float dSum = mainMask >= villageMask ? mainDistM : vDistM;
            float sRutOff = mainMask >= villageMask ? 1.1 : rutOff;
            float sRut = exp(-pow((dSum - sRutOff) / 0.45, 2.0));
            vec3 laneCol = mix(crushedStone, vec3(0.32, 0.28, 0.23), sRut * 0.55);
            float grassMedian = exp(-pow(vDistM / 0.42, 2.0)) * villageMask * (useResTrack ? 0.28 : 0.42);
            laneCol = mix(laneCol, vec3(0.33, 0.39, 0.24), grassMedian);
            float sumBlend = max(mainMask * 0.78, villageMask * 0.72);
            summerCol = mix(summerCol, laneCol, sumBlend);
            summerGrad *= (1.0 - anyRoadMask * 0.72);
          }
        }

        vec3 baseCol = mix(summerCol, winterCol, snowCoverage);
        float streamWaterMask = 0.0;
        float streamStoneMask = 0.0;
        if (uStreamEnabled > 0.5) {
          vec3 streamSdf = texture2D(uStreamMap, vSurfUv).rgb;
          if (streamSdf.r > 0.10) {
            float waterCov = smoothstep(0.32, 0.62, streamSdf.r) * (1.0 - anyRoadMask * 0.90);
            float bankCov = smoothstep(0.12, 0.36, streamSdf.r) * (1.0 - waterCov) * (1.0 - anyRoadMask * 0.90);
            float streamProg = streamSdf.g;

            // Wider, softer, ~15% lighter terrain bed under-color to seal LOD seams cleanly without stripes
            vec3 winterWater = mix(vec3(0.145, 0.285, 0.525), vec3(0.118, 0.252, 0.490), streamProg);
            vec3 summerWater = mix(vec3(0.092, 0.210, 0.420), vec3(0.074, 0.180, 0.380), streamProg);
            vec3 riverCol = mix(summerWater, winterWater, snowCoverage);

            // Subtle Carpathian wet slate stones (grey dots) on bed/bank
            float sDist = length(vViewPosition);
            float sDetail = smoothstep(130.0, 14.0, sDist);
            float cobbleCluster = smoothstep(0.32, 0.76, perlinNoise(vSnowWorldPos.xz * 3.2));

            vec2 stCell1 = vSnowWorldPos.xz * 22.0;
            vec2 ip1 = floor(stCell1);
            vec2 fp1 = fract(stCell1);
            vec2 rnd1 = cellHash2(ip1);
            float d1 = length(fp1 - (0.24 + 0.52 * rnd1));
            float keep1 = step(0.56 - 0.20 * cobbleCluster - 0.12 * (1.0 - waterCov), rnd1.x);
            float stone1 = smoothstep(0.22, 0.10, d1) * keep1;

            vec2 stCell2 = vSnowWorldPos.xz * 46.0 + vec2(7.3, 4.1);
            vec2 ip2 = floor(stCell2);
            vec2 fp2 = fract(stCell2);
            vec2 rnd2 = cellHash2(ip2);
            float d2 = length(fp2 - (0.24 + 0.52 * rnd2));
            float keep2 = step(0.60 - 0.20 * cobbleCluster, rnd2.y);
            float stone2 = smoothstep(0.20, 0.09, d2) * keep2;

            float stoneAmt = clamp(stone1 + stone2 * 0.75, 0.0, 1.0) * sDetail;
            float stoneTone = fract(rnd1.y * 5.7 + rnd2.x * 3.1);
            vec3 stoneCol = mix(vec3(0.24, 0.26, 0.29), vec3(0.45, 0.47, 0.50), stoneTone);
            riverCol = mix(riverCol, stoneCol, stoneAmt * 0.65);

            if (bankCov > 0.005) {
              vec3 winterBank = mix(vec3(0.80, 0.85, 0.90), stoneCol * 1.15, stoneAmt * 0.40);
              vec3 summerBank = mix(vec3(0.22, 0.26, 0.20), stoneCol * 0.95, stoneAmt * 0.45);
              vec3 bankCol = mix(summerBank, winterBank, snowCoverage);
              baseCol = mix(baseCol, bankCol, bankCov * mix(0.26, 0.18, snowCoverage));
            }

            float bedStrength = waterCov * mix(0.78, 0.72, snowCoverage);
            baseCol = mix(baseCol, riverCol, bedStrength);
            streamWaterMask = bedStrength;
            streamStoneMask = clamp(stoneAmt * bedStrength + bankCov * stoneAmt * 0.35, 0.0, 1.0);
          }
        }
        diffuseColor.rgb *= baseCol;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${u?"if (vValleyBlend > 0.001) { normal = normalize(mix(normal, normalize(normalMatrix * normalize(vValleyObjNormal)), vValleyBlend)); }":""}
        if (summerWeight > 0.01) {
          normal = normalize(normal + (normalMatrix * vec3(-summerGrad.x, 0.0, -summerGrad.y)) * summerWeight);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float winterRough = 0.62;
        if (snowCoverage > 0.001) {
          winterRough = mix(0.62, 0.34, surf.r);
          winterRough = mix(winterRough, 0.78, surf.g * 0.4);
          winterRough = mix(winterRough, 0.86, villageMask);
          winterRough = mix(winterRough, 0.90, mainMask);
        }
        float summerRough = mix(0.92, 0.80, summerReliefH);
        summerRough = mix(summerRough, 0.91, anyRoadMask);
        roughnessFactor = mix(summerRough, winterRough, snowCoverage);
        if (streamWaterMask > 0.01) {
          float riverRough = mix(mix(0.22, 0.32, snowCoverage), 0.74, streamStoneMask);
          roughnessFactor = mix(roughnessFactor, riverRough, streamWaterMask);
        }`).replace("#include <dithering_fragment>",`// Subtle view-dependent snow crystal micro-sparkle glints on sunlit slopes
        if (snowCoverage > 0.01) {
          vec3 halfVecView = normalize(normalize(vSunDirView) + normalize(vViewPosition));
          float glintCell = snowHash(floor(vSnowWorldPos * 14.0));
          float glintMask = smoothstep(0.965, 0.998, glintCell);
          float specAlign = pow(max(dot(normalize(normal), halfVecView), 0.0), 36.0);
          gl_FragColor.rgb += vec3(0.32, 0.35, 0.40) * glintMask * specAlign * (1.0 - anyRoadMask) * (1.0 - streamWaterMask) * snowCoverage;
        }
        #include <dithering_fragment>`)},f}function $y(){const i={value:0},t=new Jn({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function Qy(i=!1){const t={value:1},e={value:1},n=new Jn({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:Ro});return n.userData.treeSnowUniform=t,n.userData.treeScaleUniform=e,n.customProgramCacheKey=()=>i?"spruce_season_exp_v1":"spruce_season_v1",n.onBeforeCompile=s=>{s.uniforms.uTreeSnow=t,s.uniforms.uTreeScale=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTreeScale;
        varying vec3 vTreeLocal;
        varying vec3 vTreeWorldPos;
        varying float vTreeSeed;
        ${i?"varying float vTreeSnowKeep;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTreeLocal = position;
        transformed *= uTreeScale;
        vTreeSeed = 0.37;
        vec4 treeWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          vTreeSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          treeWorld = instanceMatrix * treeWorld;
        #endif
        treeWorld = modelMatrix * treeWorld;
        vTreeWorldPos = treeWorld.xyz;`),i&&(s.vertexShader=s.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vTreeSnowKeep = 1.0;
        #ifdef USE_INSTANCING_COLOR
          if (vColor.b > 0.45) {
            vColor.b -= 0.50;
            vTreeSnowKeep = 0.0;
          }
        #endif`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTreeSnow;
        varying vec3 vTreeLocal;
        varying vec3 vTreeWorldPos;
        varying float vTreeSeed;
        ${i?"varying float vTreeSnowKeep;":""}

        float spruceHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        // Crisp world-space white/white-ish snow squares with elevation-scaled opacity & coverage
        if (uTreeSnow > 0.001) {
          vec3 sqCell = floor(vTreeWorldPos * 13.5);
          float sqH = spruceHash3(sqCell);
          float elevT = smoothstep(10.0, 58.0, vTreeWorldPos.y);
          float crown = smoothstep(0.08, 0.85, vTreeLocal.y);
          float thresh = (vTreeLocal.y > 0.88 ? 0.40 : mix(0.88, 0.58, crown)) - mix(0.04, 0.13, elevT);
          float isSnow = step(thresh, sqH);
          float alphaExp = mix(0.50, 0.333, elevT);
          float sqAlpha = pow(max(spruceHash3(sqCell + vec3(19.3, 7.1, 31.7)), 0.0001), alphaExp);
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha * uTreeSnow${i?" * vTreeSnowKeep":""});
        }
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},n}function Jy(i=null){const t=i||{value:1},e=new Jn({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vPlatWorldPos;
        varying vec3 vPlatWorldNormal;
        varying vec3 vPlatLocalPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlatLocalPos = position;
        vPlatWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vPlatWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uPlatSnow;
        varying vec3 vPlatWorldPos;
        varying vec3 vPlatWorldNormal;
        varying vec3 vPlatLocalPos;

        float platSnowHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float platSnowMask = 0.0;
        if (uPlatSnow > 0.001 && vPlatWorldNormal.y > 0.5) {
          vec3 sqCell = floor(vPlatWorldPos * 16.0);
          float sqH = platSnowHash3(sqCell);
          float inBoardingLane = step(abs(vPlatLocalPos.x - 0.27), 0.14);
          float thresh = mix(0.42, 0.62, inBoardingLane);
          float isSnow = step(thresh, sqH);
          float sqAlpha = pow(max(platSnowHash3(sqCell + vec3(19.3, 7.1, 31.7)), 0.0001), 0.45);
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          platSnowMask = isSnow * sqAlpha * uPlatSnow;
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, platSnowMask);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function tw(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const u=a()*256,f=a()*256,g=1+a()*5,x=4+a()*24;a()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):a()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(u,f,g,x),s.fillRect(u,f,g,x)}const r=new eh(t);r.wrapS=fa,r.wrapT=fa,r.colorSpace=Ps;const l=new eh(n);return l.wrapS=fa,l.wrapT=fa,new Jn({map:r,roughnessMap:l,roughness:.72,metalness:.38})}function ew(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64),s=n.data,o=Math.PI*2;for(let c=0;c<64;c++){const u=c/64*o;for(let f=0;f<64;f++){const g=f/64*o,x=Math.sin(g*2+Math.sin(u*2)*1.1),_=Math.cos(g*3-u*2+.7),v=Math.sin(u*4+Math.cos(g*2)*1.3),d=.72+.14*x+.08*_+.06*v,m=Math.max(0,Math.min(255,Math.round(d*255))),A=(c*64+f)*4;s[A]=m,s[A+1]=m,s[A+2]=m,s[A+3]=255}}e.putImageData(n,0,0);const a=new eh(t);a.wrapS=fa,a.wrapT=fa,a.colorSpace=go,a.magFilter=ds,a.minFilter=ds;const r={value:0},l=new $o({color:16777215,transparent:!0,opacity:.62,depthWrite:!1,side:Ro,fog:!0});return l.userData.timeUniform=r,l.customProgramCacheKey=()=>"ghost_spectral_v1",l.onBeforeCompile=c=>{c.uniforms.uGhostTex={value:a},c.uniforms.uGhostTime=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vGhostViewNormal;
        varying vec3 vGhostViewDir;
        varying vec3 vGhostWorldPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 gN = normal;
        vec4 gPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          gN = mat3(instanceMatrix) * gN;
          gPos = instanceMatrix * gPos;
        #endif
        vec4 gWorldPos = modelMatrix * gPos;
        vGhostWorldPos = gWorldPos.xyz;
        vGhostViewNormal = normalize(normalMatrix * gN + vec3(0.0, 0.0, 1e-5));
        vGhostViewDir = normalize(-(viewMatrix * gWorldPos).xyz);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uGhostTex;
        uniform float uGhostTime;
        varying vec3 vGhostViewNormal;
        varying vec3 vGhostViewDir;
        varying vec3 vGhostWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 gN = normalize(vGhostViewNormal);
        vec3 gV = normalize(vGhostViewDir);
        float gFresnel = pow(1.0 - abs(dot(gN, gV)), 1.65);
        vec2 gUv = vec2(
          (vGhostWorldPos.x + vGhostWorldPos.z) * 0.42,
          vGhostWorldPos.y * 0.75 - uGhostTime * 0.22
        );
        float gWisp = texture2D(uGhostTex, gUv).r;
        float gPulse = 0.92 + 0.08 * sin(uGhostTime * 1.9 + vGhostWorldPos.y * 1.4);
        vec3 gCore = vec3(0.20, 0.72, 0.88);
        vec3 gRim = vec3(0.82, 1.05, 1.05);
        diffuseColor.rgb = mix(gCore * (0.78 + 0.34 * gWisp), gRim, gFresnel * 0.78) * gPulse;
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`)},l}function nw({sunDirUniform:i=null,snowMixUniform:t=null}={}){return new ps({uniforms:{uSunDir:i||{value:new y(.5,.7,.5).normalize()},uSunIntensity:{value:1.4},uSnowMix:t||{value:1},uFogColor:{value:new Ut("#d2e2f2")},uFogDensity:{value:68e-5},uTint:{value:new Ut("#ffffff")}},vertexShader:`
      attribute float aAlong;
      attribute float aFade;
      attribute vec3 aTangent;
      attribute vec3 aRight;

      varying vec2 vUv;
      varying float vAlong;
      varying float vFade;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vTangentW;
      varying vec3 vRightW;
      varying float vViewDist;

      void main() {
        vUv = uv;
        vAlong = aAlong;
        vFade = aFade;
        vTangentW = aTangent;
        vRightW = aRight;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vec4 mvPos = viewMatrix * worldPos;
        vViewDist = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform float uSunIntensity;
      uniform float uSnowMix;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uTint;

      varying vec2 vUv;
      varying float vAlong;
      varying float vFade;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vTangentW;
      varying vec3 vRightW;
      varying float vViewDist;

      void main() {
        float snowFade = smoothstep(0.15, 0.65, uSnowMix);
        if (snowFade <= 0.005 || vFade <= 0.005) discard;

        float u = vUv.x;
        float edgeVarL = 0.045 * sin(vAlong * 0.78 + 0.4) + 0.028 * sin(vAlong * 1.95 - 1.2);
        float edgeVarR = 0.045 * sin(vAlong * 0.91 - 0.9) + 0.025 * sin(vAlong * 2.25 + 0.7);
        float edgeMask = smoothstep(0.0 + edgeVarL, 0.25 + edgeVarL, u) * smoothstep(1.0 + edgeVarR, 0.75 + edgeVarR, u);
        if (edgeMask <= 0.005) discard;

        // Subtle organic along-track ski sway
        float sway = 0.026 * sin(vAlong * 1.45) + 0.013 * sin(vAlong * 3.6 + 1.1);
        float uw = u + sway;

        // 4 subtle longitudinal ski-compaction ruts across the uptrack with along-track variation
        float w0 = 0.78 + 0.22 * sin(vAlong * 0.61);
        float w1 = 0.85 + 0.15 * cos(vAlong * 0.83 + 1.3);
        float w2 = 0.85 + 0.15 * sin(vAlong * 0.73 + 2.4);
        float w3 = 0.78 + 0.22 * cos(vAlong * 0.57 + 0.5);
        float d0 = (uw - 0.30) / 0.055;
        float d1 = (uw - 0.43) / 0.055;
        float d2 = (uw - 0.57) / 0.055;
        float d3 = (uw - 0.70) / 0.055;
        float e0 = exp(-d0 * d0) * w0;
        float e1 = exp(-d1 * d1) * w1;
        float e2 = exp(-d2 * d2) * w2;
        float e3 = exp(-d3 * d3) * w3;
        float ruts = clamp(e0 + e1 + e2 + e3, 0.0, 1.0);

        // Analytical cross-track derivative for micro-normal tilt
        float dRutDu =
          -2.0 * (d0 / 0.055) * e0
          -2.0 * (d1 / 0.055) * e1
          -2.0 * (d2 / 0.055) * e2
          -2.0 * (d3 / 0.055) * e3;

        // Low-cost pure-ALU patchy wind-blown snow & fine grain breakup
        float patchVar = 0.62 + 0.38 * (0.5 + 0.5 * sin(vAlong * 0.43 + u * 4.2) * cos(vAlong * 1.17 - u * 3.1));
        float grain = 0.88 + 0.12 * sin(vAlong * 5.7 + u * 31.0) * cos(vAlong * 3.3 - u * 19.0);

        // Distance-faded fine brushed longitudinal ski-edge lines
        float fineDistFade = smoothstep(140.0, 26.0, vViewDist);
        float fineWaveA = sin((uw + 0.008 * sin(vAlong * 2.3)) * 88.0);
        float fineWaveB = sin((u - sway * 0.45) * 145.0);
        float fineLines = (0.55 * fineWaveA + 0.45 * fineWaveB) * fineDistFade;
        float fineDerivative = (0.55 * cos((uw + 0.008 * sin(vAlong * 2.3)) * 88.0) + 0.45 * cos((u - sway * 0.45) * 145.0)) * fineDistFade;

        vec3 N = normalize(vNormalW);
        vec3 T = normalize(vTangentW);
        vec3 R = normalize(vRightW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(L + V);

        float normalTilt = clamp((-dRutDu * 0.028 + fineDerivative * 0.14) * edgeMask, -0.45, 0.45);
        vec3 Nrut = normalize(N + R * normalTilt);

        // Specular polish & anisotropic side-to-side longitudinal sheen
        float sunVis = smoothstep(0.02, 0.25, uSunIntensity);
        float NdotH = max(dot(Nrut, H), 0.0);
        float broadSheen = pow(NdotH, 16.0) * (0.34 + 0.30 * ruts);
        float aniso = 1.0 - abs(dot(T, H));
        float fineMask = smoothstep(-0.15, 0.85, fineLines);
        float lineGlint = pow(NdotH, 68.0) * fineMask * aniso * 1.15;
        float sideGrazing = pow(1.0 - max(dot(N, V), 0.0), 2.1) * (0.28 + 0.52 * fineMask) * (0.45 + 0.55 * ruts);
        float specTotal = (broadSheen + lineGlint + sideGrazing * 0.42) * sunVis * 0.62 * patchVar;

        // Crisp cool icy-snow compression base + polished specular highlight
        vec3 baseBed = mix(vec3(0.89, 0.94, 0.99), vec3(0.75, 0.84, 0.94), ruts * 0.65) * uTint;
        baseBed += vec3(0.03, 0.04, 0.05) * fineLines * grain * uTint;
        vec3 specCol = vec3(0.95, 0.98, 1.0) * specTotal * (0.45 + 0.45 * min(uSunIntensity, 1.6));
        vec3 trackRgb = baseBed + specCol;

        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
        vec3 finalRgb = mix(trackRgb, uFogColor, clamp(fogFactor, 0.0, 1.0));

        float baseAlpha = 0.50 * (0.19 + 0.22 * ruts + 0.07 * fineMask + min(0.28, specTotal * 0.40)) * edgeMask * vFade * snowFade * patchVar * grain;
        float finalAlpha = clamp(baseAlpha, 0.0, 0.36) * (1.0 - 0.85 * fogFactor);
        if (finalAlpha < 0.005) discard;

        gl_FragColor = vec4(finalRgb, finalAlpha);
      }
    `,transparent:!0,blending:pr,depthTest:!0,depthWrite:!1,side:Ro,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const Rn=new Ln().makeScale(0,0,0);function iw({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new al,o=new al,a=new al,r=new Ln,l=new Ln,c=new y,u=new Wo,f={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function g(w){w.updateMatrixWorld(),w.matrixWorldInverse.copy(w.matrixWorld).invert(),c.setFromMatrixPosition(w.matrixWorld);const P=(R,z,L)=>{const b=Math.min(z,w.fov+R),S=w.near*Math.tan(ue.degToRad(.5*b))/w.zoom,U=2*S,Y=w.aspect*U,Z=-.5*Y;r.makePerspective(Z,Z+Y,S,S-U,w.near,w.far),l.multiplyMatrices(r,w.matrixWorldInverse),L.setFromProjectionMatrix(l)};P(i,135,s),P(t,145,o),P(e,162,a),f.skiersVisible=0,f.skiersCulled=0,f.skiersTrailOnly=0,f.carriersVisible=0,f.carriersCulled=0,f.wheelsVisible=0,f.wheelsCulled=0,f.treeChunksVisible=0,f.treeChunksCulled=0,f.treesVisible=0,f.treesCulled=0}function x(w,P=.6){return u.set(w,P),s.intersectsSphere(u)}function _(w,P=1.2){return u.set(w,P),o.intersectsSphere(u)}function v(w){return s.intersectsBox(w)}function d(w){return a.intersectsBox(w)||w.distanceToPoint(c)<=n}function m(w,P=1.4){return u.set(w,P),a.intersectsSphere(u)||A(w,n+P)}function A(w,P){const R=w.x-c.x,z=w.y-c.y,L=w.z-c.z;return R*R+z*z+L*L<=P*P}function C(){return{...f}}return{camPos:c,stats:f,updateFromCamera:g,isInVisualView:x,isInTrailView:_,isBoxInVisualView:v,isBoxInForestView:d,isInForestView:m,isWithinDist:A,getStats:C}}const lf={CENTER_1:!1,CENTER_2:!0};function Pp(i,t,e,n,s,o,a,r){const l=t.pos[0]-e.x*o,c=t.pos[2]-e.z*o,u=t.pos[0]-e.x*a,f=t.pos[2]-e.z*a,g=s+.18,x=l-n.x*g,_=c-n.z*g,v=l+n.x*g,d=c+n.z*g,m=u-n.x*g,A=f-n.z*g,C=u+n.x*g,w=f+n.z*g,P=r?r(x,_):t.pos[1],R=r?r(v,d):t.pos[1],z=r?r(m,A):t.pos[1],L=r?r(C,w):t.pos[1],b=Math.min(P,R)-.02,S=.5*(z+L)+.36,U=Math.min(z,L)-.26,Y=[x,b,_],Z=[v,b,d],Q=[m,S,A],nt=[C,S,w],j=[m,U,A],lt=[C,U,w],X=new Float32Array([...Y,...Z,...nt,...Y,...nt,...Q,...j,...Q,...nt,...j,...nt,...lt,...Y,...Q,...j,...Z,...lt,...nt,...Y,...lt,...Z,...Y,...j,...lt]),N=new li;return N.setAttribute("position",new Ye(X,3)),N.setAttribute("uv",new Ye(new Float32Array(48),2)),N.computeVertexNormals(),i.push(N),{topStationPos:new y(t.pos[0],t.pos[1],t.pos[2]),tVec:e.clone(),rightVec:n.clone(),startOffsetU:o,endOffsetU:a,halfW:g,yStart:b,yEndTop:S}}function Bs(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),a=new Uint32Array(e);let r=0,l=0;for(const u of i){const f=u.attributes.position.array,g=u.attributes.normal.array,x=u.attributes.uv?u.attributes.uv.array:null,_=u.attributes.position.count;if(n.set(f,r*3),s.set(g,r*3),x&&o.set(x,r*2),u.index){const v=u.index.array;for(let d=0;d<v.length;d++)a[l+d]=v[d]+r;l+=v.length}else{for(let v=0;v<_;v++)a[l+v]=r+v;l+=_}r+=_}const c=new li;return c.setAttribute("position",new Ye(n,3)),c.setAttribute("normal",new Ye(s,3)),c.setAttribute("uv",new Ye(o,2)),c.setIndex(new Ye(a,1)),c}function Li(i,t,e,n,s,o=6){const a=new y().subVectors(e,t),r=a.length();if(r<1e-4)return;const l=new Pi(s,n,r,o),c=new y().addVectors(t,e).multiplyScalar(.5),u=new Vi().setFromUnitVectors(new y(0,1,0),a.clone().normalize()),f=new Ln().compose(c,u,new y(1,1,1));l.applyMatrix4(f),i.push(l)}function To(i,t,e,n,s,o,a,r,l=0){const c=new He(o,a,r);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function cu(i,t,e,n,s,o){const a=new y().subVectors(e,t),r=a.length();if(r<1e-4)return;const l=a.normalize(),c=o.clone().addScaledVector(l,-o.dot(l));c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();const u=new y().crossVectors(l,c).normalize();c.crossVectors(u,l).normalize();const f=new y().addVectors(t,e).multiplyScalar(.5),g=new Ln().makeBasis(u,l,c);g.setPosition(f);const x=new He(n,r,s);x.applyMatrix4(g),i.push(x)}function hu(i,t,e,n,s,o,a,r,l,c=!0){const u=t-o.x*a,f=e-o.z*a,g=t+o.x*a,x=e+o.z*a,_=t-o.x*r,v=e-o.z*r,d=t+o.x*r,m=e+o.z*r,A=l?l(_,v):n,C=l?l(d,m):n,w=new y(u,s,f),P=new y(g,s,x),R=new y(_,A-.32,v),z=new y(d,C-.32,m);if(Li(i,R,w,.056,.042,4),Li(i,z,P,.056,.042,4),Li(i,w,P,.044,.044,4),c){const L=w.clone().lerp(P,.28),b=P.clone().lerp(w,.28),S=w.clone().lerp(R,Math.min(.45,.26/Math.max(.4,w.y-R.y))),U=P.clone().lerp(z,Math.min(.45,.26/Math.max(.4,P.y-z.y)));Li(i,S,L,.02,.02,4),Li(i,U,b,.02,.02,4)}return{lTop:w,rTop:P}}function sw(i,t,e,n=null,s={}){const{sampleTerrainNormal:o=null,snowMixUniform:a=null,sunDirUniform:r=null,centerConfig:l=lf}=s,c=new Set([2,3,4,6]),u=.55,f=4.55,g=3.65,x=1.6,_=.7,v=new rs,d=[],m=[],A=[],C=[],w=[],P=[],R=[],z=[],L=[],b=[],S=[],U=[],Y=[],Z=[],Q=[],nt=new Jn({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),j=new Jn({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),lt=new Jn({color:4482634,roughness:.64,metalness:.28,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),X=new Jn({color:9740186,roughness:.5,metalness:.48,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),N=new Jn({color:2500910,roughness:.55,metalness:.65}),B=new Jn({color:3356477,roughness:.65,metalness:.45}),G=24,ot={value:Array.from({length:G},()=>new ln(99999,99999))},st={value:0};if(s!=null&&s.enableExpPoleShader){const $=(gt,It)=>{const _e=gt.onBeforeCompile;gt.customProgramCacheKey=()=>`pole_black_${It}_v1`,gt.onBeforeCompile=(Te,ge)=>{_e&&_e(Te,ge),Te.uniforms.uBlackPoles=ot,Te.uniforms.uBlackPoleCount=st,Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
            varying vec2 vPoleWorldXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vec4 poleWPos = vec4(transformed, 1.0);
            #ifdef USE_INSTANCING
              poleWPos = instanceMatrix * poleWPos;
            #endif
            vPoleWorldXZ = (modelMatrix * poleWPos).xz;`),Te.fragmentShader=Te.fragmentShader.replace("#include <common>",`#include <common>
            uniform vec2 uBlackPoles[${G}];
            uniform int uBlackPoleCount;
            varying vec2 vPoleWorldXZ;`).replace("#include <color_fragment>",`#include <color_fragment>
            for (int i = 0; i < ${G}; i++) {
              if (i >= uBlackPoleCount) break;
              if (distance(vPoleWorldXZ, uBlackPoles[i]) < 0.72) {
                diffuseColor.rgb = vec3(0.015, 0.015, 0.02);
                break;
              }
            }`)}};$(nt,"blue"),$(j,"red"),$(lt,"green"),$(X,"silver"),$(B,"wheel")}function K($,gt){if(!(s!=null&&s.enableExpPoleShader))return;const It=st.value;for(let _e=0;_e<It;_e++){const Te=ot.value[_e];if((Te.x-$)*(Te.x-$)+(Te.y-gt)*(Te.y-gt)<.09)return}It<G&&(ot.value[It].set($,gt),st.value=It+1)}const W=new Jn({color:15231511,roughness:.48,metalness:.12}),rt=new Jn({color:16777215,roughness:.46,metalness:.24}),_t=new Jn({color:5520426,roughness:.86,metalness:.03}),dt=new Jn({color:15857404,roughness:.62,metalness:.02}),bt={value:1},ht=new Jn({color:13216126,roughness:.84,metalness:.02,flatShading:!0});ht.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",ht.onBeforeCompile=$=>{$.uniforms.uRampSnow=bt,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uRampSnow;
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;

        float rampHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        if (vRampWorldNormal.y > 0.35) {
          diffuseColor.rgb *= 0.72;
        }
        if (uRampSnow > 0.001) {
          vec3 sqCell = floor(vRampWorldPos * 19.0);
          float sqH = rampHash3(sqCell);
          float isSnow = step(0.46, sqH);
          float sqAlpha = pow(max(rampHash3(sqCell + vec3(19.3, 7.1, 31.7)), 0.0001), 0.40);
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha * uRampSnow);
        }`)};const tt=[],te=new Map,V=new y(0,1,0),E=new Ln,Mt=new Ln;for(const $ of i){const gt=$.type==="chair_lift",It=$.type==="rope_tow",_e=$.style==="tilted_green",Te=$.id===1?!l.CENTER_1:$.id===8?!l.CENTER_2:!!$.inactive,ge=$.id===4,je=!gt&&!It&&c.has($.id),Ze=ge?S:d,hn=ge?S:w,Je=ge?U:P,vn=ge?S:z,an=ge?Q:Y,oi=gt?1.85:It?.25:1.5,Un=gt?.27:It?.15:_e?.21:.22,De=gt?.085:.062,Mn=gt?.055:.04,en=$.pylons.map(Nn=>({...Nn,pos:[...Nn.pos]})),Ge=gt||!It?[]:null;Ge&&te.set($.id,Ge);let An=0;if(je&&en.length>=2){const Nn=en[1].pos[0]-en[0].pos[0],Ae=en[1].pos[2]-en[0].pos[2],Bn=Math.hypot(Nn,Ae)||1,ls=Nn/Bn,Xi=Ae/Bn;en[0].pos[0]-=ls*u,en[0].pos[2]-=Xi*u,e&&(en[0].pos[1]=e(en[0].pos[0],en[0].pos[2])),An=u}const zn=[],jn=[],ei=[];let Is=null,zi=null,$i=null,ks=null,Io=null;for(let Nn=0;Nn<en.length;Nn++){const Ae=en[Nn],Bn=gt&&!!Ae.is_mid_station,ls=gt&&Nn===en.length-1,Xi=!gt&&!It,Zi=Xi&&!!Ae.is_station,_s=Bn?.88:ls?oi*.5*1.16:It?Nn===0?.25:.24:_e?Zi?Nn===0?$.id===8?.6:1:.95:Ae.is_entry?$.id===8?1.08*.8:1.08:oi*.9:Zi?je?oi/1.5*.7:oi/1.5:Xi?oi*.9:oi,Gi=It&&e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],Qe=new y(Ae.pos[0],Gi+_s,Ae.pos[2]);gt&&ei.push(new y(Qe.x,Qe.y+.035,Qe.z));const bs=Math.max(0,Nn-1),Es=Math.min(en.length-1,Nn+1),Sn=new y(en[Es].pos[0]-en[bs].pos[0],0,en[Es].pos[2]-en[bs].pos[2]).normalize(),Fn=new y(-Sn.z,0,Sn.x),qi=Qe.clone().addScaledVector(Fn,-Un),di=Qe.clone().addScaledVector(Fn,Un);if(Nn===0&&(zi=Sn.clone(),$i=Fn.clone()),Nn===en.length-1&&(ks=Sn.clone(),Io=Fn.clone()),gt){const Vn=Bn?De*.5:De,Hn=Bn?Mn*.5:Mn,ri=new y(Ae.pos[0],Ae.pos[1]-.18,Ae.pos[2]),yi=Qe.clone().add(new y(0,-.14,0));Li(d,ri,yi,Vn,Hn*1.04,6);const Ai=Qe.clone().add(new y(0,.03,0));Li(m,yi,Ai,Hn*1.08,Hn*1.04,6),Li(m,qi,di,Bn?.024:.03,Bn?.024:.03,5);const Ni=Qe.clone().add(new y(0,Bn?-.28:-.35,0)),$n=Bn?.015:.019;if(Li(m,Ni,qi.clone().lerp(Qe,.25),$n,$n,4),Li(m,Ni,di.clone().lerp(Qe,.25),$n,$n,4),Ge){const cs=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1];Ge.push({base:[Ae.pos[0],cs,Ae.pos[2]],top:[Qe.x,Qe.y,Qe.z],segments:[[[Ae.pos[0],cs-.1,Ae.pos[2]],[Qe.x,Qe.y+.03,Qe.z],.13],[[qi.x,qi.y,qi.z],[di.x,di.y,di.z],.11]]})}}else if(_e&&Ae.is_station){const Vn=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],Hn=new y(Ae.pos[0],Vn-.32,Ae.pos[2]),ri=new y(Ae.pos[0],Qe.y-.1,Ae.pos[2]);cu(A,Hn,ri,.14,.14,Sn),E.makeBasis(Fn.clone().negate(),V,Sn),Mt.makeTranslation(Ae.pos[0],Qe.y-.17,Ae.pos[2]);const yi=Mt.clone().multiply(E);To(A,yi,0,0,0,.26,.16,.28),Ge&&Ge.push({base:[Ae.pos[0],Vn,Ae.pos[2]],top:[Qe.x,Qe.y,Qe.z],segments:[[[Ae.pos[0],Vn-.1,Ae.pos[2]],[Qe.x,Qe.y,Qe.z],.22],[[qi.x,qi.y,qi.z],[di.x,di.y,di.z],.16]]}),$.id===8&&Nn===en.length-1&&(Is=Pp(R,Ae,Sn,Fn,Un,x,_,e))}else if(_e){const ri=Ae.pos[0]+Fn.x*.21,yi=Ae.pos[2]+Fn.z*.21,Ai=e?e(ri,yi):Ae.pos[1],Ni=new y(ri,Ai-.3,yi),$n=new y(Ae.pos[0]+Fn.x*-.11,Qe.y-.03,Ae.pos[2]+Fn.z*-.11);cu(A,Ni,$n,.095,.125,Sn),E.makeBasis(Fn.clone().negate(),V,Sn),Mt.makeTranslation(ri,Ai+.02,yi),To(z,Mt.clone().multiply(E),0,0,0,.14,.12,.16);const cs=Un+.055,vs=Qe.clone().addScaledVector(Fn,-cs),Ms=Qe.clone().addScaledVector(Fn,cs);cu(C,vs,Ms,.052,.064,Sn),Mt.makeTranslation($n.x,Qe.y+.025,$n.z),To(C,Mt.clone().multiply(E),0,0,0,.15,.048,.088),Ge&&Ge.push({base:[ri,Ai,yi],top:[Qe.x,Qe.y,Qe.z],segments:[[[ri,Ai-.05,yi],[$n.x,$n.y,$n.z],.13],[[vs.x,vs.y,vs.z],[Ms.x,Ms.y,Ms.z],.11]]})}else if(!It&&Ae.is_station){const Vn=Qe.y+.06,Hn=.24,ri=Un+.13,yi=ri+.12,Ai=hu(Ze,Ae.pos[0]+Sn.x*Hn,Ae.pos[2]+Sn.z*Hn,Ae.pos[1],Vn,Fn,ri,yi,e,!1),Ni=hu(Ze,Ae.pos[0]-Sn.x*Hn,Ae.pos[2]-Sn.z*Hn,Ae.pos[1],Vn,Fn,ri,yi,e,!1);Li(Ze,Ai.lTop,Ni.lTop,.04,.04,4),Li(Ze,Ai.rTop,Ni.rTop,.04,.04,4),E.makeBasis(Fn.clone().negate(),V,Sn),Mt.makeTranslation(Ae.pos[0],Vn+.03,Ae.pos[2]);const $n=Mt.clone().multiply(E),cs=.44,vs=ri*1.48,Ms=Hn*2+.3,Us=Math.cos(cs)*vs*.5,zs=Math.sin(cs)*vs*.5;if(To(hn,$n,-Us,zs,0,vs,.028,Ms,cs),To(hn,$n,Us,zs,0,vs,.028,Ms,-cs),To(Je,$n,-Us,zs+.036,0,vs*1.04,.052,Ms+.03,cs),To(Je,$n,Us,zs+.036,0,vs*1.04,.052,Ms+.03,-cs),To(Je,$n,0,zs*2+.044,0,.09,.048,Ms+.03,0),Ge){const Ks=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],oo=Vn+.03+zs*2+.05;Ge.push({base:[Ae.pos[0],Ks,Ae.pos[2]],top:[Qe.x,oo,Qe.z],segments:[[[Ae.pos[0]-Fn.x*yi,Ks,Ae.pos[2]-Fn.z*yi],[Ai.lTop.x,Vn,Ai.lTop.z],.15],[[Ae.pos[0]+Fn.x*yi,Ks,Ae.pos[2]+Fn.z*yi],[Ai.rTop.x,Vn,Ai.rTop.z],.15],[[Ae.pos[0]-Fn.x*ri,Vn+.06,Ae.pos[2]-Fn.z*ri],[Ae.pos[0]+Fn.x*ri,Vn+.06,Ae.pos[2]+Fn.z*ri],.24]]})}$.id===3&&Nn===en.length-1&&(Is=Pp(R,Ae,Sn,Fn,Un,f,g,e))}else if(It){E.makeBasis(Fn.clone().negate(),V,Sn),Mt.makeTranslation(Ae.pos[0],Gi,Ae.pos[2]);const Vn=Mt.clone().multiply(E);Nn===0?(To(d,Vn,0,.04,.02,.22,.2,.26),To(z,Vn,0,.146,.02,.23,.015,.27),To(d,Vn,0,.05,.16,.13,.2,.12)):To(d,Vn,0,.035,-.02,.19,.18,.22),Li(C,new y(Ae.pos[0],Gi+.08,Ae.pos[2]),new y(Ae.pos[0],Qe.y-.012,Ae.pos[2]),.028,.024,6)}else{const Vn=(Un+.12)*1.2,Hn=Vn+.12*1.2;if(hu(Ze,Ae.pos[0],Ae.pos[2],Ae.pos[1],Qe.y,Fn,Vn,Hn,e,!0),Ge){const ri=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],yi=[Ae.pos[0]-Fn.x*Hn,ri,Ae.pos[2]-Fn.z*Hn],Ai=[Ae.pos[0]+Fn.x*Hn,ri,Ae.pos[2]+Fn.z*Hn],Ni=[Qe.x-Fn.x*Vn,Qe.y,Qe.z-Fn.z*Vn],$n=[Qe.x+Fn.x*Vn,Qe.y,Qe.z+Fn.z*Vn];Ge.push({base:[Ae.pos[0],ri,Ae.pos[2]],top:[Qe.x,Qe.y,Qe.z],segments:[[yi,Ni,.13],[Ai,$n,.13],[Ni,$n,.13]]})}}if(Ae.is_station&&_e)Z.push({liftIdx:tt.length,pos:new y(Qe.x,Qe.y-.04,Qe.z),radius:Un*.98,wasVisible:!0});else if(Ae.is_station&&It)Z.push({liftIdx:tt.length,pos:new y(Qe.x,Qe.y-.012,Qe.z),radius:Un*.96,wasVisible:!0});else if(Ae.is_station)an.push({liftIdx:tt.length,pos:new y(Qe.x,Qe.y-.07,Qe.z),radius:Un*.95,wasVisible:!0});else if(Bn){const Hn=Qe.y+.02,ri=.05,yi=Hn+ri,Ai=yi+.036,Ni=new Vi().setFromUnitVectors(new y(1,0,0),Fn);for(const $n of[qi,di]){const cs=new y($n.x-Sn.x*.3,Ai,$n.z-Sn.z*.3),vs=new y($n.x+Sn.x*.3,Ai,$n.z+Sn.z*.3),Ms=new y($n.x,Qe.y,$n.z),Us=new y($n.x,Ai,$n.z);Li(m,cs,vs,.017,.017,5),Li(m,Ms,Us,.016,.016,4),Li(m,Ms,new y($n.x-Sn.x*.2,Ai,$n.z-Sn.z*.2),.012,.012,4),Li(m,Ms,new y($n.x+Sn.x*.2,Ai,$n.z+Sn.z*.2),.012,.012,4);for(let zs=-2;zs<=2;zs++){const Ks=zs*.15,oo=new Pi(ri,ri,.028,10);oo.rotateZ(Math.PI*.5),oo.applyQuaternion(Ni),oo.translate($n.x+Sn.x*Ks,yi,$n.z+Sn.z*Ks),z.push(oo)}}zn.push(new y(di.x-Sn.x*.3,Hn,di.z-Sn.z*.3)),zn.push(new y(di.x+Sn.x*.3,Hn,di.z+Sn.z*.3)),jn.push(new y(qi.x-Sn.x*.3,Hn,qi.z-Sn.z*.3)),jn.push(new y(qi.x+Sn.x*.3,Hn,qi.z+Sn.z*.3))}else for(const Vn of[qi,di]){const Hn=new Pi(.055,.055,.03,10);Hn.rotateZ(Math.PI*.5);const ri=new Vi().setFromUnitVectors(new y(1,0,0),Fn);Hn.applyQuaternion(ri),Hn.translate(Vn.x,gt||It?Vn.y:Vn.y-.04,Vn.z),vn.push(Hn)}if(!Bn){const Vn=gt?.02:It?0:-.02,Hn=_e?qi:di,ri=_e?di:qi;zn.push(Hn.clone().add(new y(0,Vn,0))),jn.push(ri.clone().add(new y(0,Vn,0)))}}const Do=(Nn,Ae=.013,Bn=L,ls=!1)=>{const Xi=[];let Zi=0;const _s=[0];for(let Gi=0;Gi<Nn.length-1;Gi++){const Qe=Nn[Gi],bs=Nn[Gi+1],Es=Qe.distanceTo(bs),Sn=4;for(let Fn=0;Fn<Sn;Fn++){const qi=Fn/Sn,di=(Fn+1)/Sn,Vn=new y().lerpVectors(Qe,bs,qi),Hn=new y().lerpVectors(Qe,bs,di),ri=ls||Es<1.5?0:.14*Math.min(Es/10,1.4),yi=ri*Math.sin(Math.PI*qi),Ai=ri*Math.sin(Math.PI*di);Vn.y-=yi,Hn.y-=Ai,Li(Bn,Vn,Hn,Ae,Ae,4),Xi.length===0&&Xi.push(Vn.clone()),Zi+=Vn.distanceTo(Hn),Xi.push(Hn.clone()),_s.push(Zi)}}return{samples:Xi,cumLens:_s,totalLen:Zi}},Qi=gt?.013/1.5:It?.0085:.013,is=gt?b:ge?S:L,Ds=Do(zn,Qi,is,It),Zs=Do(jn.slice().reverse(),Qi,is,It);if(gt&&ei.length>=2)for(let Bn=0;Bn<ei.length-1;Bn++){const ls=ei[Bn],Xi=ei[Bn+1],Zi=ls.distanceTo(Xi),_s=Zi<1.5?0:.24*Math.min(Zi/10,1.4);for(let Gi=0;Gi<6;Gi++){const Qe=Gi/6,bs=(Gi+1)/6,Es=new y().lerpVectors(ls,Xi,Qe),Sn=new y().lerpVectors(ls,Xi,bs);Es.y-=_s*Math.sin(Math.PI*Qe),Sn.y-=_s*Math.sin(Math.PI*bs),Li(b,Es,Sn,.013,.013,4)}}const js=new Lo;for(const Nn of Ds.samples)js.expandByPoint(Nn);for(const Nn of Zs.samples)js.expandByPoint(Nn);js.expandByScalar(gt?4:1.8);const Uo=gt?2.55:It?1.15:1.65*1.5*1.5,zo=Math.max(4,Math.floor(Ds.totalLen/Uo)),Kn=!gt,so=It,No=Kn&&zn.length>0&&jn.length>0?zn[zn.length-1].clone().add(jn[jn.length-1]).multiplyScalar(.5):null,Fo=Kn&&zn.length>0&&jn.length>0?zn[0].clone().add(jn[0]).multiplyScalar(.5):null,_o=Kn?Math.PI*Un:0,xs=Kn?Math.PI*Un:0,Ti=Kn?Ds.totalLen+_o+Zs.totalLen+xs:0,vo=gt?.62:It?.38:.72;tt.push({id:$.id,name:$.name,type:$.type,style:$.style||null,isChair:gt,isBabyLift:so,isClosedLoop:Kn,isGhost:ge,isInactive:Te,isReversed:_e,active:!Te,activeSpeedU:vo,poleH:oi,crossHalf:Un,upCable:Ds,downCable:Zs,topTurnCenter:No,topTurnFwd:ks,topTurnRight:Io,topArcLen:_o,botTurnCenter:Fo,botTurnFwd:zi,botTurnRight:$i,botArcLen:xs,loopLen:Ti,loopDist:Kn&&_e?.29*(Ti/(zo*2)):0,bounds:js,nCarriers:zo,speedU:Te?0:vo,phase:_e?.29/zo:0,carriers:[],midStation:$.mid_station||null,botExtendU:An,exitRamp:Is,rampStartOffsetU:$.id===3?f:$.id===8?x:0})}const yt=new nn(Bs(d),nt);if(yt.castShadow=!0,yt.receiveShadow=!0,v.add(yt),m.length>0){const $=new nn(Bs(m),j);$.castShadow=!0,$.receiveShadow=!0,v.add($)}if(A.length>0){const $=new nn(Bs(A),lt);$.castShadow=!0,$.receiveShadow=!0,v.add($)}if(C.length>0){const $=new nn(Bs(C),X);$.castShadow=!0,$.receiveShadow=!0,v.add($)}if(w.length>0){const $=new nn(Bs(w),_t);$.castShadow=!0,$.receiveShadow=!0,v.add($)}let Et=null;if(P.length>0&&(Et=new nn(Bs(P),dt),Et.castShadow=!0,Et.receiveShadow=!0,v.add(Et)),R.length>0){const $=new nn(Bs(R),ht);$.castShadow=!0,$.receiveShadow=!0,v.add($)}const Ft=new nn(Bs(z),B);Ft.castShadow=!0,v.add(Ft);const qt=[new Pi(1,1,.045,10),new He(1.92,.024,.14),new He(.14,.024,1.92),new Pi(.24,.24,.075,8)],Gt=Bs(qt),I=new ui(Gt,B,Math.max(1,Y.length));I.count=Y.length,v.add(I);const T=new ui(Gt,X,Math.max(1,Z.length));T.count=Z.length,v.add(T);const H=n||nt;if(S.length>0){const $=new nn(Bs(S),H);v.add($)}let O=null;U.length>0&&(O=new nn(Bs(U),H),v.add(O));const at=new ui(Gt,H,Math.max(1,Q.length));if(at.count=Q.length,v.add(at),L.length>0){const $=new nn(Bs(L),N);v.add($)}if(b.length>0){const $=new nn(Bs(b),N);$.castShadow=!0,v.add($)}let D=0,it=0,mt=0,pt=0;for(const $ of tt)$.isChair?pt+=$.nCarriers*2:$.isBabyLift?mt+=$.nCarriers*2:$.isGhost?it+=$.nCarriers*2:D+=$.nCarriers*2;const Ht=new Jn({color:9410206,roughness:.58,metalness:.08}),wt=[],oe=new Pi(.014,.015,.026,6);oe.translate(0,.012,0),wt.push(oe);const Me=new Pi(.01,.011,.185,6);Me.translate(0,.105,0),wt.push(Me);const Re=new Pi(.013,.014,.024,6);Re.translate(0,.195,0),wt.push(Re);const ce=new ui(Bs(wt),Ht,Math.max(1,mt));ce.count=mt,ce.castShadow=!0;const ie=new Pi(.0085,.0085,1,4);ie.translate(0,.5,0);const fe=new ui(ie,B,Math.max(1,D));fe.count=D;const Ee=new ui(ie,H,Math.max(1,it));Ee.count=it;const q=new Pi(.0145,.0145,1,5);q.translate(0,.5,0);const Yt=new ui(q,W,Math.max(1,D));Yt.count=D;const vt=new ui(q,H,Math.max(1,it));vt.count=it;const Xt=new Pi(.015,.015,.3,5);Xt.rotateZ(Math.PI*.5);const ae=new ui(Xt,B,Math.max(1,D));ae.count=D;const Jt=new ui(Xt,H,Math.max(1,it));Jt.count=it;const Ie=[];Li(Ie,new y(0,0,-.045),new y(0,0,.045),.015,.015,5),Li(Ie,new y(0,-.025,0),new y(0,-.004,0),.022,.022,6);const on=[new y(0,-.008,0),new y(-.088,-.042,0),new y(-.088,-.125,0),new y(.104,-.235,0),new y(.104,-.575,0),new y(.075,-.6,0),new y(-.082,-.6,0)];for(let $=0;$<on.length-1;$++)Li(Ie,on[$],on[$+1],.0115,.0115,5);Li(Ie,new y(-.088,-.575,.062),new y(-.088,-.495,.062),.008,.008,4),Li(Ie,new y(-.088,-.495,.062),new y(-.088,-.495,-.064),.008,.008,4),Li(Ie,new y(-.088,-.575,-.064),new y(-.088,-.415,-.064),.008,.008,4),Li(Ie,new y(.088,-.575,-.064),new y(.088,-.415,-.064),.008,.008,4),Li(Ie,new y(-.088,-.415,-.064),new y(.088,-.415,-.064),.008,.008,4);const gn=new He(.165,.026,.132);gn.translate(0,-.574,0),Ie.push(gn);for(const $ of[-.528,-.492,-.456,-.424]){const gt=new He(.16,.022,.018);gt.translate(0,$,-.062),Ie.push(gt)}const We=new ui(Bs(Ie),rt,pt);We.castShadow=!1;const ke=[],Se=new He(.05,.04,.09);Se.translate(0,-.01,0),ke.push(Se);const In=[new y(0,-.01,0),new y(-.088,-.08,0),new y(.104,-.235,0),new y(.104,-.575,0)];for(let $=0;$<In.length-1;$++)Li(ke,In[$],In[$+1],.02,.02,4);const Wn=new He(.175,.036,.145);Wn.translate(0,-.574,0),ke.push(Wn);const fn=new He(.175,.145,.03);fn.translate(0,-.482,-.06),ke.push(fn);const Bi=new $o({colorWrite:!1,depthWrite:!1}),ni=new ui(Bs(ke),Bi,pt);ni.castShadow=!0,ni.receiveShadow=!1;const Dn=($,gt)=>{We.setMatrixAt($,gt),ni.setMatrixAt($,gt)},ii=()=>{We.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0},Mi=[new Ut("#c9a83f"),new Ut("#3c6ca2"),new Ut("#b14340")];for(let $=0;$<pt;$++)We.setColorAt($,Mi[$%3]);We.instanceColor&&(We.instanceColor.needsUpdate=!0),v.add(fe,Yt,ae,Ee,vt,Jt,ce,We,ni);for(const $ of[I,T,at,fe,Yt,ae,Ee,vt,Jt,ce,We,ni])$.frustumCulled=!1;let bi=0,Oi=0,es=0,Ui=0;function Ei($,gt){const It=$.loopLen,_e=((gt.baseLoopS+$.loopDist)%It+It)%It,Te=$.upCable.totalLen,ge=Te+$.topArcLen,je=ge+$.downCable.totalLen;gt.loopS=_e,_e<Te?(gt.side="up",gt.segU=_e/Math.max(1e-5,Te)):_e<ge?(gt.side="top_turn",gt.segU=(_e-Te)/Math.max(1e-5,$.topArcLen)):_e<je?(gt.side="down",gt.segU=(_e-ge)/Math.max(1e-5,$.downCable.totalLen)):(gt.side="bot_turn",gt.segU=(_e-je)/Math.max(1e-5,$.botArcLen))}for(const $ of tt)if($.isClosedLoop){const gt=$.nCarriers*2;for(let It=0;It<gt;It++){const _e={baseLoopS:It/gt*$.loopLen,loopS:0,segU:0,baseU:0,side:"up",curLagU:0,riderS:0,guideRider:null,isGuiding:!1,anim:null,instIdx:$.isBabyLift?es++:$.isGhost?Oi++:bi++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0};Ei($,_e),_e.baseU=_e.side==="up"?_e.segU:0,$.carriers.push(_e)}}else for(let gt=0;gt<$.nCarriers;gt++)$.carriers.push({baseU:gt/$.nCarriers,side:"up",instIdx:$.isChair?Ui++:$.isGhost?Oi++:bi++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0}),$.carriers.push({baseU:$.style==="tilted_green"?(gt+.41)/$.nCarriers%1:gt/$.nCarriers,side:"down",instIdx:$.isChair?Ui++:$.isGhost?Oi++:bi++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0});{const $=[];for(const gt of tt)if(!(gt.isChair||gt.isBabyLift||gt.isGhost||gt.isInactive))for(const It of gt.carriers)$.push(It);if($.length>0){const gt=Math.max(1,Math.round($.length*.03));for(let It=0;It<gt;It++){const _e=It+Math.floor(Math.random()*($.length-It)),Te=$[_e];$[_e]=$[It],Te.isBroken=!0,Te.brokenType=Math.random()<.5?"no_stem_stick":"no_stick"}}}function yn($,gt,It,_e){const Te=Math.max(0,Math.min($.totalLen,gt)),ge=$.cumLens;let je=0,Ze=ge.length-1;for(;je+1<Ze;){const vn=je+Ze>>1;ge[vn]<=Te?je=vn:Ze=vn}const hn=Math.max(ge[Ze]-ge[je],1e-5),Je=(Te-ge[je])/hn;It.lerpVectors($.samples[je],$.samples[Ze],Je),_e.subVectors($.samples[Ze],$.samples[je]).normalize()}function dn($,gt,It,_e){const Te=(gt%1+1)%1*$.totalLen;yn($,Te,It,_e)}function ci($,gt,It){const _e=e?e(gt,It):0,Te=$.exitRamp;if(!Te)return _e;const ge=gt-Te.topStationPos.x,je=It-Te.topStationPos.z,Ze=-(ge*Te.tVec.x+je*Te.tVec.z),hn=ge*Te.rightVec.x+je*Te.rightVec.z,Je=(Te.startOffsetU-Ze)/Math.max(1e-4,Te.startOffsetU-Te.endOffsetU);return Je>=0&&Je<=1&&Math.abs(hn)<=Te.halfW?Math.max(_e,Te.yStart+(Te.yEndTop-Te.yStart)*Je):_e}function wi($,gt,It,_e){const Te=$.exitRamp;if(!Te)return;const ge=Te.startOffsetU-(Te.startOffsetU-Te.endOffsetU)*.42,je=($.isReversed?-1:1)*$.crossHalf*.92,Ze=Te.topStationPos.x-Te.tVec.x*ge+Te.rightVec.x*je,hn=Te.topStationPos.z-Te.tVec.z*ge+Te.rightVec.z*je,Je=Te.yStart+(Te.yEndTop-Te.yStart)*.42+.025;gt.anim={type:"ramp_throw",t:0,fallDur:.36,retractDur:1,startPos:It.clone(),landPos:new y(Ze,Je,hn),startYaw:_e}}function F($,gt,It){$.anim={type:"guide_retract",t:0,dur:.4,startPos:gt.clone(),startYaw:It}}let ft=null;{const $=De=>{const Mn=Math.max(0,Math.min(1,De));return Mn*Mn*(3-2*Mn)},gt=[],It=[],_e=[],Te=[],ge=[],je=[],Ze=[],hn=[],Je=new y,vn=new y,an=new y(0,1,0),oi=.252;let Un=0;for(const De of tt){if(De.isChair||De.type==="rope_tow"||De.isGhost||De.isInactive)continue;const Mn=De.isReversed?.042:-.042,en=De.upCable.totalLen,Ge=De.id===3?1.75:De.id===1||De.id===5?.95:De.id===8?.8:.55+(De.botExtendU||0),An=en-(De.rampStartOffsetU>0?De.rampStartOffsetU+.45:1);if(An<=Ge+.5)continue;const zn=Math.max(2,Math.ceil((An-Ge)/.65));for(let jn=0;jn<=zn;jn++){const ei=Ge+(An-Ge)*jn/zn;dn(De.upCable,ei/Math.max(en,1e-4),Je,vn);const Is=Math.hypot(vn.x,vn.z)||1,zi=vn.x/Is,$i=vn.z/Is,ks=-$i,Io=zi,Do=$((ei-Ge)/.75)*$((An-ei)/.75);for(let Qi=0;Qi<3;Qi++){const is=Qi*.5,Ds=Mn+(is-.5)*2*oi,Zs=Je.x+ks*Ds,js=Je.z+Io*Ds,Uo=(e?e(Zs,js):Je.y)+.015;o?o(Zs,js,an):an.set(0,1,0),gt.push(Zs,Uo,js),It.push(an.x,an.y,an.z),_e.push(is,ei),Te.push(ei),ge.push(Do),je.push(zi,0,$i),Ze.push(ks,0,Io)}if(jn<zn){const Qi=Un+jn*3,is=Qi+3;hn.push(Qi,Qi+1,is+1,Qi,is+1,is),hn.push(Qi+1,Qi+2,is+2,Qi+1,is+2,is+1)}}Un+=(zn+1)*3}if(hn.length>0){const De=new li;De.setAttribute("position",new hi(gt,3)),De.setAttribute("normal",new hi(It,3)),De.setAttribute("uv",new hi(_e,2)),De.setAttribute("aAlong",new hi(Te,1)),De.setAttribute("aFade",new hi(ge,1)),De.setAttribute("aTangent",new hi(je,3)),De.setAttribute("aRight",new hi(Ze,3)),De.setIndex(hn),ft=nw({sunDirUniform:r,snowMixUniform:a});const Mn=new nn(De,ft);Mn.name="TbarCompactedTracks",Mn.renderOrder=-1,Mn.frustumCulled=!1,v.add(Mn)}}const Lt=new y,kt=new y,ut=new y,ve=new y,we=new y,re=new Vi,Le=new y(1,1,1),Ke=new Ln,cn=new y(0,1,0);{let $=!1,gt=!1,It=!1,_e=!1,Te=!1,ge=!1,je=!1;for(let Ze=0;Ze<tt.length;Ze++){const hn=tt[Ze];if(hn.active)continue;for(const vn of hn.carriers){if(hn.isInactive&&hn.type==="t-bar"){vn.wasVisible=!0,wn(hn,vn,Lt,kt),_e=!0;continue}vn.wasVisible=!1,hn.isChair?(Dn(vn.instIdx,Rn),je=!0):hn.isBabyLift?(ce.setMatrixAt(vn.instIdx,Rn),ge=!0):hn.isGhost?(Ee.setMatrixAt(vn.instIdx,Rn),vt.setMatrixAt(vn.instIdx,Rn),Jt.setMatrixAt(vn.instIdx,Rn),Te=!0):(fe.setMatrixAt(vn.instIdx,Rn),Yt.setMatrixAt(vn.instIdx,Rn),ae.setMatrixAt(vn.instIdx,Rn),_e=!0)}const Je=(vn,an)=>{let oi=!1;for(let Un=0;Un<vn.length;Un++){const De=vn[Un];De.liftIdx===Ze&&(re.setFromAxisAngle(cn,0),Le.set(De.radius,1,De.radius),Ke.compose(De.pos,re,Le),an.setMatrixAt(Un,Ke),oi=!0)}return oi};Je(Y,I)&&($=!0),Je(Z,T)&&(gt=!0),Je(Q,at)&&(It=!0)}$&&(I.instanceMatrix.needsUpdate=!0),gt&&(T.instanceMatrix.needsUpdate=!0),It&&(at.instanceMatrix.needsUpdate=!0),_e&&(fe.instanceMatrix.needsUpdate=!0,Yt.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0),Te&&(Ee.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0,Jt.instanceMatrix.needsUpdate=!0),ge&&(ce.instanceMatrix.needsUpdate=!0),je&&ii()}const pn=$=>{const gt=Math.max(0,Math.min(1,$));return gt*gt*(3-2*gt)},On=($,gt,It)=>{let _e=(gt-$+Math.PI)%(Math.PI*2);return _e<0&&(_e+=Math.PI*2),$+(_e-Math.PI)*It};function qn($,gt,It,_e){var Mn,en;if($.isChair){const Ge=Math.atan2(_e.x,_e.z);return re.setFromAxisAngle(cn,Ge),Le.set(1,1,1),Ke.compose(It,re,Le),Dn(gt.instIdx,Ke),"chair"}if($.isBabyLift){if(gt.isOccupied?we.subVectors(gt.barPos,It):we.set(0,0,0),we.lengthSq()>1e-6)we.normalize();else{const Ge=Math.hypot(_e.x,_e.z)||1,An=_e.x/Ge,zn=_e.z/Ge,jn=-zn,ei=An;we.set(jn*.94-An*.22,-.18,ei*.94-zn*.22).normalize()}return re.setFromUnitVectors(cn,we),Le.set(1,1,1),Ke.compose(It,re,Le),ce.setMatrixAt(gt.instIdx,Ke),"babyStick"}const Te=Math.atan2(_e.x,_e.z);let ge,je=.18,Ze=.55;if(gt.isOccupied)ut.copy(gt.barPos),ge=gt.barYaw,je=.28,Ze=gt.isGuiding?.65:.4;else if(((Mn=gt.anim)==null?void 0:Mn.type)==="ramp_throw"){const Ge=gt.anim;if(Ge.t<Ge.fallDur){const An=Math.max(0,Ge.t/Ge.fallDur),zn=1-(1-An)*(1-An);ut.x=Ge.startPos.x+(Ge.landPos.x-Ge.startPos.x)*zn,ut.z=Ge.startPos.z+(Ge.landPos.z-Ge.startPos.z)*zn,ut.y=Ge.startPos.y+(Ge.landPos.y-Ge.startPos.y)*(An*An)+Math.sin(An*Math.PI)*.06,ut.y=Math.max(ut.y,ci($,ut.x,ut.z)+.025),ge=Ge.startYaw+Math.sin(An*Math.PI*.5)*.35,je=.28}else{const An=Math.min(1,(Ge.t-Ge.fallDur)/Ge.retractDur),zn=pn(An),jn=It.x,ei=It.y-.32,Is=It.z,zi=Math.sin(An*Math.PI*2.5)*(1-An)*An*.06;ut.x=Ge.landPos.x+(jn-Ge.landPos.x)*zn-_e.x*zi,ut.y=Ge.landPos.y+(ei-Ge.landPos.y)*zn,ut.z=Ge.landPos.z+(Is-Ge.landPos.z)*zn-_e.z*zi,ut.y=Math.max(ut.y,ci($,ut.x,ut.z)+.025),ge=On(Ge.startYaw+.35,Te,zn),je=.28+(.18-.28)*zn}Ze=.55}else if(((en=gt.anim)==null?void 0:en.type)==="guide_retract"){const Ge=gt.anim,An=Math.min(1,Ge.t/Ge.dur),zn=pn(An);ut.set(Ge.startPos.x+(It.x-Ge.startPos.x)*zn,Ge.startPos.y+(It.y-.32-Ge.startPos.y)*zn,Ge.startPos.z+(It.z-Ge.startPos.z)*zn),ge=On(Ge.startYaw,Te,zn),je=.28+(.18-.28)*zn,Ze=.6}else gt.isBroken&&gt.brokenType==="no_stem_stick"?(ut.set(It.x,It.y-.24,It.z),ge=Te):(ut.set(It.x,It.y-.32,It.z),ge=Te);we.subVectors(It,ut);const hn=Math.max(.05,we.length());we.multiplyScalar(1/hn);const Je=gt.isBroken&&gt.brokenType==="no_stem_stick",vn=Je?0:Math.min(je,hn*Ze),an=Math.max(.02,hn-vn);re.setFromUnitVectors(cn,we);const oi=$.isGhost?Ee:fe,Un=$.isGhost?vt:Yt,De=$.isGhost?Jt:ae;return Je?Un.setMatrixAt(gt.instIdx,Rn):(Le.set(1,vn,1),Ke.compose(ut,re,Le),Un.setMatrixAt(gt.instIdx,Ke)),ve.copy(ut).addScaledVector(we,vn),Le.set(1,an,1),Ke.compose(ve,re,Le),oi.setMatrixAt(gt.instIdx,Ke),gt.isBroken?De.setMatrixAt(gt.instIdx,Rn):(re.setFromAxisAngle(cn,ge),Le.set(1,1,1),Ke.compose(ut,re,Le),De.setMatrixAt(gt.instIdx,Ke)),$.isGhost?"ghostTbar":"tbar"}function wn($,gt,It,_e){return xi($,gt,It,_e),qn($,gt,It,_e)}function gi($){for(const gt of tt)if(!(!gt.active||gt.speedU===0))if(gt.isClosedLoop){gt.loopDist+=$*gt.speedU,gt.phase=gt.loopDist/gt.upCable.totalLen%1;for(const It of gt.carriers)if(Ei(gt,It),It.anim){It.anim.t+=$;const _e=It.anim.type==="ramp_throw"?It.anim.fallDur+It.anim.retractDur:It.anim.dur;It.anim.t>=_e&&(It.anim=null)}}else gt.phase=(gt.phase+$*gt.speedU/gt.upCable.totalLen)%1}function Tn($,gt,{hideCarriers:It=!0}={}){const _e=tt.find(Je=>Je.id===$);if(!_e)return!1;const Te=!!gt;if(_e.active===Te&&(Te||!It))return Te;_e.active=Te,_e.speedU=Te?_e.activeSpeedU:0;let ge=!1,je=!1,Ze=!1,hn=!1;for(const Je of _e.carriers)if(Te)Je.wasVisible=!1;else if(Je.isOccupied=!1,Je.riders.length=0,Je.anim=null,Je.guideRider=null,Je.isGuiding=!1,Je.curLagU=0,It)Je.wasVisible=!1,_e.isChair?(Dn(Je.instIdx,Rn),ge=!0):_e.isBabyLift?(ce.setMatrixAt(Je.instIdx,Rn),hn=!0):_e.isGhost?(Ee.setMatrixAt(Je.instIdx,Rn),vt.setMatrixAt(Je.instIdx,Rn),Jt.setMatrixAt(Je.instIdx,Rn),Ze=!0):(fe.setMatrixAt(Je.instIdx,Rn),Yt.setMatrixAt(Je.instIdx,Rn),ae.setMatrixAt(Je.instIdx,Rn),je=!0);else{Je.wasVisible=!0;const vn=wn(_e,Je,Lt,kt);vn==="chair"?ge=!0:vn==="babyStick"?hn=!0:vn==="ghostTbar"?Ze=!0:je=!0}return ge&&ii(),je&&(fe.instanceMatrix.needsUpdate=!0,Yt.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0),Ze&&(Ee.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0,Jt.instanceMatrix.needsUpdate=!0),hn&&(ce.instanceMatrix.needsUpdate=!0),Te}function $e($){const gt=!!$;Et&&(Et.visible=gt),O&&(O.visible=gt),bt.value=gt?1:0}function si($){const gt=$==="summer";for(const It of tt)It.isInactive||(It.type==="t-bar"||It.type==="rope_tow")&&(gt?Tn(It.id,!1,{hideCarriers:!1}):Tn(It.id,!0))}function kn($=null){let gt=!1,It=!1,_e=!1,Te=!1,ge=!1,je=!1,Ze=!1,hn=0,Je=0;const vn=(De,Mn)=>{De.isChair?(Dn(Mn.instIdx,Rn),gt=!0):De.isBabyLift?(ce.setMatrixAt(Mn.instIdx,Rn),Te=!0):De.isGhost?(Ee.setMatrixAt(Mn.instIdx,Rn),vt.setMatrixAt(Mn.instIdx,Rn),Jt.setMatrixAt(Mn.instIdx,Rn),_e=!0):(fe.setMatrixAt(Mn.instIdx,Rn),Yt.setMatrixAt(Mn.instIdx,Rn),ae.setMatrixAt(Mn.instIdx,Rn),It=!0)};for(const De of tt){if(!De.active){if(De.isChair||De.isGhost)for(const en of De.carriers)en.wasVisible&&(De.isChair?hn++:Je++);continue}if(!(!$||(De.isChair?$.isBoxInForestView(De.bounds):$.isBoxInVisualView(De.bounds)))){for(const en of De.carriers)en.wasVisible&&(vn(De,en),en.wasVisible=!1),$&&$.stats.carriersCulled++;continue}for(const en of De.carriers){if(xi(De,en,Lt,kt),!(!$||(De.isChair?$.isInForestView(Lt,2.5):$.isInVisualView(Lt,2.2)))){en.wasVisible&&(vn(De,en),en.wasVisible=!1),$&&$.stats.carriersCulled++;continue}en.wasVisible=!0,De.isChair?hn++:De.isGhost&&Je++,$&&$.stats.carriersVisible++;const An=qn(De,en,Lt,kt);An==="chair"?gt=!0:An==="babyStick"?Te=!0:An==="ghostTbar"?_e=!0:It=!0}}const an=hn>0;We.visible=an,ni.visible=an;const oi=Je>0;Ee.visible=oi,vt.visible=oi,Jt.visible=oi;const Un=(De,Mn)=>{let en=!1;for(let Ge=0;Ge<De.length;Ge++){const An=De[Ge],zn=tt[An.liftIdx];if(!zn||!zn.active)continue;if(!(!$||$.isInVisualView(An.pos,1))){An.wasVisible&&(Mn.setMatrixAt(Ge,Rn),en=!0,An.wasVisible=!1),$&&$.stats.wheelsCulled++;continue}An.wasVisible=!0,$&&$.stats.wheelsVisible++;const ei=zn.isClosedLoop?(zn.isReversed?-1:1)*zn.loopDist/zn.crossHalf:(zn.isReversed?-1:1)*zn.phase*zn.upCable.totalLen/An.radius;re.setFromAxisAngle(cn,ei),Le.set(An.radius,1,An.radius),Ke.compose(An.pos,re,Le),Mn.setMatrixAt(Ge,Ke),en=!0}return en};ge=Un(Y,I),je=Un(Z,T),Ze=Un(Q,at),ge&&(I.instanceMatrix.needsUpdate=!0),je&&(T.instanceMatrix.needsUpdate=!0),Ze&&(at.instanceMatrix.needsUpdate=!0),It&&(fe.instanceMatrix.needsUpdate=!0,Yt.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0),_e&&(Ee.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0,Jt.instanceMatrix.needsUpdate=!0),Te&&(ce.instanceMatrix.needsUpdate=!0),gt&&ii()}function xi($,gt,It,_e){if(!$.isClosedLoop){const ge=(gt.baseU+$.phase)%1,je=gt.side==="up"?$.upCable:$.downCable;return dn(je,ge,It,_e),ge}Ei($,gt);const Te=$.upCable.totalLen;if(gt.side==="up")yn($.upCable,gt.loopS,It,_e);else if(gt.side==="top_turn"){const ge=gt.segU*Math.PI,je=Math.cos(ge),Ze=Math.sin(ge),hn=$.isReversed?-1:1,Je=$.crossHalf,vn=$.topTurnCenter,an=$.topTurnRight,oi=$.topTurnFwd;It.set(vn.x+(je*hn*an.x+Ze*oi.x)*Je,vn.y,vn.z+(je*hn*an.z+Ze*oi.z)*Je),_e.set(-Ze*hn*an.x+je*oi.x,0,-Ze*hn*an.z+je*oi.z).normalize()}else if(gt.side==="down")yn($.downCable,gt.loopS-Te-$.topArcLen,It,_e);else{const ge=gt.segU*Math.PI,je=Math.cos(ge),Ze=Math.sin(ge),hn=$.isReversed?-1:1,Je=$.crossHalf,vn=$.botTurnCenter,an=$.botTurnRight,oi=$.botTurnFwd;It.set(vn.x+(-je*hn*an.x-Ze*oi.x)*Je,vn.y,vn.z+(-je*hn*an.z-Ze*oi.z)*Je),_e.set(Ze*hn*an.x-je*oi.x,0,Ze*hn*an.z-je*oi.z).normalize()}return gt.segU}function fi($,gt,It){ft&&($&&ft.uniforms.uFogColor.value.copy($),gt&&ft.uniforms.uTint.value.copy(gt),typeof It=="number"&&(ft.uniforms.uSunIntensity.value=It))}return{group:v,centerConfig:l,liftSimData:tt,liftPolesById:te,advanceLifts:gi,updateCarrierVisuals:kn,getCarrierPoseInto:xi,sampleCableInto:dn,sampleCableDistInto:yn,startRampThrow:wi,startGuideRetract:F,setLiftActive:Tn,setSnowVisible:$e,setSeason:si,setTimeColors:fi,markPoleBlack:K}}const uu=!0;function il(i,t=null,e=null,n=!1,s=!1){let o=0,a=0;for(const w of i)o+=w.geo.attributes.position.count,a+=w.geo.index?w.geo.index.count:w.geo.attributes.position.count;const r=new Float32Array(o*3),l=new Float32Array(o*3),c=s?new Float32Array(o*2):null,u=t?new Float32Array(o*3):null,f=t?new Float32Array(o*3):null,g=e?new Float32Array(o*3):null,x=e&&!n?new Float32Array(o*3):null,_=n?null:new Float32Array(o),v=n?new Float32Array(o*2):null,d=new Uint32Array(a);let m=0,A=0;for(let w=0;w<i.length;w++){const P=i[w],R=P.geo,z=R.attributes.position.count;if(r.set(R.attributes.position.array,m*3),l.set(R.attributes.normal.array,m*3),c&&R.attributes.uv&&c.set(R.attributes.uv.array,m*2),t){const L=t[w].geo;u.set(L.attributes.position.array,m*3),f.set(L.attributes.normal.array,m*3)}if(e){const L=e[w].geo;g.set(L.attributes.position.array,m*3),x&&x.set(L.attributes.normal.array,m*3)}if(v){const L=P.limb??0,b=R.attributes.position.array;for(let S=0;S<z;S++){let U=P.part;U===2&&b[S*3+1]>.343&&(U=3),v[(m+S)*2]=U,v[(m+S)*2+1]=L}}else _.fill(P.part,m,m+z);if(R.index){const L=R.index.array;for(let b=0;b<L.length;b++)d[A+b]=L[b]+m;A+=L.length}else{for(let L=0;L<z;L++)d[A+L]=m+L;A+=z}m+=z}const C=new li;return C.setAttribute("position",new Ye(r,3)),C.setAttribute("normal",new Ye(l,3)),c&&C.setAttribute("uv",new Ye(c,2)),u&&f&&(C.setAttribute("aSitPos",new Ye(u,3)),C.setAttribute("aSitNormal",new Ye(f,3))),g&&(C.setAttribute("aSquatPos",new Ye(g,3)),x&&C.setAttribute("aSquatNormal",new Ye(x,3))),v?C.setAttribute("aPartLimb",new Ye(v,2)):C.setAttribute("aPart",new Ye(_,1)),C.setIndex(new Ye(d,1)),C}function dr(i,t,e){const n=new Pi(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function zc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=dr(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:e?.135:.13,r=new He(o,a,o);r.rotateZ(-.14),r.rotateX(-.58),r.translate(-.07,.205,.016),n.push({geo:r,part:1});const l=new He(o,a,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,u=e?.04:.038,f=new He(c,.092,u);f.rotateX(Math.PI*.5-.06),f.translate(-.032,.146,.02),n.push({geo:f,part:0});const g=new He(c,.092,u);g.rotateX(Math.PI*.5-.06),g.translate(.032,.146,.02),n.push({geo:g,part:0});const x=new He(c,.092,u);x.rotateX(-.14),x.translate(-.032,.096,.068),n.push({geo:x,part:0});const _=new He(c,.092,u);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const d=t?.25:.22,m=new Pi(t?.0055:.006,.0045,d,3,1,!0);m.rotateX(1.18),m.translate(-.084,.162,.035),n.push({geo:m,part:0});const A=new Pi(t?.0055:.006,.0045,d,3,1,!0);A.rotateX(1.18),A.translate(.084,.162,.035),n.push({geo:A,part:0})}const v=new Po(.044,0);return v.translate(0,.345,-.015),n.push({geo:v,part:2}),n}function Nc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[];if(e){const v=dr(.048,.062,.155);v.rotateY(1.32),v.rotateZ(.18),v.translate(0,.132,0),n.push({geo:v,part:1});const d=new He(.028,.135,.028);d.rotateX(-1.28),d.translate(.024,.155,.09),n.push({geo:d,part:1});const m=new He(.028,.135,.028);m.rotateX(1.28),m.translate(-.024,.155,-.09),n.push({geo:m,part:1});const A=new He(.038,.076,.04);A.rotateX(-.82),A.translate(.006,.08,.056),n.push({geo:A,part:0});const C=new He(.038,.076,.04);C.rotateX(.82),C.translate(-.006,.08,-.056),n.push({geo:C,part:0});const w=new He(.038,.076,.04);w.rotateX(.35),w.translate(.006,.04,.072),n.push({geo:w,part:0});const P=new He(.038,.076,.04);P.rotateX(-.35),P.translate(-.006,.04,-.072),n.push({geo:P,part:0});const R=new Po(.044,0);return R.translate(.015,.228,.016),n.push({geo:R,part:2}),n}const s=dr(t?.046:.048,t?.06:.064,t?.15:.16);s.rotateX(.42),s.translate(0,.148,-.004),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:.13,r=new He(o,a,o);r.rotateZ(-.24),r.rotateX(-.92),r.translate(-.072,.146,.048),n.push({geo:r,part:1});const l=new He(o,a,o);l.rotateZ(.24),l.rotateX(-.92),l.translate(.072,.146,.048),n.push({geo:l,part:1});const c=t?.072:.076,u=new He(.036,c,.038);u.rotateX(-1.12),u.translate(-.032,.086,.008),n.push({geo:u,part:0});const f=new He(.036,c,.038);f.rotateX(-1.12),f.translate(.032,.086,.008),n.push({geo:f,part:0});const g=new He(.036,c,.038);g.rotateX(.48),g.translate(-.032,.044,.024),n.push({geo:g,part:0});const x=new He(.036,c,.038);if(x.rotateX(.48),x.translate(.032,.044,.024),n.push({geo:x,part:0}),i){const v=t?.25:.22,d=new Pi(t?.0055:.006,.0045,v,3,1,!0);d.rotateX(.45),d.translate(-.088,.095,.082),n.push({geo:d,part:0});const m=new Pi(t?.0055:.006,.0045,v,3,1,!0);m.rotateX(.45),m.translate(.088,.095,.082),n.push({geo:m,part:0})}const _=new Po(.044,0);return _.translate(0,.242,.042),n.push({geo:_,part:2}),n}function ow(){const i=new He(.026,.012,.34);i.translate(-.034,.008,.02);const t=new He(.026,.012,.34);t.translate(.034,.008,.02);const e=il([{geo:i,part:0},{geo:t,part:0}]),n=new He(.095,.014,.35);n.translate(0,.009,0);const s=[],o=dr(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const a=new He(.03,.13,.03);a.rotateZ(-.26),a.rotateX(-.65),a.translate(-.072,.213,.039),s.push({geo:a,part:1});const r=new He(.03,.13,.03);r.rotateZ(.26),r.rotateX(-.65),r.translate(.072,.213,.039),s.push({geo:r,part:1});const l=new He(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new He(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const u=new He(.036,.076,.038);u.translate(-.032,.048,0),s.push({geo:u,part:0});const f=new He(.036,.076,.038);f.translate(.032,.048,0),s.push({geo:f,part:0});const g=new Pi(.006,.0045,.22,3,1,!0);g.rotateX(.22),g.translate(-.088,.115,.068),s.push({geo:g,part:0});const x=new Pi(.006,.0045,.22,3,1,!0);x.rotateX(.22),x.translate(.088,.115,.068),s.push({geo:x,part:0});const _=new Po(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const v=[],d=dr(.046,.06,.15);d.rotateX(.58),d.translate(0,.185,.03),v.push({geo:d,part:1});const m=new He(.028,.105,.028);m.rotateZ(-.2),m.rotateX(.6),m.translate(-.068,.212,.045),v.push({geo:m,part:1});const A=new He(.028,.105,.028);A.rotateZ(.2),A.rotateX(.6),A.translate(.068,.212,.045),v.push({geo:A,part:1});const C=new He(.036,.072,.038);C.rotateX(-.24),C.translate(-.032,.106,-.014),v.push({geo:C,part:0});const w=new He(.036,.072,.038);w.rotateX(-.24),w.translate(.032,.106,-.014),v.push({geo:w,part:0});const P=new He(.036,.072,.038);P.rotateX(-.1),P.translate(-.032,.044,-.002),v.push({geo:P,part:0});const R=new He(.036,.072,.038);R.rotateX(-.1),R.translate(.032,.044,-.002),v.push({geo:R,part:0});const z=new Pi(.0055,.0045,.25,3,1,!0);z.rotateX(Math.PI*.5+.09),z.translate(-.082,.195,-.09),v.push({geo:z,part:0});const L=new Pi(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(.082,.195,-.09),v.push({geo:L,part:0});const b=new Po(.044,0);b.translate(0,.292,.095),v.push({geo:b,part:2});const S=[],U=dr(.048,.062,.155);U.rotateY(1.32),U.translate(0,.2,0),S.push({geo:U,part:1});const Y=new He(.028,.135,.028);Y.rotateX(-1.12),Y.translate(.024,.228,.092),S.push({geo:Y,part:1});const Z=new He(.028,.135,.028);Z.rotateX(1.12),Z.translate(-.024,.228,-.092),S.push({geo:Z,part:1});const Q=new He(.038,.076,.04);Q.rotateX(-.24),Q.translate(.006,.106,.062),S.push({geo:Q,part:0});const nt=new He(.038,.076,.04);nt.rotateX(.24),nt.translate(-.006,.106,-.062),S.push({geo:nt,part:0});const j=new He(.038,.076,.04);j.rotateX(-.1),j.translate(.006,.044,.076),S.push({geo:j,part:0});const lt=new He(.038,.076,.04);lt.rotateX(.1),lt.translate(-.006,.044,-.076),S.push({geo:lt,part:0});const X=new Po(.044,0);X.translate(0,.322,.016),S.push({geo:X,part:2});const N=(()=>{const B=[],G=dr(.048,.064,.16);G.translate(0,.21,0),B.push({geo:G,part:1,limb:0});const ot=new He(.03,.13,.03);ot.rotateZ(-.12),ot.translate(-.072,.205,0),B.push({geo:ot,part:1,limb:1});const st=new He(.03,.13,.03);st.rotateZ(.12),st.translate(.072,.205,0),B.push({geo:st,part:1,limb:2});const K=new He(.036,.076,.038);K.translate(-.032,.118,0),B.push({geo:K,part:0,limb:3});const W=new He(.036,.076,.038);W.translate(.032,.118,0),B.push({geo:W,part:0,limb:4});const rt=new He(.036,.076,.038);rt.translate(-.032,.048,0),B.push({geo:rt,part:0,limb:3});const _t=new He(.036,.076,.038);_t.translate(.032,.048,0),B.push({geo:_t,part:0,limb:4});const dt=new Po(.044,0);return dt.translate(0,.335,0),B.push({geo:dt,part:2,limb:0}),il(B,zc({hasPoles:!1,isAero:!1,isSnowboarder:!1}),Nc({hasPoles:!1,isAero:!1,isSnowboarder:!1}),!0)})();return{skisGeo:e,boardGeo:n,stdBodyGeo:il(s,zc({hasPoles:!0,isAero:!1,isSnowboarder:!1}),Nc({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:il(v,zc({hasPoles:!0,isAero:!0,isSnowboarder:!1}),Nc({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:il(S,zc({hasPoles:!1,isAero:!1,isSnowboarder:!0}),Nc({hasPoles:!1,isAero:!1,isSnowboarder:!0})),pedBodyGeo:N}}function aw(){const i=new Jn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_ped_walk_v6",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute vec3 aSquatPos;
         attribute vec2 aPartLimb;
         attribute vec4 aPedAnim;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           float pedSitN = max(0.0, aPedAnim.w);
           float sleighSitN = step(1.5, aPedAnim.w);
           float chairSitN = pedSitN * (1.0 - sleighSitN);
           float pedSquatN = max(0.0, -aPedAnim.w);
           float pedLimbN = aPartLimb.y;
           vec3 pedNorm = objectNormal;
           float walkMaskN = (1.0 - min(1.0, pedSitN)) * (1.0 - pedSquatN) * aPedAnim.y;
           float hangMaskN = (1.0 - min(1.0, pedSitN)) * (1.0 - pedSquatN) * (1.0 - step(0.001, aPedAnim.y)) * step(0.5, aPedAnim.z);
           if (sleighSitN > 0.5) {
             float aeroTN = clamp(aPedAnim.w - 2.0, 0.0, 1.0);
             if (pedLimbN > 0.5) {
               if (pedLimbN < 2.5) {
                 float gripZN = pedLimbN < 1.5 ? 0.16 : -0.16;
                 float cgN = cos(gripZN);
                 float sgN = sin(gripZN);
                 pedNorm.xy = vec2(cgN * pedNorm.x - sgN * pedNorm.y, sgN * pedNorm.x + cgN * pedNorm.y);
               }
               float slAngN = pedLimbN > 2.5 ? -1.48 : -0.18 + aeroTN * 0.72;
               float caSL = cos(slAngN);
               float saSL = sin(slAngN);
               pedNorm.yz = vec2(caSL * pedNorm.y - saSL * pedNorm.z, saSL * pedNorm.y + caSL * pedNorm.z);
             }
             if (pedLimbN < 2.5 && aeroTN > 0.001) {
               float aeroAngN = -aeroTN * 1.32;
               float caAN = cos(aeroAngN);
               float saAN = sin(aeroAngN);
               pedNorm.yz = vec2(caAN * pedNorm.y - saAN * pedNorm.z, saAN * pedNorm.y + caAN * pedNorm.z);
             }
           } else if (walkMaskN > 0.001) {
             float phN = aPedAnim.x;
             float ampN = aPedAnim.y;
             float clN = max(0.0, aPedAnim.z);
             float sleighHoldN = step(aPedAnim.z, -0.5);
             float sPhN = sin(phN);
             if (pedLimbN > 0.5) {
               float legAngWN = sPhN * 0.58 * ampN * (pedLimbN < 3.5 ? 1.0 : -1.0);
               float legAngCN = (-0.36 + sPhN * 0.48 * (pedLimbN < 3.5 ? 1.0 : -1.0)) * ampN;
               float armAngWN = mix(-sPhN * 0.48 * ampN * (pedLimbN < 1.5 ? 1.0 : -1.0), -2.95, sleighHoldN);
               float armAngCN = (-2.05 - sPhN * 0.48 * (pedLimbN < 1.5 ? 1.0 : -1.0)) * ampN;
               float limbAngN = pedLimbN > 2.5 ? mix(legAngWN, legAngCN, clN) : mix(armAngWN, armAngCN, clN);
               float caN = cos(limbAngN);
               float saN = sin(limbAngN);
               pedNorm.yz = vec2(caN * pedNorm.y - saN * pedNorm.z, saN * pedNorm.y + caN * pedNorm.z);
             } else if (sleighHoldN > 0.5 && aPartLimb.x > 1.5) {
               float chN = cos(0.58);
               float shN = sin(0.58);
               pedNorm.yz = vec2(chN * pedNorm.y - shN * pedNorm.z, shN * pedNorm.y + chN * pedNorm.z);
             }
           } else if (hangMaskN > 0.5 && pedLimbN > 0.5) {
             if (aPedAnim.z > 1.5) {
               float sfAngN = pedLimbN < 1.5 ? -1.25 : pedLimbN < 2.5 ? 1.25 : pedLimbN < 3.5 ? -0.45 : 0.45;
               float caS = cos(sfAngN);
               float saS = sin(sfAngN);
               pedNorm.xy = vec2(caS * pedNorm.x - saS * pedNorm.y, saS * pedNorm.x + caS * pedNorm.y);
             } else if (pedLimbN < 2.5) {
               float hangAngZN = pedLimbN < 1.5 ? -1.70 : 0.32;
               float caH = cos(hangAngZN);
               float saH = sin(hangAngZN);
               pedNorm.xy = vec2(caH * pedNorm.x - saH * pedNorm.y, saH * pedNorm.x + caH * pedNorm.y);
             }
           }
           objectNormal = normalize(mix(pedNorm, aSitNormal, chairSitN));
         #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
         #ifdef USE_INSTANCING
           float pedSitP = max(0.0, aPedAnim.w);
           float sleighSitP = step(1.5, aPedAnim.w);
           float chairSitP = pedSitP * (1.0 - sleighSitP);
           float pedSquatP = max(0.0, -aPedAnim.w);
           float pedLimbP = aPartLimb.y;
           vec3 pedPos = transformed;
           float walkMaskP = (1.0 - min(1.0, pedSitP)) * (1.0 - pedSquatP) * aPedAnim.y;
           float hangMaskP = (1.0 - min(1.0, pedSitP)) * (1.0 - pedSquatP) * (1.0 - step(0.001, aPedAnim.y)) * step(0.5, aPedAnim.z);
           if (sleighSitP > 0.5) {
             float aeroTP = clamp(aPedAnim.w - 2.0, 0.0, 1.0);
             if (pedLimbP > 0.5) {
               if (pedLimbP < 2.5) {
                 float gripZP = pedLimbP < 1.5 ? 0.16 : -0.16;
                 float shXP = pedLimbP < 1.5 ? -0.072 : 0.072;
                 float cgP = cos(gripZP);
                 float sgP = sin(gripZP);
                 vec2 dxyG = pedPos.xy - vec2(shXP, 0.258);
                 pedPos.xy = vec2(cgP * dxyG.x - sgP * dxyG.y + shXP, sgP * dxyG.x + cgP * dxyG.y + 0.258);
               }
               float slAngP = pedLimbP > 2.5 ? -1.48 : -0.18 + aeroTP * 0.72;
               float slPivotY = pedLimbP > 2.5 ? 0.152 : 0.258;
               float caSLP = cos(slAngP);
               float saSLP = sin(slAngP);
               vec2 dyzSL = pedPos.yz - vec2(slPivotY, 0.0);
               pedPos.yz = vec2(caSLP * dyzSL.x - saSLP * dyzSL.y + slPivotY, saSLP * dyzSL.x + caSLP * dyzSL.y);
             }
             if (pedLimbP < 2.5 && aeroTP > 0.001) {
               float aeroAngP = -aeroTP * 1.32;
               float caAP = cos(aeroAngP);
               float saAP = sin(aeroAngP);
               vec2 dyzA = pedPos.yz - vec2(0.152, 0.0);
               pedPos.yz = vec2(caAP * dyzA.x - saAP * dyzA.y + 0.152, saAP * dyzA.x + caAP * dyzA.y);
             }
             pedPos.y -= 0.133;
           } else if (walkMaskP > 0.001) {
             float phP = aPedAnim.x;
             float ampP = aPedAnim.y;
             float clP = max(0.0, aPedAnim.z);
             float sleighHoldP = step(aPedAnim.z, -0.5);
             float sPhP = sin(phP);
             if (pedLimbP > 0.5) {
               float legAngWP = sPhP * 0.58 * ampP * (pedLimbP < 3.5 ? 1.0 : -1.0);
               float legAngCP = (-0.36 + sPhP * 0.48 * (pedLimbP < 3.5 ? 1.0 : -1.0)) * ampP;
               float armAngWP = mix(-sPhP * 0.48 * ampP * (pedLimbP < 1.5 ? 1.0 : -1.0), -2.95, sleighHoldP);
               float armAngCP = (-2.05 - sPhP * 0.48 * (pedLimbP < 1.5 ? 1.0 : -1.0)) * ampP;
               float limbAngP = pedLimbP > 2.5 ? mix(legAngWP, legAngCP, clP) : mix(armAngWP, armAngCP, clP);
               float pivotYP = pedLimbP > 2.5 ? 0.152 : 0.258;
               float caP = cos(limbAngP);
               float saP = sin(limbAngP);
               vec2 dyzP = pedPos.yz - vec2(pivotYP, 0.0);
               pedPos.yz = vec2(caP * dyzP.x - saP * dyzP.y + pivotYP, saP * dyzP.x + caP * dyzP.y);
             } else if (sleighHoldP > 0.5 && aPartLimb.x > 1.5) {
               float chP = cos(0.58);
               float shP = sin(0.58);
               vec2 dyzH = pedPos.yz - vec2(0.295, 0.0);
               pedPos.yz = vec2(chP * dyzH.x - shP * dyzH.y + 0.295, shP * dyzH.x + chP * dyzH.y);
             }
             pedPos.y += abs(sPhP) * 0.014 * ampP * (1.0 - clP);
           } else if (hangMaskP > 0.5 && pedLimbP > 0.5) {
             if (aPedAnim.z > 1.5) {
               float sfAngP = pedLimbP < 1.5 ? -1.25 : pedLimbP < 2.5 ? 1.25 : pedLimbP < 3.5 ? -0.45 : 0.45;
               float sfPivotX = pedLimbP < 1.5 ? -0.072 : pedLimbP < 2.5 ? 0.072 : pedLimbP < 3.5 ? -0.032 : 0.032;
               float sfPivotY = pedLimbP > 2.5 ? 0.152 : 0.258;
               float caSP = cos(sfAngP);
               float saSP = sin(sfAngP);
               vec2 dxyS = pedPos.xy - vec2(sfPivotX, sfPivotY);
               pedPos.xy = vec2(caSP * dxyS.x - saSP * dxyS.y + sfPivotX, saSP * dxyS.x + caSP * dxyS.y + sfPivotY);
             } else if (pedLimbP < 2.5) {
               float hangAngZP = pedLimbP < 1.5 ? -1.70 : 0.32;
               float shXP = pedLimbP < 1.5 ? -0.072 : 0.072;
               float caHP = cos(hangAngZP);
               float saHP = sin(hangAngZP);
               vec2 dxyH = pedPos.xy - vec2(shXP, 0.258);
               pedPos.xy = vec2(caHP * dxyH.x - saHP * dxyH.y + shXP, saHP * dxyH.x + caHP * dxyH.y + 0.258);
             }
           }
           transformed = mix(mix(pedPos, aSitPos, chairSitP), aSquatPos, pedSquatP);
         #endif`).replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
         attribute vec3 aHelmetColor;`).replace("#include <color_vertex>",`#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPartLimb.x < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPartLimb.x > 2.5) {
             vColor.xyz = aHelmetColor;
           } else if (aPartLimb.x > 1.5) {
             vColor.xyz = vec3(0.96, 0.80, 0.22);
           }
         #endif`)},i}function rw(){const i=new Jn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_squat_v2",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute float aSit;
         attribute vec3 aSquatPos;
         attribute vec3 aSquatNormal;
         attribute float aSquat;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           objectNormal = normalize(mix(mix(objectNormal, aSitNormal, aSit), aSquatNormal, aSquat));
         #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
         #ifdef USE_INSTANCING
           transformed = mix(mix(transformed, aSitPos, aSit), aSquatPos, aSquat);
         #endif`).replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
         attribute float aPart;
         attribute vec3 aHelmetColor;`).replace("#include <color_vertex>",`#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPart < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPart > 1.5) {
             vColor.xyz = aHelmetColor;
           }
         #endif`)},i}function Ki(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Ss(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function as(i,t,e){return i+Ss(t-i)*e}function lw(i,t,e,n,s=null,o=!1,a=null,r=null,l=null,c=null,u=null){var Xf,qf,Yf,Zf,jf,Kf;const{liftSimData:f,getCarrierPoseInto:g,sampleCableInto:x,sampleCableDistInto:_,startRampThrow:v,startGuideRetract:d}=i,m=i.centerConfig||{CENTER_1:!0,CENTER_2:!1},A=t.routes,C=.58,w=.73,P=1.35,R=1.08,z=.85,L=1.05,b=1.1,S=.55,U=1.28,Y=.88,Z=1.55,Q=Math.tan(ue.degToRad(53)),nt=.085,j=.5,lt=.55,X=.12,N=10;for(const M of f)M.boardOffsetU=M.isChair?0:M.isBabyLift?j:M.id===5?L:M.id===1?R:M.id===8?z:M.id===2?w+(M.botExtendU||0):M.id===3?P+(M.botExtendU||0):C+(M.botExtendU||0),M.boardU=M.isChair?0:Math.min(.1,M.boardOffsetU/Math.max(1,M.upCable.totalLen)),M.disembarkOffsetU=M.isChair?U:M.isBabyLift?lt:M.rampStartOffsetU>0?M.rampStartOffsetU+S:b,M.disembarkU=1-M.disembarkOffsetU/Math.max(1,M.upCable.totalLen),M.tbarBatch={riders:[],slots:[],soloLocked:!1};const B=new Map(f.map(M=>[M.id,M])),G=B.get(1),ot=B.get(8),st=!!(m.CENTER_1&&G),K=!!(m.CENTER_2&&ot),W=M=>M===1?st:M===8?K:M!==4&&M!==7,rt=[...st?[1]:[],...K?[8]:[],2,3,5,6],_t=[...st?[1]:[],...K?[8]:[],5,6],dt=G?G.upCable.samples[0]:null,bt=G?new y().set(G.upCable.samples[1].x-dt.x,0,G.upCable.samples[1].z-dt.z).normalize():null,ht=bt?new y(-bt.z,0,bt.x).normalize():null,tt=G&&dt&&ht?new y().copy(dt).addScaledVector(ht,-G.crossHalf):null,te=(M,et)=>{const Ot=tt.x+bt.x*M+ht.x*et,ct=tt.z+bt.z*M+ht.z*et;return new y(Ot,e(Ot,ct),ct)},V=B.get(5),E=V?V.upCable.samples[0]:null,Mt=V?new y().subVectors(V.upCable.samples[1],E).normalize():null,yt=Mt?new y(-Mt.z,0,Mt.x).normalize():null,Et=B.get(2),Ft=Et?Et.upCable.samples[0]:null,qt=Et?new y().subVectors(Et.upCable.samples[1],Ft).normalize():null,Gt=qt?new y(-qt.z,0,qt.x).normalize():null,I=B.get(3),T=I?I.upCable.samples[0]:null,H=I?new y().subVectors(I.upCable.samples[1],T).normalize():null,O=H?new y(-H.z,0,H.x).normalize():null,at=I?I.upCable.samples:null,D=at?at[at.length-1]:null,it=at?at[at.length-2]:null,mt=D&&it?new y(D.x-it.x,0,D.z-it.z).normalize():null,pt=mt?new y(-mt.z,0,mt.x).normalize():null,Ht=D&&pt?D.x-pt.x*I.crossHalf:0,wt=D&&pt?D.z-pt.z*I.crossHalf:0,oe=(M,et,Ot,ct)=>{const Ct=[0];let ee=0;for(let Vt=1;Vt<et.length;Vt++)ee+=et[Vt-1].distanceTo(et[Vt]),Ct.push(ee);const Nt=et.length,Pt=new Float32Array(Nt),Bt=new Float32Array(Nt);for(let Vt=0;Vt<Nt;Vt++){let Kt=0,$t=0;if(Vt>0){const he=et[Vt].x-et[Vt-1].x,me=et[Vt].z-et[Vt-1].z,Fe=Math.hypot(he,me);Fe>1e-5&&(Kt+=he/Fe,$t+=me/Fe)}if(Vt<Nt-1){const he=et[Vt+1].x-et[Vt].x,me=et[Vt+1].z-et[Vt].z,Fe=Math.hypot(he,me);Fe>1e-5&&(Kt+=he/Fe,$t+=me/Fe)}const be=Math.hypot(Kt,$t)||1;Kt/=be,$t/=be,Pt[Vt]=-$t,Bt[Vt]=Kt}return{...M,pts:et,leftWidths:Ot,rightWidths:ct,cumLens:Ct,rightX:Pt,rightZ:Bt,totalLen:ee}},Me=(M,et,Ot,ct)=>{const Ct=et.slice(),ee=Ot.slice(),Nt=ct.slice(),Pt=Ct.length-9,Bt=Ct[Pt],Vt=Ct[Pt-1],Kt=Bt.x-Vt.x,$t=Bt.z-Vt.z,be=Math.hypot(Kt,$t)||1,he=Kt/be,me=$t/be,Fe=tt.x+bt.x*G.boardOffsetU+ht.x*.64,Be=tt.z+bt.z*G.boardOffsetU+ht.z*.64,mn=-ht.x,pe=-ht.z,Wt=.75*Math.hypot(Fe-Bt.x,Be-Bt.z),Oe=ee[Pt],St=Nt[Pt];for(let h=1;h<=8;h++){const Rt=h/8,xt=Rt*Rt,p=xt*Rt,At=2*p-3*xt+1,Qt=p-2*xt+Rt,J=-2*p+3*xt,jt=p-xt,ne=At*Bt.x+Qt*he*Wt+J*Fe+jt*mn*Wt,Tt=At*Bt.z+Qt*me*Wt+J*Be+jt*pe*Wt;Ct[Pt+h]=new y(ne,e(ne,Tt),Tt),ee[Pt+h]=Oe*(1-Rt)+.24*Rt,Nt[Pt+h]=St*(1-Rt)+.24*Rt}return oe({...M,to_lift:1},Ct,ee,Nt)},Re=(M,et,Ot,ct)=>{const Ct=et.length-9,ee=et[Ct],Nt=et.slice(0,Ct+1),Pt=Ot.slice(0,Ct+1),Bt=ct.slice(0,Ct+1),Vt=[ee.clone(),te(.45,1.55),te(-.95,1.25),te(-1.85,.95),te(-2.2,-.35),te(-2.25,-1.75),te(-1.45,-2.55),te(-.25,-2.4),te(.85,-2.05),te(1.35,-1.75)],Kt=new Bx(Vt,!1,"centripetal",.35),$t=26,be=Pt[Ct],he=Bt[Ct];for(let me=1;me<=$t;me++){const Fe=me/$t,Be=Kt.getPoint(Fe);Be.y=e(Be.x,Be.z),Nt.push(Be);const mn=Math.min(1,Fe*2.5);Pt.push(be*(1-mn)+.22*mn),Bt.push(he*(1-mn)+.22*mn)}return oe({...M,to_lift:8},Nt,Pt,Bt)},ce=(M,et,Ot)=>{if(!ot||M.length<4)return{pts:M,leftWidths:et,rightWidths:Ot};const ct=new y,Ct=new y;x(ot.upCable,ot.disembarkU,ct,Ct),ct.y=e(ct.x,ct.z);const ee=new y(Ct.x,0,Ct.z).normalize(),Nt=new y(-ee.z,0,ee.x).normalize(),Pt=ot.upCable.samples[ot.upCable.samples.length-1],Bt=ot.isReversed?-1:1,Vt=Pt.x-Nt.x*ot.crossHalf*Bt,Kt=Pt.z-Nt.z*ot.crossHalf*Bt;if((M[2].x-Vt)*Nt.x+(M[2].z-Kt)*Nt.z>1){const be=(he,me)=>{const Fe=new y(Vt+ee.x*he+Nt.x*me,0,Kt+ee.z*he+Nt.z*me);return Fe.y=e(Fe.x,Fe.z),Fe};return{pts:[ct,be(-2.15,1.05),be(-1.65,1.75),...M.slice(2)],leftWidths:[.24,.24,.24,...et.slice(2)],rightWidths:[.24,.24,.24,...Ot.slice(2)]}}return{pts:[ct,...M.slice(2)],leftWidths:[.24,...et.slice(2)],rightWidths:[.24,...Ot.slice(2)]}},ie=new Map;for(const M of f)ie.set(M.id,[]);let fe=null;for(const M of A){const et=M.points.map(ee=>new y(ee[0],ee[1],ee[2])),Ot=M.points.map(ee=>ee[3]),ct=M.points.map(ee=>ee.length>4?ee[4]:ee[3]),Ct=[];M.is_rare_connector&&M.from_lift===1?(fe=et.map(ee=>ee.clone()),Ct.push({fromLift:0,baseRoute:{...M,from_lift:0}}),st&&Ct.push({fromLift:1,baseRoute:M}),K&&Ct.push({fromLift:8,baseRoute:{...M,from_lift:8}}),Ct.push({fromLift:5,baseRoute:{...M,from_lift:5}})):M.from_lift===1?(st&&Ct.push({fromLift:1,baseRoute:M}),K&&Ct.push({fromLift:8,baseRoute:{...M,from_lift:8}})):Ct.push({fromLift:M.from_lift,baseRoute:M});for(const{fromLift:ee,baseRoute:Nt}of Ct){let Pt=et.map($t=>$t.clone()),Bt=Ot.slice(),Vt=ct.slice();const Kt=B.get(ee);if(Nt.is_rare_connector&&Kt){const $t=new y,be=new y;x(Kt.upCable,Kt.disembarkU,$t,be),$t.y=e($t.x,$t.z);const he=(me,Fe)=>new y(me,e(me,Fe),Fe);if(ee===0){const me=[he(-73.6,61.7),he(-76.5,62.9),he(-79.2,62.9),he(-81.5,61.5),he(-82.7,58.9),he(-83.5,56.4)];Pt=[$t,...me,...Pt.slice(3)],Bt=[...new Array(1+me.length).fill(.26),...Bt.slice(3)],Vt=[...new Array(1+me.length).fill(.26),...Vt.slice(3)]}else if(ee===8){const me=[he(-79.2,62.4),he(-81.5,60.8)];Pt=[$t,...me,...Pt.slice(2)],Bt=[.24,.24,.24,...Bt.slice(2)],Vt=[.24,.24,.24,...Vt.slice(2)]}else Pt=[$t,...Pt.slice(1)],Bt=[.26,...Bt.slice(1)],Vt=[.26,...Vt.slice(1)]}else if(Kt&&Kt.isChair&&Pt.length>=7){const $t=new y,be=new y;x(Kt.upCable,Kt.disembarkU,$t,be),$t.y=e($t.x,$t.z);const he=new y(be.x,0,be.z).normalize(),me=new y(-he.z,0,he.x).normalize(),Fe=Kt.upCable.samples[Kt.upCable.samples.length-1],Be=Fe.x-me.x*Kt.crossHalf,mn=Fe.z-me.z*Kt.crossHalf,pe=(Oe,St)=>{const h=new y(Be+he.x*Oe+me.x*St,0,mn+he.z*Oe+me.z*St);return h.y=e(h.x,h.z),h};(Pt[4].x-Be)*he.x+(Pt[4].z-mn)*he.z<-1?(Pt=[$t,pe(-1,1.45),pe(-1.45,2.15),pe(-2.3,2.3),pe(-3.1,2.25),...Pt.slice(6)],Bt=[.22,.22,.22,.22,.22,...Bt.slice(6)],Vt=[.22,.22,.22,.22,.22,...Vt.slice(6)]):(Pt=[$t,pe(-.35,.55),pe(.4,1.15),...Pt.slice(3)],Bt=[.22,.22,.22,...Bt.slice(3)],Vt=[.22,.22,.22,...Vt.slice(3)])}else if(Kt&&!Kt.isChair&&Kt.type==="t-bar"&&Pt.length>=4)if(ee===8){const $t=ce(Pt,Bt,Vt);Pt=$t.pts,Bt=$t.leftWidths,Vt=$t.rightWidths}else{const $t=new y,be=new y;x(Kt.upCable,Kt.disembarkU,$t,be),$t.y=e($t.x,$t.z);const he=new y(be.x,0,be.z).normalize(),me=new y(-he.z,0,he.x).normalize(),Fe=Kt.upCable.samples[Kt.upCable.samples.length-1],Be=Fe.x-me.x*Kt.crossHalf,mn=Fe.z-me.z*Kt.crossHalf,pe=Pt[2].x-Be,Wt=Pt[2].z-mn,Oe=pe*he.x+Wt*he.z,St=pe*me.x+Wt*me.z;if(Nt.from_lift===3){const h=($t.x-Be)*he.x+($t.z-mn)*he.z;let Rt=2;for(;Rt<Pt.length-2;){const p=Pt[Rt].x-Be,At=Pt[Rt].z-mn,Qt=p*he.x+At*he.z,J=Math.hypot(Pt[Rt].x-$t.x,Pt[Rt].z-$t.z);if(Qt<h-.75&&J>1.35)break;Rt++}const xt=(Pt[Rt].x-Be)*me.x+(Pt[Rt].z-mn)*me.z;if(Math.abs(xt)<.65){const p=new y(Be+he.x*(h-.55)+me.x*.68,0,mn+he.z*(h-.55)+me.z*.68);p.y=e(p.x,p.z),Pt=[$t,p,...Pt.slice(Rt)],Bt=[.24,.24,...Bt.slice(Rt)],Vt=[.24,.24,...Vt.slice(Rt)]}else if(xt>.65){const p=new y(Be+he.x*(h-.25)+me.x*1.3,0,mn+he.z*(h-.25)+me.z*1.3);p.y=e(p.x,p.z),Pt=[$t,p,...Pt.slice(Rt)],Bt=[.24,.24,...Bt.slice(Rt)],Vt=[.24,.24,...Vt.slice(Rt)]}else{const p=new y(Be+he.x*(h-.35)+me.x*-.72,0,mn+he.z*(h-.35)+me.z*-.72);p.y=e(p.x,p.z),Pt=[$t,p,...Pt.slice(Rt)],Bt=[.24,.24,...Bt.slice(Rt)],Vt=[.24,.24,...Vt.slice(Rt)]}}else if(Nt.from_lift===6&&Oe>0&&St<-.5){const h=new y(Be+he.x*-1.05+me.x*-.78,0,mn+he.z*-1.05+me.z*-.78);h.y=e(h.x,h.z),Pt=[$t,h,...Pt.slice(2)],Bt=[.24,.24,...Bt.slice(2)],Vt=[.24,.24,...Vt.slice(2)]}else Pt=[$t,...Pt.slice(2)],Bt=[.24,...Bt.slice(2)],Vt=[.24,...Vt.slice(2)]}else if(ee===7&&(Kt!=null&&Kt.isBabyLift)&&Pt.length>=6){const $t=new y,be=new y;x(Kt.upCable,Kt.disembarkU,$t,be);const he=new y(be.x,0,be.z).normalize(),me=new y(-he.z,0,he.x).normalize(),Fe=$t.clone().addScaledVector(me,X);Fe.y=e(Fe.x,Fe.z);const Be=Fe.clone().addScaledVector(he,-.15).addScaledVector(me,.6);Be.y=e(Be.x,Be.z);const mn=Kt.upCable.samples[0],pe=mn.clone().addScaledVector(he,Kt.boardOffsetU-.08).addScaledVector(me,.45);pe.y=e(pe.x,pe.z);const Wt=Oe=>{var xt;const St=[Fe.clone()],h=[.22],Rt=[.22];for(const[p,At,Qt,J]of Oe){const jt=mn.clone().addScaledVector(he,p).addScaledVector(me,At);jt.y=e(jt.x,jt.z),St.push(jt),h.push(Qt),Rt.push(J)}St.push(pe.clone()),h.push(.22),Rt.push(.22),(xt=ie.get(ee))==null||xt.push(oe(Nt,St,h,Rt))};Wt([[5.75,.78,.26,.34],[4.85,1.08,.34,.45],[3.75,1.18,.38,.5],[2.65,1.12,.36,.48],[1.55,.92,.3,.4]]),Wt([[5.7,1.05,.32,.4],[4.75,1.72,.52,.62],[3.65,1.98,.6,.68],[2.55,1.88,.55,.64],[1.45,1.25,.38,.45]]),Wt([[5.75,1.35,.36,.45],[4.95,2.95,.55,.55],[4.05,3.02,.58,.5],[3.1,2.1,.55,.58],[2.15,1.15,.36,.48],[1.25,.82,.28,.36]]),Wt([[5.75,.78,.28,.36],[4.9,1.08,.35,.45],[3.95,1.68,.48,.56],[3.05,2.42,.55,.52],[2.15,2.32,.48,.46],[1.25,1.48,.34,.4]]),Pt=[Fe,Be,...Pt.slice(2,Pt.length-2),pe],Bt=[.22,.22,...Bt.slice(2,Bt.length-2),.22],Vt=[.22,.22,...Vt.slice(2,Vt.length-2),.22]}if(V&&Nt.to_lift===5&&Pt.length>=6){const $t=[-2.25,-1.65,-1.15,-.72],be=[1.02,1.03,1.04,V.boardOffsetU];for(let he=0;he<4;he++){const me=new y().copy(E).addScaledVector(Mt,be[he]).addScaledVector(yt,$t[he]);me.y=e(me.x,me.z),Pt[Pt.length-4+he]=me,Bt[Bt.length-4+he]=.24,Vt[Vt.length-4+he]=.24}}if(Et&&Nt.to_lift===2&&Pt.length>=6){const $t=[-3.1,-2.35,-1.6,-.92],be=[1.85,1.68,1.5,Et.boardOffsetU+.08];for(let he=0;he<4;he++){const me=new y().copy(Ft).addScaledVector(qt,be[he]).addScaledVector(Gt,$t[he]);me.y=e(me.x,me.z),Pt[Pt.length-4+he]=me,Bt[Bt.length-4+he]=.24,Vt[Vt.length-4+he]=.24}}if(I&&Nt.to_lift===3&&Pt.length>=7){Pt=Pt.slice(0,Pt.length-3),Bt=Bt.slice(0,Bt.length-3),Vt=Vt.slice(0,Vt.length-3);const $t=new y().copy(T).addScaledVector(H,I.boardOffsetU+.33).addScaledVector(O,.44);$t.y=e($t.x,$t.z),Pt[Pt.length-1]=$t;for(let be=Math.max(0,Pt.length-3);be<Pt.length;be++)Bt[be]=.22,Vt[be]=.22}if(I&&mt&&Nt.from_lift!==3)for(let $t=0;$t<Pt.length;$t++){const be=Pt[$t].x-Ht,he=Pt[$t].z-wt,me=be*mt.x+he*mt.z;if(me<-4.8||me>-3.45)continue;const Fe=be*pt.x+he*pt.z;if(Fe>=-.15&&Fe<=.9){const Be=Ht+mt.x*me+pt.x*.92,mn=wt+mt.z*me+pt.z*.92;Pt[$t]=new y(Be,e(Be,mn),mn),Vt[$t]=Math.min(Vt[$t],.18)}}if(G&&tt&&Nt.to_lift===1&&Pt.length>=10){const $t=Pt.length-9;if(st&&K){const be=Me(Nt,Pt,Bt,Vt),he=Re(Nt,Pt,Bt,Vt);be.isCenterBound=he.isCenterBound=!0,be.centerDecisionDist=he.centerDecisionDist=be.cumLens[$t],be.centerRoute1=he.centerRoute1=be,be.centerRoute2=he.centerRoute2=he,(Xf=ie.get(ee))==null||Xf.push(be)}else K?(qf=ie.get(ee))==null||qf.push(Re(Nt,Pt,Bt,Vt)):st&&((Yf=ie.get(ee))==null||Yf.push(Me(Nt,Pt,Bt,Vt)));continue}(Zf=ie.get(ee))==null||Zf.push(oe(Nt,Pt,Bt,Vt))}}const Ee=[];for(const M of f){if(M.isChair||M.type!=="t-bar"||!M.active)continue;const et=M.upCable.samples;if(!et||et.length<2)continue;const Ot=et[0],ct=et[et.length-1],Ct=ct.x-Ot.x,ee=ct.z-Ot.z,Nt=Math.hypot(Ct,ee);if(Nt<2)continue;const Pt=Ct/Nt,Bt=ee/Nt,Vt=-Bt,Kt=Pt,$t=M.isReversed?-1:1,be=Ot.x-Vt*M.crossHalf*$t,he=Ot.z-Kt*M.crossHalf*$t,me=ct.x-Vt*M.crossHalf*$t,Fe=ct.z-Kt*M.crossHalf*$t;Ee.push({id:M.id,ax:be,az:he,bx:me,bz:Fe,ux:Pt,uz:Bt,len:Nt,minX:Math.min(be,me)-1.4,maxX:Math.max(be,me)+1.4,minZ:Math.min(he,Fe)-1.4,maxZ:Math.max(he,Fe)+1.4})}const q=ow(),Yt=rw(),vt=new Jn({color:16777215,roughness:.4,metalness:.14}),Xt=l||Yt,ae=4,Jt=o?144:288,Ie=Jt+ae,gn=Jt-(o?3:6),We=o?9:18,ke=o?4:6,Se=3,In=o?["std","snb","aero"]:["std","snb","aero","std","snb","std"],Wn=new Array(Ie),fn=new Uint8Array(Ie),Bi=new Uint8Array(Ie);let ni=0,Dn=0,ii=0,Mi=0,bi=0,Oi=0;for(let M=0;M<Ie;M++){if(M>=Jt){Bi[M]=1,fn[M]=0,Wn[M]="std",ni++;continue}const et=M>=gn;fn[M]=et?1:0;let Ot;if(et)Ot=In[M-gn],Ot==="snb"?Oi++:Ot==="aero"?bi++:Mi++;else{const ct=M%12,Ct=M<We&&(ct===3||ct===11),ee=M>=We+ke+Se&&(ct===3||ct===7||ct===11);Ot=Ct||ee?"snb":ct===2||ct===5||ct===9?"aero":"std",Ot==="snb"?ii++:Ot==="aero"?Dn++:ni++}Wn[M]=Ot}const es=ni+Dn,Ui=ii,Ei=Mi+bi,yn=Oi,dn=new ui(q.skisGeo,vt,es),ci=new ui(q.boardGeo,vt,Ui);dn.castShadow=!1,ci.castShadow=!1;const wi=new ui(q.stdBodyGeo,Yt,ni),F=new ui(q.aeroBodyGeo,Yt,Dn),ft=new ui(q.snbBodyGeo,Yt,ii);for(const M of[wi,F,ft])M.castShadow=!0;const Lt=new ui(q.skisGeo,Xt,Math.max(1,Ei));Lt.count=Ei;const kt=new ui(q.boardGeo,Xt,Math.max(1,yn));kt.count=yn;const ut=new ui(q.stdBodyGeo,Xt,Math.max(1,Mi));ut.count=Mi;const ve=new ui(q.aeroBodyGeo,Xt,Math.max(1,bi));ve.count=bi;const we=new ui(q.snbBodyGeo,Xt,Math.max(1,Oi));we.count=Oi;for(const M of[Lt,kt,ut,ve,we])M.castShadow=!1,M.receiveShadow=!1;const re=f[0],Le=[];if(re)for(let M=0;M<re.carriers.length;M+=5)Le.push(re.carriers[M]);const Ke=Math.max(1,Le.length),cn=q.snbBodyGeo.clone(),pn=new Float32Array(Ke).fill(1),On=new Float32Array(Ke),qn=new Float32Array(Ke*3);cn.setAttribute("aSit",new fs(pn,1)),cn.setAttribute("aSquat",new fs(On,1)),cn.setAttribute("aHelmetColor",new fs(qn,3));const wn=new ui(cn,Yt,Ke);wn.count=Le.length,wn.castShadow=!0,wn.visible=!1;const gi=[new Ut("#2a8c6c"),new Ut("#e05a2b"),new Ut("#2c6fb8"),new Ut("#d9a326"),new Ut("#b83b4a"),new Ut("#4a7c59"),new Ut("#5a5f6b")],Tn=[new Ut("#2b211b"),new Ut("#5c402c"),new Ut("#8c6745"),new Ut("#d94b38"),new Ut("#2e5c94")],$e=[];for(let M=0;M<Le.length;M++){const et=Le[M],Ot=gi[M%gi.length],ct=Tn[M*3%Tn.length];wn.setColorAt(M,Ot),qn[M*3]=ct.r,qn[M*3+1]=ct.g,qn[M*3+2]=ct.b,$e.push({id:M,slot:M,liftId:0,baseU:et.baseU,side:et.side,prevU:(et.baseU+((re==null?void 0:re.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new y,yaw:0,wasVisible:!0})}wn.instanceColor&&(wn.instanceColor.needsUpdate=!0);const si=o?[8,86,85,70,54,36]:[8,86,85,70,55,54,39,24,23],kn=o?[12,13,28,44,45,62]:[12,13,28,43,44,60,75,76,90],xi=1,fi=7,$=si.length+kn.length+xi+fi,gt=new Set(si);let It=null,_e=null,Te=null,ge=null,je=null,Ze=null;const hn=22;let Je=null;const vn=48;let an=null;const oi=38,Un=10;let De=null,Mn=null,en=null,Ge=null,An=null;const zn=5;let jn=null,ei=null;const Is={value:0};let zi=null;{const M=aw();It=new Float32Array($*4),_e=new Float32Array($*3),Te=new fs(It,4),q.pedBodyGeo.setAttribute("aPedAnim",Te),q.pedBodyGeo.setAttribute("aHelmetColor",new fs(_e,3)),ge=new ui(q.pedBodyGeo,M,$),ge.count=$,ge.castShadow=!0;const et=new He(.018,.24,.018),Ot=new $o({color:14876415,transparent:!0,opacity:1,blending:ur,depthWrite:!1,toneMapped:!1});Je=new ui(et,Ot,hn),Je.count=hn,Je.castShadow=!1,Je.receiveShadow=!1,Je.frustumCulled=!1;for(let pe=0;pe<hn;pe++)Je.setMatrixAt(pe,Rn);Je.instanceMatrix.needsUpdate=!0;const ct=new Pi(.008,.006,.046,5);ct.rotateX(Math.PI*.5);const Ct=new Jn({color:2237998,roughness:.4,metalness:.5});ei=new ui(ct,Ct,$),ei.count=$,ei.castShadow=!1,ei.visible=!1;const ee=new Ao(.22,.95,8,1,!0);ee.translate(0,-.475,0),ee.rotateX(-Math.PI*.5);const Nt=new ps({uniforms:{uNight:Is},vertexShader:`
        varying vec2 vUv;
        varying float vViewZ;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          vec3 vNorm = normalize(normalMatrix * mat3(instanceMatrix) * normal);
          vViewZ = abs(vNorm.z);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uNight;
        varying vec2 vUv;
        varying float vViewZ;
        void main() {
          float along = pow(clamp(vUv.y, 0.0, 1.0), 1.65);
          float rim = smoothstep(0.05, 0.55, vViewZ);
          float alpha = along * rim * 0.28 * uNight;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(1.0, 0.94, 0.78, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:ur,side:io,toneMapped:!1});zi=new ui(ee,Nt,$),zi.count=$,zi.castShadow=!1,zi.receiveShadow=!1,zi.frustumCulled=!1,zi.visible=!1;for(let pe=0;pe<$;pe++)ei.setMatrixAt(pe,Rn),zi.setMatrixAt(pe,Rn);ei.instanceMatrix.needsUpdate=!0,zi.instanceMatrix.needsUpdate=!0;const Pt=[],Bt=pe=>{const Wt=pe.attributes.uv.array;for(let Oe=0;Oe<Wt.length;Oe+=2)Wt[Oe]=.16,Wt[Oe+1]=.5;return pe};for(const pe of[-.042,.042]){const Wt=Bt(new He(.009,.012,.26));Wt.translate(pe,.008,-.01),Pt.push({geo:Wt,part:0,limb:0});const Oe=Bt(new He(.009,.012,.068));Oe.rotateX(-.72),Oe.translate(pe,.028,.138),Pt.push({geo:Oe,part:0,limb:0});for(const St of[-.065,.065]){const h=Bt(new He(.009,.032,.014));h.translate(pe,.028,St),Pt.push({geo:h,part:0,limb:0})}}const Vt=new He(.098,.015,.22,6,1,8);Vt.translate(0,.0485,-.01),Pt.push({geo:Vt,part:0,limb:0});const Kt=128,$t=64,be=new Uint8Array(Kt*$t*4),he=new Uint8Array(Kt*$t);for(let pe=0;pe<$t;pe++){const Wt=pe/($t-1),St=Math.min(Math.abs(Wt-.23),Math.abs(Wt-.77))/.04,h=Math.exp(-St*St);for(let Rt=0;Rt<Kt;Rt++){const xt=Rt/(Kt-1),p=Math.min(Math.abs(xt-.333),Math.abs(xt-.667)),At=Math.min(1,p/.024),J=(.96+.04*Math.sin(xt*42+Wt*10))*(.94+.06*h),jt=156*J,ne=114*J,Tt=74*J,le=188,xe=194,Ce=202,Ue=(pe*Kt+Rt)*4;be[Ue]=Math.min(255,Math.round(le+(jt-le)*At)),be[Ue+1]=Math.min(255,Math.round(xe+(ne-xe)*At)),be[Ue+2]=Math.min(255,Math.round(Ce+(Tt-Ce)*At)),be[Ue+3]=255,he[pe*Kt+Rt]=Math.round(115+140*At)}}const me=new sf(be,Kt,$t,xo);me.needsUpdate=!0,me.magFilter=ds,me.minFilter=Ga,me.generateMipmaps=!0,me.colorSpace=Ps;const Fe=new sf(he,Kt,$t,oh);Fe.needsUpdate=!0,Fe.magFilter=ds,Fe.minFilter=ds;const Be=il(Pt,null,null,!1,!0),mn=new Jn({map:me,displacementMap:Fe,displacementScale:.006,displacementBias:-.006,roughness:.68,metalness:.05});Ze=new ui(Be,mn,fi),Ze.count=fi,Ze.castShadow=!0,Ze.receiveShadow=!1;{const pe=new Pf(.105,0),Wt=new $o({color:16777215,transparent:!0,opacity:.94,blending:ur,depthWrite:!1,toneMapped:!1});an=new ui(pe,Wt,vn),an.count=vn,an.castShadow=!1,an.receiveShadow=!1,an.frustumCulled=!1;for(let Zt=0;Zt<vn;Zt++)an.setMatrixAt(Zt,Rn),an.setColorAt(Zt,Zt%2===0?new Ut(5.5,.55,.08):new Ut(4.8,1.35,.14));an.instanceMatrix.needsUpdate=!0,an.instanceColor&&(an.instanceColor.needsUpdate=!0);const Oe=new Po(.32,0),St=new Jn({color:16777215,roughness:.96,metalness:.02,flatShading:!0});De=new ui(Oe,St,oi),De.count=oi,De.castShadow=!0,De.receiveShadow=!1,De.frustumCulled=!1;for(let Zt=0;Zt<oi;Zt++)De.setMatrixAt(Zt,Rn);De.instanceMatrix.needsUpdate=!0;const h=new Rf(1,.075,5,22);h.rotateX(Math.PI*.5);const Rt=new $o({color:new Ut(6.2,.36,.06),transparent:!0,opacity:.9,blending:ur,depthWrite:!1,toneMapped:!1});Mn=new nn(h,Rt),Mn.visible=!1,Mn.frustumCulled=!1;const xt=new Po(.45,0),p=new $o({color:new Ut(7.5,.42,.08),transparent:!0,opacity:.95,blending:ur,depthWrite:!1,toneMapped:!1});en=new nn(xt,p),en.visible=!1,en.frustumCulled=!1;const At=new Cf(1,9);At.rotateX(-Math.PI*.5);const Qt=new $o({color:984582,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Ge=new ui(At,Qt,Un),Ge.count=Un,Ge.frustumCulled=!1;for(let Zt=0;Zt<Un;Zt++)Ge.setMatrixAt(Zt,Rn);Ge.instanceMatrix.needsUpdate=!0,An=new qx(16717832,0,60,1.35);const J=[];for(const Zt of[-1,1]){const ze=new Pi(.015,.021,.044,5);ze.rotateZ(-Zt*.62),ze.rotateX(.18),ze.translate(Zt*.044,.378,.006),J.push(ze);const Pe=new Pi(.009,.015,.04,5);Pe.rotateZ(-Zt*.16),Pe.rotateX(.54),Pe.translate(Zt*.062,.408,.024),J.push(Pe);const Xe=new Po(.013,0);Xe.translate(Zt*.066,.424,.036),J.push(Xe)}const jt=J.map(Zt=>Zt.index?Zt.toNonIndexed():Zt);let ne=0;for(const Zt of jt)ne+=Zt.attributes.position.count;const Tt=new Float32Array(ne*3),le=new Float32Array(ne*3);let xe=0;for(const Zt of jt)Tt.set(Zt.attributes.position.array,xe),le.set(Zt.attributes.normal.array,xe),xe+=Zt.attributes.position.array.length,Zt.dispose();for(const Zt of J)Zt.dispose();const Ce=new li;Ce.setAttribute("position",new Ye(Tt,3)),Ce.setAttribute("normal",new Ye(le,3));const Ue=new Jn({color:15087942,roughness:.92,metalness:0});jn=new ui(Ce,Ue,zn),jn.count=zn,jn.castShadow=!0,jn.receiveShadow=!1,jn.frustumCulled=!1;for(let Zt=0;Zt<zn;Zt++)jn.setMatrixAt(Zt,Rn);jn.instanceMatrix.needsUpdate=!0}}const $i=new rs;$i.add(dn,ci,wi,F,ft,ge,Ze,ei,zi,Je,...an?[an]:[],...De?[De,Mn,en,Ge,An]:[],...jn?[jn]:[],Lt,kt,ut,ve,we,wn);const ks=[new Ut("#e21d24"),new Ut("#e21d24"),new Ut("#c81922"),new Ut("#f03a2f"),new Ut("#ff5a1f"),new Ut("#1d63dc"),new Ut("#f2b705"),new Ut("#239c88")],Io=[new Ut("#aeb7c2"),new Ut("#bac2cc"),new Ut("#a3acb8"),new Ut("#202630"),new Ut("#d9232a")],Do=[new Ut("#ff5a1f"),new Ut("#1e88e5"),new Ut("#fdd835"),new Ut("#8e24aa"),new Ut("#00acc1")],Qi=new Float32Array(ni*3),is=new Float32Array(Dn*3),Ds=new Float32Array(ii*3),Zs=new Float32Array(ni),js=new Float32Array(Dn),Uo=new Float32Array(ii),zo=new fs(Zs,1),Kn=new fs(js,1),so=new fs(Uo,1);zo.setUsage(po),Kn.setUsage(po),so.setUsage(po),q.stdBodyGeo.setAttribute("aSit",zo),q.aeroBodyGeo.setAttribute("aSit",Kn),q.snbBodyGeo.setAttribute("aSit",so);const No=new Float32Array(ni),Fo=new Float32Array(Dn),_o=new Float32Array(ii),xs=new fs(No,1),Ti=new fs(Fo,1),vo=new fs(_o,1);xs.setUsage(po),Ti.setUsage(po),vo.setUsage(po),q.stdBodyGeo.setAttribute("aSquat",xs),q.aeroBodyGeo.setAttribute("aSquat",Ti),q.snbBodyGeo.setAttribute("aSquat",vo);const Nn=f.map(()=>[]),Ae=f.map(()=>[]),Bn=[],ls=3,Xi=2,Zi=ls*Xi,_s=(()=>{const M=Array.from({length:ls},()=>[]);let et=0,Ot=0;return{subscribe(ct){const Ct=Math.floor(Math.random()*ls);M[Ct].push(ct)},update(ct){if(!(ct<=0))for(Ot+=ct;Ot>=Xi;){Ot-=Xi;const Ct=M[et];et=(et+1)%ls;for(let ee=0;ee<Ct.length;ee++){const Nt=Ct[ee];if(Nt.state!=="SKIING"||!Nt.route||!Nt.posInitialized||Nt.standUpTimer>0||Nt.resumeBlend>0||!(Nt.isBaby?Nt.dist>1&&Nt.dist<Nt.route.totalLen-1.2&&Nt.lastMoveSpd>.2:Nt.lastHalfW>.32&&Nt.dist>4&&Nt.dist<Nt.route.totalLen-12&&Nt.lastMoveSpd>.45))continue;n(Nt.pos.x,Nt.pos.z,Ne);const Bt=Math.hypot(Ne.x,Ne.z),Kt=.032*(Nt.isBaby?Ki(.14,.42,Bt):Ki(.28,.47,Bt))*Nt.fallTrait;if(Kt<=0)continue;const $t=1-Math.exp(-Kt*Zi);if(Math.random()<$t){Nt.state="FALLING",Nt.fallPhase="SLIDING",Nt.fallPhaseT=0,Nt.fallSide=Math.abs(Nt.roll)>.05?Math.sign(Nt.roll):Math.random()<.5?-1:1;const be=Math.max(Nt.isBaby?.25:.45,Nt.lastMoveSpd);Nt.fallVx=Math.sin(Nt.moveYaw)*be,Nt.fallVz=Math.cos(Nt.moveYaw)*be,Nt.fallSpinDir=(Math.random()<.5?-1:1)*(1.4+Math.random()*2.2),Nt.fallStartAngle=Nt.roll*.65,Nt.fallLieAngle=Nt.fallStartAngle,Nt.squatAmt=0,Nt.hasLastTrail=!1}}}}}})();function Gi(M,et){if(M.isChair)return;const Ot=M.tbarBatch;if(Ot.riders.length>0){let ct=Ot.riders.length<=et.length;for(let Ct=0;ct&&Ct<Ot.riders.length;Ct++)et[Ct]!==Ot.riders[Ct]&&(ct=!1);ct||(Ot.riders.length=0,Ot.slots.length=0,Ot.soloLocked=!1)}if(Ot.riders.length===0&&et.length>0){const ct=Math.floor(Math.random()*N)===0,Ct=M.id===3&&!ct?-nt:(M.id===2||M.id===8)&&!ct?nt:Math.random()<.5?-nt:nt;Ot.riders.push(et[0]),Ot.slots.push(Ct),Ot.soloLocked=ct,!ct&&et.length>=2&&(Ot.riders.push(et[1]),Ot.slots.push(-Ct))}else Ot.riders.length===1&&!Ot.soloLocked&&et.length>=2&&(Ot.riders.push(et[1]),Ot.slots.push(-Ot.slots[0]))}const Qe={std:new Int32Array(ni),aero:new Int32Array(Dn),snb:new Int32Array(ii)},bs=new Int32Array(es),Es=new Int32Array(Ui),Sn={std:new Int32Array(Mi),aero:new Int32Array(bi),snb:new Int32Array(Oi)},Fn=new Int32Array(Ei),qi=new Int32Array(yn),di=(M,et=!1,Ot=!1)=>{if(M===7){const Bt=ie.get(7)||[];if(Bt.length>0)return Bt[Math.floor(Math.random()*Bt.length)]}if(Ot||M===4){const Bt=ie.get(4)||[];if(Bt.length>0)return Bt[Math.floor(Math.random()*Bt.length)]}const ct=(ie.get(M)||[]).filter(Bt=>Bt.to_lift!==4&&(Bt.to_mid_station||W(Bt.to_lift)));if(ct.length===0)return ie.get(5)[0];let Ct=ct;if(et){const Bt=ct.filter(Vt=>!Vt.to_mid_station&&Vt.to_lift!==7);Bt.length>0&&(Ct=Bt)}const ee=Ct.filter(Bt=>!Bt.is_rare_connector),Nt=Ct.filter(Bt=>Bt.is_rare_connector);if(Nt.length>0&&(ee.length===0||Math.random()<.02))return Nt[Math.floor(Math.random()*Nt.length)];const Pt=ee.length>0?ee:Ct;if(!et&&M===0){const Bt=Pt.find(Vt=>Vt.to_mid_station);if(Bt&&Math.random()<.3)return Bt}return Pt[Math.floor(Math.random()*Pt.length)]};let Vn=0,Hn=0,ri=0,yi=0,Ai=0,Ni=0,$n=0,cs=0,vs=0,Ms=0;const Us=[],zs=rt.map(M=>{const et=B.get(M);if(!et||!et.active)return[];const Ot=et.carriers.filter(Ct=>!Ct.isBroken&&Ct.side==="up"&&Ct.baseU>=et.boardU+.015&&Ct.baseU<et.disembarkU-.015),ct=Math.max(2,Math.floor(Ot.length/(o?7:14)));return Ot.filter((Ct,ee)=>ee%ct===0).map(Ct=>({lid:M,car:Ct}))});let Ks=!0,oo=0;for(;Ks;){Ks=!1;for(const M of zs)oo<M.length&&(Us.push(M[oo]),Ks=!0);oo++}let xr=0;function Mo(M){M.laneBias=(Math.random()*2-1)*.82,M.driftAmp=.18+Math.random()*.24,M.driftFreq=.045+Math.random()*.065,M.driftPhase=Math.random()*Math.PI*2}const ml=f[4],xa=ml?ml.carriers.filter(M=>!M.isBroken&&M.side==="up"&&M.baseU>=ml.boardU+.015):[],_a=xa.length>0?xa[Math.floor(xa.length*.5)]:null,ao=B.get(7),yo=ao?ao.carriers.filter(M=>M.side==="up"&&M.baseU>=ao.boardU+.04&&M.baseU<=ao.disembarkU-.08):[],_r=yo.length>=2?[yo[Math.min(1,yo.length-1)],yo[Math.min(3,yo.length-1)]]:yo,gl=[new Ut("#f2b705"),new Ut("#e21d24"),new Ut("#239c88"),new Ut("#ff5a1f")],vr=[.6,.67,.73,.8];for(let M=0;M<Ie;M++){const et=Bi[M]===1,Ot=fn[M]===1,ct=Wn[M],Ct=ct==="snb",ee=ct==="aero",Nt=Ct?.45+Math.random()*.48:ee?.05+Math.random()*.14:.1+Math.random()*.88,Pt=et?gl[(M-Jt)%gl.length]:ks[M%ks.length],Bt=Io[M%Io.length];let Vt=0,Kt=0;Ot?ct==="snb"?(Vt=cs++,Kt=Ms++,Sn.snb[Vt]=M,qi[Kt]=M):(Kt=vs++,Fn[Kt]=M,ct==="aero"?(Vt=$n++,Sn.aero[Vt]=M):(Vt=Ni++,Sn.std[Vt]=M)):ct==="snb"?(Vt=ri++,Kt=Ai++,Qe.snb[Vt]=M,Es[Kt]=M,ft.setColorAt(Vt,Pt),Ds[Vt*3]=Bt.r,Ds[Vt*3+1]=Bt.g,Ds[Vt*3+2]=Bt.b,ci.setColorAt(Kt,Do[M%Do.length])):(Kt=yi++,bs[Kt]=M,dn.setColorAt(Kt,ee?new Ut("#d4242b"):new Ut("#1a2029")),ct==="aero"?(Vt=Hn++,Qe.aero[Vt]=M,F.setColorAt(Vt,Pt),is[Vt*3]=Bt.r,is[Vt*3+1]=Bt.g,is[Vt*3+2]=Bt.b):(Vt=Vn++,Qe.std[Vt]=M,wi.setColorAt(Vt,Pt),Qi[Vt*3]=Bt.r,Qi[Vt*3+1]=Bt.g,Qi[Vt*3+2]=Bt.b));let $t,be,he,me,Fe,Be,mn;if(et)$t=.34+Math.random()*.12,be=.25+Math.random()*.45,he=.72+Math.random()*.25,me=.75+Math.random()*.35,Fe=.72+Math.random()*.16,Be=.12+Math.random()*.08,mn=10*(.75+Math.random()*.5);else if(ee)$t=1.65+Math.random()*.42,be=.05+Math.random()*.25,he=.85+Math.random()*.3,me=.55+Math.random()*.35,Fe=.68+Math.random()*.2,Be=.03+Math.random()*.04,mn=Ot?0:.4+Math.random()*.45;else if(Ct)$t=.92+(1-Nt)*.44+Math.random()*.14,be=.25+Math.random()*.75,he=.58+Math.random()*.36,me=.48+Math.random()*.34,Fe=1.1+Math.random()*.16,Be=.12+Math.random()*.14,mn=Ot?0:.65+Math.random()*1.05;else{const h=Math.random();h<.35?($t=.85+Math.random()*.5,be=1.4+Math.random()*1.5,he=1.05+Math.random()*.35,me=.9+Math.random()*.45,Fe=1.16+Math.random()*.12,Be=.22+Math.random()*.14,mn=Ot?0:.45+Math.random()*.95):h<.7?($t=.88+Math.random()*.52,be=.05+Math.random()*.35,he=.46+Math.random()*.26,me=.68+Math.random()*.38,Fe=1.12+Math.random()*.12,Be=.06+Math.random()*.08,mn=Ot?0:.45+Math.random()*.95):($t=.64+Math.random()*.28,be=2.6+Math.random()*1.4,he=.55+Math.random()*.3,me=.38+Math.random()*.24,Fe=1.25+Math.random()*.1,Be=.15+Math.random()*.12,mn=Ot?0:.8+Math.random()*1.1)}const pe={id:M,role:ct,isAero:ee,isSnowboarder:Ct,isGhost:Ot,isBaby:et,scale:et?vr[(M-Jt)%vr.length]:1,swivelTrait:Nt,modelSlot:Vt,gearSlot:Kt,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:$t,turnHold:be,turnAgility:he,traverseFreq:me,maxTraverseRad:Fe,skidFactor:Be,curSpeed:$t*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:Ct?.55+Nt*.65:ee?.1+Nt*.45:.2+Nt*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:Ct?.52+Nt*.48:ee?.5+Nt*.4:.62+Nt*.88,rollGain:Ct?.26+Nt*.16:ee?.08:.14+Nt*.24,pos:new y,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,fallTrait:mn,fallPhase:"",fallPhaseT:0,fallSide:1,fallVx:0,fallVz:0,fallSpinDir:0,fallStartAngle:0,fallLieAngle:0,squatAmt:0,standUpTimer:0,standUpDur:1.15,lastHalfW:.5,lastMoveSpd:0,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,centerDecided:!1,queueSnap:!1,exitHoldPos:new y,exitTimer:0,exitSeenReturn:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new y,lastTrailWidth:Ct?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new y,lastTrailRight:new y,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};Mo(pe);const Wt=We+ke+Se,Oe=Wt+Math.min(Us.length,o?42:84),St=gn-(o?15:34);if(et){const h=M-Jt;if(h<2&&_r.length>0){const Rt=_r[Math.min(h,_r.length-1)];pe.state="RIDING",pe.liftId=7,pe.carrier=Rt,pe.slotOffset=X,Rt.riders.push(pe)}else{const Rt=di(7);pe.state="SKIING",pe.liftId=7,pe.route=Rt,pe.dist=(h===2?.35:.72)*Rt.totalLen}}else if(Ot){const h=M-gn,Rt=o?1:2,xt=o?2:3;if(h<Rt&&_a)pe.state="RIDING",pe.liftId=4,pe.carrier=_a,pe.slotOffset=h===0?-nt:nt,_a.curLagU=Y,_a.riders.push(pe);else if(h<Rt+xt){const p=h-Rt,At=di(4,Ct,!0);pe.state="SKIING",pe.liftId=4,pe.route=At,pe.dist=(p+.5)/xt*At.totalLen*.88}else pe.state="QUEUE",pe.liftId=4,pe.queueSnap=!0,Nn[4].push(pe)}else if(M<We){const xt=f[0].carriers.filter(At=>At.side==="up").filter((At,Qt)=>!gt.has(Qt)),p=xt[Math.floor(M*xt.length/We)%xt.length];pe.state="RIDING",pe.liftId=0,pe.carrier=p,pe.slotOffset=0,p.riders.push(pe)}else if(M<We+ke){const h=(ie.get(0)||[]).find(Rt=>Rt.to_mid_station)||di(0,!1);pe.state="SKIING",pe.route=h,pe.dist=((M-We)/ke+.08)*h.totalLen*.8}else if(M<Wt&&((jf=f[0])!=null&&jf.midStation))pe.state="QUEUE_MID",pe.liftId=0,pe.queueSnap=!0,Ae[0].push(pe);else if(M<Oe){const h=Us[xr],Rt=Math.random()<.5?-nt:nt;h.car.riders.length===0?(pe.slotOffset=Rt,h.car.riders.push(pe),Math.floor(Math.random()*N)!==0&&M+1<Oe||xr++):(pe.slotOffset=-h.car.riders[0].slotOffset,h.car.riders.push(pe),xr++),pe.state="RIDING",pe.liftId=h.lid,pe.carrier=h.car,h.car.curLagU=Y}else if(M<St){const h=rt,Rt=[0,...rt],xt=Ct?h[M%h.length]:Rt[M%Rt.length],p=di(xt,Ct);pe.state="SKIING",pe.route=p,pe.centerDecided=!1;const At=M*.6180339887%1*p.totalLen*.88;pe.dist=p.isCenterBound&&p.centerDecisionDist>0?Math.min(At,p.centerDecisionDist*.95):At}else{const h=rt[M%rt.length];pe.state="QUEUE",pe.liftId=h,pe.queueSnap=!0,Nn[h].push(pe)}Bn.push(pe),!pe.isGhost&&pe.fallTrait>0&&_s.subscribe(pe)}for(const M of f)Gi(M,Nn[M.id]);q.stdBodyGeo.setAttribute("aHelmetColor",new fs(Qi,3)),q.aeroBodyGeo.setAttribute("aHelmetColor",new fs(is,3)),q.snbBodyGeo.setAttribute("aHelmetColor",new fs(Ds,3));for(const M of[dn,ci,wi,F,ft])M.instanceColor&&(M.instanceColor.needsUpdate=!0);const wo=[];let ji=null,Ts=null,Fi=0,Mr=null,As=null,$s=-93.182,Qs=50.14,Vs=59.15,ro=5,Bo=.34,lo=5,va=64.16,Js=null,So=0,yr=null,co=null,Ma=null,ya=null,wa=null;const Sa=new Ut(4.5,6,8),ja=new Ut(2.2,3.2,4.5);function bo(M,et,Ot,ct,Ct,ee){const Nt=Math.max(0,Math.min(Ot,ct));let Pt=0,Bt=et.length-1;for(;Pt+1<Bt;){const $t=Pt+Bt>>1;et[$t]<=Nt?Pt=$t:Bt=$t}const Vt=Math.max(1e-5,et[Bt]-et[Pt]),Kt=Math.max(0,Math.min(1,(Nt-et[Pt])/Vt));Ct.lerpVectors(M[Pt],M[Bt],Kt),ee.subVectors(M[Bt],M[Pt]).normalize()}{const M=(h,Rt)=>new y(h,e(h,Rt),Rt);co=new y(-72.27,e(-72.27,60.97),60.97),re&&(x(re.upCable,re.disembarkU,co,new y),co.y=e(co.x,co.z)),Ma=[M(-73.6,61.7),M(-76.5,62.9),M(-79.2,62.9),M(-81.5,61.5),M(-82.7,58.9),M(-83.5,56.4)];const et=fe&&fe.length>=17?fe.slice(3,17).map(h=>M(h.x,h.z)):[M(-85.59,53.76),M(-90.16,51.49),M(-93.75,51),M(-99.25,46.75),M(-103.25,35.5)];Mr=M(-103.25,35.5),ji=[co.clone(),...Ma,...et],Ts=[0];for(let h=1;h<ji.length;h++)Fi+=ji[h-1].distanceTo(ji[h]),Ts.push(Fi);As=(r==null?void 0:r.radio_tower)||null,$s=As?As.pos[0]:-93.182,Qs=As?As.pos[2]:50.14,Vs=As?e($s,Qs):59.15,ro=(As==null?void 0:As.height_u)||5,Bo=(As==null?void 0:As.base_half_u)||.34,lo=ro,va=Vs+lo+.01,Js=M($s,Qs+Bo+.12),So=Fi*.5;let Ot=1/0;for(let h=0;h<ji.length;h++){const Rt=ji[h],xt=(Rt.x-$s)*(Rt.x-$s)+(Rt.z-Qs)*(Rt.z-Qs);xt<Ot&&(Ot=xt,So=Ts[h])}yr=re?re.downCable.samples[0]:co,ya=M(yr.x-.16,yr.z+.12);const ct=re?re.upCable.samples[0]:M(150.83,128.04);wa=M(ct.x,ct.z);const Ct=Math.max(8,Math.ceil(Fi/.45)),ee=(Ct+1)*3,Nt=new Float32Array(ee*3),Pt=new Float32Array(ee*2),Bt=new Uint16Array(Ct*12),Vt=new y,Kt=new y,$t=.34;for(let h=0;h<=Ct;h++){const Rt=h/Ct*Fi;bo(ji,Ts,Fi,Rt,Vt,Kt);const xt=Math.hypot(-Kt.z,Kt.x)||1,p=-Kt.z/xt*$t,At=Kt.x/xt*$t,Qt=Vt.x-p,J=Vt.z-At,jt=Vt.x+p,ne=Vt.z+At,Tt=h*3;if(Nt[Tt*3]=Qt,Nt[Tt*3+1]=e(Qt,J)+.014,Nt[Tt*3+2]=J,Nt[(Tt+1)*3]=Vt.x,Nt[(Tt+1)*3+1]=e(Vt.x,Vt.z)+.016,Nt[(Tt+1)*3+2]=Vt.z,Nt[(Tt+2)*3]=jt,Nt[(Tt+2)*3+1]=e(jt,ne)+.014,Nt[(Tt+2)*3+2]=ne,Pt[Tt*2]=0,Pt[Tt*2+1]=Rt,Pt[(Tt+1)*2]=.5,Pt[(Tt+1)*2+1]=Rt,Pt[(Tt+2)*2]=1,Pt[(Tt+2)*2+1]=Rt,h<Ct){const le=h*12,xe=(h+1)*3;Bt[le]=Tt,Bt[le+1]=Tt+1,Bt[le+2]=xe+1,Bt[le+3]=Tt,Bt[le+4]=xe+1,Bt[le+5]=xe,Bt[le+6]=Tt+1,Bt[le+7]=Tt+2,Bt[le+8]=xe+2,Bt[le+9]=Tt+1,Bt[le+10]=xe+2,Bt[le+11]=xe+1}}const be=new li;be.setAttribute("position",new Ye(Nt,3)),be.setAttribute("uv",new Ye(Pt,2)),be.setIndex(new Ye(Bt,1)),be.computeBoundingSphere();const he=new ps({uniforms:_0.merge([qe.fog,{uNight:Is,uTotalLen:{value:Fi}}]),vertexShader:`
        #include <fog_pars_vertex>
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float uNight;
        uniform float uTotalLen;
        varying vec2 vUv;
        void main() {
          float u = vUv.x;
          float d = vUv.y;
          float endFade = smoothstep(0.0, 0.75, d) * smoothstep(uTotalLen, uTotalLen - 0.75, d);
          float edgeFade = smoothstep(0.0, 0.38, u) * smoothstep(1.0, 0.62, u);
          float centerBand = exp(-pow((u - 0.5) / 0.32, 2.0));

          float stepPhase = d * 11.0;
          float stepCell = fract(stepPhase) - 0.5;
          float side = step(0.5, fract(stepPhase * 0.5));
          float footU = mix(0.39, 0.61, side) + 0.04 * sin(d * 5.7);
          float du = (u - footU) / 0.075;
          float dv = stepCell / 0.34;
          float bootPrint = exp(-(du * du + dv * dv));

          float trample = 0.5 + 0.5 * sin(d * 2.7 + sin(u * 17.0)) * cos(u * 11.0 - d * 3.9);
          float track = edgeFade * endFade * clamp(centerBand * (0.46 + 0.28 * trample) + bootPrint * 0.36, 0.0, 1.0);
          if (track < 0.01) discard;

          vec3 snowShade = mix(vec3(0.76, 0.84, 0.94), vec3(0.46, 0.59, 0.76), track);
          snowShade *= mix(vec3(1.0), vec3(0.28, 0.35, 0.50), uNight);
          gl_FragColor = vec4(snowShade, track * 0.154);
          #include <fog_fragment>
        }
      `,fog:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});je=new nn(be,he),je.renderOrder=2,$i.add(je);const me=re?re.carriers.filter(h=>h.side==="up"):[],Fe=re?re.carriers.filter(h=>h.side==="down"):[],Be=si.length,mn=kn.length,pe=new Set(o?[0]:[0,1]),Wt=new Ut(7369850),Oe=[new Ut("#181a20"),new Ut("#1e2028"),new Ut("#d9232a"),new Ut("#1d63dc"),new Ut("#239c88"),new Ut("#e86a17"),new Ut("#8b32b8"),new Ut("#2a221b")],St=new y;for(let h=0;h<$;h++){const Rt=ks[(h*3+1)%ks.length].clone().lerp(Wt,.1),xt=Oe[h%Oe.length];ge.setColorAt(h,Rt),_e[h*3]=xt.r,_e[h*3+1]=xt.g,_e[h*3+2]=xt.b;const p=pe.has(h),At={id:Bn.length+h,slot:h,coatColor:Rt,isPedestrian:!0,isAero:!1,isSnowboarder:!1,isGhost:!1,isBaby:!1,liftId:0,carrier:null,prevU:0,state:"RIDE_UP",walkSpeed:.34+Math.random()*.08,laneOffset:(Math.random()*2-1)*.16,viewX:Mr.x+(Math.random()*2-1)*.42,viewZ:Mr.z+(Math.random()*2-1)*.42,pathDist:0,climbFrac:0,isDaredevil:p,willClimbTower:!1,willElectrocute:!1,electrocuteAt:0,stateTimer:0,getupPhaseT:0,walkPhase:Math.random()*Math.PI*2,walkAmp:0,climbMix:0,squatAmt:0,fallLieAngle:0,fallSide:1,fallVx:0,fallVy:0,fallVz:0,fallSpinDir:0,scale:1,sprayAccum:0,skiPitch:0,terrainRoll:0,roll:0,pos:new y,yaw:0,wasVisible:!0};if(h<xi)At.state="WALK_OUT",At.willClimbTower=!!As,At.pathDist=So*.5,bo(ji,Ts,Fi,At.pathDist,At.pos,St),At.yaw=Math.atan2(St.x,St.z);else if(h<xi+Be&&me.length>0){const Qt=Math.min(me.length-1,Math.max(0,si[h-xi])),J=me[Qt];At.state="RIDE_UP",At.carrier=J,At.prevU=(J.baseU+re.phase)%1,J.riders.push(At)}else if(h<xi+Be+mn&&Fe.length>0){const Qt=Math.min(Fe.length-1,Math.max(0,kn[h-xi-Be])),J=Fe[Qt];At.state="RIDE_DOWN",At.carrier=J,At.prevU=(J.baseU+re.phase)%1,J.riders.push(At)}else if(h-(xi+Be+mn)>=2){const Qt=h-(xi+Be+mn);At.isSleigher=!0,At.isCenterExpSleigher=!0,At.isSummonedExpSleigher=!0,At.isTempSleigher=!0,At.tempHornSlot=Qt-2,At.name="temp_slaigher",At.sleighSlot=Qt,At.scale=.78,At.walkSpeed=.56,At.sleighTurnSign=1,At.sleighVx=0,At.sleighVz=0,At.sleighSpeed=0,At.sleighTravelDist=0,At.sleighOnFire=!1,At.sleighFalling=!1,At.sleighTopX=-76,At.sleighTopZ=53,At.sleighDirX=.69,At.sleighDirZ=-.73,At.yaw=Math.atan2(At.sleighDirX,At.sleighDirZ),At.state="SLEIGH_IDLE",At.stateTimer=0,At.pos.set(0,-100,0)}else{const Qt=h-(xi+Be+mn);At.isSleigher=!0,At.sleighSlot=Qt,At.scale=Qt===0?.75:.79,At.walkSpeed=.52+Qt*.045,At.sleighTopX=-89.4-Qt*.6,At.sleighTopZ=52.4+Qt*.7,At.sleighDirX=-.97,At.sleighDirZ=-.242,At.sleighRunDist=Qt===0?4.2:3.25,At.sleighTurnSign=Qt===0?-1:1,At.sleighBaseYaw=Math.atan2(At.sleighDirX,At.sleighDirZ),At.sleighTravelDist=0,At.sleighVx=0,At.sleighVz=0,At.sleighSpeed=0,At.sleighFalling=!1,At.state="SLEIGH_MOUNT",At.stateTimer=.55,At.pos.set(At.sleighTopX,e(At.sleighTopX,At.sleighTopZ),At.sleighTopZ),At.yaw=At.sleighBaseYaw}wo.push(At)}ge.instanceColor&&(ge.instanceColor.needsUpdate=!0)}const Jo=[...Bn,...wo],Xo=new y,wr=new y,Gs=new y,hs=new y,xl=new y,to=new y,Yi=new y,ys=new y,ta={leftW:.5,rightW:.5,segIdx:0},Ka={leftW:.5,rightW:.5,segIdx:0},Hs={segIdx:0,dist:0,t:0},Sr={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function br(M,et,Ot,ct,Ct=ta,ee=null,Nt=-1){const Pt=M.cumLens,Bt=Pt.length-1,Vt=Math.max(0,Math.min(M.totalLen,et));let Kt=0,$t=Bt;if(Nt>=0&&Nt<Bt&&Vt>=Pt[Nt]){const me=Math.min(Bt-1,Nt+3);let Fe=!1;for(let Be=Nt;Be<=me;Be++)if(Vt<=Pt[Be+1]||Be===Bt-1){Kt=Be,$t=Be+1,Fe=!0;break}if(!Fe)for(;Kt+1<$t;){const Be=Kt+$t>>1;Pt[Be]<=Vt?Kt=Be:$t=Be}}else for(;Kt+1<$t;){const me=Kt+$t>>1;Pt[me]<=Vt?Kt=me:$t=me}const be=Math.max(Pt[$t]-Pt[Kt],1e-5),he=(Vt-Pt[Kt])/be;if(Ot.lerpVectors(M.pts[Kt],M.pts[$t],he),ct.subVectors(M.pts[$t],M.pts[Kt]).normalize(),Ct.leftW=M.leftWidths[Kt]*(1-he)+M.leftWidths[$t]*he,Ct.rightW=M.rightWidths[Kt]*(1-he)+M.rightWidths[$t]*he,Ct.segIdx=Kt,ee&&M.rightX){const me=M.rightX[Kt]*(1-he)+M.rightX[$t]*he,Fe=M.rightZ[Kt]*(1-he)+M.rightZ[$t]*he,Be=Math.hypot(me,Fe)||1;ee.set(me/Be,0,Fe/Be)}return .5*(Ct.leftW+Ct.rightW)}function Er(M,et,Ot,ct,Ct=Hs){const ee=M.pts,Nt=M.cumLens,Pt=ee.length-2,Bt=Math.max(0,Math.min(Pt,ct)),Vt=Math.min(Pt,Bt+2);let Kt=Bt,$t=1/0,be=0;for(let me=Bt;me<=Vt;me++){const Fe=ee[me].x,Be=ee[me].z,mn=ee[me+1].x-Fe,pe=ee[me+1].z-Be,Wt=mn*mn+pe*pe,Oe=Wt>1e-8?Math.max(0,Math.min(1,((et-Fe)*mn+(Ot-Be)*pe)/Wt)):0,St=Fe+mn*Oe-et,h=Be+pe*Oe-Ot,Rt=St*St+h*h;Rt<=$t&&($t=Rt,Kt=me,be=Oe)}const he=Nt[Kt+1]-Nt[Kt];return Ct.segIdx=Kt,Ct.t=be,Ct.dist=Nt[Kt]+be*he,Ct}function k(M,et,Ot,ct,Ct,ee=Sr){const Nt=Math.min(1,Math.min(Ot/3.2,(et.totalLen-Ot)/3.2)),Pt=Ki(.08,.35,ct),Bt=.5*(Ct.rightW-Ct.leftW),Vt=ue.clamp(M.laneBias+M.driftAmp*Math.sin(Ot*M.driftFreq+M.driftPhase),-.82,.82),Kt=(Bt+Vt*ct*.68)*Pt*Nt,$t=Math.max(0,Ct.leftW-.16)*Nt*Pt,be=Math.max(0,Ct.rightW-.16)*Nt*Pt;return ee.lat=ue.clamp(Kt,-$t,be),ee.maxLeft=$t,ee.maxRight=be,ee.edgeFade=Nt,ee.narrowScale=Pt,ee}const Dt=[];for(const M of(r==null?void 0:r.huts)||[]){const et=M.yaw||0,Ot=Math.cos(et),ct=Math.sin(et),Ct=M.length_u*.5+.24,ee=M.width_u*.5+.24,Nt=Math.hypot(Ct,ee);if(Dt.push({x:M.pos[0],z:M.pos[2],cos:Ot,sin:ct,halfL:Ct,halfW:ee,minX:M.pos[0]-Nt,maxX:M.pos[0]+Nt,minZ:M.pos[2]-Nt,maxZ:M.pos[2]+Nt}),M.roof_style==="inverted"){const Pt=M.length_u*.48+.23-.03,Bt=-M.width_u*.08,Vt=M.pos[0]+Pt*Ot+Bt*ct,Kt=M.pos[2]-Pt*ct+Bt*Ot,$t=.23+.22,be=M.width_u*.36+.22,he=Math.hypot($t,be);Dt.push({x:Vt,z:Kt,cos:Ot,sin:ct,halfL:$t,halfW:be,minX:Vt-he,maxX:Vt+he,minZ:Kt-he,maxZ:Kt+he})}}function se(M){for(let et=0;et<Dt.length;et++){const Ot=Dt[et];if(M.x<Ot.minX||M.x>Ot.maxX||M.z<Ot.minZ||M.z>Ot.maxZ)continue;const ct=M.x-Ot.x,Ct=M.z-Ot.z,ee=ct*Ot.cos-Ct*Ot.sin,Nt=ct*Ot.sin+Ct*Ot.cos,Pt=Ot.halfL-Math.abs(ee),Bt=Ot.halfW-Math.abs(Nt);if(Pt>0&&Bt>0){let Vt=ee,Kt=Nt;Pt<Bt?Vt=ee>=0?Ot.halfL:-Ot.halfL:Kt=Nt>=0?Ot.halfW:-Ot.halfW,M.x=Ot.x+Vt*Ot.cos+Kt*Ot.sin,M.z=Ot.z-Vt*Ot.sin+Kt*Ot.cos}}}function ye(M,et,Ot,ct,Ct,ee,Nt){const Pt=M+Ot*Ct,Bt=et+ct*Ct;for(let Vt=0;Vt<Ee.length;Vt++){const Kt=Ee[Vt];if(Pt<Kt.minX||Pt>Kt.maxX||Bt<Kt.minZ||Bt>Kt.maxZ)continue;const $t=Pt-Kt.ax,be=Bt-Kt.az,he=$t*Kt.ux+be*Kt.uz;if(he<2.5||he>Kt.len-2.5)continue;const me=-Kt.uz,Fe=Kt.ux,Be=me*Ot+Fe*ct;if(Math.abs(Be)<=.25)continue;const mn=$t*me+be*Fe,pe=Math.abs(mn);if(pe>=1.15)continue;const Wt=(1.15-pe)*.95;let Oe;if(pe>=.15)Oe=mn>=0?1:-1;else{const h=Be>=0?Nt-Ct:Ct+ee,Rt=Be>=0?Ct+ee:Nt-Ct;Oe=h>=Rt?1:-1}const St=Oe*(Be>=0?1:-1)*Wt;return ue.clamp(Ct+St,-ee,Nt)}return Ct}const zt=new y,de=new y,sn=new y,tn=new y,rn=new y,Cn=new y,Ve=new y,Ne=new y,xn=new y,un=new Vi,Xn=new Os(0,0,0,"YXZ"),Gn=new y(1,1,1),qo=new y(1,1,1),Qn=new Ln,_l=new Ln,pm=new Ln,Nf=new Ln,ea=new y(0,1,0),mm=new y(1,0,0),gm=new y(0,0,1),Yo=new Vi,ba=new Vi,Tr=new Vi,Zl=new Vi,na=new y,Hi={y:0,pitch:0,terrainRoll:0};function Ea(M,et,Ot,ct=Hi){const Ct=Math.sin(Ot),ee=Math.cos(Ot),Nt=ee,Pt=-Ct,Bt=e(M,et),Vt=e(M+Ct*.16,et+ee*.16),Kt=e(M-Ct*.16,et-ee*.16),$t=e(M+Nt*.048,et+Pt*.048),be=e(M-Nt*.048,et-Pt*.048);return ct.pitch=Math.atan2(Kt-Vt,.32),ct.terrainRoll=Math.atan2($t-be,.096),ct.y=Math.max(Bt,.5*(Vt+Kt),.5*(be+$t))+.016,ct}for(const M of f){if(M.midCableU=-1,M.midApproachRoute=(ie.get(M.id)||[]).find(Pt=>Pt.to_mid_station)||null,!((Kf=M.midStation)!=null&&Kf.board_pos))continue;const[et,,Ot]=M.midStation.board_pos,ct=M.upCable.samples,Ct=M.upCable.cumLens;let ee=1/0,Nt=0;for(let Pt=0;Pt<ct.length;Pt++){const Bt=ct[Pt].x-et,Vt=ct[Pt].z-Ot,Kt=Bt*Bt+Vt*Vt;Kt<ee&&(ee=Kt,Nt=Pt)}M.midCableU=Ct[Nt]/Math.max(M.upCable.totalLen,1e-4)}function Ff(M,et,Ot){if(et===0||!M.midApproachRoute){const ee=Math.max(.02,M.midCableU-4e-4);x(M.upCable,ee,sn,tn);const Nt=Math.hypot(tn.x,tn.z)||1,Pt=tn.x/Nt,Bt=tn.z/Nt;return Ot.set(sn.x,e(sn.x,sn.z),sn.z),Math.atan2(Pt,Bt)}const ct=M.midApproachRoute,Ct=Math.max(.5,ct.totalLen-.35-(et-1)*.32);return br(ct,Ct,Xo,wr),Ot.set(Xo.x,e(Xo.x,Xo.z),Xo.z),Math.atan2(wr.x,wr.z)}function hh(M,et,Ot){const ct=M.upCable.samples[0];return rn.subVectors(M.upCable.samples[1],ct).normalize(),Cn.set(-rn.z,0,rn.x).normalize(),Ot.copy(ct).addScaledVector(rn,M.boardOffsetU).addScaledVector(Cn,et),Math.atan2(rn.x,rn.z)}function vl(M,et,Ot,ct,Ct=null){if(!s||M.isGhost)return;if(!M.hasLastTrail){M.lastTrailPos.copy(M.pos),M.lastTrailWidth=et,M.lastTrailSlip=0,M.lastTrailAlpha=0,M.lastTrailBirth=ct,M.hasLastTrail=!0,M.hasLastTrailEdge=!1;return}const ee=M.pos.x-M.lastTrailPos.x,Nt=M.pos.z-M.lastTrailPos.z,Pt=ee*ee+Nt*Nt;if(Pt>=.045){if(Pt>3.5*3.5){M.lastTrailPos.copy(M.pos),M.lastTrailWidth=et,M.lastTrailSlip=0,M.lastTrailAlpha=0,M.lastTrailBirth=ct,M.hasLastTrailEdge=!1;return}const Bt=Math.atan2(ee,Nt),Vt=Math.min(Math.abs(Ss(M.yaw-Bt)),Math.PI*.5),Kt=Math.sin(Vt),$t=Math.cos(Vt),be=Math.abs(M.roll),he=M.isSnowboarder?.38:.36,me=Math.max(et,Math.min(M.isSnowboarder?.4:.38,et*$t+he*Kt+be*.05)),Fe=Math.min(1,Kt*1.35+be*.25),Be=s.addTrailSegment(M.lastTrailPos.x,M.lastTrailPos.y,M.lastTrailPos.z,M.pos.x,M.pos.y,M.pos.z,M.lastTrailWidth,me,M.lastTrailAlpha,Ot,M.lastTrailBirth,ct,M.isSnowboarder,M.lastTrailSlip,Fe,M.hasLastTrailEdge?M.lastTrailLeft:null,M.hasLastTrailEdge?M.lastTrailRight:null,M.lastTrailLeft,M.lastTrailRight,Ct);M.lastTrailPos.copy(M.pos),M.lastTrailWidth=me,M.lastTrailSlip=Fe,M.lastTrailAlpha=Ot,M.lastTrailBirth=ct,M.hasLastTrailEdge=!!Be}}const Bf=a?a.maxDist:0,Of=Bf*Bf;function kf(M,et,Ot,ct,Ct,ee,Nt=0,Pt=.25){if(!a||!ct||M.isGhost)return;const Bt=M.pos.x-ct.x,Vt=M.pos.y-ct.y,Kt=M.pos.z-ct.z;if(Bt*Bt+Vt*Vt+Kt*Kt>Of)return;const $t=Nt>0?Ki(.55,1.3,Ct):Ki(.92,1.78,Ct),be=Nt>0?1:Ki(.07,.22,Pt),he=Math.pow($t,1.35)*(.12+.88*be),me=ee+Math.abs(M.roll)*.65,Fe=Nt>0?Math.max(.75,Ki(.15,.65,me)):Math.pow(Ki(.24,.78,me),1.45),Be=he*(.04+1.25*Fe+Nt*.75);if(Be<.1)return;M.sprayAccum+=et*(26+84*Be),M.sprayAccum>10&&(M.sprayAccum=10);const mn=Math.floor(M.sprayAccum);if(mn<=0)return;M.sprayAccum-=mn;const pe=Math.sin(M.yaw),Wt=Math.cos(M.yaw),Oe=Wt,St=-pe,h=Math.cos(M.skiPitch),Rt=Math.sin(M.skiPitch),xt=-h*pe,p=Rt,At=-h*Wt,Qt=(M.isSnowboarder?.178:.155)*M.scale,J=Math.min(1.6,Ct/1.35);for(let jt=0;jt<mn;jt++){const ne=(jt+.5)/mn,Tt=Ct*et*ne,le=Ot-et*ne,xe=Qt+Math.random()*.018+Tt,Ce=(M.isSnowboarder?(Math.random()-.5)*.075:((jt&1)===0?-.034:.034)+(Math.random()-.5)*.018)*M.scale,Ue=M.pos.x+xt*xe+Oe*Ce,Zt=M.pos.z+At*xe+St*Ce,ze=e(Ue,Zt)+.008,Pe=(.14+Math.random()*.14+.18*Be)*J,Xe=(Math.random()-.5)*.03,bn=xt*Pe+Oe*Xe,En=p*Pe,_i=At*Pe+St*Xe,pi=.03+.024*Math.min(1.2,Be),mi=.26+.28*Math.min(1.2,Be),ki=Math.min(.64,.28+.34*Be);a.emit(Ue,ze,Zt,bn,En,_i,pi,mi,ki,le)}}function Ta(M,et,Ot,ct,Ct){if(!a||!ct||M.isGhost||Ct<=.08)return;const ee=M.pos.x-ct.x,Nt=M.pos.y-ct.y,Pt=M.pos.z-ct.z;if(ee*ee+Nt*Nt+Pt*Pt>Of)return;const Bt=Math.min(1.6,Ct/.95);M.sprayAccum+=et*(45+135*Bt),M.sprayAccum>14&&(M.sprayAccum=14);const Vt=Math.floor(M.sprayAccum);if(Vt<=0)return;M.sprayAccum-=Vt;const Kt=1/Math.max(Ct,1e-4),$t=M.fallVx*Kt,be=M.fallVz*Kt,he=-be,me=$t;for(let Fe=0;Fe<Vt;Fe++){const Be=(Fe+.5)/Vt,mn=Ot-et*Be,pe=(Math.random()-.5)*.28*M.scale-Ct*et*Be,Wt=(Math.random()-.5)*.28*M.scale,Oe=M.pos.x+$t*pe+he*Wt,St=M.pos.z+be*pe+me*Wt,h=e(Oe,St)+.025+Math.random()*.03,Rt=(.12+Math.random()*.22)*Bt,xt=(Math.random()-.5)*.28*Bt,p=-$t*Rt+he*xt,At=.14+Math.random()*.24,Qt=-be*Rt+me*xt,J=(.055+.055*Bt)*M.scale,jt=.55+.55*Bt,ne=Math.min(.82,.36+.42*Bt);a.emit(Oe,h,St,p,At,Qt,J,jt,ne,mn)}}let Aa="winter",uh=!1,jl=!1;const xm=new Ut(5,2.2,.35),_m=new Ut(4.2,.85,.12),fh=4.2;let Ar=0,dh=!1;const Kl=new y,$l=[],Ql=[];let Vf=0;const vm=new Ut(2.4,.22,.04),Gf=new Ut(.85,.06,.04),Mm=new Ut(.11,.03,.03),ph=new Ut,mh=[];let Ml=null,gh=null,Hf=()=>-1,Wf=()=>{};{let ee=null,Nt=null;if(c&&c.length>=3){const Wt=Math.floor(c.length/3);ee=new Int32Array(7544),ee.fill(-1),Nt=new Int32Array(Wt);for(let Oe=0;Oe<Wt;Oe++){const St=c[Oe*3],h=c[Oe*3+1],Rt=Math.max(0,Math.min(91,Math.floor((St- -180)/4))),p=Math.max(0,Math.min(81,Math.floor((h- -160)/4)))*92+Rt;Nt[Oe]=ee[p],ee[p]=Oe}}const Pt=[];for(const Wt of f)for(const Oe of Wt.pylons||[])Oe.pos&&Pt.push({x:Oe.pos[0],z:Oe.pos[2],r:Oe.is_station?.34:.2});const Bt=(r==null?void 0:r.huts)||[],Vt=new Set,Kt=[],$t=new He(1,1,1),be=new Jn({color:7030830,roughness:.88,metalness:.04}),he=new Jn({color:15660540,roughness:.9,metalness:.02}),me=[be,be,he,be,be,be],Fe=new Vi,Be=new Os(0,0,0,"YXZ"),mn=(Wt,Oe,St,h)=>{const Rt=Wt.length_u||.8,xt=Wt.height_u||.45,p=Wt.width_u||.6,At=new nn($t,me);At.scale.set(Rt,xt,p),At.castShadow=!0,At.receiveShadow=!0;const Qt=e(Wt.pos[0],Wt.pos[2]);At.position.set(Wt.pos[0],Qt+xt*.5,Wt.pos[2]),At.rotation.order="YXZ",At.rotation.y=Wt.yaw||0,At.updateMatrixWorld(),$i.add(At),n(Wt.pos[0],Wt.pos[2],Ne);const J=.5*Math.sqrt(Rt*Rt+xt*xt+p*p),jt=Oe.sleighVx*.68-St*.42+Ne.x*.55,ne=Oe.sleighVz*.68-h*.42+Ne.z*.55,Tt=.22+Math.min(1.15,Oe.sleighSpeed*.14);Kt.push({mesh:At,L:Rt,H:xt,W:p,radius:J,vx:jt,vy:Tt,vz:ne,wx:-ne/Math.max(.25,J)*1.45,wy:(Math.random()-.5)*2.2,wz:jt/Math.max(.25,J)*1.45,dustAccum:0,settled:!1})};gh=(Wt,Oe,St)=>{for(let h=0;h<Kt.length;h++){const Rt=Kt[h];if(Rt.settled)continue;const xt=Rt.mesh;Rt.vy-=.981*Wt,xt.position.x+=Rt.vx*Wt,xt.position.y+=Rt.vy*Wt,xt.position.z+=Rt.vz*Wt,Be.set(Rt.wx*Wt,Rt.wy*Wt,Rt.wz*Wt,"YXZ"),Fe.setFromEuler(Be),xt.quaternion.premultiply(Fe).normalize(),xt.updateMatrix();const p=xt.matrix.elements,At=.5*(Math.abs(p[1])+Math.abs(p[5])+Math.abs(p[9])),Qt=e(xt.position.x,xt.position.z);if(xt.position.y<=Qt+At+.01){xt.position.y=Qt+At,Rt.vy<-.18?Rt.vy=-Rt.vy*.26:Rt.vy=0,n(xt.position.x,xt.position.z,Ne),Rt.vx+=Ne.x*.981*Wt,Rt.vz+=Ne.z*.981*Wt;const J=Math.max(0,1-Wt*.34);Rt.vx*=J,Rt.vz*=J,Rt.wx+=(-Rt.vz/Math.max(.25,Rt.radius)*1.6-Rt.wx)*Math.min(1,Wt*4.5),Rt.wz+=(Rt.vx/Math.max(.25,Rt.radius)*1.6-Rt.wz)*Math.min(1,Wt*4.5),Rt.wy*=Math.max(0,1-Wt*1.8);const jt=Math.hypot(Rt.vx,Rt.vz);if(jt>.22&&a&&xt.position.distanceToSquared(St)<14400)for(Rt.dustAccum+=Wt*(4+jt*8);Rt.dustAccum>=1;)Rt.dustAccum-=1,a.emit(xt.position.x+(Math.random()-.5)*Rt.L*.7,Qt+.04,xt.position.z+(Math.random()-.5)*Rt.W*.7,(Math.random()-.5)*.35,.22+Math.random()*.35,(Math.random()-.5)*.35,.1+Math.random()*.08,.6+Math.random()*.5,.75,Oe);jt<.04&&Math.abs(Rt.vy)<.02&&Math.hypot(Ne.x,Ne.z)<.14&&(Rt.settled=!0)}(Math.abs(xt.position.x)>190||Math.abs(xt.position.z)>170)&&(Rt.settled=!0)}},Ml=(Wt,Oe,St)=>{var le,xe,Ce;let h=!1,Rt="",xt=-1,p=-1,At=null,Qt=0,J=0;const jt=Wt.pos.x,ne=Wt.pos.z;if(ee&&c){const Ue=Math.max(0,Math.floor((jt- -180-1)/4)),Zt=Math.min(91,Math.floor((jt- -180+1)/4)),ze=Math.max(0,Math.floor((ne- -160-1)/4)),Pe=Math.min(81,Math.floor((ne- -160+1)/4));for(let Xe=ze;Xe<=Pe;Xe++){for(let bn=Ue;bn<=Zt;bn++){let En=ee[Xe*92+bn];for(;En!==-1;){const _i=c[En*3],pi=c[En*3+1],mi=Math.max(.14,c[En*3+2]*.28)+.11,ki=jt-_i,Ji=ne-pi,ho=ki*ki+Ji*Ji;if(ho<mi*mi&&ho>1e-6){const Ws=Math.sqrt(ho);Qt=ki/Ws,J=Ji/Ws,Wt.pos.x=_i+Qt*mi,Wt.pos.z=pi+J*mi,h=!0,Rt="tree",xt=En;break}En=Nt[En]}if(h)break}if(h)break}}if(!h)for(let Ue=0;Ue<Pt.length;Ue++){const Zt=Pt[Ue],ze=jt-Zt.x,Pe=ne-Zt.z,Xe=Zt.r+.11,bn=ze*ze+Pe*Pe;if(bn<Xe*Xe&&bn>1e-6){const En=Math.sqrt(bn);Qt=ze/En,J=Pe/En,Wt.pos.x=Zt.x+Qt*Xe,Wt.pos.z=Zt.z+J*Xe,h=!0,Rt="pole",At=Zt;break}}if(!h)for(let Ue=0;Ue<Bt.length;Ue++){if(Vt.has(Ue))continue;const Zt=Bt[Ue],ze=jt-Zt.pos[0],Pe=ne-Zt.pos[2];if(ze*ze+Pe*Pe>4)continue;const Xe=Math.cos(Zt.yaw||0),bn=Math.sin(Zt.yaw||0),En=ze*Xe-Pe*bn,_i=ze*bn+Pe*Xe,pi=(Zt.length_u||.8)*.5+.14,mi=(Zt.width_u||.6)*.5+.14;if(Math.abs(En)<pi&&Math.abs(_i)<mi){const ki=pi-Math.abs(En),Ji=mi-Math.abs(_i),ho=ki<Ji?En>=0?1:-1:0,Ws=ki<Ji?0:_i>=0?1:-1;Qt=ho*Xe+Ws*bn,J=-ho*bn+Ws*Xe;const Zo=Math.min(ki,Ji)+.02;Wt.pos.x+=Qt*Zo,Wt.pos.z+=J*Zo,h=!0,Rt="house",p=Ue;break}}if(!h&&Wt.sleighSpeed>=5)for(let Ue=0;Ue<Jo.length;Ue++){const Zt=Jo[Ue];if(!Zt||Zt===Wt||Zt.state==="ANNIHILATED"||Zt.state==="SLEIGH_ANNIHILATED"||Zt.state==="SLEIGH_VANISHED"||Zt.state==="SLEIGH_IDLE")continue;const ze=jt-Zt.pos.x,Pe=ne-Zt.pos.z,Xe=ze*ze+Pe*Pe;if(Xe<.3*.3&&Math.abs(Zt.pos.y-Wt.pos.y)<.45){const bn=Math.sqrt(Math.max(1e-6,Xe));if(Qt=ze/bn,J=Pe/bn,h=!0,Rt="person",Zt.carrier&&Zt.carrier.riders&&(Zt.carrier.riders=Zt.carrier.riders.filter(En=>En!==Zt),Zt.carrier=null),Zt.isPedestrian)Zt.state="SLEIGH_ANNIHILATED",Zt.sleighOnFire=!1,ge.setColorAt(Zt.slot,Zt.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0);else{const En=Nn[Zt.liftId];if(En){const _i=En.indexOf(Zt);_i!==-1&&En.splice(_i,1)}Zt.state="ANNIHILATED"}break}}if(!h)return!1;if(Wt.pos.y=e(Wt.pos.x,Wt.pos.z),Rt==="tree"&&xt>=0?(le=u==null?void 0:u.onHitTree)==null||le.call(u,xt):Rt==="pole"&&At?(xe=u==null?void 0:u.onHitPole)==null||xe.call(u,At.x,At.z):Rt==="house"&&p>=0&&Wt.sleighSpeed>=5&&(Vt.add(p),(Ce=u==null?void 0:u.onHitHut)==null||Ce.call(u,p),mn(Bt[p],Wt,Qt,J)),Wt.sleighSpeed>=5){if(Ar=fh,Kl.copy(Wt.pos),$l.length=0,Ql.length=0,Ge){n(Wt.pos.x,Wt.pos.z,Ne),Yo.setFromUnitVectors(ea,Ne),ba.setFromAxisAngle(ea,Math.random()*Math.PI*2),un.copy(Yo).multiply(ba),Ve.set(Wt.pos.x,Wt.pos.y+.03,Wt.pos.z);const Zt=1.9+Math.random()*.7;Gn.set(Zt,1,Zt),Qn.compose(Ve,un,Gn),Ge.setMatrixAt(Vf%Un,Qn),Ge.instanceMatrix.needsUpdate=!0,Vf++,Gn.set(1,1,1)}Mn&&en&&(n(Wt.pos.x,Wt.pos.z,Ne),Yo.setFromUnitVectors(ea,Ne),Mn.position.set(Wt.pos.x,Wt.pos.y+.08,Wt.pos.z),Mn.quaternion.copy(Yo),Mn.scale.set(.3,.3,.3),Mn.visible=!0,en.position.set(Wt.pos.x,Wt.pos.y+.25,Wt.pos.z),en.scale.setScalar(.5),en.visible=!0);const Ue=vn;for(let Zt=0;Zt<Ue;Zt++){const ze=Zt/Ue*Math.PI*2+(Math.random()-.5)*.55,Pe=Zt%3===0,Xe=Pe?.8+Math.random()*2.4:2.2+Math.random()*4.8,bn=Pe?4.5+Math.random()*4.2:2+Math.random()*3.8;$l.push({x:Wt.pos.x,y:Wt.pos.y+.14,z:Wt.pos.z,vx:Math.cos(ze)*Xe+Wt.sleighVx*.18,vy:bn,vz:Math.sin(ze)*Xe+Wt.sleighVz*.18,rx:Math.random()*6,ry:Math.random()*6,scale:1.3+Math.random()*2.1}),an&&an.setColorAt(Zt,Zt%4===0?new Ut(7.2,.45,.06):Zt%2===0?new Ut(5.8,.12,.04):new Ut(4.5,.85,.08))}an&&an.instanceColor&&(an.instanceColor.needsUpdate=!0,dh=!0);for(let Zt=0;Zt<oi;Zt++){const ze=Zt<10,Pe=Math.random()*Math.PI*2,Xe=ze?.15+Math.random()*.45:.75+Math.random()*1.95;Ql.push({x:Wt.pos.x+Math.cos(Pe)*Xe*.25,y:Wt.pos.y+(ze?.15:.45),z:Wt.pos.z+Math.sin(Pe)*Xe*.25,vx:Math.cos(Pe)*Xe*(ze?.4:1.05),vy:ze?1.5+Math.random()*1.9:2.1+Math.random()*1.8,vz:Math.sin(Pe)*Xe*(ze?.4:1.05),baseScale:ze?1.1+Math.random()*.9:1.7+Math.random()*1.7,seed:Math.random()*6.28,heatBias:ze?.65:Math.random()*.55})}if(Ta(Wt,.42,Oe,St,8.5),a&&Wt.pos.distanceToSquared(St)<22500)for(let Zt=0;Zt<20;Zt++){const ze=Zt/20*Math.PI*2+(Math.random()-.5)*.2,Pe=1.2+Math.random()*1.8;a.emit(Wt.pos.x+Math.cos(ze)*.25,Wt.pos.y+.12,Wt.pos.z+Math.sin(ze)*.25,Math.cos(ze)*Pe,.35+Math.random()*.95,Math.sin(ze)*Pe,.24+Math.random()*.16,1.4+Math.random()*.8,.9,Oe)}return Wt.sleighOnFire=!1,Wt.sleighVx=0,Wt.sleighVz=0,Wt.sleighSpeed=0,Wt.state="SLEIGH_ANNIHILATED",ge.setColorAt(Wt.slot,Wt.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),!0}const Tt=Wt.sleighVx*Qt+Wt.sleighVz*J;return Tt<0&&(Wt.sleighVx-=1.45*Tt*Qt,Wt.sleighVz-=1.45*Tt*J),Wt.sleighVx*=.62,Wt.sleighVz*=.62,Wt.sleighSpeed=Math.hypot(Wt.sleighVx,Wt.sleighVz),Ta(Wt,.08,Oe,St,Math.max(.8,Wt.sleighSpeed*2)),Wt.sleighSpeed>=.45&&Wt.state!=="SLEIGH_STOP"&&(Wt.state="SLEIGH_STOP",Wt.sleighFalling=!0,Wt.stateTimer=2.15,Wt.fallLieAngle=0,Wt.roll=0),!0};let pe=0;Hf=(Wt,Oe)=>{const St=wo.filter(Qt=>Qt.isSummonedExpSleigher);if(St.length===0)return-1;let h=St.find(Qt=>Qt.state==="SLEIGH_IDLE")||St.find(Qt=>Qt.state==="SLEIGH_VANISHED"||Qt.state==="SLEIGH_ANNIHILATED");h||(h=St[pe%St.length],pe++);const Rt=e(Wt,Oe);n(Wt,Oe,Ne);const xt=Math.hypot(Ne.x,Ne.z),p=xt>.04?Ne.x/xt:.69,At=xt>.04?Ne.z/xt:-.73;return h.sleighTopX=Wt,h.sleighTopZ=Oe,h.pos.set(Wt,Rt,Oe),h.sleighDirX=p,h.sleighDirZ=At,h.yaw=Math.atan2(p,At),h.sleighVx=0,h.sleighVz=0,h.sleighSpeed=0,h.sleighTravelDist=0,h.sleighOnFire=!1,h.sleighFalling=!1,h.roll=0,h.fallLieAngle=0,h.state="SLEIGH_MOUNT",h.stateTimer=.5,ge.setColorAt(h.slot,h.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),h.id},Wf=Wt=>{const Oe=Jo[Wt];!Oe||!Oe.isTempSleigher||Oe.state==="SLEIGH_IDLE"||Oe.state==="SLEIGH_VANISHED"||Oe.state==="SLEIGH_ANNIHILATED"||(mh.push(Oe),Oe.sleighOnFire=!1,Oe.sleighVx=0,Oe.sleighVz=0,Oe.sleighSpeed=0,Oe.state="SLEIGH_VANISHED",ge.setColorAt(Oe.slot,Oe.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0))}}let yl=0;new y(.8,1,.8);const Ca=new y,Pa=new Vi,Cr=new Os;function ym(M){yl=ue.clamp(((M||0)-1.25)/1.25,0,1),Is.value=yl;const et=Aa!=="summer"&&yl>.05;ei.visible=et,zi.visible=et}function wm(M=null,et=-1){if(!re)return;let Ot=!1;for(let ct=0;ct<$e.length;ct++){const Ct=$e[ct],ee=(Ct.baseU+re.phase)%1;ee<Ct.prevU&&(Ct.side=Ct.side==="up"?"down":"up"),Ct.prevU=ee;const Nt=Ct.side==="up"?re.upCable:re.downCable;if(x(Nt,ee,zt,de),Ct.pos.set(zt.x,zt.y-.688,zt.z),!(Ct.id===et||!M||M.isInForestView(zt,2.5))){Ct.wasVisible&&(wn.setMatrixAt(Ct.slot,Rn),Ct.wasVisible=!1,Ot=!0),M&&M.stats.skiersCulled++;continue}Ct.wasVisible=!0,M&&M.stats.skiersVisible++,Ct.yaw=Math.atan2(de.x,de.z),Xn.set(0,Ct.yaw,0,"YXZ"),un.setFromEuler(Xn),Qn.compose(Ct.pos,un,Gn),wn.setMatrixAt(Ct.slot,Qn),Ot=!0}Ot&&(wn.instanceMatrix.needsUpdate=!0)}function Sm(M){Aa=M==="summer"?"summer":"winter";const et=Aa==="summer";if(dn.visible=!et,ci.visible=!et,wi.visible=!et,F.visible=!et,ft.visible=!et,Lt.visible=!et,kt.visible=!et,ut.visible=!et,ve.visible=!et,we.visible=!et,ge.visible=!et,Je.visible=!et,an&&(an.visible=!et),Ze&&(Ze.visible=!et),je&&(je.visible=!et),ei.visible=!et&&yl>.05,zi.visible=!et&&yl>.05,wn.visible=et,et&&re)for(let Ot=0;Ot<$e.length;Ot++)$e[Ot].wasVisible=!1,$e[Ot].prevU=($e[Ot].baseU+re.phase)%1;else{for(let Ot=0;Ot<Bn.length;Ot++)Bn[Ot].wasVisible=!1;for(let Ot=0;Ot<wo.length;Ot++)wo[Ot].wasVisible=!1}}function bm(M,et=0,Ot=null,ct=null,Ct=-1){var Wt,Oe;if(Aa==="summer"){wm(ct,Ct);return}let ee=!1,Nt=!1,Pt=!1,Bt=!1,Vt=!1,Kt=!1,$t=!1,be=!1,he=!1,me=!1;const Fe=(St,h)=>{if(St.isGhost){St.isSnowboarder?(kt.setMatrixAt(St.gearSlot,h),$t=!0):(Lt.setMatrixAt(St.gearSlot,h),Kt=!0);return}St.isSnowboarder?(ci.setMatrixAt(St.gearSlot,h),Nt=!0):(dn.setMatrixAt(St.gearSlot,h),ee=!0)},Be=(St,h,Rt,xt=0)=>{if(St.isGhost){St.role==="snb"?(we.setMatrixAt(St.modelSlot,h),me=!0):St.role==="aero"?(ve.setMatrixAt(St.modelSlot,h),he=!0):(ut.setMatrixAt(St.modelSlot,h),be=!0);return}St.role==="snb"?(ft.setMatrixAt(St.modelSlot,h),Uo[St.modelSlot]=Rt,_o[St.modelSlot]=xt,Vt=!0):St.role==="aero"?(F.setMatrixAt(St.modelSlot,h),js[St.modelSlot]=Rt,Fo[St.modelSlot]=xt,Bt=!0):(wi.setMatrixAt(St.modelSlot,h),Zs[St.modelSlot]=Rt,No[St.modelSlot]=xt,Pt=!0)},mn=St=>{Fe(St,Rn),Be(St,Rn,0,0)};for(const St of f)for(const h of St.carriers)h.isOccupied=!1,h.isGuiding=!1;function pe(St,h,{fromStop:Rt=!1}={}){St.carrier=null,St.state="SKIING",St.route=di(St.isGhost?4:h.id,St.isSnowboarder,St.isGhost),St.centerDecided=!1,St.dist=0,St.segIdx=0,St.slalomPhase=Math.random()*Math.PI*2,St.carvePhase=Math.random()*Math.PI*2,St.carveEffort=0,St.pauseCooldown=10+Math.random()*20,St.squatAmt=0,St.standUpTimer=0,St.fallLieAngle=0,St.hasLastTrail=!1,St.hasLastGrade=!1,Mo(St),St.moveYaw=St.yaw,St.posInitialized=!0,St.resumeBlend=.9,Rt?(St.curSpeed=St.desiredSpeed*.24,St.accelStart=.18,St.accelDuration=1.6,St.accelTimer=1.6):(St.curSpeed=St.desiredSpeed*.55,St.accelStart=.45,St.accelDuration=1.4,St.accelTimer=1)}for(const St of f){if(!St.active)continue;const h=Nn[St.id],Rt=Ae[St.id],xt=St.midCableU;if(!(h.length===0&&Rt.length===0))for(const p of St.carriers){if(p.isBroken||p.side!=="up"||p.riders.length>0||p.guideRider)continue;const At=g(St,p,zt,de),Qt=Math.min(.08,(St.isChair?.85:St.isBabyLift?.35:.28)/Math.max(1,St.upCable.totalLen));if(h.length>0&&(St.isChair?At<.045:At>=St.boardU&&At<=St.boardU+Qt)){if(St.isChair){const J=h.shift();J.state="RIDING",J.liftId=St.id,J.carrier=p,J.slotOffset=0,J.posInitialized=!1,J.hasLastTrail=!1,J.queueSnap=!1,p.riders.push(J)}else if(St.isBabyLift){const J=h[0];hh(St,X,Ve);const jt=Math.hypot(J.pos.x-Ve.x,J.pos.z-Ve.z);if(J.queueSnap||jt<.12){const ne=h.shift();ne.state="RIDING",ne.liftId=St.id,ne.carrier=p,ne.slotOffset=X,ne.posInitialized=!1,ne.hasLastTrail=!1,ne.queueSnap=!1,p.riders.push(ne)}}else if(Gi(St,h),St.tbarBatch.riders.length>0){const J=St.tbarBatch.riders[0];hh(St,St.tbarBatch.slots[0],Ve);const jt=Math.hypot(J.pos.x-Ve.x,J.pos.z-Ve.z);if(J.queueSnap||jt<.12){let Tt=1;if(St.tbarBatch.riders.length===2&&h.length>=2){const le=St.tbarBatch.riders[1];hh(St,St.tbarBatch.slots[1],Ve);const xe=Math.hypot(le.pos.x-Ve.x,le.pos.z-Ve.z),Ce=le.queueSnap||xe<.16;if(!Ce&&At<St.boardU+Qt*.78)continue;Ce&&(Tt=2)}for(let le=0;le<Tt&&h.length>0;le++){const xe=h.shift();xe.state="RIDING",xe.liftId=St.id,xe.carrier=p,xe.slotOffset=St.tbarBatch.slots[le],xe.posInitialized=!1,xe.hasLastTrail=!1,xe.queueSnap=!1,p.riders.push(xe)}p.curLagU=0,p.anim=null,St.tbarBatch.riders.length=0,St.tbarBatch.slots.length=0,St.tbarBatch.soloLocked=!1,Gi(St,h)}}}else if(Rt.length>0&&xt>0&&At>=xt-6e-4&&At<=xt+.0011){const J=Rt[0];Ff(St,0,Ve);const jt=Math.hypot(J.pos.x-Ve.x,J.pos.z-Ve.z);if(J.queueSnap||jt<.25){const ne=Rt.shift();ne.state="RIDING",ne.liftId=St.id,ne.carrier=p,ne.slotOffset=0,ne.posInitialized=!1,ne.hasLastTrail=!1,ne.queueSnap=!1,p.riders.push(ne)}}if(h.length===0&&Rt.length===0)break}}for(const St of f){if(!St.active||St.isChair||!St.isClosedLoop)continue;const h=St.upCable.totalLen,Rt=h-St.disembarkOffsetU;for(const xt of St.carriers){if(xt.riders.length===0)continue;if(g(St,xt,zt,de),St.isBabyLift){if(xt.riderS=xt.loopS,xt.side!=="up"||xt.loopS>=Rt){const jt=Math.hypot(de.x,de.z)||1,ne=de.x/jt,Tt=de.z/jt,le=-Tt,xe=ne,Ce=Math.atan2(ne,Tt);for(let Ue=0;Ue<xt.riders.length;Ue++){const Zt=xt.riders[Ue];if(!Zt.wasVisible||!Zt.posInitialized){const ze=zt.x+le*X+ne*.035,Pe=zt.z+xe*X+Tt*.035;Zt.pos.set(ze,e(ze,Pe)+.01,Pe),Zt.yaw=Ce,Zt.bodyYaw=Ce}pe(Zt,St),Zt.curSpeed=Zt.desiredSpeed*.65}xt.riders.length=0}continue}const p=xt.side==="up"||xt.side==="top_turn"?xt.loopS:h+St.topArcLen,At=Ki(St.boardU,St.boardU+.032,p/Math.max(1e-4,h));let Qt=Y;for(let jt=0;jt<2;jt++){_(St.upCable,Math.max(0,p-Qt),sn,tn);const ne=Math.hypot(tn.x,tn.z)||1,Tt=sn.x-tn.x/ne*.055,le=sn.z-tn.z/ne*.055,xe=e(Tt,le)+.19,Ce=zt.y-xe,Ue=Math.hypot(zt.x-Tt,zt.z-le);if(Ce>Ue*Q){const Zt=Math.max(.25,ne-Math.max(0,tn.y)/Q);Qt=Math.min(Z,Qt+(Ce/Q-Ue)/Zt)}}Qt*=At,xt.curLagU+=(Qt-xt.curLagU)*Math.min(1,M*5);const J=Math.max(0,Math.min(h,p-xt.curLagU));if(xt.riderS=J,J>=Rt||xt.side==="down"||xt.side==="bot_turn"){_(St.upCable,Math.min(J,Rt),sn,tn);const jt=Math.hypot(tn.x,tn.z)||1,ne=tn.x/jt,Tt=tn.z/jt,le=-Tt,xe=ne,Ce=Math.atan2(ne,Tt);for(let Pe=0;Pe<xt.riders.length;Pe++){const Xe=xt.riders[Pe];if(!Xe.wasVisible||!Xe.posInitialized){const bn=sn.x+le*Xe.slotOffset,En=sn.z+xe*Xe.slotOffset;Xe.pos.set(bn,e(bn,En)+.016,En),Xe.yaw=Ce,Xe.bodyYaw=Ce}}const Ue=sn.x-ne*.055,Zt=sn.z-Tt*.055,ze=e(Ue,Zt);if(Ve.set(Ue,ze+.19,Zt),St.rampStartOffsetU>0){for(let Pe=0;Pe<xt.riders.length;Pe++)pe(xt.riders[Pe],St);xt.riders.length=0,v(St,xt,Ve,Ce)}else{let Pe=xt.riders[0];if(xt.riders.length>1){const pi=xt.riders[0],mi=xt.riders[1];Pe=St.isReversed?mi.slotOffset>pi.slotOffset?mi:pi:mi.slotOffset<pi.slotOffset?mi:pi}for(let pi=0;pi<xt.riders.length;pi++){const mi=xt.riders[pi];mi!==Pe&&pe(mi,St)}Pe.state="EXIT_GUIDE",Pe.carrier=xt,Pe.exitTimer=0,Pe.exitSeenReturn=xt.side==="down",Pe.hasLastTrail=!1;const bn=-(St.isReversed?-1:1)*(St.crossHalf+.04),En=sn.x+le*bn,_i=sn.z+xe*bn;Pe.exitHoldPos.set(En,e(En,_i)+.016,_i),xt.guideRider=Pe,xt.riders.length=0}}}}_s.update(M);for(let St=0;St<Bn.length;St++){const h=Bn[St];if(h.state==="ANNIHILATED"){h.wasVisible&&(mn(h),h.wasVisible=!1);continue}const Rt=h.id===Ct;let xt=!0,p=0,At=h.yaw,Qt=0;if(h.state==="QUEUE"){const J=f[h.liftId],jt=Nn[h.liftId];J.isBabyLift||Gi(J,jt);const ne=Math.max(0,jt.indexOf(h)),Tt=J.upCable.samples[0];rn.subVectors(J.upCable.samples[1],Tt).normalize(),Cn.set(-rn.z,0,rn.x).normalize();let le=Math.atan2(rn.x,rn.z);const xe=J.isChair||J.isBabyLift?-1:J.tbarBatch.riders.indexOf(h);if(J.isChair)Ve.copy(Tt).addScaledVector(rn,-.35-ne*.22).addScaledVector(Cn,ne%2===0?-.07:.07);else if(J.isBabyLift)if(ne===0)Ve.copy(Tt).addScaledVector(rn,J.boardOffsetU).addScaledVector(Cn,X);else{const ze=J.boardOffsetU-.08-(ne-1)*.16,Pe=.38+(ne-1)*.22;Ve.copy(Tt).addScaledVector(rn,ze).addScaledVector(Cn,Pe),le=Math.atan2(rn.x*.75-Cn.x*.66,rn.z*.75-Cn.z*.66)}else if(xe>=0)Ve.copy(Tt).addScaledVector(rn,J.boardOffsetU).addScaledVector(Cn,J.tbarBatch.slots[xe]);else{const ze=Math.max(0,ne-J.tbarBatch.riders.length);if(J.id===3){const Pe=Math.floor(ze/2),Xe=ze%2,bn=J.boardOffsetU+.33+Pe*.3,En=.44+Pe*.055+(Xe===0?-.1:.1);Ve.copy(Tt).addScaledVector(rn,bn).addScaledVector(Cn,En),le=Pe===0?Math.atan2(-rn.x*.62-Cn.x*.78,-rn.z*.62-Cn.z*.78):Math.atan2(-rn.x*.96-Cn.x*.28,-rn.z*.96-Cn.z*.28)}else if(J.id===2){const Pe=Math.floor(ze/2),Xe=ze%2,bn=-(.78+Pe*.34),En=J.boardOffsetU+.08+Pe*.09+(Xe===0?.13:-.13);Ve.copy(Tt).addScaledVector(rn,En).addScaledVector(Cn,bn),le=Pe===0?Math.atan2(rn.x*.55+Cn.x*.84,rn.z*.55+Cn.z*.84):Math.atan2(rn.x*.22+Cn.x*.97,rn.z*.22+Cn.z*.97)}else if(J.id===8){const Pe=Math.floor(ze/2),Xe=ze%2,bn=-(.52+Pe*.22),En=J.boardOffsetU+(Xe===0?.09:-.09)-Pe*.18;Ve.copy(Tt).addScaledVector(rn,En).addScaledVector(Cn,bn),le=Math.atan2(rn.x*.84+Cn.x*.54,rn.z*.84+Cn.z*.54)}else{const Pe=J.id===5,Xe=Pe?-1:1,bn=Pe?.68:.52,En=Math.floor(ze/2),_i=ze%2,pi=Xe*(bn+En*.24),mi=J.boardOffsetU+(_i===0?.09:-.09)-En*.025;Ve.copy(Tt).addScaledVector(rn,mi).addScaledVector(Cn,pi),le=Math.atan2(rn.x*.88-Xe*Cn.x*.48,rn.z*.88-Xe*Cn.z*.48)}}const Ce=Ve.x-h.pos.x,Ue=Ve.z-h.pos.z,Zt=Math.hypot(Ce,Ue);if(h.queueSnap)h.pos.copy(Ve),h.yaw=le,h.queueSnap=!1;else if(J.isChair)if(Zt<.012)h.pos.copy(Ve),h.yaw=le;else{const ze=Math.min(1,M*6);h.pos.lerp(Ve,ze),h.yaw=as(h.yaw,le,ze)}else if(Zt>.035){const Pe=J.isBabyLift?.65:xe>=0?1.45:1.15,Xe=Math.min(Zt,M*Pe);h.pos.x+=Ce/Zt*Xe,h.pos.z+=Ue/Zt*Xe,se(h.pos);const bn=Math.atan2(Ce,Ue);h.yaw=as(h.yaw,bn,Math.min(1,M*14))}else h.pos.x=Ve.x,h.pos.z=Ve.z,h.yaw=as(h.yaw,le,Math.min(1,M*16));if(h.bodyYaw=h.yaw,h.roll=0,h.hasLastTrail=!1,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2),xt){Ea(h.pos.x,h.pos.z,h.yaw),h.pos.y=Hi.y-(1-h.scale)*.01,h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll;const ze=J.midStation;if(ze!=null&&ze.platform_pos){const[Pe,,Xe]=ze.platform_pos,bn=ze.platform_width_u||1,En=ze.platform_depth_u||.72,_i=ze.platform_yaw??.29,pi=h.pos.x-Pe,mi=h.pos.z-Xe,ki=Math.cos(_i),Ji=Math.sin(_i),ho=pi*ki-mi*Ji,Ws=pi*Ji+mi*ki;if(Math.abs(ho)<=bn*.5+.04&&Math.abs(Ws)<=En*.5+.04){const Zo=e(Pe,Xe)+.14;Zo+.012>h.pos.y&&(h.pos.y=Zo+.012,h.skiPitch=0,h.terrainRoll=0)}}}}else if(h.state==="QUEUE_MID"){const J=f[h.liftId],jt=Math.max(0,Ae[h.liftId].indexOf(h)),ne=Ff(J,jt,Ve);if(h.queueSnap||h.pos.distanceToSquared(Ve)<1e-4)h.pos.copy(Ve),h.yaw=ne,h.queueSnap=!1;else{const Tt=Math.min(1,M*4.5);h.pos.lerp(Ve,Tt),h.yaw=as(h.yaw,ne,Tt)}if(h.bodyYaw=h.yaw,h.roll=0,h.hasLastTrail=!1,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2),xt){Ea(h.pos.x,h.pos.z,h.yaw),h.pos.y=Hi.y,h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll;const Tt=J.midStation;if(Tt!=null&&Tt.platform_pos){const[le,,xe]=Tt.platform_pos,Ce=Tt.platform_width_u||1,Ue=Tt.platform_depth_u||.72,Zt=Tt.platform_yaw??.29,ze=h.pos.x-le,Pe=h.pos.z-xe,Xe=Math.cos(Zt),bn=Math.sin(Zt),En=ze*Xe-Pe*bn,_i=ze*bn+Pe*Xe;if(Math.abs(En)<=Ce*.5+.04&&Math.abs(_i)<=Ue*.5+.04){const pi=e(le,xe)+.14;pi+.012>h.pos.y&&(h.pos.y=pi+.012,h.skiPitch=0,h.terrainRoll=0)}}}}else if(h.state==="RIDING"){const J=f[h.liftId],jt=h.carrier;if(!jt){pe(h,J);continue}if(J.isChair)if(g(J,jt,zt,de)>J.disembarkU)jt.riders=jt.riders.filter(Tt=>Tt!==h),h.carrier=null,h.state="SKIING",h.route=di(h.isGhost?4:J.id,h.isSnowboarder,h.isGhost),h.centerDecided=!1,h.dist=0,h.segIdx=0,h.slalomPhase=Math.random()*Math.PI*2,h.carvePhase=Math.random()*Math.PI*2,h.carveEffort=0,h.curSpeed=h.desiredSpeed*.25,h.pauseCooldown=10+Math.random()*20,h.squatAmt=0,h.standUpTimer=0,h.fallLieAngle=0,h.hasLastTrail=!1,h.hasLastGrade=!1,Mo(h),h.pos.set(zt.x,e(zt.x,zt.z),zt.z),h.moveYaw=Math.atan2(de.x,de.z),h.yaw=h.moveYaw,h.bodyYaw=h.moveYaw,h.posInitialized=!0,h.accelStart=.25,h.accelDuration=1.8,h.accelTimer=1.8,h.resumeBlend=.85,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2);else if(xt=Rt||!ct||ct.isInForestView(zt,2.5),!xt)h.pos.copy(zt),h.hasLastTrail=!1;else{Qt=1;const Tt=Math.atan2(de.x,de.z),le=Math.sin(Tt),xe=Math.cos(Tt);h.yaw=Tt,h.bodyYaw=Tt,At=h.isSnowboarder?Tt+Math.PI*.47:Tt,h.skiPitch=h.isSnowboarder?.05:.18,h.terrainRoll=h.isSnowboarder?.22:0,h.roll=0,h.pos.set(zt.x+le*.072,zt.y-.635,zt.z+xe*.072),xn.set(zt.x,zt.y-.688,zt.z),h.hasLastTrail=!1}else if(J.isBabyLift)if(g(J,jt,zt,de),xt=Rt||!ct||ct.isInVisualView(zt,1.8),!xt)h.pos.copy(zt),h.hasLastTrail=!1;else{const ne=Math.hypot(de.x,de.z)||1,Tt=de.x/ne,le=de.z/ne,xe=-le,Ce=Tt,Ue=zt.x+xe*X+Tt*.035,Zt=zt.z+Ce*X+le*.035;h.yaw=Math.atan2(Tt,le),h.bodyYaw=h.yaw,Ea(Ue,Zt,h.yaw),h.pos.set(Ue,Hi.y-(1-h.scale)*.01,Zt),h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll,h.roll=0,jt.isOccupied||(jt.barPos.set(Ue-Tt*.035,h.pos.y+.16*h.scale,Zt-le*.035),jt.barYaw=h.yaw,jt.isOccupied=!0)}else if(_(J.upCable,jt.riderS,sn,tn),xt=Rt||!ct||ct.isInVisualView(sn,1.8),!xt)h.pos.copy(sn),h.hasLastTrail=!1;else{const ne=Math.hypot(tn.x,tn.z)||1,Tt=tn.x/ne,le=tn.z/ne,xe=-le,Ce=Tt,Ue=sn.x+xe*h.slotOffset,Zt=sn.z+Ce*h.slotOffset;if(h.yaw=Math.atan2(Tt,le),h.bodyYaw=h.yaw,Ea(Ue,Zt,h.yaw),h.pos.set(Ue,Hi.y,Zt),h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll,h.roll=0,!jt.isOccupied){const ze=sn.x-Tt*.055,Pe=sn.z-le*.055,Xe=e(ze,Pe);jt.barPos.set(ze,Xe+.19,Pe),jt.barYaw=h.yaw,jt.isOccupied=!0}}}else if(h.state==="EXIT_GUIDE"){const J=f[h.liftId],jt=h.carrier;if(!J||!J.active||!jt||jt.guideRider!==h){pe(h,J||f[1],{fromStop:!0});continue}h.exitTimer+=M,g(J,jt,zt,de);const ne=Math.min(1,M*3.8);h.pos.x+=(h.exitHoldPos.x-h.pos.x)*ne,h.pos.z+=(h.exitHoldPos.z-h.pos.z)*ne,jt.side==="down"&&(h.exitSeenReturn=!0);const Tt=jt.side==="down"?jt.segU*J.downCable.totalLen:0,le=Math.atan2(zt.x-h.pos.x,zt.z-h.pos.z);h.yaw=as(h.yaw,le,Math.min(1,M*4.5)),h.bodyYaw=as(h.bodyYaw,le,Math.min(1,M*7)),h.hasLastTrail=!1,xt=Rt||!ct||ct.isInVisualView(zt,2.2),xt?(Ea(h.pos.x,h.pos.z,h.yaw),h.pos.y=Hi.y,h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll,h.roll=0):h.pos.y=e(h.pos.x,h.pos.z)+.016;const xe=jt.side==="down"?Math.min(1,Tt/Math.max(.2,J.disembarkOffsetU)):0,Ce=h.pos.x+Math.sin(h.bodyYaw)*.085,Ue=h.pos.z+Math.cos(h.bodyYaw)*.085,Zt=h.pos.y+.23+xe*.06,ze=zt.x-Ce,Pe=zt.y-Zt,Xe=zt.z-Ue,bn=Math.max(.15,Math.hypot(ze,Pe,Xe)),En=ze/bn,_i=Pe/bn,pi=Xe/bn,mi=Ce-En*.14,ki=Ue-pi*.14,Ji=Math.max(Zt-_i*.14,e(mi,ki)+.05);if(jt.barPos.set(mi,Ji,ki),jt.barYaw=Math.atan2(ze,Xe),jt.isOccupied=!0,jt.isGuiding=!0,jt.side==="down"&&Tt>=J.disembarkOffsetU-.18||h.exitSeenReturn&&jt.side!=="down"||jt.side==="bot_turn"||h.exitTimer>6){d(jt,jt.barPos,jt.barYaw),jt.guideRider=null,jt.isOccupied=!1,jt.isGuiding=!1,pe(h,J,{fromStop:!0});continue}}else if(h.state==="BRAKING"){const J=h.route,jt=.7;h.stateTimer-=M;const ne=Math.max(0,Math.min(1,1-h.stateTimer/jt)),Tt=Ki(0,1,ne),le=Math.max(.55,h.curSpeed)*.48*(1-Tt);h.pos.x+=Math.sin(h.moveYaw)*le*M,h.pos.z+=Math.cos(h.moveYaw)*le*M,Er(J,h.pos.x,h.pos.z,h.segIdx,Hs),h.segIdx=Hs.segIdx,h.dist=Math.min(J.totalLen-.5,Math.max(h.dist,Hs.dist));const xe=h.pos.x,Ce=h.pos.z;xt=Rt||!ct||ct.isInVisualView(h.pos,1.2);const Ue=xt||!ct||ct.isInTrailView(h.pos,1.5);if(xt||Ue){h.yaw=as(h.brakeStartYaw,h.brakeTargetYaw,Tt),h.bodyYaw=h.yaw;const Zt=Math.sign(Ss(h.brakeTargetYaw-h.brakeStartYaw))||1;if(h.roll=-Zt*.34*Math.sin(ne*Math.PI),xt){Ea(xe,Ce,h.yaw),h.pos.y=Hi.y,h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll,vl(h,h.isSnowboarder?.18:.14,.78,et,h.moveYaw),n(xe,Ce,Ne);const ze=Math.hypot(Ne.x,Ne.z);let Pe=.85;if(ze>.04){const Xe=Ne.x/ze,bn=Ne.z/ze;Pe=Math.abs(Math.sin(h.yaw)*bn-Math.cos(h.yaw)*Xe)}kf(h,M,et,Ot,Math.max(.55,h.curSpeed)*Math.max(.25,1-Tt),Pe,.55)}else h.pos.y=e(xe,Ce)+.016,vl(h,h.isSnowboarder?.18:.14,.78,et,h.moveYaw),ct&&ct.stats.skiersTrailOnly++}else h.hasLastTrail=!1;h.stateTimer<=0&&(h.state="RESTING",h.stateTimer=3+Math.random()*2.5,h.yaw=h.brakeTargetYaw,h.bodyYaw=h.yaw,h.roll=0)}else if(h.state==="RESTING")h.stateTimer-=M,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2),xt&&(Ea(h.pos.x,h.pos.z,h.yaw),h.pos.y=Hi.y,h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll,h.roll=0,h.bodyYaw=h.yaw+Math.sin(et*1.15+h.slalomPhase)*.18,h.isSnowboarder&&(p=-.045)),h.stateTimer<=0&&(h.state="SKIING",h.posInitialized=!0,h.moveYaw=h.preBrakeMoveYaw,h.resumeBlend=.9,h.accelStart=.12,h.accelDuration=2.6,h.accelTimer=2.6,h.pauseCooldown=28+Math.random()*26,h.hasLastTrail=!1,h.hasLastGrade=!1,h.curSpeed=h.desiredSpeed*.22,h.carveEffort=0);else if(h.state==="FALLING"){const J=h.route;if(!J){h.state="SKIING",h.fallPhase="",h.fallLieAngle=0,h.squatAmt=0;continue}if(h.fallPhaseT+=M,n(h.pos.x,h.pos.z,Ne),h.fallPhase==="SLIDING"){const jt=Ki(0,.28,h.fallPhaseT);h.fallLieAngle=ue.lerp(h.fallStartAngle,h.fallSide*1.48,jt);const ne=2.55;h.fallVx+=Ne.x*ne*M,h.fallVz+=Ne.z*ne*M;const Tt=Math.hypot(h.fallVx,h.fallVz),le=h.fallPhaseT>4.2?(h.fallPhaseT-4.2)*1.4:0,xe=(1.38+.34*Tt+le)*M;if(Tt<=xe||Tt<.04)h.fallVx=0,h.fallVz=0;else{const Ws=(Tt-xe)/Tt;h.fallVx*=Ws,h.fallVz*=Ws}h.pos.x+=h.fallVx*M,h.pos.z+=h.fallVz*M,Er(J,h.pos.x,h.pos.z,h.segIdx,Hs),h.segIdx=Hs.segIdx,h.dist=Math.min(J.totalLen-1,Math.max(0,Math.max(h.dist,Hs.dist)));const Ce=h.segIdx,Ue=Hs.t,Zt=J.pts[Ce].x+(J.pts[Ce+1].x-J.pts[Ce].x)*Ue,ze=J.pts[Ce].z+(J.pts[Ce+1].z-J.pts[Ce].z)*Ue,Pe=J.rightX[Ce]+(J.rightX[Ce+1]-J.rightX[Ce])*Ue,Xe=J.rightZ[Ce]+(J.rightZ[Ce+1]-J.rightZ[Ce])*Ue,bn=J.leftWidths[Ce]+(J.leftWidths[Ce+1]-J.leftWidths[Ce])*Ue,En=J.rightWidths[Ce]+(J.rightWidths[Ce+1]-J.rightWidths[Ce])*Ue,_i=(h.pos.x-Zt)*Pe+(h.pos.z-ze)*Xe,pi=-(bn+.35),mi=En+.35;if(_i<pi||_i>mi){const Zo=ue.clamp(_i,pi,mi)-_i;h.pos.x+=Pe*Zo,h.pos.z+=Xe*Zo}se(h.pos);const ki=Math.hypot(h.fallVx,h.fallVz),Ji=Ki(.08,.75,ki);h.yaw=Ss(h.yaw+h.fallSpinDir*Ji*M),h.bodyYaw=h.yaw,h.pos.y=e(h.pos.x,h.pos.z)+.016-(1-h.scale)*.01,xt=Rt||!ct||ct.isInVisualView(h.pos,1.4);const ho=xt||!ct||ct.isInTrailView(h.pos,1.5);if(xt||ho){const Ws=ki>.08?Math.atan2(h.fallVx,h.fallVz):h.yaw;vl(h,.34*h.scale,.85,et,Ws),xt&&ki>.08&&Ta(h,M,et,Ot,ki)}else h.hasLastTrail=!1;(ki<=.05&&h.fallPhaseT>=.4||h.fallPhaseT>=6.5)&&(h.fallVx=0,h.fallVz=0,h.fallLieAngle=h.fallSide*1.48,h.fallPhase="SQUAT_LYING",h.fallPhaseT=0,h.hasLastTrail=!1)}else if(h.fallPhase==="SQUAT_LYING")h.fallVx=0,h.fallVz=0,h.fallLieAngle=h.fallSide*1.48,h.squatAmt=Ki(1.65,2.2,h.fallPhaseT),h.pos.y=e(h.pos.x,h.pos.z)+.016-(1-h.scale)*.01,xt=Rt||!ct||ct.isInVisualView(h.pos,1.4),h.fallPhaseT>=2.2&&(h.squatAmt=1,h.fallPhase="RIGHTING",h.fallPhaseT=0);else{h.fallVx=0,h.fallVz=0,h.squatAmt=1;const jt=Ki(0,.65,h.fallPhaseT);h.fallLieAngle=h.fallSide*1.48*(1-jt),h.pos.y=e(h.pos.x,h.pos.z)+.016-(1-h.scale)*.01,xt=Rt||!ct||ct.isInVisualView(h.pos,1.4),h.fallPhaseT>=.65&&(h.state="SKIING",h.fallPhase="",h.fallLieAngle=0,h.squatAmt=1,h.standUpDur=1.15,h.standUpTimer=1.15,h.posInitialized=!0,h.moveYaw=h.yaw,h.curSpeed=h.desiredSpeed*.18,h.accelStart=.2,h.accelDuration=1.6,h.accelTimer=1.6,h.resumeBlend=1.2,h.pauseCooldown=14+Math.random()*18,h.hasLastTrail=!1,h.hasLastGrade=!1)}}else{if(h.standUpTimer>0?(h.standUpTimer=Math.max(0,h.standUpTimer-M),h.squatAmt=Ki(0,1,h.standUpTimer/Math.max(.01,h.standUpDur))):h.squatAmt=0,st&&K&&((Wt=h.route)!=null&&Wt.isCenterBound)&&!h.centerDecided&&h.dist>=h.route.centerDecisionDist){h.centerDecided=!0;const ai=Nn[1].length,ss=Nn[8].length,eo=ss<ai?h.route.centerRoute2:ai<ss||Math.random()<.5?h.route.centerRoute1:h.route.centerRoute2;eo&&eo!==h.route&&(h.route=eo)}const J=h.route;if(!h.posInitialized){const ai=br(J,h.dist,Gs,hs,Ka,xl),ss=k(h,J,h.dist,ai,Ka,Sr).lat;h.curLat=ss,h.pos.set(Gs.x+xl.x*ss,Gs.y,Gs.z+xl.z*ss),h.moveYaw=Math.atan2(hs.x,hs.z),h.yaw=h.moveYaw,h.bodyYaw=h.moveYaw,h.segIdx=Ka.segIdx,h.curSpeed=h.desiredSpeed*.85,h.carveEffort=0,h.hasLastGrade=!1,h.posInitialized=!0}const jt=J.pts.length-2;for(;h.segIdx<jt&&h.dist>=J.cumLens[h.segIdx+1];)h.segIdx++;const ne=Math.max(0,Math.min(jt,h.segIdx)),Tt=Math.max(J.cumLens[ne+1]-J.cumLens[ne],1e-5),le=Math.max(0,Math.min(1,(h.dist-J.cumLens[ne])/Tt)),xe=J.leftWidths[ne]+(J.leftWidths[ne+1]-J.leftWidths[ne])*le,Ce=J.rightWidths[ne]+(J.rightWidths[ne+1]-J.rightWidths[ne])*le,Ue=.5*(xe+Ce),Zt=J.pts[ne].x+(J.pts[ne+1].x-J.pts[ne].x)*le,ze=J.pts[ne].y+(J.pts[ne+1].y-J.pts[ne].y)*le,Pe=J.pts[ne].z+(J.pts[ne+1].z-J.pts[ne].z)*le,Xe=J.rightX[ne]+(J.rightX[ne+1]-J.rightX[ne])*le,bn=J.rightZ[ne]+(J.rightZ[ne+1]-J.rightZ[ne])*le,En=(h.pos.x-Zt)*Xe+(h.pos.z-Pe)*bn,_i=Math.min(1,h.dist/3.2),pi=Math.min(1,(J.totalLen-h.dist)/5.5),mi=Ki(.26,.72,Ue)*_i*pi,ki=Ue<.28||J.totalLen-h.dist<4.5?.85:Math.min(3.1,1.45+Ue*.38+h.turnHold*.18),Ji=Math.min(J.totalLen,h.dist+ki),ho=br(J,Ji,to,Yi,ta,ys,h.segIdx),Ws=Math.min(xe,ta.leftW),Zo=Math.min(Ce,ta.rightW),xh=k(h,J,Ji,ho,ta,Sr);let wl=xh.lat;h.avoidLiftTrack&&Ji>2.8&&J.totalLen-Ji>2.8&&Ue>.35&&(wl=ye(to.x,to.z,ys.x,ys.z,wl,xh.maxLeft,xh.maxRight)),h.curLat=wl;const Rm=to.x+ys.x*wl,Lm=to.z+ys.z*wl,Im=Math.atan2(Rm-h.pos.x,Lm-h.pos.z),$f=Math.max(0,-Yi.y),Dm=.45+$f*4.8,Um=Math.max(0,(Dm-h.desiredSpeed)/Math.max(.45,h.desiredSpeed)),zm=Math.max(0,(h.curSpeed-h.desiredSpeed*.88)/Math.max(.4,h.desiredSpeed)),Nm=h.isAero?.55:1,Fm=ue.clamp((.12*h.swivelTrait+Um*.78+zm*1.15)*Nm,0,1)*mi;h.carveEffort+=(Fm-h.carveEffort)*Math.min(1,M*3.2);const Bm=Ue<.8?1.35:1,Om=h.turnHold>1.5&&h.curSpeed<h.desiredSpeed*.56?1.65:1,km=(.7+h.traverseFreq*1.15)*(.72+.55*h.carveEffort)*Bm*Om;h.carvePhase+=M*km;let Pr=Math.sin(h.carvePhase);const Vm=-Math.max(0,Ws-.24),Gm=Math.max(0,Zo-.24),Qf=.58+Math.max(0,1.2-h.turnAgility)*.45,Jl=ue.clamp((Gm-En)/Qf,0,1),tc=ue.clamp((En-Vm)/Qf,0,1);Pr>.08&&Jl<.35?(h.carvePhase+=M*(4.6+3.2*(1-Jl)),Pr=Math.sin(h.carvePhase)):Pr<-.08&&tc<.35&&(h.carvePhase+=M*(4.6+3.2*(1-tc)),Pr=Math.sin(h.carvePhase));const Jf=Pr*(1+h.turnHold)/(1+h.turnHold*Math.abs(Pr)),Hm=Jf>=0?Jl:tc,_h=-Jf*(h.maxTraverseRad*h.carveEffort)*Hm,td=Math.atan2(Yi.x,Yi.z),vh=Ss(Im-td),ed=Math.min(1.36,h.maxTraverseRad+.04),Wm=ue.clamp(vh+_h,Math.min(-ed,vh),Math.max(ed,vh)),Xm=Ss(td+Wm),Mh=Ss(Xm-h.moveYaw),nd=Math.abs(Mh),id=Ue<.3||h.dist<2.2||J.totalLen-h.dist<4.5||Jl<.15||tc<.15,sd=2.9*h.turnAgility,od=id?Math.max(sd,4.2):sd,ad=nd>.8?Math.max(od,5.6):od,qm=id?7.5:2.2+4.8*h.turnAgility,yh=ue.clamp(Mh*Math.min(1,M*qm),-ad*M,ad*M);h.moveYaw=Ss(h.moveYaw+yh);const rd=Math.abs(yh)/Math.max(M,1e-4),wh=Math.sin(h.moveYaw),Sh=Math.cos(h.moveYaw);h.pos.y=ze,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2);const Ym=xt||!ct||ct.isInTrailView(h.pos,1.5),Zm=Math.hypot(Yi.x,Yi.z)||1,ld=ue.clamp((wh*Yi.x+Sh*Yi.z)/Zm,-1,1),ec=h.hasLastGrade?h.lastGrade:Yi.y,jm=h.hasLastGrade?ec<0?-ec:0:Yi.y<0?-Yi.y*Math.max(0,ld):0,bh=ec>0?ec:0,Km=4.4*jm,$m=6.5*bh,cd=1-Math.max(0,ld),Qm=((.72+h.skidFactor*1.05)*cd+(.14+h.skidFactor*.95)*Math.min(2.6,rd))*h.curSpeed,Jm=(.34+.17*h.curSpeed)*h.curSpeed,hd=bh>.01?h.desiredSpeed*Math.max(.24,1-Ki(.01,.2,bh)*.76):h.desiredSpeed*.62*(1-cd*.45),tg=h.curSpeed<hd?(hd-h.curSpeed)*1.4:0;h.curSpeed=ue.clamp(h.curSpeed+(Km+tg-$m-Jm-Qm)*M,.2,2.4);const eg=Math.max(.25,1-Ki(.58,1.48,nd)*.75),ng=J.to_lift===3?Math.floor(Math.max(0,Nn[3].length-2)/2):0,nc=J.to_mid_station?Math.max(J.totalLen-4.2,J.totalLen-(Ae[J.to_lift].length>0?.35+(Ae[J.to_lift].length-1)*.32:0)):J.to_lift===3?Math.max(J.totalLen-4,J.totalLen-ng*.3):J.totalLen,ig=.5+.5*Ki(0,2.4,nc-h.dist);let ud=1;if(h.accelTimer>0){h.accelTimer=Math.max(0,h.accelTimer-M);const ai=1-h.accelTimer/Math.max(.01,h.accelDuration);ud=h.accelStart+(1-h.accelStart)*Ki(0,1,ai)}const Sl=h.curSpeed*eg*ig*ud;if(h.lastHalfW=Ue,h.lastMoveSpd=Sl,h.pos.x+=wh*Sl*M,h.pos.z+=Sh*Sl*M,Er(J,h.pos.x,h.pos.z,h.segIdx,Hs),h.segIdx=Hs.segIdx,h.dist=Math.max(h.dist+Sl*M*.1,Math.min(J.totalLen,Hs.dist)),Ue<.28||En<-xe||En>Ce){const ai=h.segIdx,ss=Hs.t,eo=J.pts[ai].x+(J.pts[ai+1].x-J.pts[ai].x)*ss,ia=J.pts[ai].z+(J.pts[ai+1].z-J.pts[ai].z)*ss,$a=J.rightX[ai]+(J.rightX[ai+1]-J.rightX[ai])*ss,Ir=J.rightZ[ai]+(J.rightZ[ai+1]-J.rightZ[ai])*ss,Th=J.leftWidths[ai]+(J.leftWidths[ai+1]-J.leftWidths[ai])*ss,sc=J.rightWidths[ai]+(J.rightWidths[ai+1]-J.rightWidths[ai])*ss,bl=h.pos.x-eo,oc=h.pos.z-ia,Ra=bl*$a+oc*Ir,Dr=-(Th+.02),_d=sc+.02;if(Ra<Dr||Ra>_d){const vd=(ue.clamp(Ra,Dr,_d)-Ra)*Math.min(1,M*10);h.pos.x+=$a*vd,h.pos.z+=Ir*vd}}se(h.pos);const fd=J.pts.length-1,ic=J.pts[fd],dd=J.pts[fd-1],pd=ic.x-dd.x,md=ic.z-dd.z,sg=Math.hypot(pd,md)||1,gd=h.pos.x-ic.x,xd=h.pos.z-ic.z,Eh=Math.hypot(gd,xd),og=(gd*pd+xd*md)/sg>-.15,ag=J.to_lift===7?h.dist>nc-.9&&Eh<.45:!J.to_mid_station&&J.to_lift!==3&&h.dist>nc-1.6&&(Eh<.95||Eh<1.8&&og);if(h.dist>=nc||ag){if(h.hasLastTrail=!1,h.hasLastGrade=!1,h.posInitialized=!1,h.squatAmt=0,h.standUpTimer=0,h.fallLieAngle=0,J.continue_from_lift!=null&&!h.isBaby&&!h.isGhost){const ss=di(J.continue_from_lift,h.isSnowboarder,!1);if(ss){h.state="SKIING",h.route=ss,h.centerDecided=!1,h.dist=0,h.segIdx=0,h.posInitialized=!0,h.resumeBlend=.7,Mo(h),h.curSpeed=Math.max(h.curSpeed,h.desiredSpeed*.45);continue}}if(h.isBaby){h.state="QUEUE",h.liftId=7,h.queueSnap=!1,Nn[7].push(h);continue}if(h.isGhost){h.state="QUEUE",h.liftId=4,h.queueSnap=!1,Nn[4].push(h),Gi(f[4],Nn[4]);continue}if(!h.isSnowboarder&&J.to_mid_station&&((Oe=f[J.to_lift])!=null&&Oe.midStation)){h.state="QUEUE_MID",h.liftId=J.to_lift,h.queueSnap=!1,Ae[J.to_lift].push(h);continue}let ai=J.to_lift;if(ai===4)ai=rt[St%rt.length];else if(h.isSnowboarder&&ai===7)ai=_t[St%_t.length];else if(h.id<We&&!h.isSnowboarder){const eo=f[0].carriers.find(ia=>ia.side==="up"&&ia.riders.length===0);if(eo){h.state="RIDING",h.liftId=0,h.carrier=eo,h.slotOffset=0,eo.riders.push(h);continue}}h.state="QUEUE",h.liftId=ai,h.queueSnap=!1,Nn[ai].push(h),Gi(f[ai],Nn[ai]);continue}const Rr=h.pos.x,Lr=h.pos.z;if(h.resumeBlend>0&&(h.resumeBlend=Math.max(0,h.resumeBlend-M)),xt||Ym){const ai=h.isAero?.22:h.isSnowboarder?.62:.42+h.swivelTrait*.32,ss=_h*(.04+h.skidFactor*.85),eo=ue.clamp(Mh*ai+ss,-.65,.65),ia=Ss(h.moveYaw+eo);h.yaw=as(h.yaw,ia,Math.min(1,M*10)),h.bodyYaw=h.isSnowboarder?h.yaw:as(h.moveYaw,h.yaw,.58);const $a=yh/Math.max(M,1e-4),Ir=ue.clamp((-$a*.55-_h*.65)*h.rollGain,-.5,.5);h.roll+=(Ir-h.roll)*Math.min(1,M*9);const Th=Math.abs(Ss(h.yaw-h.moveYaw)),sc=Math.min(1,Math.sin(Math.min(Th,Math.PI*.5))*1.4+Math.abs(h.roll)*1.6);if(xt){if(Ue<.1){const Ra=e(Rr,Lr);h.pos.y=Math.max(Ra+.014,ze);const Dr=(J.pts[ne+1].y-J.pts[ne].y)/Tt;h.skiPitch=-Math.asin(ue.clamp(Dr,-.5,.5)),h.terrainRoll=0}else Ea(Rr,Lr,h.yaw),h.pos.y=Hi.y-(1-h.scale)*.01,h.skiPitch=Hi.pitch,h.terrainRoll=Hi.terrainRoll;vl(h,h.isBaby?.11*h.scale:h.isSnowboarder?.15:.11,.34+sc*.35,et,h.moveYaw),n(Rr,Lr,Ne),h.lastGrade=-(Ne.x*wh+Ne.z*Sh)/Math.max(.2,Ne.y),h.hasLastGrade=!0;const bl=Math.hypot(Ne.x,Ne.z);let oc=Math.min(.65,rd*.25);if(bl>.04){const Ra=Ne.x/bl,Dr=Ne.z/bl;oc=Math.abs(Math.sin(h.yaw)*Dr-Math.cos(h.yaw)*Ra)}kf(h,M,et,Ot,Sl,oc,0,$f)}else h.hasLastGrade=!1,h.pos.y=Ue<.1?Math.max(e(Rr,Lr)+.014,ze):e(Rr,Lr)+.016-(1-h.scale)*.01,vl(h,h.isBaby?.11*h.scale:h.isSnowboarder?.15:.11,.34+sc*.35,et,h.moveYaw),ct&&ct.stats.skiersTrailOnly++}else h.hasLastGrade=!1,h.hasLastTrail=!1;if(h.pauseCooldown-=M,!h.isBaby&&h.pauseCooldown<=0&&h.resumeBlend<=0&&Ue>.35&&h.dist>5&&h.dist<J.totalLen-16){const ai=h.isAero?.012:.032;if(Math.random()<ai*M&&(n(Rr,Lr,Ne),Math.hypot(Ne.x,Ne.z)>.08)){const eo=Math.atan2(Ne.x,Ne.z),ia=eo+Math.PI*.5,$a=eo-Math.PI*.5,Ir=Math.abs(Ss(ia-h.yaw))<=Math.abs(Ss($a-h.yaw));h.preBrakeMoveYaw=h.moveYaw,h.brakeStartYaw=h.yaw,h.brakeTargetYaw=Ir?ia:$a,h.state="BRAKING",h.stateTimer=.7}}}if(!xt){h.wasVisible&&(mn(h),h.wasVisible=!1),ct&&ct.stats.skiersCulled++;continue}if(h.wasVisible=!0,ct&&ct.stats.skiersVisible++,qo.setScalar(h.scale),h.state==="FALLING"){const J=Math.min(1,Math.abs(h.fallLieAngle)/1.48);Yo.setFromUnitVectors(ea,Ne),Zl.identity().slerp(Yo,J),ba.setFromAxisAngle(ea,h.yaw),Tr.setFromAxisAngle(gm,h.fallLieAngle),un.copy(Zl).multiply(ba).multiply(Tr),na.copy(h.pos).addScaledVector(Ne,.048*J*h.scale),Qn.compose(na,un,qo),Fe(h,Qn),Be(h,Qn,0,h.squatAmt)}else Xn.set(h.skiPitch,Qt?At:h.yaw,h.terrainRoll+h.roll*.25,"YXZ"),un.setFromEuler(Xn),Qn.compose(h.pos,un,qo),Fe(h,Qn),Xn.set(0,h.bodyYaw,h.roll*.65,"YXZ"),un.setFromEuler(Xn),Qt?Qn.compose(xn,un,qo):(Ve.set(h.pos.x,h.pos.y+p*h.scale,h.pos.z),Qn.compose(Ve,un,qo)),Be(h,Qn,Qt,h.squatAmt)}ee&&(dn.instanceMatrix.needsUpdate=!0),Nt&&(ci.instanceMatrix.needsUpdate=!0),Pt&&(wi.instanceMatrix.needsUpdate=!0,zo.needsUpdate=!0,xs.needsUpdate=!0),Bt&&(F.instanceMatrix.needsUpdate=!0,Kn.needsUpdate=!0,Ti.needsUpdate=!0),Vt&&(ft.instanceMatrix.needsUpdate=!0,so.needsUpdate=!0,vo.needsUpdate=!0),Kt&&(Lt.instanceMatrix.needsUpdate=!0),$t&&(kt.instanceMatrix.needsUpdate=!0),be&&(ut.instanceMatrix.needsUpdate=!0),he&&(ve.instanceMatrix.needsUpdate=!0),me&&(we.instanceMatrix.needsUpdate=!0);{let St=!1,h=null,Rt=null;for(;mh.length>0;){const xt=mh.pop();if(Ta(xt,.36,et,Ot,3.8),a&&xt.pos.distanceToSquared(Ot)<14400)for(let p=0;p<10;p++){const At=p/10*Math.PI*2;a.emit(xt.pos.x+Math.cos(At)*.08,xt.pos.y+.08,xt.pos.z+Math.sin(At)*.08,Math.cos(At)*.38,.22+Math.random()*.28,Math.sin(At)*.38,.14,.85,.82,et)}}for(let xt=0;xt<wo.length;xt++){const p=wo[xt];let At=0,Qt=0,J=0,jt=!1;if(p.state==="RIDE_UP"&&re&&p.carrier){const Tt=g(re,p.carrier,zt,de),le=Tt<p.prevU;p.prevU=Tt,Tt>re.disembarkU||le?(p.carrier.riders=p.carrier.riders.filter(xe=>xe!==p),p.carrier=null,p.state="WALK_OUT",p.pathDist=0,p.willClimbTower=p.isDaredevil&&!!As,p.pos.copy(co),p.yaw=Math.atan2(Ma[0].x-co.x,Ma[0].z-co.z),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)):(At=1,p.yaw=Math.atan2(de.x,de.z),p.pos.set(zt.x,zt.y-.688,zt.z),jt=p.id===Ct||!ct||ct.isInForestView(zt,2.5))}else if(p.state==="WALK_OUT"){Qt=1,p.walkPhase+=M*(p.walkSpeed*11.34),p.pathDist+=p.walkSpeed*M,p.willClimbTower&&p.pathDist>=So&&As?p.state="TOWER_WALK_IN":p.pathDist>=Fi&&(p.pathDist=Fi,p.state="VIEWING",p.stateTimer=12+Math.random()*14),bo(ji,Ts,Fi,p.pathDist,Gs,hs);const Tt=-hs.z,le=hs.x,xe=Gs.x+Tt*p.laneOffset,Ce=Gs.z+le*p.laneOffset;p.pos.set(xe,e(xe,Ce),Ce),se(p.pos),p.pos.y=e(p.pos.x,p.pos.z),p.yaw=as(p.yaw,Math.atan2(hs.x,hs.z),Math.min(1,M*8)),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="VIEWING"){const Tt=p.viewX-p.pos.x,le=p.viewZ-p.pos.z,xe=Math.hypot(Tt,le);if(xe>.04){Qt=1,p.walkPhase+=M*(p.walkSpeed*11.34);const Ce=Math.min(xe,p.walkSpeed*M);p.pos.x+=Tt/xe*Ce,p.pos.z+=le/xe*Ce,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=as(p.yaw,Math.atan2(Tt,le),Math.min(1,M*8))}else{const Ce=-1.15+Math.sin(et*.45+xt)*.35;p.yaw=as(p.yaw,Ce,Math.min(1,M*3)),p.stateTimer-=M,p.stateTimer<=0&&(p.state="WALK_BACK",p.pathDist=Fi)}jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="TOWER_WALK_IN"){const Tt=Js.x-p.pos.x,le=Js.z-p.pos.z,xe=Math.hypot(Tt,le);if(xe>.06){Qt=1,p.walkPhase+=M*(p.walkSpeed*12.5);const Ce=Math.min(xe,p.walkSpeed*1.1*M);p.pos.x+=Tt/xe*Ce,p.pos.z+=le/xe*Ce,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=as(p.yaw,Math.atan2(Tt,le),Math.min(1,M*9))}else p.state="CLIMB_UP",p.climbFrac=0;jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="CLIMB_UP"){Qt=1,J=1,p.walkPhase+=M*7.5,p.climbFrac=Math.min(1,p.climbFrac+.42/Math.max(1,lo)*M);const Tt=ue.lerp(Bo,.09,p.climbFrac)+.068;p.pos.set($s,Vs+p.climbFrac*lo+.015,Qs+Tt),p.yaw=Math.PI,p.climbFrac>=1&&(p.state="TOWER_WATCH",p.stateTimer=10,p.willElectrocute=Math.random()<.5,p.electrocuteAt=p.willElectrocute?3.5+Math.random()*5:99,p.pos.set($s,va,Qs+.072),p.yaw=-Math.PI*.5,p.walkAmp=0,p.climbMix=1,Qt=0,J=1),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.6)}else if(p.state==="TOWER_WATCH"){Qt=0,J=1,p.walkAmp=0,p.climbMix=1,p.pos.set($s,va,Qs+.072),p.yaw=-Math.PI*.5;const Tt=10-p.stateTimer;p.stateTimer-=M,p.willElectrocute&&Tt>=p.electrocuteAt?(p.state="ELECTROCUTED",p.stateTimer=.85):p.stateTimer<=0&&(p.state="CLIMB_DOWN",p.climbFrac=1),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.6)}else if(p.state==="ELECTROCUTED"){p.stateTimer-=M;const Tt=Math.sin(et*73)*.04,le=Math.cos(et*61)*.04;p.pos.set($s+Tt,va+.02,Qs+.072+le),p.yaw=Ss(p.yaw+M*9.5),p.roll=Math.sin(et*55)*.42,h=p,ge.setColorAt(p.slot,Math.sin(et*52)>0?Sa:ja),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),p.stateTimer<=0&&(ge.setColorAt(p.slot,p.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),p.roll=0,p.state="TOWER_FALL",p.fallLieAngle=0,p.fallVx=-.38-Math.random()*.12,p.fallVz=.38+Math.random()*.12,p.fallVy=.45,p.fallSpinDir=(Math.random()<.5?-1:1)*(3.5+Math.random()*2.5),p.fallPitchVel=(Math.random()<.5?-1:1)*(3.2+Math.random()*2.4),p.fallRollVel=(Math.random()<.5?-1:1)*(2.6+Math.random()*2.2)),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.8)}else if(p.state==="TOWER_FALL"){Qt=0,J=2,p.walkAmp=0,p.climbMix=2,p.fallVy-=3.8*M,p.pos.x+=p.fallVx*M,p.pos.y+=p.fallVy*M,p.pos.z+=p.fallVz*M,p.yaw=Ss(p.yaw+p.fallSpinDir*M),p.fallLieAngle=Ss(p.fallLieAngle+(p.fallPitchVel||-2.8)*M),p.roll=Ss(p.roll+(p.fallRollVel||2.4)*M);const Tt=e(p.pos.x,p.pos.z);p.pos.y<=Tt+.016&&(p.pos.y=Tt+.016,p.roll=0,p.fallLieAngle=-1.48,p.squatAmt=0,p.walkAmp=0,p.climbMix=0,J=0,p.state="TOWER_LYING",p.stateTimer=15,a&&Ta(p,.2,et,Ot,1.6)),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.8)}else if(p.state==="TOWER_LYING")p.walkAmp=0,p.climbMix=0,p.fallLieAngle=-1.48,p.squatAmt=0,p.pos.y=e(p.pos.x,p.pos.z)+.016,p.stateTimer-=M,p.stateTimer<=0&&(p.state="TOWER_GETUP",p.getupPhaseT=0),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4);else if(p.state==="TOWER_GETUP"){if(p.getupPhaseT+=M,p.pos.y=e(p.pos.x,p.pos.z)+.016,p.getupPhaseT<.55)p.fallLieAngle=-1.48,p.squatAmt=Ki(0,.55,p.getupPhaseT);else if(p.getupPhaseT<1.2){const Tt=Ki(.55,1.2,p.getupPhaseT);p.fallLieAngle=-1.48*(1-Tt),p.squatAmt=1}else p.getupPhaseT<2.1?(p.fallLieAngle=0,p.squatAmt=1-Ki(1.2,2.1,p.getupPhaseT)):(p.fallLieAngle=0,p.squatAmt=0,p.state="WALK_BACK",p.pathDist=So);jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="CLIMB_DOWN"){Qt=1,J=1,p.walkPhase-=M*7.5,p.climbFrac=Math.max(0,p.climbFrac-.46/Math.max(1,lo)*M);const Tt=ue.lerp(Bo,.09,p.climbFrac)+.068;p.pos.set($s,Vs+p.climbFrac*lo+.015,Qs+Tt),p.yaw=Math.PI,p.climbFrac<=0&&(p.state="WALK_BACK",p.pathDist=So),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.6)}else if(p.state==="WALK_BACK"){Qt=1,p.walkPhase+=M*(p.walkSpeed*11.34),bo(ji,Ts,Fi,p.pathDist,Gs,hs);const Tt=-hs.z,le=hs.x,xe=Gs.x-Tt*p.laneOffset,Ce=Gs.z-le*p.laneOffset,Ue=Math.hypot(xe-p.pos.x,Ce-p.pos.z);if(Ue>.14){const Zt=Math.min(Ue,p.walkSpeed*M);p.pos.x+=(xe-p.pos.x)/Ue*Zt,p.pos.z+=(Ce-p.pos.z)/Ue*Zt,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=as(p.yaw,Math.atan2(xe-p.pos.x,Ce-p.pos.z),Math.min(1,M*8))}else{p.pathDist=Math.max(0,p.pathDist-p.walkSpeed*M),bo(ji,Ts,Fi,p.pathDist,Gs,hs);const Zt=Gs.x- -hs.z*p.laneOffset,ze=Gs.z-hs.x*p.laneOffset;p.pos.x+=(Zt-p.pos.x)*Math.min(1,M*10),p.pos.z+=(ze-p.pos.z)*Math.min(1,M*10),se(p.pos),p.pos.y=e(p.pos.x,p.pos.z),p.yaw=as(p.yaw,Math.atan2(-hs.x,-hs.z),Math.min(1,M*8)),p.pathDist<=0&&(p.state="QUEUE_DOWN")}jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="QUEUE_DOWN"){const Tt=ya.x-p.pos.x,le=ya.z-p.pos.z,xe=Math.hypot(Tt,le);if(xe>.05){Qt=1,p.walkPhase+=M*(p.walkSpeed*11.34);const Ce=Math.min(xe,p.walkSpeed*M);p.pos.x+=Tt/xe*Ce,p.pos.z+=le/xe*Ce,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=as(p.yaw,Math.atan2(Tt,le),Math.min(1,M*8))}else if(p.pos.copy(ya),p.yaw=as(p.yaw,2.2,Math.min(1,M*6)),re&&re.active)for(const Ce of re.carriers){if(Ce.side!=="down"||Ce.riders.length>0)continue;const Ue=g(re,Ce,zt,de);if(Ue<.0045){Ce.riders.push(p),p.carrier=Ce,p.prevU=Ue,p.state="RIDE_DOWN";break}}jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="RIDE_DOWN"&&re&&p.carrier){const Tt=g(re,p.carrier,zt,de),le=Tt<p.prevU;p.prevU=Tt,Tt>.985||le?(p.carrier.riders=p.carrier.riders.filter(xe=>xe!==p),p.carrier=null,p.state="VALLEY_WAIT",p.stateTimer=18,p.pos.copy(wa)):(At=1,p.yaw=Math.atan2(de.x,de.z),p.pos.set(zt.x,zt.y-.688,zt.z),jt=p.id===Ct||!ct||ct.isInForestView(zt,2.5))}else if(p.state==="VALLEY_WAIT")p.pos.copy(wa),p.stateTimer-=M,p.stateTimer<=0&&(p.state="QUEUE_UP"),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2);else if(p.state==="SLEIGH_WALK_UP"){Qt=1,p.walkPhase+=M*(p.walkSpeed*17.5);const Tt=p.sleighTopX-p.pos.x,le=p.sleighTopZ-p.pos.z,xe=Math.hypot(Tt,le);if(xe<.25)p.state="SLEIGH_MOUNT",p.stateTimer=.55,p.yaw=Math.atan2(p.sleighDirX,p.sleighDirZ);else{const Ce=Math.min(xe,p.walkSpeed*M);p.pos.x+=Tt/xe*Ce,p.pos.z+=le/xe*Ce;const Ue=Math.abs(Math.sin(p.walkPhase))*.032*(p.scale||1);p.pos.y=e(p.pos.x,p.pos.z)+Ue,p.yaw=as(p.yaw,Math.atan2(Tt,le),Math.min(1,M*8))}jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="SLEIGH_MOUNT")At=2,p.stateTimer-=M,p.yaw=as(p.yaw,Math.atan2(p.sleighDirX,p.sleighDirZ),Math.min(1,M*8)),p.pos.y=e(p.pos.x,p.pos.z),p.stateTimer<=0&&(p.state="SLEIGH_RIDE_DOWN",p.sleighSpeed=p.isCenterExpSleigher?.72:.48,p.sleighVx=p.sleighDirX*p.sleighSpeed,p.sleighVz=p.sleighDirZ*p.sleighSpeed,p.sleighTravelDist=0),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4);else if(p.state==="SLEIGH_RIDE_DOWN"&&p.isCenterExpSleigher){n(p.pos.x,p.pos.z,Ne),p.sleighVx+=Ne.x*.981*M,p.sleighVz+=Ne.z*.981*M;const Tt=Math.hypot(p.sleighVx,p.sleighVz);if(Tt>1e-4){const le=(5e-4*Tt*Tt+.003)*M,xe=Math.max(.25,Math.min(8.6,Tt-le));let Ce=p.sleighVx/Tt*xe,Ue=p.sleighVz/Tt*xe;const Zt=Math.hypot(Ne.x,Ne.z);if(Zt>.05){const Xe=Math.max(.06,.3-xe*.04)*M,bn=Ce/xe,En=Ue/xe,_i=Ne.x/Zt,pi=Ne.z/Zt,mi=bn+(_i-bn)*Xe,ki=En+(pi-En)*Xe,Ji=Math.hypot(mi,ki)||1;Ce=mi/Ji*xe,Ue=ki/Ji*xe}const ze=Tt>2.2?Math.sin(et*13)*.16*Math.min(1,(Tt-2.2)/3.5):0;p.sleighVx=Ce,p.sleighVz=Ue,p.sleighSpeed=xe;const Pe=Math.atan2(p.sleighVx,p.sleighVz)+ze;p.yaw=as(p.yaw,Pe,Math.min(1,Math.max(1.2,4.5-Tt*.45)*M))}p.pos.x+=p.sleighVx*M,p.pos.z+=p.sleighVz*M,p.pos.y=e(p.pos.x,p.pos.z),p.sleighTravelDist+=p.sleighSpeed*M,Ml&&Ml(p,et,Ot),At=2+ue.clamp(p.sleighSpeed/2.778,0,1),p.sleighSpeed>=5?(Rt=p,p.sleighOnFire=!0,ge.setColorAt(p.slot,Math.sin(et*48)>0?xm:_m),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0),Ta(p,M,et,Ot,p.sleighSpeed*.75)):p.sleighOnFire&&(p.sleighOnFire=!1,ge.setColorAt(p.slot,p.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0)),(p.sleighSpeed>=8.333||p.pos.x>=45||Math.abs(p.pos.z)>=120||p.sleighTravelDist>=115)&&(p.state="SLEIGH_SHARP_TURN",p.stateTimer=.28,p.sleighTurnStartYaw=p.yaw),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.8)}else if(p.state==="SLEIGH_RIDE_DOWN"){n(p.pos.x,p.pos.z,Ne);const le=Math.max(.1,Ne.x*p.sleighDirX+Ne.z*p.sleighDirZ)*1.75-(.014*p.sleighSpeed*p.sleighSpeed+.01);p.sleighSpeed=Math.max(.25,Math.min(2.8,p.sleighSpeed+le*M)),At=2+ue.clamp(p.sleighSpeed/2.778,0,1),p.sleighVx=p.sleighDirX*p.sleighSpeed,p.sleighVz=p.sleighDirZ*p.sleighSpeed,p.pos.x+=p.sleighVx*M,p.pos.z+=p.sleighVz*M,p.pos.y=e(p.pos.x,p.pos.z),p.sleighTravelDist+=p.sleighSpeed*M,p.yaw=Math.atan2(p.sleighDirX,p.sleighDirZ),p.sleighTravelDist>=p.sleighRunDist&&(p.sleighSpeed>.55?(p.state="SLEIGH_SHARP_TURN",p.stateTimer=.28,p.sleighTurnStartYaw=p.yaw):(p.state="SLEIGH_STOP",p.sleighFalling=!1,p.stateTimer=.75,p.fallLieAngle=0,p.roll=0)),jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.5)}else if(p.state==="SLEIGH_SHARP_TURN"){At=2+ue.clamp(p.sleighSpeed/2.778,0,1),p.stateTimer-=M;const Tt=Math.min(1,Math.max(0,1-p.stateTimer/.28));p.yaw=Ss(p.sleighTurnStartYaw+p.sleighTurnSign*(Math.PI*.5)*Tt),p.pos.x+=p.sleighVx*M,p.pos.z+=p.sleighVz*M,p.pos.y=e(p.pos.x,p.pos.z),Ta(p,M,et,Ot,p.sleighSpeed*1.4),p.isCenterExpSleigher&&(Ml&&Ml(p,et,Ot),p.state==="SLEIGH_SHARP_TURN"&&p.sleighSpeed>=5&&(Rt=p)),p.isCenterExpSleigher&&(p.state==="SLEIGH_SHARP_TURN"||p.state==="SLEIGH_ANNIHILATED")||p.state==="SLEIGH_SHARP_TURN"&&p.stateTimer<=0&&(p.state="SLEIGH_STOP",p.sleighFalling=!0,p.stateTimer=2.15,p.fallLieAngle=0,p.roll=0,n(p.pos.x,p.pos.z,Ne),p.sleighVx=p.sleighVx*.72+Ne.x*p.sleighSpeed*.45,p.sleighVz=p.sleighVz*.72+Ne.z*p.sleighSpeed*.45),p.state==="SLEIGH_SHARP_TURN"&&(jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.5))}else if(p.state==="SLEIGH_IDLE"||p.state==="SLEIGH_ANNIHILATED"||p.state==="SLEIGH_VANISHED")jt=!1;else if(p.state==="SLEIGH_STOP"){p.stateTimer-=M;const Tt=p.sleighFalling?1.1:3.5;if(p.sleighVx*=Math.max(0,1-M*Tt),p.sleighVz*=Math.max(0,1-M*Tt),p.sleighSpeed=Math.hypot(p.sleighVx,p.sleighVz),p.sleighSpeed>.02){const le=p.pos.x+p.sleighVx*M,xe=p.pos.z+p.sleighVz*M;Math.hypot(le- -95.21,xe-52.81)<.85||Math.hypot(le- -95.75,xe-51.98)<.85||Math.hypot(le- -96.22,xe-50.48)<.85||Math.hypot(le- -96.49,xe-51.31)<.85?(p.sleighVx=0,p.sleighVz=0,p.sleighSpeed=0):(p.pos.x=le,p.pos.z=xe,p.pos.y=e(p.pos.x,p.pos.z))}if(p.sleighFalling?(At=p.stateTimer>.55?2+ue.clamp(p.sleighSpeed/2.778,0,1)*.4:0,p.stateTimer>.45?(p.roll=Ss(p.roll+(p.sleighTurnSign||1)*M*(2.6+p.sleighSpeed*7.2)),p.fallLieAngle=Math.min(1.25,p.fallLieAngle+M*3.8)):(p.roll*=Math.max(0,1-M*7.5),p.fallLieAngle*=Math.max(0,1-M*7.5)),p.sleighSpeed>.1&&Ta(p,M,et,Ot,p.sleighSpeed*1.65),p.isCenterExpSleigher&&p.sleighSpeed>=5?Rt=p:p.sleighOnFire&&(p.sleighOnFire=!1,ge.setColorAt(p.slot,p.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0))):At=p.stateTimer>.35?2:0,p.stateTimer<=0)if(p.sleighFalling=!1,p.roll=0,p.fallLieAngle=0,p.sleighOnFire&&(p.sleighOnFire=!1,ge.setColorAt(p.slot,p.coatColor),ge.instanceColor&&(ge.instanceColor.needsUpdate=!0)),p.isCenterExpSleigher)if(p.isSummonedExpSleigher&&(Math.abs(p.pos.x)>155||Math.abs(p.pos.z)>135))p.state="SLEIGH_VANISHED",jt=!1;else{if(Math.abs(p.pos.x)>155||Math.abs(p.pos.z)>135)p.sleighTravelDist=0,p.pos.set(p.sleighTopX,e(p.sleighTopX,p.sleighTopZ),p.sleighTopZ),p.sleighDirX=.69,p.sleighDirZ=-.73;else{n(p.pos.x,p.pos.z,Ne);const le=Math.hypot(Ne.x,Ne.z);le>.05&&(p.sleighDirX=Ne.x/le,p.sleighDirZ=Ne.z/le)}p.yaw=Math.atan2(p.sleighDirX,p.sleighDirZ),p.state="SLEIGH_MOUNT",p.stateTimer=.5}else p.state="SLEIGH_WALK_UP",p.yaw=Math.atan2(p.sleighTopX-p.pos.x,p.sleighTopZ-p.pos.z);jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="QUEUE_UP"){if(p.pos.copy(wa),re&&re.active)for(const Tt of re.carriers){if(Tt.side!=="up"||Tt.riders.length>0)continue;const le=g(re,Tt,zt,de);if(le<.0045){Tt.riders.push(p),p.carrier=Tt,p.prevU=le,p.state="RIDE_UP";break}}jt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}if(p.walkAmp+=(Qt-p.walkAmp)*Math.min(1,M*10),p.climbMix+=(J-p.climbMix)*Math.min(1,M*10),!jt){p.wasVisible&&(ge.setMatrixAt(p.slot,Rn),p.isSleigher&&Ze&&Ze.setMatrixAt(p.sleighSlot,Rn),p.isTempSleigher&&jn&&jn.setMatrixAt(p.tempHornSlot,Rn),ei.visible&&(ei.setMatrixAt(p.slot,Rn),zi.setMatrixAt(p.slot,Rn)),p.wasVisible=!1,St=!0);continue}p.wasVisible=!0,St=!0,It[p.slot*4]=p.walkPhase,It[p.slot*4+1]=p.walkAmp,It[p.slot*4+2]=p.isSleigher&&p.state==="SLEIGH_WALK_UP"?-1:p.climbMix,It[p.slot*4+3]=At>0?At:-p.squatAmt;const ne=p.scale||1;if(Gn.set(.8*ne,ne,.8*ne),p.state==="TOWER_FALL")Xn.set(p.fallLieAngle,p.yaw,p.roll,"YXZ"),un.setFromEuler(Xn),na.set(0,-.18,0).applyQuaternion(un).add(p.pos),na.y+=.18,Qn.compose(na,un,Gn);else if(p.state==="TOWER_LYING"||p.state==="TOWER_GETUP"&&p.fallLieAngle!==0){n(p.pos.x,p.pos.z,Ne);const Tt=Math.min(1,Math.abs(p.fallLieAngle)/1.48);Yo.setFromUnitVectors(ea,Ne),Zl.identity().slerp(Yo,Tt),ba.setFromAxisAngle(ea,p.yaw),Tr.setFromAxisAngle(mm,p.fallLieAngle),un.copy(Zl).multiply(ba).multiply(Tr),na.copy(p.pos).addScaledVector(Ne,.048*Tt),Qn.compose(na,un,Gn)}else if(p.isSleigher&&(p.state==="SLEIGH_RIDE_DOWN"||p.state==="SLEIGH_SHARP_TURN"||p.state==="SLEIGH_MOUNT"||p.state==="SLEIGH_STOP"&&At>0))n(p.pos.x,p.pos.z,Ne),Yo.setFromUnitVectors(ea,Ne),ba.setFromAxisAngle(ea,p.yaw),un.copy(Yo).multiply(ba),p.state==="SLEIGH_STOP"&&p.sleighFalling&&(Xn.set(p.fallLieAngle*.45,0,p.roll,"YXZ"),Tr.setFromEuler(Xn),un.multiply(Tr)),Ze&&(Ve.set(.864,.864,.864),Qn.compose(p.pos,un,Ve),Ze.setMatrixAt(p.sleighSlot,Qn)),na.copy(p.pos).addScaledVector(Ne,.046),Qn.compose(na,un,Gn);else{const Tt=p.state==="TOWER_WATCH"?-.32:p.roll;Xn.set(0,p.yaw,Tt,"YXZ"),un.setFromEuler(Xn),Qn.compose(p.pos,un,Gn),p.isSleigher&&Ze&&(Ca.set(0,.458*ne,.023*ne).applyQuaternion(un).add(p.pos),Cr.set(0,p.yaw,Math.PI,"YXZ"),Pa.setFromEuler(Cr),Ve.set(.864,.864,.864),Qn.compose(Ca,Pa,Ve),Ze.setMatrixAt(p.sleighSlot,Qn),Qn.compose(p.pos,un,Gn))}if(ge.setMatrixAt(p.slot,Qn),p.isTempSleigher&&jn)if(At>=1.5){const Tt=ue.clamp(At-2,0,1);Nf.makeRotationX(-Tt*1.32),_l.makeTranslation(0,.019,0).multiply(Nf).multiply(pm.makeTranslation(0,-.152,0)),_l.premultiply(Qn),jn.setMatrixAt(p.tempHornSlot,_l)}else jn.setMatrixAt(p.tempHornSlot,Qn);if(Gn.set(1,1,1),ei.visible){const Tt=p.state==="CLIMB_UP"||p.state==="CLIMB_DOWN",le=p.state==="WALK_OUT"||p.state==="VIEWING"||p.state==="TOWER_WALK_IN"||p.state==="WALK_BACK"||p.state==="QUEUE_DOWN"||p.state==="QUEUE_UP"||p.state==="SLEIGH_WALK_UP",xe=p.state==="TOWER_WATCH"||p.state==="ELECTROCUTED";if(Tt)Ca.set(0,.315*ne,.045*ne).applyQuaternion(un).add(p.pos),Cr.set(.05,p.yaw,0,"YXZ"),Pa.setFromEuler(Cr),Qn.compose(Ca,Pa,Gn),ei.setMatrixAt(p.slot,Qn),zi.setMatrixAt(p.slot,Rn);else if(le||xe){const Ce=le?Math.sin(p.walkPhase)*.48*p.walkAmp:.32,Ue=(xe?.093:.058)*ne,Zt=(xe?.148:.258-.125*Math.cos(Ce))*ne,ze=(xe?.018:-.125*Math.sin(Ce))*ne;Ca.set(Ue,Zt,ze).applyQuaternion(un).add(p.pos);const Pe=xe?.04:.2-Ce*.45,Xe=xe?0:p.yaw;Cr.set(Pe,Xe,0,"YXZ"),Pa.setFromEuler(Cr),Qn.compose(Ca,Pa,Gn),ei.setMatrixAt(p.slot,Qn),Ca.add(de.set(0,0,.022).applyQuaternion(Pa)),Qn.compose(Ca,Pa,Gn),zi.setMatrixAt(p.slot,Qn)}else ei.setMatrixAt(p.slot,Rn),zi.setMatrixAt(p.slot,Rn)}}if(St&&(ge.instanceMatrix.needsUpdate=!0,Te.needsUpdate=!0,Ze&&(Ze.instanceMatrix.needsUpdate=!0),jn&&(jn.instanceMatrix.needsUpdate=!0),ei.visible&&(ei.instanceMatrix.needsUpdate=!0,zi.instanceMatrix.needsUpdate=!0)),gh&&gh(M,et,Ot),h){for(let xt=0;xt<hn;xt++){const p=et*28+xt*1.73,At=.08+xt*.37%.16,Qt=.1+xt*.29%.26;Ve.set(h.pos.x+Math.cos(p)*At,h.pos.y+Qt+Math.sin(p*1.7)*.06,h.pos.z+Math.sin(p)*At),Xn.set(Math.sin(p*2.1)*1.2,p,Math.cos(p*1.9)*1.2,"YXZ"),un.setFromEuler(Xn),Gn.setScalar(1+.75*Math.sin(et*40+xt)),Qn.compose(Ve,un,Gn),Je.setMatrixAt(xt,Qn)}Gn.setScalar(1),Je.instanceMatrix.needsUpdate=!0,uh=!0}else if(uh){for(let xt=0;xt<hn;xt++)Je.setMatrixAt(xt,Rn);Je.instanceMatrix.needsUpdate=!0,uh=!1}if(an&&Ar>0){Ar=Math.max(0,Ar-M);const xt=fh-Ar,p=Ar/fh;if(An){An.position.set(Kl.x,Kl.y+1.8,Kl.z);const At=Math.exp(-xt*4.5)*44,Qt=p*(10+4.5*Math.sin(et*29));An.intensity=At+Qt}if(Mn)if(xt<1.35){const At=xt/1.35,Qt=.4+Math.pow(At,.65)*11.5;Mn.scale.set(Qt,1-At*.55,Qt),Mn.material.opacity=Math.max(0,(1-At)*.92),Mn.visible=!0}else Mn.visible=!1;if(en)if(xt<.78){const At=xt/.78,Qt=At<.18?.8+At/.18*3.8:4.6*(1-(At-.18)/.82);en.scale.setScalar(Math.max(.05,Qt)),en.rotation.y+=M*4.5,en.material.opacity=Math.max(0,1-At*At),en.visible=!0}else en.visible=!1;if(De){for(let At=0;At<Ql.length;At++){const Qt=Ql[At];Qt.vx*=Math.max(0,1-M*.72),Qt.vz*=Math.max(0,1-M*.72),Qt.vy=Qt.vy*Math.max(0,1-M*.45)+.18*M,Qt.x+=Qt.vx*M,Qt.y+=Qt.vy*M,Qt.z+=Qt.vz*M;const J=Math.min(1,xt*2.8),jt=Math.min(1,p*2.2);Ve.set(Qt.x,Qt.y,Qt.z),Xn.set(et*.8+Qt.seed,et*1.1+Qt.seed*1.7,Qt.seed,"YXZ"),un.setFromEuler(Xn),Gn.setScalar(Math.max(.02,Qt.baseScale*J*jt*(1+xt*.22))),Qn.compose(Ve,un,Gn),De.setMatrixAt(At,Qn);const ne=Math.min(1,(xt+(1-Qt.heatBias)*.6)/2.3);ne<.42?ph.lerpColors(vm,Gf,ne/.42):ph.lerpColors(Gf,Mm,(ne-.42)/.58),De.setColorAt(At,ph)}Gn.setScalar(1),De.instanceMatrix.needsUpdate=!0,De.instanceColor&&(De.instanceColor.needsUpdate=!0)}for(let At=0;At<$l.length;At++){const Qt=$l[At];Qt.vy-=4.2*M,Qt.x+=Qt.vx*M,Qt.y+=Qt.vy*M,Qt.z+=Qt.vz*M;const J=e(Qt.x,Qt.z);Qt.y<J+.05&&(Qt.y=J+.05,Qt.vx*=.62,Qt.vz*=.62,Qt.vy=Math.abs(Qt.vy)*.36),Qt.rx+=M*10,Qt.ry+=M*8.5,Ve.set(Qt.x,Qt.y,Qt.z),Xn.set(Qt.rx,Qt.ry,Qt.rx*.7,"YXZ"),un.setFromEuler(Xn),Gn.setScalar(Qt.scale*Math.min(1,p*1.9)),Qn.compose(Ve,un,Gn),an.setMatrixAt(At,Qn)}Gn.setScalar(1),an.instanceMatrix.needsUpdate=!0,jl=!0}else if(an&&Rt){if(An&&(An.intensity=0),Mn&&(Mn.visible=!1),en&&(en.visible=!1),dh){for(let jt=0;jt<vn;jt++)an.setColorAt(jt,jt%2===0?new Ut(5.5,.55,.08):new Ut(4.8,1.35,.14));if(an.instanceColor&&(an.instanceColor.needsUpdate=!0),De){for(let jt=0;jt<oi;jt++)De.setMatrixAt(jt,Rn);De.instanceMatrix.needsUpdate=!0}dh=!1}const xt=-Math.sin(Rt.yaw),p=-Math.cos(Rt.yaw),At=-p,Qt=xt,J=Math.min(2.2,.8+(Rt.sleighSpeed-5)*.45);for(let jt=0;jt<vn;jt++){const ne=(et*7.5+jt*.31)%1,Tt=ne*.85*J,le=Math.sin(et*36+jt*2.1)*(.04+ne*.1),xe=.04+ne*.24*J;Ve.set(Rt.pos.x+xt*Tt+At*le,Rt.pos.y+xe,Rt.pos.z+p*Tt+Qt*le),Xn.set(et*9+jt,jt*1.3,et*7,"YXZ"),un.setFromEuler(Xn),Gn.setScalar((1.1-ne*.85)*(.85+.35*J)*.65),Qn.compose(Ve,un,Gn),an.setMatrixAt(jt,Qn)}Gn.setScalar(1),an.instanceMatrix.needsUpdate=!0,jl=!0}else if(an&&jl){for(let xt=0;xt<vn;xt++)an.setMatrixAt(xt,Rn);if(an.instanceMatrix.needsUpdate=!0,De){for(let xt=0;xt<oi;xt++)De.setMatrixAt(xt,Rn);De.instanceMatrix.needsUpdate=!0}Mn&&(Mn.visible=!1),en&&(en.visible=!1),An&&(An.intensity=0),jl=!1}}}const Em=new Wo(new y(0,35,0),320);for(const M of[dn,ci,wi,F,ft,ge,Ze,ei,Lt,kt,ut,ve,we,wn])M.boundingSphere=Em;const Tm=[wi,F,ft,dn,ci,ge,ut,ve,we,Lt,kt,wn];function Am(M,et){return et==null||et<0?-1:M===wn?Aa==="summer"&&et<$e.length?et:-1:Aa==="summer"?-1:M===wi?Qe.std[et]??-1:M===F?Qe.aero[et]??-1:M===ft?Qe.snb[et]??-1:M===dn?bs[et]??-1:M===ci?Es[et]??-1:M===ge?et<wo.length?Bn.length+et:-1:M===ut?Sn.std[et]??-1:M===ve?Sn.aero[et]??-1:M===we?Sn.snb[et]??-1:M===Lt?Fn[et]??-1:M===kt?qi[et]??-1:-1}function Cm(){return Aa==="summer"?$e:Jo}function Pm(M){var Ot,ct,Ct,ee,Nt;if(Aa==="summer")return $e[M]?`Riding ${((Ot=f[0])==null?void 0:Ot.name)||"Lift"}`:"";const et=Jo[M];if(!et)return"";if(et.isPedestrian){if(et.state==="RIDE_UP"||et.state==="RIDE_DOWN")return`Riding ${((ct=f[0])==null?void 0:ct.name)||"Chairlift"}`;if(et.state==="WALK_OUT")return"Walking to High West";if(et.state==="VIEWING")return"Enjoying High West view";if(et.state==="TOWER_WALK_IN")return"Approaching Radio Tower";if(et.state==="CLIMB_UP"||et.state==="CLIMB_DOWN")return"Climbing Radio Tower";if(et.state==="TOWER_WATCH")return"Watching horizon from tower";if(et.state==="ELECTROCUTED")return"Electrocuted on tower!";if(et.state==="TOWER_FALL")return"Falling from Radio Tower";if(et.state==="TOWER_LYING"||et.state==="TOWER_GETUP")return"Recovering on snow";if(et.state==="WALK_BACK")return"Walking back to Chairlift";if(et.state==="QUEUE_DOWN"||et.state==="QUEUE_UP"||et.state==="VALLEY_WAIT")return"Waiting for Chairlift";if(et.state==="SLEIGH_WALK_UP")return"Carrying sleigh to summit";if(et.state==="SLEIGH_MOUNT")return et.isTempSleigher?"temp_slaigher mounting":"Getting on sleigh";if(et.state==="SLEIGH_RIDE_DOWN"||et.state==="SLEIGH_SHARP_TURN"){const Pt=Math.round((et.sleighSpeed||0)*36);return et.isTempSleigher?`temp_slaigher (${Pt} km/h)`:et.isCenterExpSleigher?`Center sleigh experiment (${Pt} km/h)`:`Sledding down slope (${Pt} km/h)`}return et.state==="SLEIGH_ANNIHILATED"?"Annihilated at 180+ km/h!":et.state==="SLEIGH_VANISHED"?et.isTempSleigher?"temp_slaigher vanished in snow dust":"Vanished in snow dust":et.state==="SLEIGH_IDLE"?"Idle sleigher":et.state==="SLEIGH_STOP"?et.isTempSleigher?"temp_slaigher tumbling":"Stopping near forest":"Walking"}return et.state==="ANNIHILATED"?"Annihilated by 180+ km/h sleigh!":et.state==="RIDING"?`Riding ${((Ct=f[et.liftId])==null?void 0:Ct.name)||"Lift"}`:et.state==="EXIT_GUIDE"?`Exiting ${((ee=f[et.liftId])==null?void 0:ee.name)||"Lift"}`:et.state==="QUEUE_MID"?"Waiting at 12-та станція":et.state==="QUEUE"?`Queuing at ${((Nt=f[et.liftId])==null?void 0:Nt.name)||"Lift"}`:et.state==="FALLING"?et.fallPhase==="SQUAT_LYING"||et.fallPhase==="RIGHTING"?"Getting up":"Fallen":et.state==="BRAKING"?"Braking":et.state==="RESTING"?"Resting":et.isSnowboarder?"Snowboarding":"Skiing"}return{group:$i,updateSkiers:bm,skiers:Bn,pedestrians:wo,summerRiders:$e,getActivePeople:Cm,setSeason:Sm,setNightGlow:ym,pickableMeshes:Tm,resolveSkierId:Am,getSkierStatus:Pm,summonSleigherAt:Hf,defocusTempSleigher:Wf}}function Rp(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new eh(e);return o.colorSpace=Ps,o}function cw(i,t,e=!1){const n=new rs,s=Rp(.24),o=new rs,a=[],r=new w0({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let L=0;L<l;L++){const b=L/l*Math.PI*2+L%3*.19,S=165+L%5*45,U=new Dx(r),Y=90+L%4*35;U.scale.set(Y*1.8,Y*.55,1);const Z=Math.cos(b)*S,Q=Math.sin(b)*S,nt=6+L%4*3.5;U.position.set(Z,nt,Q),o.add(U),a.push({sp:U,x0:Z,z0:Q,phase:L*.7,speed:.14+L%3*.04})}n.add(o);const c=e?900:2200,u=new Float32Array(c*3),f=new Float32Array(c),g=new Float32Array(c),x=i*1.15,_=t*1.15;for(let L=0;L<c;L++)u[L*3+0]=(Math.random()-.5)*x,u[L*3+1]=2+Math.random()*88,u[L*3+2]=(Math.random()-.5)*_,f[L]=1.8+Math.random()*1.6,g[L]=Math.random()*Math.PI*2;const v=new li;v.setAttribute("position",new Ye(u,3)),v.setAttribute("aVel",new Ye(f,1)),v.setAttribute("aPhase",new Ye(g,1));const d={value:0},m={value:new y(x,90,_)},A=new b0({map:Rp(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});A.customProgramCacheKey=()=>"winter_snow_gpu_v1",A.onBeforeCompile=L=>{L.uniforms.uTime=d,L.uniforms.uSnowSpan=m,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const C=new E0(v,A);C.frustumCulled=!1,n.add(C);let w=0;function P(L){w+=L;for(const b of a)b.sp.position.x=b.x0+Math.sin(w*b.speed+b.phase)*14,b.sp.position.z=b.z0+Math.cos(w*b.speed*.8+b.phase)*10;d.value=w}function R(L,b,S){L&&r.color.copy(L),typeof S=="number"&&(r.opacity=S),b&&A.color.copy(b)}function z(L){const b=Math.max(0,Math.min(1,L));A.opacity=.78*b,C.visible=b>.005}return{group:n,updateAtmosphere:P,setTimeColors:R,setSnowOpacity:z}}const hw=`
  attribute vec2 aUvW;
  attribute float aBirth;
  attribute float aAlpha;
  attribute float aMode;
  attribute float aSlip;

  varying vec2 vUvW;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying float vViewDist;

  void main() {
    vUvW = aUvW;
    vBirth = aBirth;
    vAlpha = aAlpha;
    vMode = aMode;
    vSlip = aSlip;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,uw=`
  uniform float uTime;
  uniform float uLife;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUvW;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying float vViewDist;

  void main() {
    float age = uTime - vBirth;
    if (age < -0.01 || age > uLife || vAlpha <= 0.001) {
      discard;
    }

    float fade = 1.0 - smoothstep(0.8, uLife, max(age, 0.0));
    float s = clamp(vSlip, 0.0, 1.0);
    float u = vUvW.x / max(vUvW.y, 1e-4);

    // Ski mode (vMode < 0.5): crisp twin grooves when straight -> widened skidded swath when canted
    float skiSep = mix(0.26, 0.17, s);
    float skiSigma = mix(0.105, 0.25, s);
    float dL = (u - (0.5 - skiSep)) / skiSigma;
    float dR = (u - (0.5 + skiSep)) / skiSigma;
    float skiEdges = max(exp(-dL * dL), exp(-dR * dR));
    float dSwath = (u - 0.5) / mix(0.18, 0.38, s);
    float skiSwath = exp(-dSwath * dSwath) * smoothstep(0.12, 0.68, s) * 0.78;
    float skiTracks = max(skiEdges, skiSwath);

    // Snowboard mode (vMode >= 0.5): single crisp carve straight -> wide canted/skidded swath
    float snbSigma = mix(0.22, 0.39, s);
    float dSingle = (u - 0.50) / snbSigma;
    float snbTrack = exp(-dSingle * dSingle);
    float tracks = mix(skiTracks, snbTrack, step(0.5, vMode));

    float alpha = tracks * fade * vAlpha;
    if (alpha < 0.01) {
      discard;
    }

    // Cool blue-grey shadow in compacted snow grooves
    vec3 grooveColor = mix(vec3(0.83, 0.89, 0.96), vec3(0.45, 0.60, 0.78), tracks) * uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 color = mix(grooveColor, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, alpha * (1.0 - 0.85 * fogFactor));
  }
`;function fw(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),a=new Float32Array(n*2),r=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n);r.fill(-1e3);const f=new Uint16Array(s);for(let Z=0;Z<e;Z++){const Q=Z*4,nt=Z*6;f[nt]=Q,f[nt+1]=Q+1,f[nt+2]=Q+2,f[nt+3]=Q,f[nt+4]=Q+2,f[nt+5]=Q+3}const g=new li,x=new Ye(o,3);x.setUsage(po);const _=new Ye(a,2);_.setUsage(po);const v=new Ye(r,1);v.setUsage(po);const d=new Ye(l,1);d.setUsage(po);const m=new Ye(c,1);m.setUsage(po);const A=new Ye(u,1);A.setUsage(po),g.setAttribute("position",x),g.setAttribute("aUvW",_),g.setAttribute("aBirth",v),g.setAttribute("aAlpha",d),g.setAttribute("aMode",m),g.setAttribute("aSlip",A),g.setIndex(new Ye(f,1)),g.boundingSphere=new Wo(new y(0,30,0),340);const C=new ps({vertexShader:hw,fragmentShader:uw,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!1,blending:Zp,blendEquation:ha,blendSrc:$c,blendDst:kl,blendEquationAlpha:ha,blendSrcAlpha:jp,blendDstAlpha:kl,depthTest:!0,depthWrite:!1,side:io,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),w=new nn(g,C);w.name="CarvedSkiTrails",w.frustumCulled=!1,w.renderOrder=-1;let P=0,R=-1,z=0;const L=[x,_,v,d,m,A];function b(Z,Q,nt,j){return t?t(Z,Q)+.014+j:nt+.014}function S(Z,Q,nt,j,lt,X,N,B,G,ot,st,K,W=!1,rt=0,_t=0,dt=null,bt=null,ht=null,tt=null,te=null){const V=j-Z,E=X-nt,Mt=Math.hypot(V,E);if(Mt<.02||Mt>3.5)return!1;const yt=1/Mt,Et=V*yt,Ft=E*yt,qt=-Ft,Gt=Et;let I=qt,T=Gt;if(te!==null&&Number.isFinite(te)){const on=Math.sin(te),gn=Math.cos(te);on*Et+gn*Ft>.85&&(I=-gn,T=on)}const H=B*.5,O=j-I*H,at=X-T*H,D=j+I*H,it=X+T*H,mt=t?t(j,X):lt,pt=t?Math.max(0,lt-mt-.016):0,Ht=b(O,at,lt,pt),wt=b(D,it,lt,pt);let oe=!!(dt&&bt),Me=0,Re=0,ce=0,ie=0,fe=0,Ee=0;if(oe){Me=dt.x,Re=dt.y,ce=dt.z,ie=bt.x,fe=bt.y,Ee=bt.z;const on=(O-Me)*Et+(at-ce)*Ft,gn=(D-ie)*Et+(it-Ee)*Ft;(on<=.005||gn<=.005)&&(oe=!1)}if(!oe){const on=N*.5;Me=Z-qt*on,ce=nt-Gt*on,ie=Z+qt*on,Ee=nt+Gt*on;const gn=t?t(Z,nt):Q,We=t?Math.max(0,Q-gn-.016):0;Re=b(Me,ce,Q,We),fe=b(ie,Ee,Q,We)}const q=P*4,Yt=q*3,vt=q*2;o[Yt]=Me,o[Yt+1]=Re,o[Yt+2]=ce,o[Yt+3]=ie,o[Yt+4]=fe,o[Yt+5]=Ee,o[Yt+6]=D,o[Yt+7]=wt,o[Yt+8]=it,o[Yt+9]=O,o[Yt+10]=Ht,o[Yt+11]=at;const Xt=Math.max(.01,Math.hypot(ie-Me,Ee-ce)),ae=Math.max(.01,B);a[vt]=0,a[vt+1]=Xt,a[vt+2]=Xt,a[vt+3]=Xt,a[vt+4]=ae,a[vt+5]=ae,a[vt+6]=0,a[vt+7]=ae,r[q]=st,r[q+1]=st,r[q+2]=K,r[q+3]=K;const Jt=oe?G:0;l[q]=Jt,l[q+1]=Jt,l[q+2]=ot,l[q+3]=ot;const Ie=W?1:0;return c[q]=Ie,c[q+1]=Ie,c[q+2]=Ie,c[q+3]=Ie,u[q]=rt,u[q+1]=rt,u[q+2]=_t,u[q+3]=_t,ht&&ht.set(O,Ht,at),tt&&tt.set(D,wt,it),z===0&&(R=P),z=Math.min(e,z+1),P=(P+1)%e,!0}function U(Z){if(C.uniforms.uTime.value=Z,z>0){const Q=z>=e,nt=Q?0:R,j=Q?e:Math.min(z,e-R),lt=Q?0:z-j;for(let X=0;X<L.length;X++){const N=L[X],B=4*N.itemSize;N.clearUpdateRanges(),N.addUpdateRange(nt*B,j*B),lt>0&&N.addUpdateRange(0,lt*B),N.needsUpdate=!0}z=0,R=-1}}function Y(Z,Q){Z&&C.uniforms.uFogColor.value.copy(Z),Q&&C.uniforms.uTint.value.copy(Q)}return{mesh:w,addTrailSegment:S,update:U,setTimeColors:Y}}const dw=`
  attribute vec3 aVel;
  attribute float aBirth;
  attribute float aLife;
  attribute float aSize;
  attribute float aAlpha;

  uniform float uTime;
  uniform float uViewportH;
  uniform float uFadeStart;
  uniform float uMaxDist;

  varying float vLifeT;
  varying float vAlpha;
  varying float vViewDist;

  void main() {
    float age = uTime - aBirth;
    if (age < 0.0 || age > aLife || aAlpha <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vLifeT = 1.0;
      vAlpha = 0.0;
      vViewDist = 1000.0;
      return;
    }

    float t = clamp(age / max(aLife, 0.01), 0.0, 1.0);
    // Air-dragged wake strictly along rear-face normal so terrain clips lower half
    float dragAge = age / (1.0 + 1.8 * age);
    vec3 worldPos = position + aVel * dragAge;
    vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
    float dist = -mvPos.z;
    vViewDist = dist;

    float distFade = 1.0 - smoothstep(uFadeStart, uMaxDist, dist);
    if (dist <= 0.4 || distFade <= 0.01) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vLifeT = 1.0;
      vAlpha = 0.0;
      return;
    }

    vLifeT = t;
    vAlpha = aAlpha * distFade;
    gl_Position = projectionMatrix * mvPos;
    // Perspective screen-space point size scaled by drawing-buffer height
    float growT = pow(t, 0.68);
    float sizeScale = mix(0.50, 12.5, growT);
    float maxPx = clamp(uViewportH * 0.16, 48.0, 140.0);
    gl_PointSize = clamp((aSize * sizeScale * uViewportH) / max(dist, 1.5), 1.6, maxPx);
  }
`,pw=`
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying float vLifeT;
  varying float vAlpha;
  varying float vViewDist;

  void main() {
    if (vAlpha <= 0.002) discard;
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r = length(c);
    if (r > 1.0) discard;

    float edgeInner = mix(0.45, 0.04, pow(vLifeT, 0.65));
    float soft = smoothstep(1.0, edgeInner, r);
    float env = smoothstep(0.0, 0.05, vLifeT) * pow(1.0 - vLifeT, 2.75);
    float alpha = soft * env * vAlpha;
    if (alpha < 0.008) discard;

    // Stylized two-tone snow powder shading: bright sunlit top, cool glacial-blue underside/rim
    float topLight = clamp(0.56 - c.y * 0.52 - r * 0.16, 0.0, 1.0);
    vec3 highlightCol = vec3(1.0, 1.0, 1.0);
    vec3 shadowCol = vec3(0.68, 0.82, 0.95);
    vec3 dustCol = mix(shadowCol, highlightCol, smoothstep(0.15, 0.76, topLight));
    dustCol = mix(dustCol, vec3(0.84, 0.92, 0.98), pow(vLifeT, 0.7) * 0.55);
    dustCol *= uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(dustCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, alpha * (1.0 - 0.85 * fogFactor));
  }
`;function mw(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),r=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);a.fill(-1e3),r.fill(.5);const u=new li,f=(U,Y)=>{const Z=new Ye(U,Y);return Z.setUsage(po),Z},g=f(s,3),x=f(o,3),_=f(a,1),v=f(r,1),d=f(l,1),m=f(c,1);u.setAttribute("position",g),u.setAttribute("aVel",x),u.setAttribute("aBirth",_),u.setAttribute("aLife",v),u.setAttribute("aSize",d),u.setAttribute("aAlpha",m),u.boundingSphere=new Wo(new y(0,35,0),340);const A=new ps({vertexShader:dw,fragmentShader:pw,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1}),C=new E0(u,A);C.name="SnowSprayParticles",C.frustumCulled=!1,C.renderOrder=3;let w=0,P=-1,R=0;const z=[g,x,_,v,d,m];function L(U,Y,Z,Q,nt,j,lt,X,N,B){const G=w,ot=G*3;s[ot]=U,s[ot+1]=Y,s[ot+2]=Z,o[ot]=Q,o[ot+1]=nt,o[ot+2]=j,a[G]=B,r[G]=X,l[G]=lt,c[G]=N,R===0&&(P=w),R=Math.min(t,R+1),w=(w+1)%t}function b(U,Y){if(A.uniforms.uTime.value=U,Y>0&&(A.uniforms.uViewportH.value=Y),R>0){const Z=R>=t,Q=Z?0:P,nt=Z?t:Math.min(R,t-P),j=Z?0:R-nt;for(let lt=0;lt<z.length;lt++){const X=z[lt],N=X.itemSize;X.clearUpdateRanges(),X.addUpdateRange(Q*N,nt*N),j>0&&X.addUpdateRange(0,j*N),X.needsUpdate=!0}R=0,P=-1}}function S(U,Y){U&&A.uniforms.uFogColor.value.copy(U),Y&&A.uniforms.uTint.value.copy(Y)}return{points:C,emit:L,update:b,setTimeColors:S,maxDist:e}}function sr(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let a=0,r=0;for(const c of i){const u=c.attributes.position.count;if(n.set(c.attributes.position.array,a*3),s.set(c.attributes.normal.array,a*3),c.index){const f=c.index.array;for(let g=0;g<f.length;g++)o[r+g]=f[g]+a;r+=f.length}else{for(let f=0;f<u;f++)o[r+f]=a+f;r+=u}a+=u}const l=new li;return l.setAttribute("position",new Ye(n,3)),l.setAttribute("normal",new Ye(s,3)),l.setIndex(new Ye(o,1)),l}function fu(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Uint32Array(e);let r=0,l=0;for(const u of i){const f=u.attributes.position.count;if(n.set(u.attributes.position.array,r*3),s.set(u.attributes.normal.array,r*3),o.set(u.attributes.color.array,r*3),u.index){const g=u.index.array;for(let x=0;x<g.length;x++)a[l+x]=g[x]+r;l+=g.length}else{for(let g=0;g<f;g++)a[l+g]=r+g;l+=f}r+=f}const c=new li;return c.setAttribute("position",new Ye(n,3)),c.setAttribute("normal",new Ye(s,3)),c.setAttribute("color",new Ye(o,3)),c.setIndex(new Ye(a,1)),c}function gw(i,t,e,n,s,o){const a=new He(t,e,n);a.applyMatrix4(o);const r=a.attributes.position.count,l=new Float32Array(r*3);for(let c=0;c<r;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;a.setAttribute("color",new Ye(l,3)),i.push(a)}function Yl(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;return i.setAttribute("color",new Ye(n,3)),i}function or(i,t,e,n,s,o=null){const a=new He(t,e,n);a.applyMatrix4(s),o&&Yl(a,o),i.push(a)}function xw(i,t,e,n,s,o,a=null){const r=t*.5,l=e*.5,c=s+n,u=new Float32Array([-r,s,l,-r,c,0,-r,s,-l,r,s,-l,r,c,0,r,s,l]),f=new li;f.setAttribute("position",new Ye(u,3)),f.computeVertexNormals(),f.applyMatrix4(o),a&&Yl(f,a),i.push(f)}function _w(i,t,e,n,s,o,a,r=null){const l=[[0,e,s],[t,e,o],[t,0,s],[t,-e,o],[0,-e,s],[-t,-e,o],[-t,0,s],[-t,e,o]],c=[];for(let f=0;f<8;f++){const[g,x,_]=l[f],[v,d,m]=l[(f+1)%8];c.push(g,n,x,v,n,d,v,m,d,g,n,x,v,m,d,g,_,x)}const u=new li;u.setAttribute("position",new hi(c,3)),u.computeVertexNormals(),u.applyMatrix4(a),r&&Yl(u,r),i.push(u)}function Lp(i,t,e,n,s,o,a,r,l=null){const c=n+o,u=c+a,f=n,g=n+a,x=n+s,_=x+a,v=[[0,e,f,g],[t,e,x,_],[t,0,f,g],[t,-e,x,_],[0,-e,f,g],[-t,-e,x,_],[-t,0,f,g],[-t,e,x,_]],d=[];for(let A=0;A<8;A++){const[C,w,P,R]=v[A],[z,L,b,S]=v[(A+1)%8];d.push(0,u,0,C,R,w,z,S,L),d.push(0,c,0,z,b,L,C,P,w),d.push(C,P,w,z,b,L,z,S,L,C,P,w,z,S,L,C,R,w)}const m=new li;m.setAttribute("position",new hi(d,3)),m.computeVertexNormals(),m.applyMatrix4(r),l&&Yl(m,l),i.push(m)}function ar(i,t,e,n,s,o=5,a=null){const r=new y().subVectors(e,t),l=r.length();if(l<1e-4)return;const c=new Pi(s,n,l,o),u=new y().addVectors(t,e).multiplyScalar(.5),f=new Vi().setFromUnitVectors(new y(0,1,0),r.normalize());c.applyMatrix4(new Ln().compose(u,f,new y(1,1,1))),a&&Yl(c,a),i.push(c)}const vw=`
  attribute vec3 aOrigin;
  attribute float aPhase;
  attribute float aSeed;

  uniform float uTime;

  varying vec2 vUv;
  varying float vLife;
  varying float vSeed;
  varying float vViewDist;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    float life = fract(aPhase + uTime * 0.14);
    vLife = life;

    vec3 center = aOrigin + vec3(
      life * 0.42 + sin(life * 5.2 + aSeed * 6.2831) * 0.08 * life,
      life * 1.18,
      -life * 0.22 + cos(life * 4.4 + aSeed * 6.2831) * 0.06 * life
    );

    vec4 mvCenter = modelViewMatrix * vec4(center, 1.0);
    float size = mix(0.085, 0.34, life);
    mvCenter.xy += position.xy * size;
    vViewDist = -mvCenter.z;
    gl_Position = projectionMatrix * mvCenter;
  }
`,Mw=`
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vLife;
  varying float vSeed;
  varying float vViewDist;

  void main() {
    vec2 p = vUv - vec2(0.5);
    float r = length(p) * 2.0;
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float wispMod = 0.86 + 0.14 * sin(ang * 3.0 + vSeed * 6.2831 + vLife * 4.0);
    float radial = smoothstep(1.0, 0.15, r / wispMod);
    float env = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.28, 1.0, vLife));
    float alpha = radial * env * 0.32;
    if (alpha < 0.008) discard;

    vec3 smokeCol = mix(vec3(0.93, 0.95, 0.97), vec3(0.73, 0.77, 0.83), vLife);
    smokeCol *= uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(smokeCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, alpha * (1.0 - 0.85 * fogFactor));
  }
`;function yw(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new Xl(1,1),s=new Zx;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),a=new Float32Array(e),r=new Float32Array(e);let l=0;for(let f=0;f<i.length;f++){const g=i[f];for(let x=0;x<t;x++)o[l*3]=g.x,o[l*3+1]=g.y,o[l*3+2]=g.z,a[l]=(x/t+f*.173%1)%1,r[l]=(f*19+x*37)%97/97,l++}s.setAttribute("aOrigin",new fs(o,3)),s.setAttribute("aPhase",new fs(a,1)),s.setAttribute("aSeed",new fs(r,1)),s.boundingSphere=new Wo(new y(0,35,0),340);const c=new ps({vertexShader:vw,fragmentShader:Mw,uniforms:{uTime:{value:0},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1}),u=new nn(s,c);return u.name="HutChimneySmoke",u.frustumCulled=!1,u.renderOrder=3,{mesh:u,mat:c}}function ww(i,t,e,n=null,s={}){const o=!!(s!=null&&s.enableExpHutBreak),a=new rs;a.name="TrostianLandmarks";const r=[],l=[],c=[],u=[],f=[],g=[],x=[],_=[],v=[],d=new Vi,m=new y(1,1,1),A=new Ln;new y;const C=new Os,w=["#563d2b","#4d3727","#5f4430","#483426"].map(V=>new Ut(V)),P=new Ut("#3d3834"),R=new Ut("#2e2118"),z=new Ut,L=new Ut,b=i.huts||[],S=V=>{let E=0;for(let Mt=0;Mt<V.length;Mt++)E+=V[Mt].attributes.position.count;return E};for(let V=0;V<b.length;V++){const E=o?S(r):0,Mt=o?S(l):0,yt=o?S(c):0,Et=o?S(u):0;try{const Ft=b[V],[qt,,Gt]=Ft.pos,I=e(qt,Gt),T=Ft.length_u,H=Ft.width_u,O=Ft.height_u,at=Ft.yaw||0;z.copy(w[V%w.length]),L.copy(z).multiplyScalar(.86);const D=new Ln().compose(new y(qt,I,Gt),d.setFromAxisAngle(new y(0,1,0),at),m),it=(vt,Xt,ae,Jt,Ie,on,gn,We=0,ke=0,Se=0,In=null)=>{C.set(We,ke,Se,"YXZ"),A.compose(new y(Xt,ae,Jt),new Vi().setFromEuler(C),m),A.premultiply(D),or(vt,Ie,on,gn,A,In)};if(Ft.roof_style==="inverted"){it(r,0,-.24,0,T*1.02,.58,H*1.02,0,0,0,P),it(r,0,O*.5+.03,0,T*.96,O,H*.96,0,0,0,z);const vt=T*.48,Xt=H*.48,ae=1.18,Jt=vt*ae,Ie=Xt*ae,on=O+.02,gn=.32,We=.09,ke=1/ae,Se=on+(1-ke)*We,In=Se+ke*gn;_w(r,vt,Xt,O+.02,Se,In,D,z),Lp(r,Jt,Ie,on-.01,gn,We,.045,D,L),Lp(c,Jt*1.03,Ie*1.03,on+.032,gn,We,.058,D);const Wn=.46,fn=.36,Bi=H*.72,ni=T*.48+Wn*.5-.03,Dn=-H*.08,ii=.26,Mi=(Wn+.12)/Math.cos(ii),bi=fn+.05;it(r,ni,-.22,Dn,Wn*1.04,.56,Bi*1.04,0,0,0,P),it(r,ni,fn*.5+.03,Dn,Wn,fn,Bi,0,0,0,z),it(r,ni+.02,bi,Dn,Mi,.036,Bi*1.12,0,0,-ii,L),it(c,ni+.02,bi+.036,Dn,Mi*1.04,.05,Bi*1.14,0,0,-ii);const Oi=O*.68+.03;for(const wi of[-T*.31,-T*.15])it(u,wi,Oi,H*.485,.17,.14,.02);for(const wi of[T*.11,T*.24,T*.37])it(u,wi,Oi,H*.485,.11,.11,.02);for(const wi of[-T*.28,0,T*.28])it(u,wi,Oi,-H*.485,.15,.13,.02);it(r,-T*.25,O*.26+.03,H*.485,.38,O*.46,.03,0,0,0,R),it(r,ni,fn*.38+.03,Dn+Bi*.505,.14,fn*.68,.025,0,0,0,R);const es=T*.24,Ui=-H*.2,Ei=Math.abs(es)/Jt,yn=Math.abs(Ui)/Ie,ci=on+(1-Math.max(Ei,yn))*We+Math.min(Ei,yn)*gn+.16;it(l,es,ci,Ui,.065,.28,.065),Ft.has_smoke!==!1&&v.push(new y(es,ci+.16,Ui).applyMatrix4(D));continue}it(r,0,-.22,0,T*1.02,.56,H*1.02,0,0,0,P),it(r,0,O*.5+.03,0,T*.96,O,H*.96,0,0,0,z);const mt=.5,pt=H*.62,Ht=Math.sin(mt)*pt*.5,wt=Math.cos(mt)*pt*.5,oe=O+.02+Ht;xw(r,T*.96,H*.96,Ht*1.9,O+.02,D,z),it(r,0,oe,-wt,T*1.12,.04,pt,-mt,0,0,L),it(r,0,oe,wt,T*1.12,.04,pt,mt,0,0,L),it(c,0,oe+.038,-wt,T*1.14,.055,pt*1.04,-mt,0,0),it(c,0,oe+.038,wt,T*1.14,.055,pt*1.04,mt,0,0),it(c,0,O+.05+Ht*2,0,T*1.14,.055,.1);const Me=Math.min(.18,T*.22),Re=Math.min(.16,O*.34),ce=O*.55+.03,ie=T>1.1?2:1;for(let vt=0;vt<ie;vt++){const Xt=ie===1?T*.18:vt===0?-T*.24:T*.24;it(u,Xt,ce,H*.485,Me,Re,.02),it(u,Xt,ce,-H*.485,Me,Re,.02)}const fe=ie===2?0:-T*.18;it(r,fe,O*.34+.03,H*.485,Math.min(.16,T*.18),O*.58,.025,0,0,0,R);const Ee=T*.22,q=oe+Ht+.1,Yt=-H*.14;it(l,Ee,q,Yt,.065,.28,.065),Ft.has_smoke!==!1&&v.push(new y(Ee,q+.16,Yt).applyMatrix4(D))}finally{o&&(f[V]={wood:[E,S(r)],dark:[Mt,S(l)],snow:[yt,S(c)],win:[Et,S(u)]})}}const U=i.mid_station;if(U!=null&&U.platform_pos||U!=null&&U.board_pos){const[V,,E]=U.platform_pos||U.board_pos,Mt=U.platform_width_u||1,yt=U.platform_depth_u||.72,Et=.48,Ft=U.platform_yaw??.29,qt=e(V,E)+.14,Gt=new He(Mt,Et,yt),I=Jy(n),T=new nn(Gt,I);T.name="MidStationPlatform",T.position.set(V,qt-Et*.5,E),T.rotation.y=Ft,T.castShadow=!0,T.receiveShadow=!0,a.add(T)}if(i.radio_tower){const V=i.radio_tower,[E,,Mt]=V.pos,yt=e(E,Mt),Et=V.height_u||5,Ft=V.base_half_u||.34,qt=.09,Gt=6,I=(D,it,mt)=>{const pt=ue.lerp(Ft,qt,D);return new y(E+it*pt,yt+D*Et,Mt+mt*pt)},T=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[D,it]of T){const mt=new y(E+D*(Ft+.03),yt-.35,Mt+it*(Ft+.03)),pt=I(1,D,it);ar(g,mt,pt,.032,.02,5)}for(let D=0;D<Gt;D++){const it=D/Gt,mt=(D+1)/Gt;for(let pt=0;pt<4;pt++){const[Ht,wt]=T[pt],[oe,Me]=T[(pt+1)%4],Re=I(it,Ht,wt),ce=I(it,oe,Me),ie=I(mt,Ht,wt),fe=I(mt,oe,Me);ar(g,ie,fe,.016,.016,4),ar(g,Re,fe,.012,.012,4),ar(g,ce,ie,.012,.012,4)}}for(const D of[.78,.94]){const it=yt+Et*D,mt=ue.lerp(Ft,qt,D)*2.55;A.makeTranslation(E,it,Mt),or(g,mt,.03,mt,A);const pt=D>.9?4:3;for(let Ht=0;Ht<pt;Ht++){const wt=Ht/pt*Math.PI*2+D,oe=mt*.52;A.compose(new y(E+Math.cos(wt)*oe,it+.14,Mt+Math.sin(wt)*oe),d.setFromAxisAngle(new y(0,1,0),-wt),m),or(x,.04,.24,.08,A)}}ar(g,new y(E,yt+Et,Mt),new y(E,yt+Et+.68,Mt),.018,.008,5),A.makeTranslation(E+.56,yt+.12,Mt+.36),or(g,.38,.34,.32,A);const H=new ql(.036,8,6),O=new Jn({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),at=new nn(H,O);at.position.set(E,yt+Et+.69,Mt),a.add(at),a.userData.beaconMat=O}if(i.bridge){const V=i.bridge,E=new y(...V.p0),Mt=new y(...V.p1),yt=new y().subVectors(Mt,E),Et=Math.hypot(yt.x,yt.z),Ft=new y(yt.x/Et,0,yt.z/Et),qt=new y(-Ft.z,0,Ft.x),Gt=Math.atan2(Ft.x,Ft.z),I=V.width_u||.3,T=I*.5,H=Math.max(E.y,Mt.y),O=new y((E.x+Mt.x)*.5,H,(E.z+Mt.z)*.5),at=new Vi().setFromAxisAngle(new y(0,1,0),Gt),D=new Ut("#5c4330");A.compose(new y(O.x,H,O.z),at,m),or(r,I,.055,Et,A,D),A.compose(new y(O.x,H+.042,O.z),at,m),or(c,I*.88,.032,Et,A);const it=(pt,Ht=0,wt=0)=>new y(ue.lerp(E.x,Mt.x,pt)+qt.x*Ht,H+wt,ue.lerp(E.z,Mt.z,pt)+qt.z*Ht),mt=.14;for(const pt of[-1,1]){const Ht=pt*(T-.014);for(let wt=0;wt<5;wt++){const oe=.06+wt/4*.88;ar(r,it(oe,Ht,-.02),it(oe,Ht,mt),.013,.013,4,D)}ar(r,it(.06,Ht,mt),it(.94,Ht,mt),.012,.012,4,D)}}const Y=[],Z=[],Q=[],nt=new Ut,j=i.cars||[];for(let V=0;V<j.length;V++){const E=j[V],Mt=V===1||V===2,[yt,,Et]=E.pos,Ft=E.yaw||0,qt=E.length_u||.45,Gt=E.width_u||.19,I=E.height_u||.18,T=Math.sin(Ft),H=Math.cos(Ft),O=H,at=-T,D=e(yt,Et),it=e(yt+T*.18,Et+H*.18),mt=e(yt-T*.18,Et-H*.18),pt=e(yt+O*.08,Et+at*.08),Ht=e(yt-O*.08,Et-at*.08),wt=Math.atan2(mt-it,.36),oe=Math.atan2(pt-Ht,.16),Me=Math.max(D,.5*(it+mt),.5*(Ht+pt));C.set(wt,Ft,oe,"YXZ");const Re=new Ln().compose(new y(yt,Me,Et),d.setFromEuler(C),m),ce=(Yt,vt,Xt,ae,Jt,Ie,on,gn=!1)=>{A.makeTranslation(vt,Xt,ae),A.premultiply(Re),gn?gw(Yt,Jt,Ie,on,nt,A):or(Yt,Jt,Ie,on,A)},ie=Mt?Y:_,fe=Mt?Z:l,Ee=Mt?Q:u;nt.set(E.color||"#4a5d42"),ce(ie,0,I*.42,0,Gt,I*.48,qt,!0),ce(ie,0,I*.8,-qt*.07,Gt*.88,I*.38,qt*.54,!0),ce(fe,0,I*.78,-qt*.07,Gt*.9,I*.24,qt*.5);const q=I*.36;for(const Yt of[-1,1])for(const vt of[-1,1])ce(fe,Yt*(Gt*.46),q*.44,vt*(qt*.31),Gt*.14,q,q*1.15);ce(c,0,I*1.005,-qt*.07,Gt*.82,.018,qt*.48);for(const Yt of[-1,1])ce(Ee,Yt*(Gt*.32),I*.44,qt*.505,Gt*.18,I*.14,.015)}let lt=null;if(r.length>0){const V=new Jn({color:16777215,vertexColors:!0,roughness:.86,metalness:.02});lt=new nn(fu(r),V),lt.castShadow=!0,lt.receiveShadow=!0,a.add(lt)}let X=null,N=null;l.length>0&&(X=new Jn({color:2959654,roughness:.88,metalness:.12}),N=new nn(sr(l),X),N.castShadow=!0,N.receiveShadow=!0,a.add(N));let B=null;if(c.length>0){const V=new Jn({color:15857404,roughness:.62,metalness:.02});B=new nn(sr(c),V),B.castShadow=!0,B.receiveShadow=!0,a.add(B)}let G=null,ot=null;if(u.length>0&&(G=new Jn({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3}),ot=new nn(sr(u),G),a.add(ot)),g.length>0){const V=t||new Jn({color:8423826,roughness:.62,metalness:.45}),E=new nn(sr(g),V);E.castShadow=!0,E.receiveShadow=!0,a.add(E)}if(x.length>0){const V=new Jn({color:13357786,roughness:.45,metalness:.2}),E=new nn(sr(x),V);E.castShadow=!0,a.add(E)}let st=null;if(_.length>0){st=new Jn({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const V=new nn(fu(_),st);V.castShadow=!0,V.receiveShadow=!0,a.add(V)}const K=new rs;if(K.name="WinterOnlyCars",Y.length>0&&st){const V=new nn(fu(Y),st);V.castShadow=!0,V.receiveShadow=!0,K.add(V)}if(Z.length>0&&X){const V=new nn(sr(Z),X);V.castShadow=!0,V.receiveShadow=!0,K.add(V)}if(Q.length>0&&G){const V=new nn(sr(Q),G);K.add(V)}a.add(K);let W=null,rt=null;if(v.length>0){const V=yw(v);V.mesh&&(a.add(V.mesh),rt=V.mesh,W=V.mat)}function _t(V){if(W&&(W.uniforms.uTime.value=V),a.userData.beaconMat){const E=.7+1.3*Math.max(0,Math.sin(V*2.8));a.userData.beaconMat.emissiveIntensity=E}}function dt(V){G&&(G.emissiveIntensity=V)}function bt(V,E){W&&(V&&W.uniforms.uFogColor.value.copy(V),E&&W.uniforms.uTint.value.copy(E))}function ht(V){B&&(B.visible=!!V)}function tt(V){const E=V==="summer";rt&&(rt.visible=!E),K.visible=!E}function te(V){if(!o)return;const E=f[V];if(!E)return;const Mt=(yt,Et)=>{if(!yt||!Et||Et[1]<=Et[0])return;const Ft=yt.geometry.attributes.position;Ft.array.fill(0,Et[0]*3,Et[1]*3),Ft.needsUpdate=!0};Mt(lt,E.wood),Mt(N,E.dark),Mt(B,E.snow),Mt(ot,E.win)}return{group:a,updateLandmarks:_t,setNightGlow:dt,setTimeColors:bt,setSnowVisible:ht,setSeason:tt,hideHut:te}}function Sw(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function bw(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Ip(i,t,e){return i+bw(t-i)*e}function Fc(i,t,e,n,s,o){const a=new rs;a.position.set(e,s,n);const r=o?.054:.058,l=new He(.028,r,o?.03:.038);l.translate(0,-r*.5,0);const c=new nn(l,i);c.castShadow=!0,c.receiveShadow=!0,a.add(c);const u=new rs;u.position.set(0,-r,o?0:-.004),a.add(u);const f=o?.048:.05,g=new He(.022,f,.024);g.translate(0,-f*.5,0);const x=new nn(g,t);x.castShadow=!0,x.receiveShadow=!0,u.add(x);const _=new He(.025,.016,.034);_.translate(0,-f-.004,.008);const v=new nn(_,t);return v.castShadow=!0,u.add(v),{hip:a,knee:u,meshes:[c,x,v]}}function Ew(){const i=new rs;i.name="MountainDog";const t=new Jn({color:"#b87c3c",roughness:.78,metalness:.03}),e=new Jn({color:"#4b311d",roughness:.8,metalness:.03}),n=new Jn({color:"#e0c294",roughness:.82,metalness:.02}),s=new Jn({color:"#121114",roughness:.45,metalness:.08}),o=new Jn({color:"#8c1f1f",roughness:.55,metalness:.08}),a=new $o({colorWrite:!1,depthWrite:!1}),r=.108,l=new rs;l.position.set(0,r,0),i.add(l);const c=[],u=V=>(V.castShadow=!0,V.receiveShadow=!0,c.push(V),V),f=new nn(new ql(.24,8,6),a);f.position.set(0,.035,.01),l.add(f),c.push(f);const g=new He(.098,.086,.132),x=u(new nn(g,t));x.position.set(0,.006,.048),l.add(x);const _=new He(.09,.07,.052),v=u(new nn(_,n));v.position.set(0,-.005,.098),l.add(v);const d=new He(.084,.076,.122),m=u(new nn(d,t));m.position.set(0,.008,-.058),l.add(m);const A=new He(.092,.02,.142),C=u(new nn(A,e));C.position.set(0,.044,-.008),l.add(C);const w=new rs;w.position.set(0,.038,.096),l.add(w);const P=new Pi(.034,.046,.068,6);P.rotateX(.42);const R=u(new nn(P,t));R.position.set(0,.022,.015),w.add(R);const z=new Pi(.039,.042,.018,7);z.rotateX(.42);const L=u(new nn(z,o));L.position.set(0,.02,.016),w.add(L);const b=new He(.07,.06,.072),S=u(new nn(b,t));S.position.set(0,.06,.038),w.add(S);const U=new He(.042,.022,.06),Y=u(new nn(U,n));Y.position.set(0,.042,.088),w.add(Y);const Z=new He(.04,.022,.058),Q=u(new nn(Z,e));Q.position.set(0,.056,.088),w.add(Q);const nt=u(new nn(new He(.021,.016,.016),s));nt.position.set(0,.056,.118),w.add(nt);const j=new Ao(.022,.056,3);j.scale(1,1,.45),j.rotateZ(.2),j.rotateX(.14);const lt=u(new nn(j,t));lt.position.set(-.025,.11,.03),w.add(lt);const X=new Ao(.013,.026,3);X.scale(1,1,.45),X.rotateZ(.2),X.rotateX(.14);const N=u(new nn(X,e));N.position.set(-.029,.126,.032),w.add(N);const B=new Ao(.022,.056,3);B.scale(1,1,.45),B.rotateZ(-.2),B.rotateX(.14);const G=u(new nn(B,t));G.position.set(.025,.11,.03),w.add(G);const ot=new Ao(.013,.026,3);ot.scale(1,1,.45),ot.rotateZ(-.2),ot.rotateX(.14);const st=u(new nn(ot,e));st.position.set(.029,.126,.032),w.add(st);const K=new rs;K.position.set(0,.032,-.112),l.add(K);const W=new Ao(.022,.105,5);W.rotateX(-Math.PI*.5+.55),W.translate(0,.025,-.042);const rt=u(new nn(W,t));K.add(rt);const _t=new Ao(.015,.046,5);_t.rotateX(-Math.PI*.5+.72),_t.translate(0,.052,-.088);const dt=u(new nn(_t,e));K.add(dt);const bt=Fc(t,n,-.036,.08,-.012,!0),ht=Fc(t,n,.036,.08,-.012,!0),tt=Fc(t,n,-.033,-.084,-.01,!1),te=Fc(t,n,.033,-.084,-.01,!1);for(const V of[bt,ht,tt,te])l.add(V.hip),c.push(...V.meshes);return{root:i,bodyPivot:l,headPivot:w,tailPivot:K,legs:{fl:bt,fr:ht,bl:tt,br:te},pickableMeshes:c,baseBodyY:r}}function Tw({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:a=null}){var tt,te,V;const l=new Map,c=(E,Mt)=>E+2048<<14^Mt+2048;if(n&&n.length>=3)for(let E=0;E<n.length;E+=3){const Mt=n[E],yt=n[E+1],Et=Math.max(.24,n[E+2]*.56),Ft=Math.floor(Mt/2),qt=Math.floor(yt/2),Gt=c(Ft,qt);let I=l.get(Gt);I||(I=[],l.set(Gt,I)),I.push({x:Mt,z:yt,r:Et})}const u=[];if(e!=null&&e.huts)for(const E of e.huts){if(!E.pos)continue;const Mt=Math.hypot(E.length_u||1,E.width_u||.7)*.5+.28;u.push({x:E.pos[0],z:E.pos[2],r:Mt})}if((tt=e==null?void 0:e.radio_tower)!=null&&tt.pos){const E=e.radio_tower.pos;u.push({x:E[0],z:E[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((te=e==null?void 0:e.mid_station)!=null&&te.board_pos){const E=e.mid_station.board_pos;u.push({x:E[0],z:E[2],r:.65})}if(t)for(const E of t)for(const Mt of E.pylons||[])Mt.pos&&u.push({x:Mt.pos[0],z:Mt.pos[2],r:Mt.is_station?.65:.34});function f(E,Mt,yt=.2){const Et=Math.floor(E/2),Ft=Math.floor(Mt/2);for(let qt=-1;qt<=1;qt++)for(let Gt=-1;Gt<=1;Gt++){const I=l.get(c(Et+qt,Ft+Gt));if(I)for(let T=0;T<I.length;T++){const H=I[T];if(Math.hypot(E-H.x,Mt-H.z)<H.r+yt)return!1}}for(let qt=0;qt<u.length;qt++){const Gt=u[qt];if(Math.hypot(E-Gt.x,Mt-Gt.z)<Gt.r+yt)return!1}return!0}const g=[];for(const E of t||[]){const Mt=E.id===1?!lf.CENTER_1:E.id===8?!lf.CENTER_2:!!E.inactive;if(E.type!=="chair_lift"&&E.type!=="rope_tow"&&!Mt&&E.bot_3&&g.push(new y(E.bot_3[0],E.bot_3[1],E.bot_3[2])),(V=E.mid_station)!=null&&V.board_pos){const yt=E.mid_station.board_pos;g.push(new y(yt[0],yt[1],yt[2]))}}const x=[];for(const E of(i==null?void 0:i.routes)||[]){if(E.from_lift!==1&&E.to_lift!==1)continue;const Mt=E.points||[];for(let yt=0;yt<Mt.length;yt+=2){const Et=Mt[yt];if(Et[1]>=55.5&&Et[0]>=-80.5&&Et[0]<=-60&&Et[2]>=50&&Et[2]<=63){const Ft=yt>0?Mt[yt-1]:Mt[Math.min(Mt.length-1,yt+1)],qt=yt+1<Mt.length?Mt[yt+1]:Et,Gt=qt[0]-Ft[0],I=qt[2]-Ft[2],T=Math.hypot(Gt,I)||1,H=-I/T,O=Gt/T,at=Et[3]??.24,D=Et[4]??at,it=[0];(at>.6||D>.6)&&it.push(-Math.min(at*.55,1.4),Math.min(D*.55,1));for(const mt of it){const pt=Et[0]+H*mt,Ht=Et[2]+O*mt,wt=s(pt,Ht);wt>=55.5&&f(pt,Ht,.25)&&x.push(new y(pt,wt,Ht))}}}}if(x.length===0){const E=s(-69,56.8);x.push(new y(-69,E,56.8))}let _=x[0],v=1/0;for(const E of x){const Mt=(E.x+71.5)*(E.x+71.5)+(E.z-57.5)*(E.z-57.5);Mt<v&&(v=Mt,_=E)}const d=Ew(),m=_.clone();m.y=s(m.x,m.z),d.root.position.copy(m);const A=1.22,C=A*.25,w=A*.5,P=4,R=6,z=7.5;let L="PATROLLING",b=C,S=1.2,U=0,Y=0,Z=0,Q=0,nt=0,j=x[Math.floor(Math.random()*x.length)].clone(),lt=0,X=0,N=null;const B=new y;function G(E,Mt,yt=null){let Et=null,Ft=Mt*Mt;for(let qt=0;qt<E.length;qt++){const Gt=E[qt];if(Gt===yt||Gt.state!=="SKIING"||Gt.isGhost||Gt.isPedestrian)continue;const I=Gt.pos.x-m.x,T=Gt.pos.z-m.z,H=I*I+T*T;H<Ft&&(Ft=H,Et=Gt)}return Et}function ot(){let E=x[Math.floor(Math.random()*x.length)];for(let Mt=0;Mt<6;Mt++){const yt=x[Math.floor(Math.random()*x.length)];if(yt.distanceToSquared(m)>4){E=yt;break}}j.copy(E),X=0}function st(){if(m.y<25.5)return!0;for(let E=0;E<g.length;E++){const Mt=g[E],yt=m.x-Mt.x,Et=m.z-Mt.z;if(yt*yt+Et*Et<z*z)return!0}return!1}function K(E,Mt){let yt=E-m.x,Et=Mt-m.z;const Ft=Math.hypot(yt,Et)||1;let qt=yt/Ft,Gt=Et/Ft,I=0,T=0;const H=(it,mt,pt)=>{const Ht=m.x-it,wt=m.z-mt,oe=Math.hypot(Ht,wt)||.001,Me=pt+.16,Re=Me+.85;if(oe<Re){const ce=Ht/oe,ie=wt/oe,fe=Math.pow((Re-oe)/(Re-Me+.25),1.6)*2.2,Ee=-ie,q=ce,Yt=Ee*qt+q*Gt>=0?1:-1;I+=ce*fe+Ee*Yt*fe*1.15,T+=ie*fe+q*Yt*fe*1.15}},O=Math.floor(m.x/2),at=Math.floor(m.z/2);for(let it=-1;it<=1;it++)for(let mt=-1;mt<=1;mt++){const pt=l.get(c(O+it,at+mt));if(pt)for(let Ht=0;Ht<pt.length;Ht++)H(pt[Ht].x,pt[Ht].z,pt[Ht].r)}for(let it=0;it<u.length;it++)H(u[it].x,u[it].z,u[it].r);qt+=I,Gt+=T;const D=Math.hypot(qt,Gt)||1;return[qt/D,Gt/D]}function W(){const E=(Et,Ft,qt)=>{const Gt=m.x-Et,I=m.z-Ft,T=Math.hypot(Gt,I),H=qt+.12;if(T<H){const O=T>1e-4?Gt/T:1,at=T>1e-4?I/T:0;m.x=Et+O*H,m.z=Ft+at*H}},Mt=Math.floor(m.x/2),yt=Math.floor(m.z/2);for(let Et=-1;Et<=1;Et++)for(let Ft=-1;Ft<=1;Ft++){const qt=l.get(c(Mt+Et,yt+Ft));if(qt)for(let Gt=0;Gt<qt.length;Gt++)E(qt[Gt].x,qt[Gt].z,qt[Gt].r)}for(let Et=0;Et<u.length;Et++)E(u[Et].x,u[Et].z,u[Et].r)}function rt(E,Mt,yt){if(!a||!yt)return;const Et=m.x-yt.x,Ft=m.y-yt.y,qt=m.z-yt.z,Gt=a.maxDist;if(Et*Et+Ft*Ft+qt*qt>Gt*Gt)return;const I=.72+.72*Math.max(0,Math.sin(Y)),T=Math.min(1.45,b/A*1.25*I);nt+=E*(42+110*T),nt>14&&(nt=14);const H=Math.floor(nt);if(H<=0)return;nt-=H;const O=Math.sin(S),at=Math.cos(S),D=at,it=-O,mt=Math.cos(U),pt=Math.sin(U),Ht=-mt*O,wt=pt,oe=-mt*at;for(let Me=0;Me<H;Me++){const Re=(Me+.5)/H,ce=b*E*Re,ie=Mt-E*Re,fe=.065+(Math.random()-.5)*.03,q=((Me&1)===0?-.045:.045)+(Math.random()-.5)*.045,Yt=m.x+O*fe+Ht*ce+D*q,vt=m.z+at*fe+oe*ce+it*q,Xt=s(Yt,vt)+.012+Math.random()*.016,ae=.24+Math.random()*.22+.24*T,Jt=(Math.random()-.5)*.1,Ie=Ht*ae+D*Jt,on=wt*ae+.06+Math.random()*.05,gn=oe*ae+it*Jt,We=.058+.048*Math.min(1.2,T),ke=.36+.36*Math.min(1.2,T),Se=Math.min(.56,.26+.26*T);a.emit(Yt,Xt,vt,Ie,on,gn,We,ke,Se,ie)}}function _t(E,Mt,yt){const Et=Math.min(1,yt/A),qt=L==="CHASING"&&Et>.35?1:0,Gt=L==="FORCE_RETURN"?1:0;Z+=(qt-Z)*Math.min(1,E*7),Q+=(Gt-Q)*Math.min(1,E*6);const I=ue.lerp(7.5,16.5,Z+Q*.35);yt>.02&&(Y+=E*I*(.45+.75*Et));const T=Sw(.02,.12,yt),H=(1-Z)*Math.min(1,yt/Math.max(.05,C))*T,O=Z*T,at=Math.max(0,Math.sin(Y))*.088*O,D=Math.abs(Math.sin(Y*2))*.012*H*(1-Q*.3),it=Math.abs(Math.sin(Y))*.024*Q*(1-O);d.bodyPivot.position.y=d.baseBodyY+at+D+it;const mt=-Math.cos(Y)*.25*O;d.bodyPivot.rotation.x=mt;const pt=L==="PATROLLING"?.16+Math.sin(Mt*2.1)*.06:0;d.headPivot.rotation.x=-mt*.62+pt,d.headPivot.rotation.y=L==="PATROLLING"?Math.sin(Mt*1.4)*.14:0;const Ht=L==="CHASING"?13:4.5,wt=L==="CHASING"?.42:.2;d.tailPivot.rotation.y=Math.sin(Mt*Ht)*wt,d.tailPivot.rotation.x=ue.lerp(.15,-.28,O)+Math.sin(Y)*.18*O;const oe={fl:Y,br:Y+.35,fr:Y+Math.PI,bl:Y+Math.PI+.35},Me={fl:Y,fr:Y+.48,bl:Y+Math.PI+.15,br:Y+Math.PI+.62},Re=(ce,ie,fe)=>{const Ee=oe[ie],q=Me[ie],Yt=Math.sin(Ee)*(Q>.3?.52:.36)*H,vt=Math.sin(q)*.88*O;ce.hip.rotation.x=-(Yt+vt);const Xt=Math.max(0,Math.cos(Ee))*.45*H,ae=Math.max(0,Math.cos(q))*(fe?.85:.72)*O;ce.knee.rotation.x=fe?Xt+ae:-(Xt*.7+ae*.6)};Re(d.legs.fl,"fl",!0),Re(d.legs.fr,"fr",!0),Re(d.legs.bl,"bl",!1),Re(d.legs.br,"br",!1)}function dt(E,Mt,yt,Et=null){let Ft=C,qt=j.x,Gt=j.z,I=2;if(L==="PATROLLING"){const it=G(yt,P);if(it)N=it,L="CHASING",lt=0;else{Ft=C,X+=E;const mt=Math.hypot(j.x-m.x,j.z-m.z),pt=Math.max(18,mt/C+10);lt>0?(lt-=E,Ft=0):(mt<.5||X>pt)&&(lt=.4+Math.random()*.9,ot(),Ft=0)}}if(L==="CHASING")if(I=2.8,st())N=null,L="FORCE_RETURN",ot();else if(!N||N.state==="RIDING"||N.state==="QUEUE"||N.state==="QUEUE_MID")N=null,L="PATROLLING",ot();else{const it=Math.hypot(N.pos.x-m.x,N.pos.z-m.z);if(it>R)N=null,L="PATROLLING",ot();else if(N.state==="RESTING"||N.state==="BRAKING"){const mt=G(yt,P,N);mt?(N=mt,Ft=A,qt=mt.pos.x+Math.sin(mt.yaw)*.35,Gt=mt.pos.z+Math.cos(mt.yaw)*.35):it<=.72?(Ft=0,qt=N.pos.x,Gt=N.pos.z):(Ft=it>1.2?A*.65:C*1.4,qt=N.pos.x,Gt=N.pos.z)}else Ft=it<.55?A*.55:A,qt=N.pos.x+Math.sin(N.yaw)*.35,Gt=N.pos.z+Math.cos(N.yaw)*.35}if(L==="FORCE_RETURN"){Ft=w,I=2.2;const it=Math.hypot(j.x-m.x,j.z-m.z);X+=E,(it<1.2||X>95)&&(L="PATROLLING",ot()),qt=j.x,Gt=j.z}if(b<Ft?b=Math.min(Ft,b+E*I):b=Math.max(Ft,b-E*Math.max(I,3)),b>.015){const[it,mt]=K(qt,Gt),pt=Math.atan2(it,mt);S=Ip(S,pt,Math.min(1,E*(L==="CHASING"?9.5:6))),m.x+=Math.sin(S)*b*E,m.z+=Math.cos(S)*b*E,W()}else if(L==="CHASING"&&N){const it=Math.atan2(N.pos.x-m.x,N.pos.z-m.z);S=Ip(S,it,Math.min(1,E*6))}m.y=s(m.x,m.z);const T=Math.sin(S),H=Math.cos(S),O=s(m.x+T*.16,m.z+H*.16),at=s(m.x-T*.16,m.z-H*.16),D=Math.atan2(at-O,.32);U+=(D-U)*Math.min(1,E*10),o(m.x,m.z,B),d.root.position.copy(m),d.root.rotation.order="YXZ",d.root.rotation.set(U,S,0),_t(E,Mt,b),L==="CHASING"&&b>A*.45&&rt(E,Mt,Et)}function bt(){return L==="CHASING"&&N?N.state!=="SKIING"&&b<.08?`Waiting by Skier #${N.id+1}`:`Chasing Skier #${N.id+1}`:L==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function ht(){return{state:L,speed:b,speedPct:Math.round(b/A*100),pos:m.toArray(),preyId:N?N.id:null,preyDist:N?Math.hypot(N.pos.x-m.x,N.pos.z-m.z):null}}return{group:d.root,pos:m,get yaw(){return S},pickableMeshes:d.pickableMeshes,update:dt,getStatusText:bt,getStateSummary:ht}}function Aw(i){const t=i?4:5,e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(a*2.3+.7)));e.push(Math.sin(r)*c,-.18,Math.cos(r)*c)}for(let a=0;a<t;a++){const r=a/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(a*2.7+1.1)));e.push(Math.sin(r)*c,.5,Math.cos(r)*c)}const s=t*2;e.push(0,1,0);for(let a=0;a<t;a++){const r=(a+1)%t,l=a,c=r,u=t+a,f=t+r;n.push(l,c,f),n.push(l,f,u),n.push(u,f,s)}const o=new li;return o.setAttribute("position",new hi(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function Cw(){const i={value:0},t=new Jn({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        uniform float uShrubScale;
        varying float vShrubLocalY;
        varying vec3 vShrubWorldPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vShrubLocalY = position.y;
        #ifdef USE_INSTANCING
          float shHash = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          float shGrow = clamp((uShrubScale - shHash * 0.35) / 0.65, 0.0, 1.0);
          transformed *= shGrow;
          vec4 shW = modelMatrix * (instanceMatrix * vec4(transformed, 1.0));
        #else
          vec4 shW = modelMatrix * vec4(transformed, 1.0);
        #endif
        vShrubWorldPos = shW.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying float vShrubLocalY;
        varying vec3 vShrubWorldPos;

        float berryHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        // Soft grounded dome shading (darker skirt, sunlit crown)
        diffuseColor.rgb *= mix(0.68, 1.08, smoothstep(0.0, 0.85, vShrubLocalY));
        // Subtle close-up dark blue-indigo bilberries (чорниці) on upper crown
        float berryFade = smoothstep(30.0, 9.0, length(vViewPosition));
        if (berryFade > 0.01 && vShrubLocalY > 0.32) {
          float bh = berryHash3(floor(vShrubWorldPos * 38.0));
          float isBerry = step(0.86, bh);
          vec3 berryCol = mix(vec3(0.035, 0.055, 0.15), vec3(0.06, 0.09, 0.22), fract(bh * 13.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, berryCol, isBerry * berryFade * 0.85);
        }`)},t}function du(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function Jr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Pw({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,streamField:s=null,widthU:o,heightU:a,sampleTerrainY:r,sampleTerrainNormal:l=null,isMobile:c=!1}){const u=i.naturalWidth||i.width||1180,f=i.naturalHeight||i.height||1025,g=du(i,u,f),x=du(t,u,f),_=du(e,u,f),v=((n==null?void 0:n.huts)||[]).map(W=>({x:W.pos[0],z:W.pos[2],r2:Math.pow(Math.hypot(W.length_u||1,W.width_u||.7)*.56+.18,2)})),d=(W,rt)=>{for(let _t=0;_t<v.length;_t++){const dt=v[_t],bt=W-dt.x,ht=rt-dt.z;if(bt*bt+ht*ht<dt.r2)return!0}return!!(s&&s.isNearStreamXZ(W,rt,.18))},m=8,A=8,C=o*.5,w=a*.5,P=o/m,R=a/A,z=Array.from({length:m*A},(W,rt)=>({id:`shrub_chunk_${rt%m}_${Math.floor(rt/m)}`,items:[],bounds:new Lo})),L=c?1.8:1.25,b=Math.floor((o-2)/L),S=Math.floor((a-2)/L);for(let W=0;W<S;W++)for(let rt=0;rt<b;rt++){const _t=(Jr(rt,W)-.5)*L*.9,dt=(Jr(rt+97,W+53)-.5)*L*.9,bt=-C+1+(rt+.5)*L+_t,ht=-w+1+(W+.5)*L+dt,tt=Math.max(0,Math.min(u-1,Math.round((bt/o+.5)*(u-1)))),V=(Math.max(0,Math.min(f-1,Math.round((ht/a+.5)*(f-1))))*u+tt)*4;if(x[V+1]>71||x[V+2]>199||_[V]>20||_[V+1]>20||_[V+2]>20)continue;const E=g[V],Mt=g[V+1],yt=g[V+2];if((2*Mt-E-yt)/(E+Mt+yt+.001)<=.12||Mt<=E+14)continue;const Ft=.5+.25*Math.sin(bt*.23+ht*.17)+.25*Math.cos(bt*.37-ht*.29+1.4),qt=Math.max(-.08,Math.min(.12,(.45-(E+Mt+yt)/765)*.4));if(Ft+qt<=.46||d(bt,ht))continue;const Gt=Math.max(0,Math.min(m-1,Math.floor((bt+C)/P))),I=Math.max(0,Math.min(A-1,Math.floor((ht+w)/R))),T=r(bt,ht),H=Jr(rt*3+11,W*5+17),O=Jr(rt*7+29,W*2+41),at=Jr(rt*5+61,W*11+73),D=Jr(rt*13+3,W*17+9)*Math.PI*2,it=.165+O*.12,mt=.082+H*.06,pt=z[I*m+Gt];pt.items.push({x:bt,y:T,z:ht,rad:it,ht:mt,yaw:D,r:E,g:Mt,b:yt,cRand:at}),pt.bounds.expandByPoint(new y(bt-it,T-.05,ht-it)),pt.bounds.expandByPoint(new y(bt+it,T+mt+.05,ht+it))}const U=Aw(c),Y=Cw(),Z=new rs;Z.name="BilberryShrubs",Z.visible=!1;const Q=new ns,nt=new y(0,1,0),j=new y(0,1,0),lt=new Vi,X=new Vi,N=new Ut,B=new Ut("#234729"),G=[];let ot=0;for(const W of z){const rt=W.items.length;if(rt===0)continue;ot+=rt;const _t=new ui(U,Y,rt);_t.name=W.id,_t.castShadow=!1,_t.receiveShadow=!0,_t.frustumCulled=!1;for(let dt=0;dt<rt;dt++){const bt=W.items[dt];Q.position.set(bt.x,bt.y-.008,bt.z),l?(l(bt.x,bt.z,j),lt.setFromUnitVectors(nt,j),X.setFromAxisAngle(nt,bt.yaw),Q.quaternion.copy(lt).multiply(X)):Q.rotation.set(0,bt.yaw,0),Q.scale.set(bt.rad,bt.ht,bt.rad*(.86+bt.cRand*.28)),Q.updateMatrix(),_t.setMatrixAt(dt,Q.matrix),N.setRGB(bt.r/255,bt.g/255,bt.b/255,Ps),N.lerp(B,.1+bt.cRand*.08),N.multiplyScalar(.84+bt.cRand*.14),_t.setColorAt(dt,N)}_t.instanceMatrix.needsUpdate=!0,_t.instanceColor&&(_t.instanceColor.needsUpdate=!0),Z.add(_t),G.push({id:W.id,mesh:_t,count:rt,bounds:W.bounds.clone().expandByScalar(.25)})}function st(W){const rt=Math.max(0,Math.min(1,W));Y.userData.shrubScaleUniform.value=rt,Z.visible=rt>.001}function K(W){if(Z.visible)for(let rt=0;rt<G.length;rt++){const _t=G[rt];_t.mesh.visible=W.isBoxInVisualView(_t.bounds)}}return{group:Z,shrubMat:Y,chunks:G,totalShrubs:ot,setGrowth:st,updateVisibility:K}}function Rw(){const i=new Ao(1.06,1,5,1,!0);return i.translate(0,.5,0),i}function Lw(){const i=new Ao(1,.72,5,1,!0);i.translate(0,.36,0);const t=new Ao(.68,.56,5,1,!0);t.translate(0,.72,0);const e=i.attributes.position.array,n=i.attributes.normal.array,s=i.index.array,o=t.attributes.position.array,a=t.attributes.normal.array,r=t.index.array,l=i.attributes.position.count,c=new Float32Array(e.length+o.length),u=new Float32Array(n.length+a.length),f=new Uint32Array(s.length+r.length);c.set(e,0),c.set(o,e.length),u.set(n,0),u.set(a,n.length),f.set(s,0);for(let x=0;x<r.length;x++)f[s.length+x]=r[x]+l;const g=new li;return g.setAttribute("position",new Ye(c,3)),g.setAttribute("normal",new Ye(u,3)),g.setIndex(new Ye(f,1)),g}const Iw=130,Dw=110,Bc=i=>i-Math.floor(i);function Uw({chunksMeta:i,treesU16:t,isMobile:e,enableExpSnowStrip:n=!1}){const s=new rs;s.name="ChunkedForest";const o=Rw(),a=e?o:Lw(),r=Qy(n),l=i.ranges,c=(P,R)=>l[R][0]+P/65535*(l[R][1]-l[R][0]),u=new Float32Array(i.totalTrees*3),f=new ns,g=new Ut,x=new Lo,_=[];for(const P of i.chunks){const R=new ui(o,r,P.count);R.name=P.id,R.castShadow=!1,R.receiveShadow=!1,R.frustumCulled=!1;for(let b=0;b<P.count;b++){const S=P.offset+b,U=S*6,Y=c(t[U+0],0),Z=c(t[U+1],1),Q=c(t[U+2],2),nt=c(t[U+3],3),j=c(t[U+4],4),lt=c(t[U+5],5),X=Bc(Math.sin(Y*12.9898+Q*78.233+lt*37.719)*43758.5453),N=Bc(Math.sin(Y*39.3467+Q*11.135+lt*83.155)*24634.6345),B=Bc(Math.sin(Y*73.156+Q*52.235+lt*19.417)*61293.1234),G=Bc(Math.sin(Y*27.482+Q*91.714+lt*61.903)*19283.7465),ot=nt*(.7+X*.62)+.08,st=j*(.72+N*.58),K=st*(.94+G*.12),W=st*(1.06-G*.12);u[S*3+0]=Y,u[S*3+1]=Q,u[S*3+2]=st,f.position.set(Y,Z-.16,Q),f.rotation.set(0,lt*Math.PI*2,0),f.scale.set(K,ot,W),f.updateMatrix(),R.setMatrixAt(b,f.matrix);const rt=.33+B*.11,_t=.3+G*.28,dt=.075+(.55*lt+.45*(1-B))*.125;g.setHSL(rt,_t,dt),R.setColorAt(b,g)}R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(R);const z=new Lo(new y(P.boundsMin[0],P.boundsMin[1]-.1,P.boundsMin[2]),new y(P.boundsMax[0],P.boundsMax[1],P.boundsMax[2]));x.union(z);const L=z.clone().expandByScalar(4);_.push({id:P.id,offset:P.offset,mesh:R,isHigh:!1,count:P.count,baseCount:P.baseCount,extraCount:P.extraCount,bounds:z,cullBounds:L})}let v=0,d=_.length;function m(P,{forceLow:R=!1}={}){v=0,d=0;for(let z=0;z<_.length;z++){const L=_[z],b=P.isBoxInForestView(L.cullBounds);if(L.mesh.visible=b,b){if(!e)if(R)L.isHigh&&(L.mesh.geometry=o,L.isHigh=!1);else{const S=L.bounds.distanceToPoint(P.camPos);L.isHigh&&S>Iw?(L.mesh.geometry=o,L.isHigh=!1):!L.isHigh&&S<Dw&&(L.mesh.geometry=a,L.isHigh=!0)}L.isHigh?v+=1:d+=1,P.stats.treeChunksVisible+=1,P.stats.treesVisible+=L.count}else P.stats.treeChunksCulled+=1,P.stats.treesCulled+=L.count}}function A(){return{highChunks:v,lowChunks:d}}const C=new Ut;function w(P){if(!n||P<0||P>=i.totalTrees)return;let R=0,z=_.length-1;for(;R<=z;){const L=R+z>>1,b=_[L];if(P<b.offset)z=L-1;else if(P>=b.offset+b.count)R=L+1;else{const S=P-b.offset;b.mesh.getColorAt(S,C),C.b<.45&&(C.b+=.5,b.mesh.setColorAt(S,C),b.mesh.instanceColor&&(b.mesh.instanceColor.needsUpdate=!0));return}}}return{group:s,treeMat:r,treeGeoLow:o,treeGeoHigh:a,chunks:_,forestBounds:x,treeObstacles:u,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:m,getLodStats:A,stripTreeSnow:w}}const zw=new Ln().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Nw="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",Fw="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",Bw=new y(0,1,0),Ow=new y(0,0,1);function kw({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?1536:2048,a=s?512:1024,r=n.clone().normalize(),l=new y;function c(j){if(l.copy(j).normalize(),l.y<.22){const lt=Math.hypot(l.x,l.z)||1e-5,X=Math.sqrt(1-.22*.22);l.x=l.x/lt*X,l.z=l.z/lt*X,l.y=.22}}c(r);const u=new ga(o,o,{format:xo,type:Ho,minFilter:Rs,magFilter:Rs,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});u.texture.name="StaticTreeShadowMap";const f=new T0({depthPacking:l0,side:Ro}),g=new lh(-200,200,200,-200,10,500),x={uStaticTreeShadowMap:{value:u.texture},uStaticTreeShadowMatrix:{value:new Ln},uStaticTreeShadowMapSize:{value:new ln(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,v=new y,d=new y,m=new y,A=new y(0,26,0),C=new y,w=new y,P=new Ut,R={staticRes:o,dynamicRes:a,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:185,dynamicTexelU:0,dynamicNear:20,dynamicFar:520,sunDir:r.toArray()};function z(j,{normalBias:lt=.02,depthBias:X=-25e-5}={}){if(!j||!j.isMeshStandardMaterial||_.has(j))return;_.add(j);const N=j.onBeforeCompile,G=typeof j.customProgramCacheKey=="function"&&j.customProgramCacheKey!==Za.prototype.customProgramCacheKey?j.customProgramCacheKey:null,ot=N?N.toString():"std";j.customProgramCacheKey=function(){return`${G?G.call(this):ot}|static_tree_shadow_v1`},j.onBeforeCompile=function(st,K){N&&N.call(this,st,K),st.uniforms.uStaticTreeShadowMap=x.uStaticTreeShadowMap,st.uniforms.uStaticTreeShadowMatrix=x.uStaticTreeShadowMatrix,st.uniforms.uStaticTreeShadowMapSize=x.uStaticTreeShadowMapSize,st.uniforms.uStaticTreeShadowStrength=x.uStaticTreeShadowStrength,st.uniforms.uStaticTreeNormalBias={value:lt},st.uniforms.uStaticTreeShadowBias={value:X},st.vertexShader=st.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const W=Yn.lights_fragment_begin.replace(Nw,Fw);st.fragmentShader=st.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
          uniform sampler2D uStaticTreeShadowMap;
          uniform vec2 uStaticTreeShadowMapSize;
          uniform float uStaticTreeShadowStrength;
          uniform float uStaticTreeShadowBias;
          varying vec4 vStaticTreeShadowCoord;

          float sampleStaticTreeDepth( vec2 uv, float compareZ ) {
            float packedZ = unpackRGBAToDepth( texture2D( uStaticTreeShadowMap, uv ) );
            return step( compareZ, packedZ );
          }

          float getStaticTreeShadow( vec4 shadowCoord ) {
            if ( shadowCoord.w <= 0.0 || uStaticTreeShadowStrength <= 0.001 ) return 1.0;
            vec3 coord = shadowCoord.xyz / shadowCoord.w;
            if ( coord.x < 0.0 || coord.x > 1.0 || coord.y < 0.0 || coord.y > 1.0 || coord.z > 1.0 ) {
              return 1.0;
            }
            float compareZ = coord.z + uStaticTreeShadowBias;
            vec2 invSize = 1.0 / uStaticTreeShadowMapSize;
            // Smooth 4-tap bilinear depth-compare PCF (eliminates texel stripes while keeping 2.25x fewer fetches)
            vec2 texelPos = coord.xy * uStaticTreeShadowMapSize - 0.5;
            vec2 baseIdx = floor( texelPos );
            vec2 f = texelPos - baseIdx;
            vec2 baseUv = ( baseIdx + 0.5 ) * invSize;
            vec2 uvMin = invSize * 0.5;
            vec2 uvMax = 1.0 - uvMin;

            float s00 = sampleStaticTreeDepth( clamp( baseUv,                          uvMin, uvMax ), compareZ );
            float s10 = sampleStaticTreeDepth( clamp( baseUv + vec2( invSize.x, 0.0 ), uvMin, uvMax ), compareZ );
            float s01 = sampleStaticTreeDepth( clamp( baseUv + vec2( 0.0, invSize.y ), uvMin, uvMax ), compareZ );
            float s11 = sampleStaticTreeDepth( clamp( baseUv + invSize,                uvMin, uvMax ), compareZ );
            float s = mix( mix( s00, s10, f.x ), mix( s01, s11, f.x ), f.y );

            return mix( 1.0, s, uStaticTreeShadowStrength );
          }`).replace("#include <lights_fragment_begin>",W)},j.needsUpdate=!0}function L(j,{skipObjects:lt=[],spruceMat:X=null}={}){const N=new Set(lt.filter(Boolean)),B=G=>{if(!N.has(G)){if(G.material){const ot=Array.isArray(G.material)?G.material:[G.material];for(let st=0;st<ot.length;st++){const K=ot[st];if(!K)continue;z(K,K===X?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let ot=0;ot<G.children.length;ot++)B(G.children[ot])}};B(j)}function b(j){if(!j||!j.forestBounds)return;const lt=performance.now(),X=j.forestBounds;X.getCenter(v),g.position.copy(v).addScaledVector(l,320),g.up.set(0,1,0),g.lookAt(v),g.updateMatrixWorld(),g.matrixWorldInverse.copy(g.matrixWorld).invert();let N=1/0,B=-1/0,G=1/0,ot=-1/0,st=1/0,K=-1/0;for(let V=0;V<2;V++)for(let E=0;E<2;E++)for(let Mt=0;Mt<2;Mt++)d.set(V?X.max.x:X.min.x,E?X.max.y:X.min.y,Mt?X.max.z:X.min.z),d.applyMatrix4(g.matrixWorldInverse),d.x<N&&(N=d.x),d.x>B&&(B=d.x),d.y<G&&(G=d.y),d.y>ot&&(ot=d.y),d.z<st&&(st=d.z),d.z>K&&(K=d.z);g.left=N-4,g.right=B+4,g.bottom=G-4,g.top=ot+4,g.near=Math.max(5,-K-6),g.far=-st+6,g.updateProjectionMatrix(),x.uStaticTreeShadowMatrix.value.copy(zw).multiply(g.projectionMatrix).multiply(g.matrixWorldInverse),R.staticNear=Number(g.near.toFixed(2)),R.staticFar=Number(g.far.toFixed(2)),R.staticSpan=Number(Math.max(g.right-g.left,g.top-g.bottom).toFixed(2));const W=i.getRenderTarget();i.getClearColor(P);const rt=i.getClearAlpha(),_t=i.shadowMap.enabled,dt=i.autoClear,bt=t.overrideMaterial,ht=new Array(t.children.length);for(let V=0;V<t.children.length;V++)ht[V]=t.children[V].visible,t.children[V].visible=t.children[V]===j.group;const tt=new Array(j.chunks.length),te=new Array(j.chunks.length);for(let V=0;V<j.chunks.length;V++){const E=j.chunks[V];tt[V]=E.mesh.visible,te[V]=E.mesh.geometry,E.mesh.visible=!0,j.treeGeoLow&&(E.mesh.geometry=j.treeGeoLow)}try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=f,i.setRenderTarget(u),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,g)}finally{t.overrideMaterial=bt;for(let V=0;V<t.children.length;V++)t.children[V].visible=ht[V];for(let V=0;V<j.chunks.length;V++){const E=j.chunks[V];E.mesh.visible=tt[V],E.mesh.geometry=te[V]}i.setRenderTarget(W),i.setClearColor(P,rt),i.shadowMap.enabled=_t,i.autoClear=dt}R.bakeCount+=1,R.lastBakeMs=Number((performance.now()-lt).toFixed(2))}let S=-1;function U(j,lt){const X=j.position.distanceTo(lt),N=ue.clamp(X*.72,22,185);(S<0||Math.abs(N-S)>1.5)&&(S=ue.clamp(Math.round(N/2)*2,22,185));const B=S,G=2*B/a,ot=ue.smoothstep(B,115,170);m.lerpVectors(lt,A,ot);const st=Math.abs(l.y)>.98?Ow:Bw;C.crossVectors(st,l).normalize(),w.crossVectors(l,C).normalize();const K=m.dot(C),W=m.dot(w),rt=Math.round(K/G)*G-K,_t=Math.round(W/G)*G-W;m.addScaledVector(C,rt).addScaledVector(w,_t),e.target.position.copy(m),e.position.copy(m).addScaledVector(l,300),e.target.updateMatrixWorld();const dt=Math.min(210,B*1.1+75),bt=e.shadow.camera;bt.left=-B,bt.right=B,bt.top=B,bt.bottom=-B,bt.near=Math.max(15,300-dt),bt.far=300+dt,bt.updateProjectionMatrix(),e.shadow.bias=-4e-4,e.shadow.normalBias=.008,R.dynamicHalfSize=Number(B.toFixed(2)),R.dynamicTexelU=Number(G.toFixed(4)),R.dynamicNear=Number(bt.near.toFixed(2)),R.dynamicFar=Number(bt.far.toFixed(2))}const Y=new y;function Z(j,{forestCtrl:lt=null,skyDome:X=null,terrainMat:N=null}={}){var B,G,ot;r.copy(j).normalize(),c(r),R.sunDir=r.toArray(),(G=(B=X==null?void 0:X.material)==null?void 0:B.uniforms)!=null&&G.uSunDir&&X.material.uniforms.uSunDir.value.copy(r),(ot=N==null?void 0:N.userData)!=null&&ot.sunDirUniform&&N.userData.sunDirUniform.value.copy(r),lt&&(R.bakeCount===0||Y.angleTo(l)>=.003)&&(b(lt),Y.copy(l))}function Q(j){x.uStaticTreeShadowStrength.value=ue.clamp(j,0,1)}function nt(){return{...R,staticTreeShadowStrength:x.uStaticTreeShadowStrength.value}}return{attachToMaterial:z,attachToScene:L,bakeForestShadows:b,updateDynamicShadow:U,setSunDirection:Z,setStaticShadowStrength:Q,getStats:nt}}const Vw=2.39996323,Gw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function Hw(i){return`
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uMaxBlurUv;
    uniform float uCameraNear;
    uniform float uCameraFar;
    uniform float uFocusDist;
    uniform float uFocusRange;
    uniform float uStrength;
    varying vec2 vUv;

    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    float getLinearDepth(vec2 uv) {
      float fragCoordZ = texture2D(tDepth, uv).x;
      float viewZ = perspectiveDepthToViewZ(fragCoordZ, uCameraNear, uCameraFar);
      return clamp(-viewZ, uCameraNear, uCameraFar);
    }

    // Gradual bit-by-bit CoC curve starting smoothly from 0 around uFocusDist
    float computeCoC(float d) {
      float rel = (d - uFocusDist) / max(d, 0.25);
      float mag = clamp((abs(rel) - 0.025) / max(uFocusRange, 0.05), 0.0, 1.0);
      float smoothMag = pow(mag, 1.35);
      return sign(rel) * smoothMag;
    }

    void main() {
      vec3 centerCol = texture2D(tDiffuse, vUv).rgb;
      float centerDepth = getLinearDepth(vUv);
      float centerCoc = computeCoC(centerDepth);
      float absCenterCoc = abs(centerCoc);

      // Probe diagonal neighborhood to detect near-foreground bokeh overlapping background
      float minNearDepth = centerDepth;
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2( 0.65,  0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2(-0.65,  0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2( 0.65, -0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2(-0.65, -0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      float nearFgBlur = max(0.0, -computeCoC(minNearDepth));
      float localRadius = max(absCenterCoc, nearFgBlur);

      vec3 col = centerCol;
      if (localRadius >= 0.008) {
        float baseAngle = ign(gl_FragCoord.xy) * 6.2831853;
        vec3 accum = centerCol * 0.6;
        float weightSum = 0.6;

        for (int i = 0; i < ${i}; i++) {
          float fi = float(i);
          float rNorm = sqrt((fi + 0.5) / ${i}.0);
          float r = rNorm * localRadius;
          float ang = baseAngle + fi * ${Vw};
          vec2 tapUv = clamp(vUv + vec2(cos(ang), sin(ang)) * r * uMaxBlurUv, vec2(0.001), vec2(0.999));

          vec3 tapCol = texture2D(tDiffuse, tapUv).rgb;
          float tapDepth = getLinearDepth(tapUv);
          float tapCoc = computeCoC(tapDepth);
          float absTapCoc = abs(tapCoc);

          // Prevent out-of-focus background from bleeding onto sharper foreground silhouettes
          float effectiveBlur = (tapDepth > centerDepth)
            ? min(absTapCoc, absCenterCoc)
            : ((tapCoc < -0.02) ? -tapCoc : absTapCoc);

          if (effectiveBlur > 0.001) {
            float luma = dot(tapCol, vec3(0.2126, 0.7152, 0.0722));
            float w = smoothstep(r - 0.08, r + 0.08, effectiveBlur);
            w *= 1.0 + 0.20 * max(0.0, luma - 0.9) * effectiveBlur;
            accum += tapCol * w;
            weightSum += w;
          }
        }
        col = accum / max(weightSum, 1e-4);
      }

      // Very subtle diorama vignette
      vec2 dv = vUv - 0.5;
      col *= 1.0 - 0.05 * dot(dv, dv) * 4.0 * uStrength;

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `}function Ww({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?dl:Ho,s=!t&&e?4:0,o=new ln;i.getDrawingBufferSize(o);let a=Math.max(1,o.x),r=Math.max(1,o.y),l=null,c=null,u=null,f=null,g=null;function x(){if(c)return;l=new Tf(a,r,qa),l.format=mr,l.minFilter=Rs,l.magFilter=Rs,c=new ga(a,r,{type:n,minFilter:ds,magFilter:ds,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const P=new li;P.setAttribute("position",new Ye(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),P.setAttribute("uv",new Ye(new Float32Array([0,0,2,0,0,2]),2)),u=new lh(-1,1,1,-1,0,1);const R=t?14:24;f=new ps({vertexShader:Gw,fragmentShader:Hw(R),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new ln(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),g=new y0,g.add(new nn(P,f))}let _=0,v=12,d=!1,m=0;function A(P,R){const z=i.getPixelRatio();a=Math.max(1,Math.round(P*z)),r=Math.max(1,Math.round(R*z)),c&&c.setSize(a,r)}function C(P,R,{active:z=!1,focusDist:L=12,isDog:b=!1,dt:S=.016}={}){d=!!z;const U=d?1:0,Y=_;if(_+=(U-_)*Math.min(1,S*4.2),!d&&_<.002&&(_=0),d&&(Y<=.001?v=L:v+=(L-v)*Math.min(1,S*14)),_<=.001){m=0,i.render(P,R);return}x();const Z=b?.64:.78,Q=r/800*(t?4.8:6.2)*_;m=Q,f.uniforms.uCameraNear.value=R.near,f.uniforms.uCameraFar.value=R.far,f.uniforms.uFocusDist.value=Math.max(.5,v),f.uniforms.uFocusRange.value=Z,f.uniforms.uMaxBlurUv.value.set(Q/a,Q/r),f.uniforms.uStrength.value=_;const nt=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(P,R),i.setRenderTarget(nt),i.render(g,u)}finally{i.getRenderTarget()!==nt&&i.setRenderTarget(nt)}}function w(){return{active:d,strength:Number(_.toFixed(3)),focusDist:Number(v.toFixed(2)),maxBlurPx:Number(m.toFixed(2))}}return{setSize:A,render:C,getState:w}}const ih=ue.degToRad(130),Oc=ue.degToRad(2),ca={lift:"#9f1239",babyLift:"#2ecbff",beginner:"#2580f0",intermediate:"#e53935",pro:"#161b24",freeride:"#f59e0b"},Xw=`
  attribute vec3 aSide;
  uniform float uWidthScale;
  void main() {
    vec3 displaced = position + aSide * uWidthScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`,qw=`
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`,Yw=`
  attribute vec3 aSide;
  attribute vec2 aEdge;
  uniform float uWidthScale;
  varying float vAcross;
  varying float vCoreFrac;
  void main() {
    vAcross = aEdge.x;
    vCoreFrac = aEdge.y;
    vec3 displaced = position + aSide * uWidthScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`,Zw=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform vec3 uCasingColor;
  uniform float uCasingOpacity;
  varying float vAcross;
  varying float vCoreFrac;
  void main() {
    float d = abs(vAcross);
    float t = smoothstep(vCoreFrac - 0.04, vCoreFrac + 0.04, d);
    vec3 col = mix(uColor, uCasingColor, t);
    float alpha = mix(uOpacity, uCasingOpacity, t);
    gl_FragColor = vec4(col, alpha);
  }
`;function jw(i,t,e){return new ps({uniforms:{uWidthScale:e,uColor:{value:new Ut(i)},uOpacity:{value:t}},vertexShader:Xw,fragmentShader:qw,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,side:io})}function Kw(i,t,e,n,s){return new ps({uniforms:{uWidthScale:s,uColor:{value:new Ut(i)},uOpacity:{value:t},uCasingColor:{value:new Ut(e)},uCasingOpacity:{value:n}},vertexShader:Yw,fragmentShader:Zw,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,side:io})}function Dp(i,t,e,n=null){const s=new li;return s.setAttribute("position",new hi(i,3)),s.setAttribute("aSide",new hi(t,3)),n&&s.setAttribute("aEdge",new hi(n,2)),s.setIndex(e),s.computeBoundingSphere(),s}function cf(i,t,e,n,s,o=null,a=1){const r=n.length;if(r<2)return;const l=i.length/3;for(let c=0;c<r;c++){const u=n[c];let f=0,g=0,x=0,_=0;if(c>0){f=u.x-n[c-1].x,g=u.z-n[c-1].z;const C=Math.hypot(f,g)||1;f/=C,g/=C}if(c<r-1){x=n[c+1].x-u.x,_=n[c+1].z-u.z;const C=Math.hypot(x,_)||1;x/=C,_/=C}let v,d,m=1;if(c===0)v=-_,d=x;else if(c===r-1)v=-g,d=f;else{const C=-g,w=f,P=-_,R=x;let z=C+P,L=w+R;const b=Math.hypot(z,L);if(b<1e-4)v=P,d=R;else{z/=b,L/=b;const S=z*P+L*R;m=Math.min(2.2,1/Math.max(.45,S)),v=z,d=L}}const A=s*m;i.push(u.x,u.y,u.z,u.x,u.y,u.z),t.push(-v*A,0,-d*A,v*A,0,d*A),o&&o.push(-1,a,1,a)}for(let c=0;c<r-1;c++){const u=l+c*2,f=u+1,g=u+2,x=u+3;e.push(u,f,g,f,x,g)}}function tl(i,t,e,n,s,o,a,r=14){const l=i.length/3;i.push(n,s,o),t.push(0,0,0);for(let c=0;c<r;c++){const u=c/r*Math.PI*2;i.push(n,s,o),t.push(Math.cos(u)*a,0,Math.sin(u)*a)}for(let c=0;c<r;c++){const u=(c+1)%r;e.push(l,l+1+c,l+1+u)}}function $w(i,t,e=5,n=.48){if(!t||i.length<2)return i;const s=[{x:i[0].x,y:i[0].y,z:i[0].z}];for(let o=1;o<i.length;o++){const a=i[o-1],r=i[o],l=Math.hypot(r.x-a.x,r.z-a.z);if(l>e){const c=Math.ceil(l/e);for(let u=1;u<c;u++){const f=u/c,g=a.x+(r.x-a.x)*f,x=a.z+(r.z-a.z)*f;s.push({x:g,y:t(g,x)+n,z:x})}}s.push({x:r.x,y:r.y,z:r.z})}return s}function Qw(i,t,e,n,s,o,a=4.6,r=3.6){if(e.length<2)return;const l=[0];let c=0;for(let f=1;f<e.length;f++)c+=Math.hypot(e[f].x-e[f-1].x,e[f].z-e[f-1].z),l.push(c);if(c<1)return;const u=f=>{const g=ue.clamp(f,0,c);let x=0;for(;x<l.length-2&&l[x+1]<g;)x++;const _=Math.max(1e-5,l[x+1]-l[x]),v=(g-l[x])/_,d=e[x],m=e[x+1],A=d.x+(m.x-d.x)*v,C=d.z+(m.z-d.z)*v,w=(o?o(A,C):d.y+(m.y-d.y)*v)+.5;return{x:A,y:w,z:C,seg:x}};for(let f=0;f<c-.5;f+=a+r){const g=Math.min(c,f+a);if(g-f<.5)break;const x=u(f),_=u(g),v=[{x:x.x,y:x.y,z:x.z}];for(let U=x.seg+1;U<=_.seg;U++)l[U]>f+.05&&l[U]<g-.05&&v.push(e[U]);v.push({x:_.x,y:_.y,z:_.z});const d=v[0],m=v[1],A=d.x-m.x,C=d.z-m.z,w=Math.hypot(A,C)||1,P=v[v.length-1],R=v[v.length-2],z=P.x-R.x,L=P.z-R.z,b=Math.hypot(z,L)||1,S=v.map(U=>({x:U.x,y:U.y-.02,z:U.z}));S[0]={x:d.x+A/w*s,y:d.y-.02,z:d.z+C/w*s},S[S.length-1]={x:P.x+z/b*s,y:P.y-.02,z:P.z+L/b*s},cf(i.pos,i.side,i.idx,S,n+s),cf(t.pos,t.side,t.idx,v,n)}}function Up(i,t,e=null,n=!0){const s=i.length;if(s===0)return[];if(s===1){const c=i[0];return[{pos:new y(c.x,c.y,c.z),a:new y(c.x-1,c.y,c.z),b:new y(c.x+1,c.y,c.z),isPoint:!0}]}const o=[0];let a=0;for(let c=1;c<s;c++)a+=Math.hypot(i[c].x-i[c-1].x,i[c].z-i[c-1].z),o.push(a);const r=c=>{const u=ue.clamp(c,0,a);let f=0;for(;f<o.length-2&&o[f+1]<u;)f++;const g=Math.max(1e-5,o[f+1]-o[f]),x=(u-o[f])/g,_=i[f],v=i[f+1],d=_.x+(v.x-_.x)*x,m=_.z+(v.z-_.z)*x,A=n&&e?e(d,m)+.5:_.y+(v.y-_.y)*x;return new y(d,A,m)},l=Math.min(5,Math.max(1.5,a*.1));return t.map(c=>{const u=a*c,f=r(u),g=r(u-l),x=r(u+l);return{pos:f,a:g,b:x,isPoint:!1}})}function Jw(i,t,e,n,s,o){const a=Math.min(o,n*.5,s*.5);i.beginPath(),i.moveTo(t+a,e),i.lineTo(t+n-a,e),i.quadraticCurveTo(t+n,e,t+n,e+a),i.lineTo(t+n,e+s-a),i.quadraticCurveTo(t+n,e+s,t+n-a,e+s),i.lineTo(t+a,e+s),i.quadraticCurveTo(t,e+s,t,e+s-a),i.lineTo(t,e+a),i.quadraticCurveTo(t,e,t+a,e),i.closePath()}function tS({mapRoutesData:i,sampleTerrainY:t,horizonMesh:e=null}){const n=new rs;n.name="MapModeOverlay",n.visible=!1;const s=(i==null?void 0:i.features)||[],o={value:1},a=e?new Df:null,r=new y,l=new y(0,-1,0),c=(H,O,at)=>{if(O!=null)return(t?t(H,at):O)+.48;if(a&&e){r.set(H,500,at),a.set(r,l);const D=a.intersectObject(e,!1);if(D.length>0)return D[0].point.y+.65}return(t?t(H,at):20)+.65},u=Math.cos(ih),f=Math.sin(ih),g=u,x=-f,_=f,v=u;let d=1/0,m=-1/0,A=1/0,C=-1/0,w=1/0,P=-1/0,R=1/0,z=-1/0,L=0,b=0,S=-1/0;const U=[];for(let H=0;H<s.length;H++){const O=s[H],at=(O.coords||[]).map(mt=>{const pt=mt[0],Ht=mt[2],wt=c(pt,mt[1],Ht);return{x:pt,y:wt,z:Ht}});if(at.length===0)continue;const it=O.in_roi!=="partial"&&O.in_roi!=="none"?$w(at,t,5,.48):at;if(O.includeInFit!==!1)for(let mt=0;mt<it.length;mt++){const pt=it[mt],Ht=pt.x*g+pt.z*x,wt=pt.x*_+pt.z*v;Ht<d&&(d=Ht),Ht>m&&(m=Ht),wt<A&&(A=wt),wt>C&&(C=wt),pt.x<w&&(w=pt.x),pt.x>P&&(P=pt.x),pt.z<R&&(R=pt.z),pt.z>z&&(z=pt.z),L+=pt.y,b++,pt.y>S&&(S=pt.y)}U.push({...O,pts:it})}const Y=.5*(d+m),Z=.5*(A+C),Q={centerX:Y*g+Z*_,centerY:b>0?L/b:28,centerZ:Y*x+Z*v,maxY:Number.isFinite(S)?S:60,spanW:Math.max(40,m-d),spanH:Math.max(40,C-A),minX:w,maxX:P,minZ:R,maxZ:z},nt={pos:[],side:[],idx:[]},j={beginner:{pos:[],side:[],edge:[],idx:[]},intermediate:{pos:[],side:[],edge:[],idx:[]},pro:{pos:[],side:[],edge:[],idx:[]},freeride:{pos:[],side:[],edge:[],idx:[]},lift:{pos:[],side:[],idx:[]},babyLift:{pos:[],side:[],idx:[]}},lt={pos:[],side:[],idx:[]},X={pos:[],side:[],idx:[]},N={pos:[],side:[],idx:[]},B=[];for(let H=0;H<U.length;H++){const O=U[H],at=O.category==="babyLift",D=O.category==="lift"||at,it=O.geometry_type==="Point",mt=!!O.thin,pt=O.zoomReveal!==void 0?!!O.zoomReveal:mt,Ht=O.lineClass||(at?"babyLift":D?"lift":mt?"narrow":"major"),wt=O.in_roi!=="partial"&&O.in_roi!=="none",oe=O.label??O.name??"",Me=O.labelStyle||(at?"babyLift":"named"),Re=Me==="badge"||Me==="subBadge",ce=Me==="subBadge";if(it){const ae=O.pts[0];tl(lt.pos,lt.side,lt.idx,ae.x,ae.y+.08,ae.z,2),tl(X.pos,X.side,X.idx,ae.x,ae.y+.1,ae.z,1.35),B.push({name:oe,isCodeBadge:!1,isSubBadge:!1,isBabyLift:!1,zoomReveal:!1,category:O.category,tier:O.tier??1,anchors:Up(O.pts,[.5],t,wt)});continue}if(O.pts.length<2)continue;let ie=.96,fe=.46;O.category==="freeride"?(ie=.32,fe=.18):Ht==="babyLift"?(ie=1/1.5,fe=.48/1.5):Ht==="lift"?(ie=1,fe=.48):Ht==="narrow"&&(ie=.48,fe=.28);const Ee=j[O.category]||j.beginner;if(D){const ae=at?2.2:4.6,Jt=at?1.6:3.6;Qw(nt,Ee,O.pts,ie,fe,t,ae,Jt);const Ie=O.pts[0],on=O.pts[O.pts.length-1],gn=at?1.25:1.85,We=at?.82:1.22,ke=at?N:X;tl(lt.pos,lt.side,lt.idx,Ie.x,Ie.y+.08,Ie.z,gn),tl(ke.pos,ke.side,ke.idx,Ie.x,Ie.y+.1,Ie.z,We),tl(lt.pos,lt.side,lt.idx,on.x,on.y+.08,on.z,gn),tl(ke.pos,ke.side,ke.idx,on.x,on.y+.1,on.z,We)}else{const ae=ie+fe,Jt=ie/ae;cf(Ee.pos,Ee.side,Ee.idx,O.pts,ae,Ee.edge,Jt)}const q=O.tier??(at?1.2:D?1:mt?3:1.5),Yt=O.anchorFractions||(at?[.5]:[.52,.66,.36,.78,.24]),vt=O.pts[0],Xt=O.pts[O.pts.length-1];oe&&Me!=="none"&&B.push({name:oe,isCodeBadge:Re,isSubBadge:ce,isBabyLift:at,zoomReveal:pt,category:O.category,tier:q,startPos:at?new y(vt.x,vt.y,vt.z):null,endPos:at?new y(Xt.x,Xt.y,Xt.z):null,anchors:Up(O.pts,Yt,t,wt)})}B.sort((H,O)=>H.tier-O.tier);const G=[],ot=(H,O,at,D)=>{if(H.idx.length===0)return;const it=Dp(H.pos,H.side,H.idx),mt=jw(O,at,o),pt=new nn(it,mt);pt.renderOrder=D,pt.frustumCulled=!1,n.add(pt),G.push(pt)},st=(H,O,at,D,it,mt)=>{if(H.idx.length===0)return;const pt=Dp(H.pos,H.side,H.idx,H.edge),Ht=Kw(O,at,D,it,o),wt=new nn(pt,Ht);wt.renderOrder=mt,wt.frustumCulled=!1,n.add(wt),G.push(wt)};st(j.freeride,ca.freeride,.54,"#141c2b",.42,10),st(j.beginner,ca.beginner,.54,"#ffffff",.42,10),st(j.intermediate,ca.intermediate,.54,"#ffffff",.42,10),st(j.pro,ca.pro,.54,"#ffffff",.42,10),ot(nt,"#ffffff",.92,11),ot(j.lift,ca.lift,.98,12),ot(j.babyLift,ca.babyLift,.98,12),ot(lt,"#ffffff",.98,13),ot(X,ca.lift,1,14),ot(N,ca.babyLift,1,14);const K=document.getElementById("map-labels-canvas"),W=K?K.getContext("2d"):null;let rt=0,_t=0,dt=1,bt="";const ht=new y,tt=new y,te=new y,V=new Float32Array(B.length*6),E=new Float32Array(B.length),Mt=new Float32Array(B.length),yt=new Uint8Array(B.length),Et=new Float32Array(B.length);let Ft="";function qt(H,O,at,D,it,mt,pt){for(let Ht=0;Ht<pt;Ht++){const wt=Ht*6,oe=V[wt]-H,Me=V[wt+1]-O,Re=V[wt+2],ce=V[wt+3],ie=at+D+Re+ce;if(oe*oe+Me*Me>ie*ie)continue;const fe=V[wt+4],Ee=V[wt+5],q=Math.abs(it*fe+mt*Ee),Yt=Math.abs(-it*Ee+mt*fe);if(!(Math.abs(oe*it+Me*mt)>=at+Re*q+ce*Yt)&&!(Math.abs(-oe*mt+Me*it)>=D+Re*Yt+ce*q)&&!(Math.abs(oe*fe+Me*Ee)>=Re+at*q+D*Yt)&&!(Math.abs(-oe*Ee+Me*fe)>=ce+at*Yt+D*q))return!0}return!1}function Gt(H){const O=!!H;n.visible=O,K&&(K.style.display=O?"block":"none"),O&&(bt="")}function I(H,O,at,D=!1){if(!n.visible)return;const it=Math.max(40,at||280),mt=it/Math.max(10,O||it);if(o.value=ue.clamp(Math.pow(O/it,.72),.3,1.35),!K||!W)return;const pt=window.innerWidth,Ht=window.innerHeight,wt=Math.min(window.devicePixelRatio||1,2);(pt!==rt||Ht!==_t||wt!==dt)&&(rt=pt,_t=Ht,dt=wt,K.width=Math.max(1,Math.round(pt*wt)),K.height=Math.max(1,Math.round(Ht*wt)),D=!0);const oe=`${H.position.x.toFixed(2)},${H.position.y.toFixed(2)},${H.position.z.toFixed(2)},${H.quaternion.x.toFixed(4)},${H.quaternion.y.toFixed(4)},${H.quaternion.z.toFixed(4)},${pt}x${Ht}`;if(!D&&oe===bt)return;bt=oe,W.setTransform(wt,0,0,wt,0,0),W.clearRect(0,0,pt,Ht);const Me=pt<600,Re=Me?'600 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',ce=Me?'700 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',ie=Me?'700 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',fe=Me?22:26,Ee=Me?8:10,q=Me?26:30,Yt=Me?24:28,vt=Me?20:23,Xt=Me?"compact":"desktop";if(Ft!==Xt){for(let ke=0;ke<B.length;ke++){const Se=B[ke];if(Se.isBabyLift)W.font='600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',Et[ke]=W.measureText(Se.name).width,yt[ke]=0;else if(!Se.isCodeBadge)W.font=Re,E[ke]=W.measureText(Se.name).width+Ee*2,Mt[ke]=fe,yt[ke]=0;else if(Se.isSubBadge){W.font=ie;const In=W.measureText(Se.name).width;In+8<=vt?(E[ke]=vt,Mt[ke]=vt,yt[ke]=1):(E[ke]=In+10,Mt[ke]=vt,yt[ke]=0)}else{W.font=ce;const In=W.measureText(Se.name).width;In+10<=q?(E[ke]=q,Mt[ke]=q,yt[ke]=1):(E[ke]=Math.max(Yt,In+12),Mt[ke]=Yt,yt[ke]=0)}}Ft=Xt}W.textAlign="center",W.textBaseline="middle";const ae=mt>=1.55,Jt=Me?20:64,Ie=Me?Ht-84:Ht-22,on=14,gn=pt-14;let We=0;for(let ke=0;ke<B.length;ke++){const Se=B[ke];if(Se.zoomReveal&&!ae)continue;let In=E[ke],Wn=Mt[ke],fn=0;if(Se.isBabyLift){if(tt.copy(Se.startPos).project(H),te.copy(Se.endPos).project(H),tt.z<-1||tt.z>1||te.z<-1||te.z>1)continue;const ci=Math.hypot((te.x-tt.x)*.5*pt,-(te.y-tt.y)*.5*Ht),wi=Me?13.5:16,F=Et[ke]/16+1.15,ft=Math.min(wi,(ci-2)/F);if(fn=Math.floor(ft*2)/2,fn<5.5)continue;In=Math.min(ci,fn*F),Wn=Math.max(11,Math.round(fn*1.58))}const Bi=yt[ke]===1,ni=In*.5+2.5,Dn=Wn*.5+2.5;let ii=0,Mi=0,bi=0,Oi=1,es=0,Ui=!1;for(let ci=0;ci<Se.anchors.length;ci++){const wi=Se.anchors[ci];if(ht.copy(wi.pos).project(H),ht.z<-1||ht.z>1)continue;const F=(ht.x*.5+.5)*pt,ft=(-ht.y*.5+.5)*Ht;let Lt=0;if(!wi.isPoint&&!Se.isCodeBadge){tt.copy(wi.a).project(H),te.copy(wi.b).project(H);const Ke=(te.x-tt.x)*.5*pt,cn=-(te.y-tt.y)*.5*Ht;Ke*Ke+cn*cn>1&&(Lt=Math.atan2(cn,Ke),Lt>Math.PI*.5?Lt-=Math.PI:Lt<-Math.PI*.5&&(Lt+=Math.PI))}const kt=Math.cos(Lt),ut=Math.sin(Lt),ve=Math.abs(kt),we=Math.abs(ut),re=ni*ve+Dn*we,Le=ni*we+Dn*ve;if(!(F-re<on||F+re>gn||ft-Le<Jt||ft+Le>Ie)&&!qt(F,ft,ni,Dn,kt,ut,We)){ii=F,Mi=ft,bi=Lt,Oi=kt,es=ut,Ui=!0;break}}if(!Ui)continue;const Ei=We*6;V[Ei]=ii,V[Ei+1]=Mi,V[Ei+2]=ni,V[Ei+3]=Dn,V[Ei+4]=Oi,V[Ei+5]=es,We++;const yn=ca[Se.category]||"#1e293b",dn=Se.category==="freeride"||Se.category==="babyLift";W.save(),W.translate(ii,Mi),bi!==0&&W.rotate(bi),Bi?(W.beginPath(),W.arc(0,0,In*.5,0,Math.PI*2)):Jw(W,-In*.5,-Wn*.5,In,Wn,Wn*.5),W.fillStyle=yn,W.fill(),W.lineWidth=Se.category==="freeride"?1.5:1.4,W.strokeStyle=Se.category==="freeride"?"#141c2b":"rgba(255, 255, 255, 0.94)",W.stroke(),W.font=Se.isBabyLift?`600 ${fn}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`:Se.isCodeBadge?Se.isSubBadge?ie:ce:Re,W.fillStyle=dn?"#0f172a":"#ffffff",W.fillText(Se.name,0,.5),W.restore()}}function T(){for(let H=0;H<G.length;H++)G[H].geometry.dispose(),G[H].material.dispose()}return{group:n,bounds:Q,setVisible:Gt,update:I,dispose:T}}const hf=.1,U0=42*1.7,z0=42*2.9+1.1,zp=Math.cos(U0),Np=Math.sin(U0),Fp=Math.cos(z0),Bp=Math.sin(z0);function zl(i,t,e,n,s){const o=s*s,a=o*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*o+(-i+3*t-3*e+n)*a)}function eS(i,t,e){const n=(i==null?void 0:i.carve)||{depth_m:2.88,a_m:3.16,b_m:.28,lam_m:4.6,w0_m:2.5,outer_r_m:18,max_width_u:.196,margin_m:20.5},s=[];for(const X of(i==null?void 0:i.streams)||[]){const N=X.pts||[];for(let B=0;B<N.length-1;B++){const[G,ot,st]=N[B],[K,W,rt]=N[B+1];if(Math.max(st,rt)<=.01)continue;const _t=K-G,dt=W-ot,bt=Math.max(_t*_t+dt*dt,1e-8);s.push([G,ot,K,W,_t,dt,1/bt,st,rt])}}const o=s.length,a=new Float32Array(o),r=new Float32Array(o),l=new Float32Array(o),c=new Float32Array(o),u=new Float32Array(o),f=new Float32Array(o),g=new Float32Array(o);for(let X=0;X<o;X++){const N=s[X];a[X]=N[0],r[X]=N[1],l[X]=N[4],c[X]=N[5],u[X]=N[6],f[X]=N[7],g[X]=N[8]}const x=t*.5,_=e*.5,v=3,d=Math.ceil(t/v)+1,m=Math.ceil(e/v)+1,A=new Int32Array(d*m).fill(-1),C=Math.max(n.outer_r_m,n.margin_m)*hf+.55,w=[],P=[];for(let X=0;X<o;X++){const N=s[X],B=Math.min(N[0],N[2])-C,G=Math.max(N[0],N[2])+C,ot=Math.min(N[1],N[3])-C,st=Math.max(N[1],N[3])+C,K=Math.max(0,Math.floor((B+x)/v)),W=Math.min(d-1,Math.floor((G+x)/v)),rt=Math.max(0,Math.floor((ot+_)/v)),_t=Math.min(m-1,Math.floor((st+_)/v));for(let dt=rt;dt<=_t;dt++)for(let bt=K;bt<=W;bt++){const ht=dt*d+bt,tt=w.length;w.push(X),P.push(A[ht]),A[ht]=tt}}const R=new Int32Array(w),z=new Int32Array(P),L=n.a_m,b=n.b_m,S=1/n.lam_m,U=n.w0_m,Y=n.outer_r_m,Z=1/Y,Q=(n.max_width_u||.196)*.5;function nt(X,N,B=!0){const G=Math.max(0,Math.min(d-1,Math.floor((X+x)/v))),ot=Math.max(0,Math.min(m-1,Math.floor((N+_)/v)));let st=A[ot*d+G],K=0,W=0,rt=Y+10;for(;st!==-1;){const dt=R[st],bt=X-a[dt],ht=N-r[dt],tt=l[dt],te=c[dt];let V=(bt*tt+ht*te)*u[dt];V<0?V=0:V>1&&(V=1);const E=bt-V*tt,Mt=ht-V*te,yt=Math.sqrt(E*E+Mt*Mt)*10;if(yt<rt&&(rt=yt),yt<Y){const Et=f[dt]+V*(g[dt]-f[dt]),Ft=yt*Z,qt=(1-Ft*Ft)*(1-Ft*Ft),I=Math.exp(-(Math.sqrt(yt*yt+U*U)-U)*S)*qt*Et,T=qt*Et;I>K&&(K=I),T>W&&(W=T)}st=z[st]}if(K===0&&W===0)return 0;let _t=-L*K+b*W;if(B&&rt>1.5&&rt<15.5){const dt=rt*Z,bt=Math.max(1e-4,1-dt*dt),ht=Math.min(1,W/bt),tt=Math.max(0,Math.min(1,(rt-1.5)/2)),te=Math.max(0,Math.min(1,(15.5-rt)/3.5)),V=tt*te,E=V*V*(3-2*V)*ht;if(E>1e-4){const Mt=X*10,yt=-N*10,Et=(Mt*zp+yt*Np)/3.2,Ft=(-Mt*Np+yt*zp)/3.2,qt=(Mt*Fp+yt*Bp)/(3.2*.53),Gt=(-Mt*Bp+yt*Fp)/(3.2*.53),I=.65*Math.sin(Et)*Math.cos(Ft+.7)+.35*Math.sin(qt+1.3)*Math.cos(Gt-.5);_t+=.1*E*I}}return _t*hf}function j(X,N){const B=Math.max(0,Math.min(d-1,Math.floor((X+x)/v))),G=Math.max(0,Math.min(m-1,Math.floor((N+_)/v)));let ot=A[G*d+B],st=1e9;for(;ot!==-1;){const K=R[ot],W=X-a[K],rt=N-r[K],_t=l[K],dt=c[K];let bt=(W*_t+rt*dt)*u[K];bt<0?bt=0:bt>1&&(bt=1);const ht=W-bt*_t,tt=rt-bt*dt,te=ht*ht+tt*tt;te<st&&(st=te),ot=z[ot]}return Math.sqrt(st)}function lt(X,N,B=.18){const G=Math.max(0,Math.min(d-1,Math.floor((X+x)/v))),ot=Math.max(0,Math.min(m-1,Math.floor((N+_)/v)));let st=A[ot*d+G];for(;st!==-1;){const K=R[st],W=X-a[K],rt=N-r[K],_t=l[K],dt=c[K];let bt=(W*_t+rt*dt)*u[K];bt<0?bt=0:bt>1&&(bt=1);const ht=f[K]+bt*(g[K]-f[K]);if(ht>.04){const tt=Q*ht+B,te=W-bt*_t,V=rt-bt*dt;if(te*te+V*V<tt*tt)return!0}st=z[st]}return!1}return{carve:n,evalDzU:nt,minDistUAt:j,isNearStreamXZ:lt}}function nS({streamsData:i,streamField:t,terrainHiY:e,rows:n,cols:s,mRows:o,mCols:a,meshStep:r,widthU:l,heightU:c,isMobile:u}){var X;const g=l/(a-1),x=c/(o-1),v=(((X=i==null?void 0:i.carve)==null?void 0:X.margin_m)||20.5)*hf+Math.hypot(g,x)*.55,d=o-1,m=a-1,A=new Uint8Array(d*m);for(let N=0;N<d;N++){const B=((N+.5)/d-.5)*c;for(let G=0;G<m;G++){const ot=((G+.5)/m-.5)*l;t.minDistUAt(ot,B)<=v&&(A[N*m+G]=1)}}for(let N=0;N<2;N++)for(let B=1;B<d-1;B++)for(let G=1;G<m-1;G++){const ot=B*m+G;if(A[ot])continue;A[ot-1]+A[ot+1]+A[ot-m]+A[ot+m]>=3&&(A[ot]=1)}let C=0;for(let N=0;N<A.length;N++)A[N]&&C++;const w=(N,B)=>N<0||N>=d||B<0||B>=m?!1:A[N*m+B]===1,P=(N,B)=>{const G=Math.min(n-1,Math.max(0,N)*r),ot=Math.min(s-1,Math.max(0,B)*r);return e[G*s+ot]};if(C===0)return{vSub:2,swappedCount:0,swappedCells:A,isSwappedCell:()=>!1,getCoarseY:P,boundaryBlendAt:()=>0,evalContinuousY:(N,B)=>P(Math.round((B/c+.5)*d),Math.round((N/l+.5)*m)),sampleValleyY:()=>null,resM:Number((g*10/2).toFixed(2))};const R=(N,B)=>{const G=Math.max(0,Math.min(m-1,Math.floor(N))),ot=Math.max(0,Math.min(d-1,Math.floor(B))),st=N-G,K=B-ot,W=P(ot,G),rt=P(ot+1,G),_t=P(ot+1,G+1),dt=P(ot,G+1);return st+K<=1?W+st*(dt-W)+K*(rt-W):_t+(1-st)*(rt-_t)+(1-K)*(dt-_t)},z=(N,B)=>{const G=Math.max(0,Math.min(s-2,Math.floor(N))),ot=Math.max(0,Math.min(n-2,Math.floor(B))),st=N-G,K=B-ot,W=Math.max(0,G-1),rt=Math.min(s-1,G+1),_t=Math.min(s-1,G+2),dt=Math.max(0,ot-1),bt=Math.min(n-1,ot+1),ht=Math.min(n-1,ot+2),tt=zl(e[dt*s+W],e[dt*s+G],e[dt*s+rt],e[dt*s+_t],st),te=zl(e[ot*s+W],e[ot*s+G],e[ot*s+rt],e[ot*s+_t],st),V=zl(e[bt*s+W],e[bt*s+G],e[bt*s+rt],e[bt*s+_t],st),E=zl(e[ht*s+W],e[ht*s+G],e[ht*s+rt],e[ht*s+_t],st);return zl(tt,te,V,E,K)},L=u?.72:.45,b=1/L,S=(N,B)=>{const G=Math.max(0,Math.min(m-1,Math.floor(N))),ot=Math.max(0,Math.min(d-1,Math.floor(B)));let st=L*L;for(let rt=-1;rt<=1;rt++){const _t=ot+rt;for(let dt=-1;dt<=1;dt++){const bt=G+dt;if(w(_t,bt))continue;const ht=N<bt?bt-N:N>bt+1?N-(bt+1):0,tt=B<_t?_t-B:B>_t+1?B-(_t+1):0,te=ht*g*(ht*g)+tt*x*(tt*x);te<st&&(st=te)}}const K=Math.sqrt(st),W=Math.min(1,K*b);return W*W*(3-2*W)},U=(N,B)=>{const G=Math.max(0,Math.min(m,(N/l+.5)*m)),ot=Math.max(0,Math.min(d,(B/c+.5)*d)),st=(N/l+.5)*(s-1),K=(B/c+.5)*(n-1),W=R(G,ot),rt=S(G,ot);if(rt<=1e-4)return W;const _t=z(st,K),dt=t.evalDzU(N,B,!0);return W+rt*(_t-W+dt)},Y=3,Z=Y*Y,Q=new Int32Array(d*m).fill(-1),nt=new Float32Array(C*Z);let j=0;for(let N=0;N<d;N++)for(let B=0;B<m;B++){const G=N*m+B;if(!A[G])continue;Q[G]=j;const ot=j*Z;for(let st=0;st<=2;st++){const W=((N+st/2)/d-.5)*c;for(let rt=0;rt<=2;rt++){const dt=((B+rt/2)/m-.5)*l;let bt;if(st===0&&rt===0)bt=w(N-1,B-1)&&w(N-1,B)&&w(N,B-1)&&w(N,B)?U(dt,W):P(N,B);else if(st===0&&w(N-1,B)!==w(N,B)){const ht=rt/2;bt=P(N,B)*(1-ht)+P(N,B+1)*ht}else if(rt===0&&w(N,B-1)!==w(N,B)){const ht=st/2;bt=P(N,B)*(1-ht)+P(N+1,B)*ht}else if(st===2&&w(N,B)!==w(N+1,B)){const ht=rt/2;bt=P(N+1,B)*(1-ht)+P(N+1,B+1)*ht}else if(rt===2&&w(N,B)!==w(N,B+1)){const ht=st/2;bt=P(N,B+1)*(1-ht)+P(N+1,B+1)*ht}else bt=U(dt,W);nt[ot+st*Y+rt]=bt}}j++}function lt(N,B,G,ot){const st=Q[N*m+B];if(st<0)return null;const K=Math.max(0,Math.min(2-1e-4,(G-B)*2)),W=Math.max(0,Math.min(2-1e-4,(ot-N)*2)),rt=Math.min(1,Math.floor(K)),_t=Math.min(1,Math.floor(W)),dt=K-rt,bt=W-_t,ht=st*Z,tt=nt[ht+_t*Y+rt],te=nt[ht+(_t+1)*Y+rt],V=nt[ht+(_t+1)*Y+rt+1],E=nt[ht+_t*Y+rt+1];return dt+bt<=1?tt+dt*(E-tt)+bt*(te-tt):V+(1-dt)*(te-V)+(1-bt)*(E-V)}return{vSub:2,swappedCount:C,swappedCells:A,isSwappedCell:w,getCoarseY:P,boundaryBlendAt:S,evalContinuousY:U,sampleValleyY:lt,resM:Number((g*10/2).toFixed(2))}}const iS=`
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;
  varying vec3 vWorldPos;

  void main() {
    vUv = aUv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vec4 mvPos = viewMatrix * worldPos;
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,sS=`
  uniform vec3 uWinterColor;
  uniform vec3 uSummerColor;
  uniform float uSnowMix;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vViewDist;
  varying vec3 vWorldPos;

  vec2 streamHash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float streamPerlin(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = streamHash2(i).x;
    float b = streamHash2(i + vec2(1.0, 0.0)).x;
    float c = streamHash2(i + vec2(0.0, 1.0)).x;
    float d = streamHash2(i + vec2(1.0, 1.0)).x;
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  void main() {
    float edge = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
    if (edge < 0.02) discard;

    vec3 waterCol = mix(uSummerColor, uWinterColor, clamp(uSnowMix, 0.0, 1.0));

    // Close-up Carpathian spring cobbles (grey dots) & occasional small submerged twigs
    float sDetail = smoothstep(140.0, 14.0, vViewDist);
    if (sDetail > 0.01) {
      float cobbleCluster = smoothstep(0.32, 0.76, streamPerlin(vWorldPos.xz * 3.2));

      vec2 stCell1 = vWorldPos.xz * 22.0;
      vec2 ip1 = floor(stCell1);
      vec2 fp1 = fract(stCell1);
      vec2 rnd1 = streamHash2(ip1);
      float d1 = length(fp1 - (0.24 + 0.52 * rnd1));
      float keep1 = step(0.55 - 0.22 * cobbleCluster, rnd1.x);
      float stone1 = smoothstep(0.23, 0.11, d1) * keep1;

      vec2 stCell2 = vWorldPos.xz * 46.0 + vec2(7.3, 4.1);
      vec2 ip2 = floor(stCell2);
      vec2 fp2 = fract(stCell2);
      vec2 rnd2 = streamHash2(ip2);
      float d2 = length(fp2 - (0.24 + 0.52 * rnd2));
      float keep2 = step(0.59 - 0.22 * cobbleCluster, rnd2.y);
      float stone2 = smoothstep(0.21, 0.10, d2) * keep2;

      float stoneAmt = clamp(stone1 + stone2 * 0.75, 0.0, 1.0) * sDetail;
      float stoneTone = fract(rnd1.y * 5.7 + rnd2.x * 3.1);
      vec3 stoneCol = mix(vec3(0.26, 0.29, 0.33), vec3(0.46, 0.49, 0.53), stoneTone);

      vec2 brCell = vWorldPos.xz * 14.0 + vec2(13.7, 21.9);
      vec2 bIp = floor(brCell);
      vec2 bFp = fract(brCell) - 0.5;
      vec2 bRnd = streamHash2(bIp);
      float ang = bRnd.x * 3.14159265;
      vec2 dir = vec2(cos(ang), sin(ang));
      vec2 bLocal = vec2(dot(bFp, dir), dot(bFp, vec2(-dir.y, dir.x)));
      float hasBranch = step(0.94, bRnd.y);
      float branchMask = hasBranch * smoothstep(0.055, 0.025, abs(bLocal.y)) * smoothstep(0.38, 0.22, abs(bLocal.x)) * sDetail;

      waterCol = mix(waterCol, stoneCol, stoneAmt * 0.78);
      waterCol = mix(waterCol, vec3(0.22, 0.20, 0.17), branchMask * 0.75);
    }

    waterCol *= uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, edge * 0.92);
  }
`;function oS(i){if(!i||i.length<=2)return i||[];const t=[i[0]];let e=i[0];for(let n=1;n<i.length-1;n++){const s=i[n],o=i[n+1],a=o[0]-e[0],r=o[1]-e[1],l=Math.hypot(a,r);if(l<=2.2){const c=l>1e-6?Math.max(0,Math.min(1,((s[0]-e[0])*a+(s[1]-e[1])*r)/(l*l))):0,u=e[0]+a*c,f=e[1]+r*c,g=Math.hypot(s[0]-u,s[1]-f),x=e[2]+(o[2]-e[2])*c;if(g<.05&&Math.abs(s[2]-x)<.05)continue}t.push(s),e=s}return t.push(i[i.length-1]),t}function aS(i,t,{snowMixUniform:e=null}={}){var v;const n=((i==null?void 0:i.streams)||[]).map(d=>({...d,pts:oS(d.pts)})),s=(((v=i==null?void 0:i.carve)==null?void 0:v.max_width_u)||.196)*.5;let o=0,a=0;for(const d of n){const m=d.pts.length;m>=2&&(o+=m*2,a+=(m-1)*6)}if(o===0||a===0)return{mesh:null,mat:null,update:()=>{},setLighting:()=>{}};const r=new Float32Array(o*3),l=new Float32Array(o*2),c=o<=65535?new Uint16Array(a):new Uint32Array(a);let u=0,f=0;for(const d of n){const m=d.pts,A=m.length;if(A<2)continue;let C=0;const w=u;for(let P=0;P<A;P++){const R=m[P],z=m[Math.max(0,P-1)],L=m[Math.min(A-1,P+1)];P>0&&(C+=Math.hypot(R[0]-z[0],R[1]-z[1]));const b=L[0]-z[0],S=L[1]-z[1],U=Math.hypot(b,S)||1,Y=-S/U,Z=b/U,Q=s*Math.max(0,Math.min(1,R[2])),nt=R[0]-Y*Q,j=R[1]-Z*Q,lt=R[0]+Y*Q,X=R[1]+Z*Q;let B=t(R[0],R[1])+.036;if(Q>.005){const ot=t(R[0]-Y*Q*.45,R[1]-Z*Q*.45),st=t(R[0]+Y*Q*.45,R[1]+Z*Q*.45);B=Math.max(B,Math.max(ot,st)+.012)}const G=w+P*2;r[G*3]=nt,r[G*3+1]=B,r[G*3+2]=j,r[(G+1)*3]=lt,r[(G+1)*3+1]=B,r[(G+1)*3+2]=X,l[G*2]=0,l[G*2+1]=C,l[(G+1)*2]=1,l[(G+1)*2+1]=C,P<A-1&&(c[f++]=G,c[f++]=G+1,c[f++]=G+3,c[f++]=G,c[f++]=G+3,c[f++]=G+2)}u+=A*2}const g=new li;g.setAttribute("position",new Ye(r,3)),g.setAttribute("aUv",new Ye(l,2)),g.setIndex(new Ye(c,1)),g.computeBoundingSphere();const x=new ps({vertexShader:iS,fragmentShader:sS,uniforms:{uWinterColor:{value:new Ut().setRGB(.18,.32,.51,Ya)},uSummerColor:{value:new Ut().setRGB(.12,.25,.44,Ya)},uSnowMix:e||{value:1},uFogColor:{value:new Ut("#dfe8f4")},uFogDensity:{value:.0014},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:io}),_=new nn(g,x);return _.name="UnifiedSpringsWater",_.renderOrder=-1,{mesh:_,mat:x,update:()=>{},setLighting(d,m){d&&x.uniforms.uFogColor.value.copy(d),m&&x.uniforms.uTint.value.copy(m)}}}const rS=.45,lS=105,cS=125;function Op(i,t){const e=Math.ceil(i/t),n=e+(e&1),s=[0];for(let o=1;o<t;o++){const a=Math.min(i,o*n);a>s[s.length-1]&&s.push(a)}return s[s.length-1]!==i&&s.push(i),s}function N0({positions:i,uvs:t,normals:e,blends:n,baseVertCount:s,edgeTopIndices:o,indices:a,idxCursor:r}){const l=o.length;let c=s;for(let u=0;u<l;u++){const f=o[u];i[c*3+0]=i[f*3+0],i[c*3+1]=i[f*3+1]-rS,i[c*3+2]=i[f*3+2],t[c*2+0]=t[f*2+0],t[c*2+1]=t[f*2+1],e[c*3+0]=e[f*3+0],e[c*3+1]=e[f*3+1],e[c*3+2]=e[f*3+2],n[c]=n[f],c++}for(let u=0;u<l;u++){const f=(u+1)%l,g=o[u],x=o[f],_=s+u,v=s+f;a[r++]=g,a[r++]=x,a[r++]=_,a[r++]=x,a[r++]=v,a[r++]=_}return r}function hS({mr0:i,mr1:t,mc0:e,mc1:n,nCellRows:s,nCellCols:o,widthU:a,heightU:r,rows:l,cols:c,meshStep:u,terrainHiY:f,springCarve:g,boundsOut:x}){const _=[];for(let j=i;j<t;j+=2)_.push(j);_.push(t);const v=[];for(let j=e;j<n;j+=2)v.push(j);v.push(n);const d=_.length,m=v.length,A=d*m,C=2*(d-1)+2*(m-1),w=A+C,P=(d-1)*(m-1)*2+C*2,R=new Float32Array(w*3),z=new Float32Array(w*2),L=new Float32Array(w*3),b=new Float32Array(w),S=w<=65535?new Uint16Array(P*3):new Uint32Array(P*3),Y=a/o*1.1;for(let j=0;j<d;j++){const lt=_[j],X=(lt/s-.5)*r,N=.5-X/r,B=Math.min(l-1,lt*u);for(let G=0;G<m;G++){const ot=v[G],st=(ot/o-.5)*a,K=st/a+.5,W=Math.min(c-1,ot*u);let rt=f[B*c+W],_t=0,dt=0,bt=1,ht=0;if(g&&g.swappedCount>0){const te=g.boundaryBlendAt(ot,lt);if(te>1e-4){_t=te,rt=g.evalContinuousY(st,X);const V=g.evalContinuousY(st-Y,X),E=g.evalContinuousY(st+Y,X),Mt=g.evalContinuousY(st,X-Y),yt=g.evalContinuousY(st,X+Y);dt=V-E,bt=2*Y,ht=Mt-yt;const Et=1/Math.sqrt(dt*dt+bt*bt+ht*ht);dt*=Et,bt*=Et,ht*=Et}}const tt=j*m+G;R[tt*3+0]=st,R[tt*3+1]=rt,R[tt*3+2]=X,z[tt*2+0]=K,z[tt*2+1]=N,L[tt*3+0]=dt,L[tt*3+1]=bt,L[tt*3+2]=ht,b[tt]=_t,x.min.x=Math.min(x.min.x,st),x.min.y=Math.min(x.min.y,rt),x.min.z=Math.min(x.min.z,X),x.max.x=Math.max(x.max.x,st),x.max.y=Math.max(x.max.y,rt),x.max.z=Math.max(x.max.z,X)}}let Z=0;for(let j=0;j<d-1;j++)for(let lt=0;lt<m-1;lt++){const X=j*m+lt,N=(j+1)*m+lt,B=(j+1)*m+(lt+1),G=j*m+(lt+1);S[Z++]=X,S[Z++]=N,S[Z++]=G,S[Z++]=N,S[Z++]=B,S[Z++]=G}const Q=[];for(let j=0;j<m-1;j++)Q.push(j);for(let j=0;j<d-1;j++)Q.push(j*m+(m-1));for(let j=m-1;j>0;j--)Q.push((d-1)*m+j);for(let j=d-1;j>0;j--)Q.push(j*m);N0({positions:R,uvs:z,normals:L,blends:b,baseVertCount:A,edgeTopIndices:Q,indices:S,idxCursor:Z});const nt=new li;return nt.setAttribute("position",new Ye(R,3)),nt.setAttribute("uv",new Ye(z,2)),nt.setAttribute("normal",new Ye(L,3)),nt.setAttribute("aValleyBlend",new Ye(b,1)),nt.setIndex(new Ye(S,1)),nt.computeBoundingBox(),nt.computeBoundingSphere(),{geo:nt,triCount:P}}function uS({mr0:i,mr1:t,mc0:e,mc1:n,nCellRows:s,nCellCols:o,widthU:a,heightU:r,rows:l,cols:c,meshStep:u,terrainHiY:f,springCarve:g,boundsOut:x}){const _=g&&g.swappedCount>0?g.vSub:1,v=(t-i)*_+1,d=(n-e)*_+1,m=new Uint8Array(v*d);let A=0;for(let B=i;B<t;B++)for(let G=e;G<n;G++){const ot=(B-i)*_,st=(G-e)*_;if(_>1&&g.isSwappedCell(B,G)){A+=_*_*2;for(let W=0;W<=_;W++){const rt=(ot+W)*d+st;for(let _t=0;_t<=_;_t++)m[rt+_t]=1}}else A+=2,m[ot*d+st]=1,m[ot*d+st+_]=1,m[(ot+_)*d+st]=1,m[(ot+_)*d+st+_]=1}const C=new Int32Array(v*d).fill(-1);let w=0;for(let B=0;B<m.length;B++)m[B]&&(C[B]=w++);const P=[];for(let B=0;B<d-1;B++){const G=C[B];G>=0&&P.push(G)}for(let B=0;B<v-1;B++){const G=C[B*d+(d-1)];G>=0&&P.push(G)}for(let B=d-1;B>0;B--){const G=C[(v-1)*d+B];G>=0&&P.push(G)}for(let B=v-1;B>0;B--){const G=C[B*d];G>=0&&P.push(G)}const R=P.length,z=w+R,L=A+R*2,b=new Float32Array(z*3),S=new Float32Array(z*2),U=new Float32Array(z*3),Y=new Float32Array(z),Z=z<=65535?new Uint16Array(L*3):new Uint32Array(L*3),nt=a/o/_*.85,j=1/_,lt=(B,G)=>{const ot=Math.min(l-1,Math.max(0,B)*u),st=Math.min(c-1,Math.max(0,G)*u);return f[ot*c+st]};for(let B=0;B<v;B++){const G=i+B/_,ot=(G/s-.5)*r,st=.5-ot/r,K=B%_===0,W=i+Math.floor(B/_);for(let rt=0;rt<d;rt++){const _t=B*d+rt,dt=C[_t];if(dt<0)continue;const bt=e+rt/_,ht=(bt/o-.5)*a,tt=ht/a+.5,te=rt%_===0,V=e+Math.floor(rt/_);let E,Mt=0;if(!g||g.swappedCount===0)E=lt(W,V);else if(K&&te)g.isSwappedCell(W-1,V-1)&&g.isSwappedCell(W-1,V)&&g.isSwappedCell(W,V-1)&&g.isSwappedCell(W,V)?(Mt=g.boundaryBlendAt(bt,G),E=g.evalContinuousY(ht,ot)):(E=lt(W,V),Mt=0);else if(K&&g.isSwappedCell(W-1,V)!==g.isSwappedCell(W,V)){const yt=rt%_*j;E=lt(W,V)*(1-yt)+lt(W,V+1)*yt,Mt=0}else if(te&&g.isSwappedCell(W,V-1)!==g.isSwappedCell(W,V)){const yt=B%_*j;E=lt(W,V)*(1-yt)+lt(W+1,V)*yt,Mt=0}else Mt=g.boundaryBlendAt(bt,G),E=g.evalContinuousY(ht,ot);if(b[dt*3+0]=ht,b[dt*3+1]=E,b[dt*3+2]=ot,S[dt*2+0]=tt,S[dt*2+1]=st,Y[dt]=Mt,Mt>1e-4){const yt=g.evalContinuousY(ht-nt,ot),Et=g.evalContinuousY(ht+nt,ot),Ft=g.evalContinuousY(ht,ot-nt),qt=g.evalContinuousY(ht,ot+nt),Gt=yt-Et,I=2*nt,T=Ft-qt,H=1/Math.sqrt(Gt*Gt+I*I+T*T);U[dt*3+0]=Gt*H,U[dt*3+1]=I*H,U[dt*3+2]=T*H}else U[dt*3+1]=1;x.min.x=Math.min(x.min.x,ht),x.min.y=Math.min(x.min.y,E),x.min.z=Math.min(x.min.z,ot),x.max.x=Math.max(x.max.x,ht),x.max.y=Math.max(x.max.y,E),x.max.z=Math.max(x.max.z,ot)}}let X=0;for(let B=i;B<t;B++)for(let G=e;G<n;G++){const ot=(B-i)*_,st=(G-e)*_;if(_>1&&g.isSwappedCell(B,G))for(let W=0;W<_;W++){const rt=ot+W,_t=rt+1;for(let dt=0;dt<_;dt++){const bt=st+dt,ht=bt+1,tt=C[rt*d+bt],te=C[_t*d+bt],V=C[_t*d+ht],E=C[rt*d+ht];Z[X++]=tt,Z[X++]=te,Z[X++]=E,Z[X++]=te,Z[X++]=V,Z[X++]=E}}else{const W=C[ot*d+st],rt=C[(ot+_)*d+st],_t=C[(ot+_)*d+(st+_)],dt=C[ot*d+(st+_)];Z[X++]=W,Z[X++]=rt,Z[X++]=dt,Z[X++]=rt,Z[X++]=_t,Z[X++]=dt}}N0({positions:b,uvs:S,normals:U,blends:Y,baseVertCount:w,edgeTopIndices:P,indices:Z,idxCursor:X});const N=new li;return N.setAttribute("position",new Ye(b,3)),N.setAttribute("uv",new Ye(S,2)),N.setAttribute("normal",new Ye(U,3)),N.setAttribute("aValleyBlend",new Ye(Y,1)),N.setIndex(new Ye(Z,1)),N.computeBoundingBox(),N.computeBoundingSphere(),{geo:N,triCount:L}}function fS({terrainHiY:i,rows:t,cols:e,mRows:n,mCols:s,meshStep:o,widthU:a,heightU:r,terrMat:l,springCarve:c=null}){const u=n-1,f=s-1,g=Op(u,6),x=Op(f,6),_=new rs;_.name="ChunkedTerrain";const v=[],d=[];let m=0,A=0;for(let L=0;L<g.length-1;L++){const b=g[L],S=g[L+1];for(let U=0;U<x.length-1;U++){const Y=x[U],Z=x[U+1],Q=new Lo,{geo:nt,triCount:j}=uS({mr0:b,mr1:S,mc0:Y,mc1:Z,nCellRows:u,nCellCols:f,widthU:a,heightU:r,rows:t,cols:e,meshStep:o,terrainHiY:i,springCarve:c,boundsOut:Q}),{geo:lt,triCount:X}=hS({mr0:b,mr1:S,mc0:Y,mc1:Z,nCellRows:u,nCellCols:f,widthU:a,heightU:r,rows:t,cols:e,meshStep:o,terrainHiY:i,springCarve:c,boundsOut:Q});m+=j,A+=X;const N=new nn(lt,l);N.name=`TerrainChunk_${L}_${U}`,N.receiveShadow=!0,N.frustumCulled=!1,N.renderOrder=-2,_.add(N);const B=Q.clone().expandByScalar(1.5);v.push({id:`${L}_${U}`,mesh:N,geoHigh:nt,geoLow:lt,isHigh:!1,bounds:Q,cullBounds:B})}}let C=0,w=v.length;function P(L,{forceLow:b=!1}={}){d.length=0,C=0,w=0;for(let S=0;S<v.length;S++){const U=v[S],Y=L.isBoxInVisualView(U.cullBounds);if(U.mesh.visible=Y,!!Y){if(b)U.isHigh&&(U.mesh.geometry=U.geoLow,U.isHigh=!1);else{const Z=U.bounds.distanceToPoint(L.camPos);U.isHigh&&Z>cS?(U.mesh.geometry=U.geoLow,U.isHigh=!1):!U.isHigh&&Z<lS&&(U.mesh.geometry=U.geoHigh,U.isHigh=!0)}U.isHigh?C++:w++,d.push(U.mesh)}}}function R(){return d}function z(){return{totalChunks:v.length,visibleChunks:d.length,highChunks:C,lowChunks:w}}return{group:_,chunks:v,updateVisibility:P,getVisibleMeshes:R,getLodStats:z,stats:{chunks:v.length,highTris:m,lowTris:A,swappedCells:(c==null?void 0:c.swappedCount)??0,vSub:(c==null?void 0:c.vSub)??1,resM:(c==null?void 0:c.resM)??null}}}const pu=["cullForest","lifts","skiers","dogTrailsSpray","landmarks","streamsWater","atmosphere","controls","mapOverlay","shadowUpdate","renderCpu","totalCpu","frameInterval","gpuMs"];function dS(i,t){const e=Math.min(t,i.length);if(e===0)return{avg:0,med:0,p95:0,n:0};const n=new Float64Array(e);let s=0;for(let r=0;r<e;r++){const l=i[r];n[r]=l,s+=l}n.sort();const o=n[Math.floor(e*.5)],a=n[Math.min(e-1,Math.floor(e*.95))];return{avg:Number((s/e).toFixed(3)),med:Number(o.toFixed(3)),p95:Number(a.toFixed(3)),n:e}}function pS(i,{windowSize:t=240}={}){var L;const e={},n={},s={};for(const b of pu)e[b]=new Float64Array(t),n[b]=0,s[b]=0;const o=i.getContext(),r=!!((L=i.capabilities)!=null&&L.isWebGL2)?o.getExtension("EXT_disjoint_timer_query_webgl2"):null,l=o.getExtension("WEBGL_debug_renderer_info"),c=l?o.getParameter(l.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER),u=16,f=new Array(u).fill(null);let g=0,x=0,_=0,v=null,d=0;const m=new ln;function A(b,S){const U=e[b];U[s[b]]=S,s[b]=(s[b]+1)%t,n[b]<t&&n[b]++}function C(){if(r){if(o.getParameter(r.GPU_DISJOINT_EXT)){for(d++;_>0;){const b=f[g];f[g]=null,b&&o.deleteQuery(b),g=(g+1)%u,_--}return}for(;_>0;){const b=f[g];if(!b||!o.getQueryParameter(b,o.QUERY_RESULT_AVAILABLE))break;const S=o.getQueryParameter(b,o.QUERY_RESULT);o.deleteQuery(b),f[g]=null,g=(g+1)%u,_--,A("gpuMs",S*1e-6)}}}function w(){if(C(),!r||_>=u-1)return;const b=o.createQuery();b&&(o.beginQuery(r.TIME_ELAPSED_EXT,b),v=b)}function P(){!r||!v||(o.endQuery(r.TIME_ELAPSED_EXT),f[x]=v,x=(x+1)%u,_++,v=null)}function R(){for(const b of pu)n[b]=0,s[b]=0;d=0}function z({riversMode:b,mapMode:S,valleyStats:U,terrainLod:Y,treeLod:Z,cullingStats:Q}){C(),i.getDrawingBufferSize(m);const nt={};for(const B of pu)nt[B]=dS(e[B],n[B]);const j=nt.totalCpu.med||0,lt=nt.gpuMs.med||0,X=Math.max(j,lt,.001),N=nt.frameInterval.med||0;return{glRenderer:c,hasTimerQuery:!!r,gpuDisjointCount:d,pixelRatio:i.getPixelRatio(),drawingBuffer:[m.x,m.y],riversMode:b,mapMode:S,valleyStats:U||null,terrainLod:Y||null,treeLod:Z||null,cullingStats:Q||null,renderInfo:{calls:i.info.render.calls,triangles:i.info.render.triangles,geometries:i.info.memory.geometries,textures:i.info.memory.textures,programs:i.info.programs?i.info.programs.length:null},impliedFps:Number((1e3/X).toFixed(1)),measuredDisplayFps:N>0?Number((1e3/N).toFixed(1)):0,metrics:nt}}return{record:A,beginGpuFrame:w,endGpuFrame:P,reset:R,snapshot:z}}const mS="http://www.w3.org/2000/svg",Si=new y,rr=new y,mu=new y,kp=new Df,Vp=new ln,Gp=new y,gS=new y,Wi=Array.from({length:10},()=>({x:0,y:0})),Nl=Array.from({length:16},()=>({x:0,y:0,r:0}));function xS(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function _S(i){let t=i|0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function lr(i,t,e,n,s,o=.085,a=.09){const r=_S(s),l=[],c=Math.PI*2/n,u=-Math.PI*.5+(r()-.5)*.14;for(let f=0;f<n;f++){const g=u+f*c+(r()-.5)*c*a,x=e*(1+(r()-.5)*2*o);l.push({x:i+Math.cos(g)*x,y:t+Math.sin(g)*x})}return l}function Fa(i){return i.map(t=>`${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" ")}function vS(i,t){const e=[],n=i.length;for(let s=0;s<n;s++){const o=i[s],a=i[(s+1)%n],r=o.y>=t,l=a.y>=t;if(r&&l)e.push(a);else if(r&&!l){const c=(t-o.y)/(a.y-o.y||1e-6);e.push({x:o.x+(a.x-o.x)*c,y:t})}else if(!r&&l){const c=(t-o.y)/(a.y-o.y||1e-6);e.push({x:o.x+(a.x-o.x)*c,y:t}),e.push(a)}}return e}function MS(i,t=.76,e=.7,n=1.5){let s=0,o=0;for(let r=0;r<i.length;r++)s+=i[r].x,o+=i[r].y;const a=i.length||1;return s/=a,o/=a,{pts:i.map(r=>({x:s+(r.x-s)*t,y:o+(r.y-o)*e+n})),cx:s,cy:o+n}}function yS(i,t,e,n,s){const o=e-i,a=n-t;if(o*o+a*a<1e-4)return{x:i,y:t};let l=1/0;const c=s.length;for(let u=0;u<c;u++){const f=s[u].x,g=s[u].y,x=s[(u+1)%c].x,_=s[(u+1)%c].y,v=x-f,d=_-g,m=o*d-a*v;if(Math.abs(m)<1e-7)continue;const A=f-i,C=g-t,w=(A*d-C*v)/m,P=(A*a-C*o)/m;w>0&&P>=-1e-4&&P<=1.0001&&w<l&&(l=w)}return Number.isFinite(l)?{x:i+o*l,y:t+a*l}:{x:i,y:t}}function Hp({size:i=128,baseRgb:t,grainRgb:e,burnRgb:n,grainStrength:s=.24,vignetteStrength:o=.5,speckleStrength:a=.14}){const r=document.createElement("canvas");r.width=i,r.height=i;const l=r.getContext("2d"),c=l.createImageData(i,i),u=c.data,f=i*.5;for(let g=0;g<i;g++){const x=(g-f)/f;for(let _=0;_<i;_++){const v=(_-f)/f,d=Math.min(1,Math.hypot(v,x)),m=Math.sin(g*.34+Math.sin(_*.085)*2.1)*.5+Math.sin(g*.79+_*.04)*.35+Math.sin(_*.12+g*.18)*.15,A=Math.max(0,Math.min(1,.5+m*.45)),C=(xS(_,g)-.5)*a,w=Math.pow(d,1.75)*o,P=(g*i+_)*4;for(let R=0;R<3;R++){let z=t[R]+(e[R]-t[R])*A*s;z=z+(n[R]-z)*w+C*255,u[P+R]=Math.max(0,Math.min(255,Math.round(z)))}u[P+3]=255}}return l.putImageData(c,0,0),r.toDataURL("image/png")}function Pn(i,t){const e=document.createElementNS(mS,i);if(t)for(const[n,s]of Object.entries(t))e.setAttribute(n,String(s));return e}function wS(i,t=11){const e=String(i||"").trim().split(/\s+/).filter(Boolean);if(e.length<=1)return e;const n=[];let s="";for(const o of e){const a=s?`${s} ${o}`:o;a.length<=t||!s?s=a:(n.push(s),s=o)}return s&&n.push(s),n.slice(0,3)}function gu(i){const t=Pn("g",{fill:"#141414",stroke:"#141414","stroke-linejoin":"round","stroke-linecap":"round"});if(i==="skipass"){const e=Pn("g",{transform:"rotate(-14)"});e.appendChild(Pn("rect",{x:-7.5,y:-5.4,width:15,height:10.8,rx:1.8,fill:"none","stroke-width":1.85})),e.appendChild(Pn("path",{d:"M-2.2,-5.4 L-2.2,-7.6 L2.2,-7.6 L2.2,-5.4",fill:"none","stroke-width":1.5})),e.appendChild(Pn("path",{d:"M-4.6,2.2 L-1.4,-1.8 L1.2,1.2 L3.1,-0.9 L5.0,2.2 Z","stroke-width":.8})),e.appendChild(Pn("line",{x1:-4.4,y1:-2.4,x2:-1.4,y2:-2.4,"stroke-width":1.5})),t.appendChild(e)}else i==="food"?(t.appendChild(Pn("path",{d:"M-4.2,-7.2 L-4.2,-1.6 M-2.3,-7.2 L-2.3,-1.6 M-0.4,-7.2 L-0.4,-1.6 M-4.2,-1.6 Q-2.3,0.4 -0.4,-1.6 M-2.3,-1.4 L-2.3,7.2",fill:"none","stroke-width":1.6})),t.appendChild(Pn("path",{d:"M3.6,7.2 L3.6,-6.8 C5.5,-5.2 5.6,-0.4 3.6,1.1",fill:"#141414","stroke-width":1.3}))):i==="rental"?(t.appendChild(Pn("rect",{x:-2.1,y:-7.8,width:4.2,height:15.6,rx:2.1,fill:"#141414",stroke:"none"})),t.appendChild(Pn("line",{x1:-6.4,y1:6.8,x2:6.4,y2:-6.8,"stroke-width":2.1})),t.appendChild(Pn("line",{x1:6.4,y1:6.8,x2:-6.4,y2:-6.8,"stroke-width":2.1}))):i==="tbar"?(t.appendChild(Pn("path",{d:"M0,-8.0 L0,4.8 M-5.8,4.8 L5.8,4.8 M-5.8,4.8 L-5.8,6.7 M5.8,4.8 L5.8,6.7",fill:"none","stroke-width":2})),t.appendChild(Pn("circle",{cx:0,cy:-6.8,r:1.5,fill:"#141414",stroke:"none"}))):i==="chairlift"&&(t.appendChild(Pn("path",{d:"M-5.2,-7.6 L5.2,-7.6 M0,-7.6 L0,-2.6 L-3.6,-1.6 L-3.6,3.8 L4.4,3.8 L4.4,6.4 L1.8,6.4",fill:"none","stroke-width":2})),t.appendChild(Pn("line",{x1:-3.6,y1:3.8,x2:4.4,y2:3.8,"stroke-width":2.4})));return t}function SS(i,t,e,n,s,o){const a=s-e,r=o-n,l=a*a+r*r;if(l<1e-4)return Math.hypot(i-e,t-n);const c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*r)/l));return Math.hypot(i-(e+a*c),t-(n+r*c))}function bS(i,t,e,n,s,o,a,r,l,c,u){const x=Math.max(e+18,Math.min(a-e-18,i)),_=Math.max(e+94,Math.min(r-e-18,t)),v=Math.hypot(i-x,t-_)*8,d=Math.max(n.minX,Math.min(x,n.maxX)),m=Math.max(n.minY,Math.min(_,n.maxY)),A=Math.hypot(x-d,_-m),C=e+10,w=A<C?(C-A)*5e3+25e3:0;let P=0;for(let b=0;b<u;b++){const S=c[b],U=e+S.r+14,Y=Math.hypot(x-S.x,_-S.y);Y<U&&(P+=(U-Y)*4e3+2e4)}const R=Math.hypot(x-s,_-o),z=_>o-e*.35?115:0,L=l?-65:0;return{x,y:_,score:w+P+v+R+z+L}}function ES({container:i=document.body,isMobile:t=!1}={}){const e=document.createElement("div");e.className="info-bubbles-layer";const n=Pn("svg",{class:"info-bubbles-stems","aria-hidden":"true"}),s=Pn("defs"),o=Hp({baseRgb:[34,46,60],grainRgb:[26,36,48],burnRgb:[18,26,36],grainStrength:.3,vignetteStrength:.42,speckleStrength:.06}),a=Hp({baseRgb:[234,214,176],grainRgb:[198,170,128],burnRgb:[164,134,92],grainStrength:.28,vignetteStrength:.28,speckleStrength:.16}),r=(N,B)=>{const G=Pn("pattern",{id:N,patternUnits:"userSpaceOnUse",width:128,height:128});return G.appendChild(Pn("image",{href:B,x:0,y:0,width:128,height:128})),G};s.appendChild(r("info-slate-grain",o)),s.appendChild(r("info-wood-badge",a)),n.appendChild(s),e.appendChild(n),i.appendChild(e);const l=new Map,c=t?48:56,u=28;function f(N,B,{isLift:G=!1,puffRadius:ot=c}={}){const st=document.createElement("div");st.className="info-bubble-puff",st.style.transform=`translate3d(${N.toFixed(1)}px, ${B.toFixed(1)}px, 0)`;const K=Math.round(ot*1.95),W=K*.5,rt=Pn("svg",{class:"info-puff-flash",viewBox:`${-W} ${-W} ${K} ${K}`,width:K,height:K});rt.style.marginLeft=`${-W}px`,rt.style.marginTop=`${-W}px`;const _t=lr(0,0,ot*.86,9,307,.14,.12);rt.appendChild(Pn("polygon",{points:Fa(_t),fill:G?"rgba(174, 212, 242, 0.52)":"rgba(155, 174, 194, 0.56)",stroke:G?"rgba(235, 246, 255, 0.45)":"rgba(255, 255, 255, 0.45)","stroke-width":1.2}));const dt=ot*.78;for(const[ht,tt,te,V]of[[-dt*.85,-dt*.45,dt*.8,dt*.52],[-dt*.3,dt*.82,dt*.45,-dt*.78],[-dt*.15,-dt*.05,dt*.88,-dt*.18]])rt.appendChild(Pn("line",{x1:ht.toFixed(1),y1:tt.toFixed(1),x2:te.toFixed(1),y2:V.toFixed(1),stroke:"rgba(255, 255, 255, 0.72)","stroke-width":1.1,"stroke-linecap":"round"}));st.appendChild(rt);const bt=G?["rgba(68, 128, 178, 0.85)","rgba(118, 174, 218, 0.84)","rgba(198, 228, 250, 0.8)"]:["rgba(54, 70, 88, 0.86)","rgba(104, 124, 144, 0.84)","rgba(176, 192, 208, 0.8)"];for(let ht=0;ht<14;ht++){const tt=ht/14*Math.PI*2+(ht%2?.14:-.11),te=ot*(.85+ht*37%100/125),V=(G?13:16)+ht*5%15,E=V*.5,Mt=Pn("svg",{class:"info-puff-shard-poly",viewBox:"-16 -16 32 32",width:V,height:V});Mt.style.marginLeft=`${-E}px`,Mt.style.marginTop=`${-E}px`,Mt.style.setProperty("--tx",`${(Math.cos(tt)*te).toFixed(1)}px`),Mt.style.setProperty("--ty",`${(Math.sin(tt)*te).toFixed(1)}px`),Mt.style.setProperty("--rot",`${(ht%2?1:-1)*(90+ht*29%130)}deg`),Mt.style.setProperty("--sc",`${(.95+ht%3*.18).toFixed(2)}`);const yt=ht%2===0?3:4,Et=lr(0,0,12.5,yt,503+ht*41,.34,.28);Mt.appendChild(Pn("polygon",{points:Fa(Et),fill:bt[ht%bt.length],stroke:"rgba(255, 255, 255, 0.52)","stroke-width":1,"stroke-linejoin":"miter"})),st.appendChild(Mt)}for(let ht=0;ht<10;ht++){const tt=ht/10*Math.PI*2+.27,te=ot*(1.2+ht%4*.24),V=document.createElement("span");V.className="info-puff-shard",V.style.setProperty("--tx",`${(Math.cos(tt)*te).toFixed(1)}px`),V.style.setProperty("--ty",`${(Math.sin(tt)*te).toFixed(1)}px`),V.style.setProperty("--rot",`${(tt*180/Math.PI+ht*37).toFixed(1)}deg`),ht===1||ht===6?V.style.backgroundColor="rgba(226, 206, 170, 0.88)":ht%2===0?V.style.backgroundColor=G?"rgba(198, 228, 250, 0.88)":"rgba(176, 192, 208, 0.88)":V.style.backgroundColor=G?"rgba(84, 146, 196, 0.9)":"rgba(84, 102, 122, 0.9)",st.appendChild(V)}for(let ht=0;ht<6;ht++){const tt=ht/6*Math.PI*2+.21,te=document.createElement("span");te.className="info-puff-tick",te.style.setProperty("--tx",`${(Math.cos(tt)*ot*1.48).toFixed(1)}px`),te.style.setProperty("--ty",`${(Math.sin(tt)*ot*1.48).toFixed(1)}px`),te.style.setProperty("--ang",`${(tt*180/Math.PI).toFixed(1)}deg`),st.appendChild(te)}e.appendChild(st),window.setTimeout(()=>{st.remove()},300)}let g=null;const x=document.createElement("div");x.className="info-modal-backdrop",x.style.display="none";const _=document.createElement("div");_.className="info-modal",_.setAttribute("role","dialog"),_.setAttribute("aria-modal","true");const v=document.createElement("button");v.type="button",v.className="info-modal-close",v.setAttribute("aria-label","Close");const d=Pn("svg",{viewBox:"-24 -24 48 48",width:46,height:46});d.appendChild(Pn("polygon",{points:Fa(lr(0,0,20,7,777,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"})),d.appendChild(Pn("path",{d:"M-6.5,-6.5 L6.5,6.5 M6.5,-6.5 L-6.5,6.5",stroke:"#141414","stroke-width":3.2,"stroke-linecap":"round"})),v.appendChild(d);const m=document.createElement("div");m.className="info-modal-header";const A=document.createElement("div");A.className="info-modal-badges";const C=document.createElement("h2");C.className="info-modal-title",m.appendChild(A),m.appendChild(C);const w=document.createElement("div");w.className="info-modal-body";const P=document.createElement("p");P.className="info-modal-text";const R=document.createElement("div");R.className="info-modal-photos";const z=document.createElement("div");z.className="info-modal-links",w.appendChild(P),w.appendChild(R),w.appendChild(z),_.appendChild(v),_.appendChild(m),_.appendChild(w),x.appendChild(_),i.appendChild(x);function L(){return g===null?!1:(g=null,x.classList.remove("is-open"),x.style.display="none",!0)}function b(N){const B=l.get(N);if(!B)return!1;g=N,C.textContent=B.name,A.innerHTML="";for(let K=0;K<B.badges.length;K++){const W=Pn("svg",{viewBox:"-22 -22 44 44",width:38,height:38});W.appendChild(Pn("polygon",{points:Fa(lr(0,0,18.5,7,B.seed+131+K*19,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"}));const rt=gu(B.badges[K]);rt.setAttribute("transform","scale(1.12)"),W.appendChild(rt),A.appendChild(W)}const G=B.details||{};P.textContent=G.text||"",P.style.display=G.text?"":"none",R.innerHTML="";const ot=Array.isArray(G.photos)?G.photos:[];R.style.display=ot.length?"":"none";for(const K of ot){const W=document.createElement("img");W.src=typeof K=="string"?K:K.src,W.alt=typeof K=="string"?B.name:K.alt||B.name,W.loading="lazy",R.appendChild(W)}z.innerHTML="";const st=Array.isArray(G.links)?G.links:[];z.style.display=st.length?"":"none";for(const K of st){const W=document.createElement("a");W.className="info-modal-link",W.href=K.url||K.href||"#",W.target="_blank",W.rel="noopener noreferrer",W.textContent=K.label||K.url,z.appendChild(W)}return x.style.display="flex",x.classList.remove("is-open"),_.offsetWidth,x.classList.add("is-open"),!0}v.addEventListener("click",N=>{N.stopPropagation(),L()}),x.addEventListener("pointerdown",N=>{N.stopPropagation()}),x.addEventListener("click",N=>{N.stopPropagation(),N.target===x&&L()}),_.addEventListener("click",N=>{N.stopPropagation()}),window.addEventListener("keydown",N=>{N.key==="Escape"&&g!==null&&L()});function S({id:N,name:B,anchorPos:G=null,anchorPts:ot=null,poleData:st=null,avoidPts:K=[],badges:W=[],details:rt=null,variant:_t="building",showInMapMode:dt=!0,initiallyOpen:bt=!0,maxDistance:ht=160,seed:tt=17,onMore:te=null}){if(!N||l.has(N))return l.get(N);const V=_t==="lift",E=V?t?30:34:c,yt=E+(V?14:u),Et=yt*2,Ft=document.createElement("div");Ft.className=V?"info-bubble info-bubble-lift":"info-bubble",Ft.dataset.bubbleId=N,Ft.style.display="none",Ft.style.width=`${Et}px`,Ft.style.height=`${Et}px`,Ft.style.marginLeft=`${-yt}px`,Ft.style.marginTop=`${-yt}px`;const qt=Pn("svg",{class:"info-bubble-svg",viewBox:`0 0 ${Et} ${Et}`,width:Et,height:Et}),Gt=lr(yt,yt,E,9,tt,.08,.085),I=Fa(Gt),T=vS(Gt,yt+E*.21),{pts:H,cx:O,cy:at}=MS(T,.78,.72,1.2),D=Fa(H),it=Pn("g",{class:"info-bubble-body"});V?(it.appendChild(Pn("polygon",{points:I,fill:"rgba(68, 128, 178, 0.52)"})),it.appendChild(Pn("polygon",{points:I,fill:"rgba(195, 228, 250, 0.14)"}))):(it.appendChild(Pn("polygon",{points:I,fill:"rgba(22, 31, 42, 0.78)"})),it.appendChild(Pn("polygon",{points:I,fill:"url(#info-slate-grain)","fill-opacity":.34})));const mt=wS(B,V?t?7:8:t?8:10),pt=mt.reduce((Se,In)=>Math.max(Se,In.length),0),Ht=V?t?9.8:11:t?14.5:17;let wt=Ht;V?pt>=10?wt=Ht*.78:(pt>=8||mt.length>=3)&&(wt=Ht*.86):pt>=12?wt=Ht*.76:(pt>=9||mt.length>=3)&&(wt=Ht*.86);const oe=wt*1.12,Re=yt-E*.21-(mt.length-1)*oe*.5,ce=Pn("text",{class:"info-bubble-title",x:yt,y:Re,"text-anchor":"middle","dominant-baseline":"central","font-size":wt});for(let Se=0;Se<mt.length;Se++){const In=Pn("tspan",{x:yt,dy:Se===0?0:oe});In.textContent=mt[Se],ce.appendChild(In)}it.appendChild(ce),qt.appendChild(it);const ie=Pn("g",{class:"info-bubble-more",role:"button",tabindex:"0","aria-label":`${B}: More`});ie.appendChild(Pn("polygon",{points:D,transform:V?"translate(0, 1.6)":"translate(0, 2.2)",fill:V?"rgba(14, 34, 56, 0.34)":"rgba(6, 12, 20, 0.48)"})),ie.appendChild(Pn("polygon",{class:"info-bubble-more-bg",points:D,fill:V?"rgba(255, 255, 255, 0.22)":"rgba(56, 78, 98, 0.9)",stroke:V?"none":"rgba(255, 255, 255, 0.36)","stroke-width":V?0:1.25,"stroke-linejoin":"round"}));const fe=Pn("text",{class:"info-bubble-more-label",x:O,y:at,"text-anchor":"middle","dominant-baseline":"central","font-size":V?t?7.5:8.5:t?10:11.5});fe.textContent="More",ie.appendChild(fe),qt.appendChild(ie),qt.appendChild(Pn("polygon",{class:"info-bubble-outline",points:I,fill:"none",stroke:V?"none":"rgba(255, 255, 255, 0.62)","stroke-width":V?0:2.2,"stroke-linejoin":"round"}));const Ee=V?t?13:15.5:t?18:21.5,q=W.length>1?Ee*.84:Ee,Yt=V?W.length>1?.78:.92:W.length>1?1.02:1.22;for(let Se=0;Se<W.length;Se++){const In=(V?-Math.PI*.78:-Math.PI*.77)+Se*.48,Wn=yt+Math.cos(In)*(E*(V?1.03:.94)),fn=yt+Math.sin(In)*(E*(V?1.03:.94)),Bi=Pn("g",{class:"info-bubble-badge",transform:`translate(${Wn.toFixed(1)}, ${fn.toFixed(1)})`}),ni=lr(0,0,q,7,tt+97+Se*29,.09,.08);Bi.appendChild(Pn("polygon",{points:Fa(ni),fill:"url(#info-wood-badge)",stroke:"none"}));const Dn=gu(W[Se]);Dn.setAttribute("transform",`scale(${Yt})`),Bi.appendChild(Dn),qt.appendChild(Bi)}Ft.appendChild(qt),e.appendChild(Ft);const vt=Pn("g",{class:"info-bubble-stem-group"});vt.style.display="none";const Xt=Pn("line",{class:"info-bubble-stem",stroke:V?"rgba(225, 242, 255, 0.55)":"rgba(255, 255, 255, 0.68)","stroke-width":V?1.6:2,"stroke-linecap":"round"}),ae=Pn("circle",{class:"info-bubble-stem-dot",r:V?2.8:3.6,fill:V?"rgba(225, 242, 255, 0.78)":"rgba(255, 255, 255, 0.88)",stroke:V?"rgba(30, 68, 108, 0.35)":"rgba(28, 45, 58, 0.45)","stroke-width":1.2});vt.appendChild(Xt),vt.appendChild(ae),n.appendChild(vt);let Jt=null;if(dt&&W.length>0){const Se=t?8:9,In=Se*1.45,Wn=Math.ceil(Se*2+In*Math.max(0,W.length-1)+6),fn=Math.ceil(Se*2+6);Jt=document.createElement("button"),Jt.type="button",Jt.className="info-map-badge",Jt.dataset.bubbleId=N,Jt.setAttribute("aria-label",B),Jt.style.display="none",Jt.style.width=`${Wn}px`,Jt.style.height=`${fn}px`,Jt.style.marginLeft=`${-Wn*.5}px`,Jt.style.marginTop=`${-fn*.5}px`;const Bi=Pn("svg",{viewBox:`0 0 ${Wn} ${fn}`,width:Wn,height:fn}),ni=Wn*.5-In*(W.length-1)*.5;for(let Dn=0;Dn<W.length;Dn++){const ii=Pn("g",{transform:`translate(${(ni+Dn*In).toFixed(1)}, ${(fn*.5).toFixed(1)})`});ii.appendChild(Pn("polygon",{points:Fa(lr(0,0,Se,7,tt+157+Dn*29,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"}));const Mi=gu(W[Dn]);Mi.setAttribute("transform","scale(0.54)"),ii.appendChild(Mi),Bi.appendChild(ii)}Jt.appendChild(Bi),e.appendChild(Jt)}const Ie=Array.isArray(st)&&st.length>0?st.map(Se=>({base:Se.base instanceof y?Se.base.clone():new y(...Se.base),top:Se.top instanceof y?Se.top.clone():new y(...Se.top),segments:(Se.segments||[]).map(([In,Wn,fn])=>({a:In instanceof y?In.clone():new y(...In),b:Wn instanceof y?Wn.clone():new y(...Wn),r:fn||.13}))})):null,on=Ie?Ie.map(Se=>Se.top.clone()):Array.isArray(ot)&&ot.length>0?ot.map(Se=>Se instanceof y?Se.clone():new y(...Se)):null,gn=G instanceof y?G.clone():Array.isArray(G)?new y(...G):on?on[0].clone():new y,We={id:N,name:B,variant:_t,radius:E,badges:[...W],details:rt,seed:tt,anchorPos:gn,anchorPts:on,poleData:Ie,avoidPts:K.map(Se=>Se instanceof y?Se.clone():new y(...Se)),maxDistance:ht,el:Ft,mapBadgeEl:Jt,stemGroup:vt,stemLine:Xt,stemDot:ae,polyLocalPts:Gt.map(Se=>({x:Se.x-yt,y:Se.y-yt})),isOpen:!!bt,visible:!1,mapBadgeVisible:!1,hasPos:!1,slotIdx:-1,activePoleIdx:-1,preferredPoleIdx:-1,offX:0,offY:0,curX:0,curY:0,lastRenderX:-9999,lastRenderY:-9999,lastMapX:-9999,lastMapY:-9999,lastAnchorX:-9999,lastAnchorY:-9999,lastStemX1:-9999,lastStemY1:-9999,onMore:te},ke=Se=>{Se.stopPropagation(),b(N),typeof We.onMore=="function"&&We.onMore(We)};return ie.addEventListener("pointerdown",Se=>{Se.stopPropagation()}),ie.addEventListener("click",ke),Jt&&(Jt.addEventListener("pointerdown",Se=>{Se.stopPropagation()}),Jt.addEventListener("click",ke)),Ft.addEventListener("pointerdown",Se=>{Se.stopPropagation()}),Ft.addEventListener("click",Se=>{Se.stopPropagation(),Q(N,!0)}),l.set(N,We),We}function U(N,B){N.visible!==B&&(N.visible=B,N.el.style.display=B?"block":"none",N.stemGroup.style.display=B?"":"none")}function Y(N,B){!N.mapBadgeEl||N.mapBadgeVisible===B||(N.mapBadgeVisible=B,N.mapBadgeEl.style.display=B?"block":"none")}function Z(N){const B=l.get(N);return B?(B.isOpen||(B.isOpen=!0,B.hasPos=!1,B.slotIdx=-1,B.activePoleIdx=-1,B.el.classList.remove("is-opening"),B.el.offsetWidth,B.el.classList.add("is-opening")),!0):!1}function Q(N,B=!0){const G=l.get(N);if(!G||!G.isOpen)return!1;G.isOpen=!1,G.el.classList.remove("is-opening");const ot=G.curX,st=G.curY,K=G.hasPos;return U(G,!1),B&&K&&f(ot,st,{isLift:G.variant==="lift",puffRadius:G.radius}),!0}function nt(N,{hidden:B=!1,mapMode:G=!1,dt:ot=1/60}={}){var bt,ht;N.updateMatrixWorld();const st=window.innerWidth,K=window.innerHeight,W=st*.5,rt=K*.5,_t=1-Math.exp(-7*Math.min(Math.max(ot,.001),.05));mu.copy(N.position);let dt=0;for(const tt of l.values()){if(B){U(tt,!1),Y(tt,!1);continue}if(G){if(U(tt,!1),!tt.mapBadgeEl)continue;if(Si.copy(tt.anchorPos).project(N),Si.z<-1||Si.z>1){Y(tt,!1);continue}const fe=(Si.x*.5+.5)*st,Ee=(-Si.y*.5+.5)*K;if(fe<-40||fe>st+40||Ee<-40||Ee>K+40){Y(tt,!1);continue}Y(tt,!0),(Math.abs(fe-tt.lastMapX)>.04||Math.abs(Ee-tt.lastMapY)>.04)&&(tt.lastMapX=fe,tt.lastMapY=Ee,tt.mapBadgeEl.style.transform=`translate3d(${fe.toFixed(2)}px, ${Ee.toFixed(2)}px, 0)`);continue}if(Y(tt,!1),!tt.isOpen){U(tt,!1);continue}let te=0,V=0,E=0,Mt=0,yt=0,Et=0,Ft=0;if(tt.anchorPts&&tt.anchorPts.length>0){let fe=-1,Ee=1/0,q=1/0,Yt=0,vt=0;const Xt=tt.preferredPoleIdx>=0?tt.preferredPoleIdx:tt.activePoleIdx;for(let gn=0;gn<tt.anchorPts.length;gn++){const We=tt.anchorPts[gn],ke=mu.distanceTo(We);if(ke>tt.maxDistance||(Si.copy(We).project(N),Si.z<-1||Si.z>1))continue;const Se=(Si.x*.5+.5)*st,In=(-Si.y*.5+.5)*K;if(Se<24||Se>st-24||In<76||In>K-24)continue;const Wn=ke*1.4+Math.hypot(Se-W,In-rt)*.015+(gn===tt.preferredPoleIdx?-1e3:gn===Xt?-5.5:0);Wn<Ee&&(Ee=Wn,fe=gn,q=ke,Yt=Se,vt=In)}if(tt.preferredPoleIdx=-1,fe<0){tt.hasPos=!1,tt.slotIdx=-1,tt.activePoleIdx=-1,U(tt,!1);continue}const ae=tt.anchorPts[fe];tt.activePoleIdx!==fe&&(tt.activePoleIdx=fe,tt.hasPos=!1,tt.slotIdx=-1),tt.anchorPos.copy(ae),te=q,V=Yt,E=vt;const Jt=(ht=(bt=tt.poleData)==null?void 0:bt[fe])==null?void 0:ht.base;Jt?rr.copy(Jt).project(N):rr.set(ae.x,ae.y-1.2,ae.z).project(N);const Ie=(rr.x*.5+.5)*st,on=(-rr.y*.5+.5)*K;Mt=Math.min(V,Ie)-16,yt=Math.max(V,Ie)+16,Et=Math.min(E-12,on)-10,Ft=Math.max(E,on)+12}else{if(te=mu.distanceTo(tt.anchorPos),te>tt.maxDistance){tt.hasPos=!1,tt.slotIdx=-1,U(tt,!1);continue}if(Si.copy(tt.anchorPos).project(N),Si.z<-1||Si.z>1){U(tt,!1);continue}if(V=(Si.x*.5+.5)*st,E=(-Si.y*.5+.5)*K,V<-120||V>st+120||E<-120||E>K+120){U(tt,!1);continue}Mt=V-18,yt=V+18,Et=E-14,Ft=E+14;const fe=tt.avoidPts;for(let Ee=0;Ee<fe.length;Ee++)if(Si.copy(fe[Ee]).project(N),Si.z>=-1&&Si.z<=1){const q=(Si.x*.5+.5)*st,Yt=(-Si.y*.5+.5)*K;q<Mt&&(Mt=q),q>yt&&(yt=q),Yt<Et&&(Et=Yt),Yt>Ft&&(Ft=Yt)}}const qt=tt.radius,Gt={minX:Mt,maxX:yt,minY:Et,maxY:Ft},I=qt+(tt.variant==="lift"?12:24),T=(Mt+yt)*.5,H=(Et+Ft)*.5;Wi[0].x=T,Wi[0].y=Et-I-14,Wi[1].x=yt+I,Wi[1].y=Et-qt*.65,Wi[2].x=Mt-I,Wi[2].y=Et-qt*.65,Wi[3].x=yt+I+14,Wi[3].y=H-qt*.15,Wi[4].x=Mt-I-14,Wi[4].y=H-qt*.15,Wi[5].x=yt+I,Wi[5].y=Et-I-26,Wi[6].x=Mt-I,Wi[6].y=Et-I-26,Wi[7].x=T+(T<W?qt*1.4:-qt*1.4),Wi[7].y=Et-I-36,Wi[8].x=yt+I,Wi[8].y=Ft+I,Wi[9].x=Mt-I,Wi[9].y=Ft+I;let O=Wi[0].x,at=Wi[0].y,D=0,it=1/0;for(let fe=0;fe<Wi.length;fe++){const Ee=bS(Wi[fe].x,Wi[fe].y,qt,Gt,V,E,st,K,tt.slotIdx===fe,Nl,dt);Ee.score<it&&(it=Ee.score,O=Ee.x,at=Ee.y,D=fe)}tt.slotIdx=D;const mt=O-V,pt=at-E;tt.hasPos?(tt.offX+=(mt-tt.offX)*_t,tt.offY+=(pt-tt.offY)*_t):(tt.offX=mt,tt.offY=pt,tt.hasPos=!0),tt.curX=V+tt.offX,tt.curY=E+tt.offY,dt<Nl.length&&(Nl[dt].x=tt.curX,Nl[dt].y=tt.curY,Nl[dt].r=qt,dt++),U(tt,!0),(Math.abs(tt.curX-tt.lastRenderX)>.04||Math.abs(tt.curY-tt.lastRenderY)>.04)&&(tt.lastRenderX=tt.curX,tt.lastRenderY=tt.curY,tt.el.style.transform=`translate3d(${tt.curX.toFixed(2)}px, ${tt.curY.toFixed(2)}px, 0)`);const Ht=V-tt.curX,wt=E-tt.curY,oe=yS(0,0,Ht,wt,tt.polyLocalPts),Me=tt.curX+oe.x,Re=tt.curY+oe.y;(Math.abs(Me-tt.lastStemX1)>.05||Math.abs(Re-tt.lastStemY1)>.05||Math.abs(V-tt.lastAnchorX)>.05||Math.abs(E-tt.lastAnchorY)>.05)&&(tt.lastStemX1=Me,tt.lastStemY1=Re,tt.lastAnchorX=V,tt.lastAnchorY=E,tt.stemLine.setAttribute("x1",Me.toFixed(2)),tt.stemLine.setAttribute("y1",Re.toFixed(2)),tt.stemLine.setAttribute("x2",V.toFixed(2)),tt.stemLine.setAttribute("y2",E.toFixed(2)),tt.stemDot.setAttribute("cx",V.toFixed(2)),tt.stemDot.setAttribute("cy",E.toFixed(2)));const ie=(te>tt.maxDistance*.88?Math.max(.18,1-(te-tt.maxDistance*.88)/(tt.maxDistance*.12)):1).toFixed(2);tt.el.style.opacity!==ie&&(tt.el.style.opacity=ie,tt.stemGroup.style.opacity=ie)}}function j(N,B,G,ot=42){const st=window.innerWidth,K=window.innerHeight;Vp.set(N/st*2-1,-(B/K)*2+1),kp.setFromCamera(Vp,G);let W=null,rt=-1,_t=1/0,dt=null,bt=ot;for(const ht of l.values())if(!ht.isOpen)if(ht.poleData&&ht.poleData.length>0)for(let tt=0;tt<ht.poleData.length;tt++){const te=ht.poleData[tt];if(G.position.distanceTo(te.top)>ht.maxDistance)continue;const V=te.segments;for(let E=0;E<V.length;E++){const Mt=V[E];if(kp.ray.distanceSqToSegment(Mt.a,Mt.b,Gp,gS)<=Mt.r*Mt.r){const Et=G.position.distanceTo(Gp);Et<_t&&(_t=Et,W=ht.id,rt=tt)}}}else if(ht.anchorPts&&ht.anchorPts.length>0)for(let tt=0;tt<ht.anchorPts.length;tt++){const te=ht.anchorPts[tt];if(G.position.distanceTo(te)>ht.maxDistance||(Si.copy(te).project(G),Si.z<-1||Si.z>1))continue;const V=(Si.x*.5+.5)*st,E=(-Si.y*.5+.5)*K;rr.set(te.x,te.y-1.2,te.z).project(G);const Mt=(rr.x*.5+.5)*st,yt=(-rr.y*.5+.5)*K,Et=SS(N,B,V,E,Mt,yt);Et<bt&&(bt=Et,dt=ht.id,rt=tt)}else{if(Si.copy(ht.anchorPos).project(G),Si.z<-1||Si.z>1||G.position.distanceTo(ht.anchorPos)>ht.maxDistance)continue;const tt=(Si.x*.5+.5)*st,te=(-Si.y*.5+.5)*K,V=Math.hypot(N-tt,B-te);V<bt&&(bt=V,dt=ht.id)}if(W!==null){const ht=l.get(W);return ht&&rt>=0&&(ht.preferredPoleIdx=rt),W}return dt}function lt(N){const B=l.get(N);return B?{id:B.id,name:B.name,variant:B.variant,badges:[...B.badges],isOpen:B.isOpen,visible:B.visible,mapBadgeVisible:B.mapBadgeVisible,activePoleIdx:B.activePoleIdx,screenX:B.curX,screenY:B.curY,anchorX:B.lastAnchorX,anchorY:B.lastAnchorY}:null}function X(){return Array.from(l.keys()).map(N=>lt(N))}return{registerBubble:S,open:Z,dismiss:Q,openModal:b,closeModal:L,isModalOpen:()=>g!==null,update:nt,pickBuildingAtClientXY:j,getBubbleState:lt,list:X}}const TS=676125,AS=54148575e-1,uf=10,xu=6378137,Wp=1/298.257223563,ff=Wp*(2-Wp),kc=ff/(1-ff),Xp=.9996,CS=5e5,PS=21*Math.PI/180;function RS(i,t){const e=TS+i*uf,n=AS-t*uf,s=e-CS,a=n/Xp,r=ff,l=r*r,c=l*r,u=a/(xu*(1-r/4-3*l/64-5*c/256)),f=Math.sqrt(1-r),g=(1-f)/(1+f),x=g*g,_=x*g,v=x*x,d=u+(3*g/2-27*_/32)*Math.sin(2*u)+(21*x/16-55*v/32)*Math.sin(4*u)+151*_/96*Math.sin(6*u)+1097*v/512*Math.sin(8*u),m=Math.sin(d),A=Math.cos(d),C=Math.tan(d),w=xu/Math.sqrt(1-r*m*m),P=C*C,R=kc*A*A,z=xu*(1-r)/Math.pow(1-r*m*m,1.5),L=s/(w*Xp),b=L*L,S=b*L,U=b*b,Y=U*L,Z=U*b,Q=d-w*C/z*(b/2-(5+3*P+10*R-4*R*R-9*kc)*U/24+(61+90*P+298*R+45*P*P-252*kc-3*R*R)*Z/720),nt=PS+(L-(1+2*P+R)*S/6+(5-2*R+28*P-3*R*R+8*kc+24*P*P)*Y/120)/A;return{lat:Q*180/Math.PI,lon:nt*180/Math.PI}}const LS=["map_mode","mx","mz","md","ma"],F0=["mode","west","cx","cy","cz","tx","ty","tz","yaw","pitch"],B0=new Set(["mount","top","seat","center","north","west","fly","orbit"]),O0=new Set(["high","mid","low"]);function k0({x:i,z:t,dist:e,azimDeg:n},s=window.location.href){const o=new URL(s);for(const a of F0)o.searchParams.delete(a);return o.searchParams.set("map_mode","1"),o.searchParams.set("mx",i.toFixed(1)),o.searchParams.set("mz",t.toFixed(1)),o.searchParams.set("md",e.toFixed(1)),o.searchParams.set("ma",n.toFixed(1)),o.toString()}function qp(i,t=window.location.href){const e=new URL(t);for(const s of LS)e.searchParams.delete(s);for(const s of F0)e.searchParams.delete(s);const n=B0.has(i==null?void 0:i.mode)?i.mode:"mount";return e.searchParams.set("mode",n),e.searchParams.set("cx",i.cx.toFixed(2)),e.searchParams.set("cy",i.cy.toFixed(2)),e.searchParams.set("cz",i.cz.toFixed(2)),n==="fly"?(e.searchParams.set("yaw",i.yaw.toFixed(2)),e.searchParams.set("pitch",i.pitch.toFixed(2))):n!=="mount"&&(e.searchParams.set("tx",i.tx.toFixed(2)),e.searchParams.set("ty",i.ty.toFixed(2)),e.searchParams.set("tz",i.tz.toFixed(2)),n==="west"&&O0.has(i.west)&&e.searchParams.set("west",i.west)),e.toString()}function Ba(i,t){const e=i.get(t);if(!e)return null;const n=Number(e);return Number.isFinite(n)?n:null}function IS(i){if(!i)return null;const t=i.get("mode");if(!t||!B0.has(t))return null;const e=Ba(i,"cx"),n=Ba(i,"cy"),s=Ba(i,"cz");if(e===null||n===null||s===null)return null;if(t==="fly"){const u=Ba(i,"yaw"),f=Ba(i,"pitch");return u===null||f===null?null:{mode:t,cx:e,cy:n,cz:s,yaw:u*Math.PI/180,pitch:f*Math.PI/180}}if(t==="mount")return{mode:t,cx:e,cy:n,cz:s};const o=Ba(i,"tx"),a=Ba(i,"ty"),r=Ba(i,"tz");if(o===null||a===null||r===null)return null;const l=i.get("west"),c=O0.has(l)?l:"high";return{mode:t,west:c,cx:e,cy:n,cz:s,tx:o,ty:a,tz:r}}function DS(i){if(!i)return null;const t=i.get("mx"),e=i.get("mz"),n=i.get("md"),s=i.get("ma");if(!t||!e||!n||!s)return null;const o=Number(t),a=Number(e),r=Number(n),l=Number(s);return!Number.isFinite(o)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(l)?null:{x:o,z:a,dist:r,azimRad:l*Math.PI/180}}function V0({x:i,z:t,dist:e,compassDeg:n}){const{lat:s,lon:o}=RS(i,t),a=Math.max(80,Math.round(e*uf)),r=(-n%360+360)%360;return`https://www.google.com/maps/@${s.toFixed(6)},${o.toFixed(6)},${a}a,35y,${r.toFixed(1)}h,1t/data=!3m1!1e3`}async function G0(i){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",t.style.pointerEvents="none",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return t.remove(),e}catch{return!1}}function US({menuEl:i,shareBtn:t,gmapsBtn:e,getMapState:n,onCopyShareUrl:s}){if(!i||!t||!e)return{openAt:()=>{},close:()=>{},isOpen:()=>!1};const o=t.querySelector(".map-ctx-share-status");let a=null,r=0;function l(){r&&(window.clearTimeout(r),r=0),i.classList.remove("is-open"),t.classList.remove("is-copied"),o&&(o.textContent=""),a=null}function c(f,g,x){r&&(window.clearTimeout(r),r=0),t.classList.remove("is-copied"),o&&(o.textContent="");const _=n();a=x?{x:x.x,z:x.z}:{x:_.x,z:_.z},i.classList.add("is-open");const v=Math.max(i.offsetWidth||200,196),d=Math.max(i.offsetHeight||88,84),m=Math.min(f,window.innerWidth-v-8),A=Math.min(g,window.innerHeight-d-8);i.style.left=`${Math.max(8,m)}px`,i.style.top=`${Math.max(8,A)}px`}function u(){const f=n();return{x:a?a.x:f.x,z:a?a.z:f.z,dist:f.dist,azimDeg:f.azimDeg,compassDeg:f.compassDeg}}return t.addEventListener("pointerdown",f=>f.stopPropagation()),t.addEventListener("click",async f=>{f.stopPropagation();const g=k0(u());await G0(g),s==null||s(g),t.classList.add("is-copied"),o&&(o.textContent="Copied"),r&&window.clearTimeout(r),r=window.setTimeout(()=>{r=0,l()},650)}),e.addEventListener("pointerdown",f=>f.stopPropagation()),e.addEventListener("click",f=>{f.stopPropagation();const g=V0(u());l(),e.blur(),window.open(g,"_blank","noopener,noreferrer")}),window.addEventListener("pointerdown",f=>{i.classList.contains("is-open")&&!i.contains(f.target)&&l()}),window.addEventListener("keydown",f=>{f.key==="Escape"&&i.classList.contains("is-open")&&l()}),{openAt:c,close:l,isOpen:()=>i.classList.contains("is-open")}}const ua=6,Wl=21,Kc=14.5,Vc=ue.degToRad(48.857),zS=23.39,NS=30,_u=ue.degToRad(-12.7),FS=-14.2,df=new y(.38,.62,.68).normalize(),H0=new Ut,W0=new Ut,X0=new Ut,q0=new Ut,Y0=new Ut,Z0=new Ut,j0=new Ut,K0=new Ut,$0=new Ut,Q0=new Ut,J0=new Ut,tm=new Ut,em=new Ut,nm=new Ut,im=new Ut,sm=new Ut,om=new Ut,am=new Ut,rm=new Ut,lm=new Ut,cm=new Ut,hm=new Ut,ka=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#6c7c9c",hemiInt:.68,fillCol:"#6d82ab",fillInt:.22,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8a4a",sunInt:1.25,hemiSky:"#9f96b8",hemiGnd:"#bda3a6",hemiInt:.82,fillCol:"#c7a9ab",fillInt:.3,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffe2d1",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffb36e",sunInt:1.95,hemiSky:"#bdc0d9",hemiGnd:"#d9cbc4",hemiInt:.96,fillCol:"#dfd0c7",fillInt:.34,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff5ee",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.62,dynShadowInt:.66,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe4c2",sunInt:2.65,hemiSky:"#b4d0ee",hemiGnd:"#dce4ed",hemiInt:1.12,fillCol:"#ccdcf0",fillInt:.38,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff9ef",sunInt:3,hemiSky:"#b6d3f0",hemiGnd:"#e4ebf2",hemiInt:1.2,fillCol:"#d0dff0",fillInt:.42,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.72,dynShadowInt:.76,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#fff1db",sunInt:2.85,hemiSky:"#b8d1eb",hemiGnd:"#dfe6ee",hemiInt:1.14,fillCol:"#cfddf0",fillInt:.4,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffbf7",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb86c",sunInt:2.35,hemiSky:"#b8b6d1",hemiGnd:"#d8c6be",hemiInt:.98,fillCol:"#dfc6b8",fillInt:.36,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffefe1",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.62,dynShadowInt:.66,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff8445",sunInt:1.25,hemiSky:"#9c93b4",hemiGnd:"#b89fa3",hemiInt:.82,fillCol:"#c4a4a6",fillInt:.3,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffe0d4",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#687899",hemiInt:.68,fillCol:"#6980ab",fillInt:.22,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],Gc=new y,el=new y,_n={hours:Kc,formatted:"14:30",sunDir:new y,lightDir:new y,sunAltitudeDeg:23.9,sunColor:new Ut,sunIntensity:2.8,hemiSkyColor:new Ut,hemiGroundColor:new Ut,hemiIntensity:.96,fillColor:new Ut,fillIntensity:.34,zenithColor:new Ut,horizonColor:new Ut,sunGlowColor:new Ut,fogColor:new Ut,mistColor:new Ut,snowColor:new Ut,trailTint:new Ut,mistOpacity:.34,staticShadowStrength:.7,dynamicShadowIntensity:.74,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function um(i){const t=ue.clamp(i,ua,Wl);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function fm(i,t=new y){const e=i*60+FS+4*(zS-NS),n=ue.degToRad(e/4-180),s=Math.sin(Vc)*Math.sin(_u)+Math.cos(Vc)*Math.cos(_u)*Math.cos(n),o=Math.asin(ue.clamp(s,-1,1)),a=Math.max(1e-5,Math.cos(o)),r=(Math.sin(_u)-Math.sin(o)*Math.sin(Vc))/(a*Math.cos(Vc));let l=Math.acos(ue.clamp(r,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(a*Math.sin(l),Math.sin(o),-a*Math.cos(l)).normalize(),t}const dm=new Ut("#5a6b44");function ts(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function pf(i,t=0){const e=ue.clamp(i,ua,Wl);let n=0;for(let x=0;x<ka.length-1;x++)e>=ka[x].h&&(n=x);const s=Math.min(ka.length-1,n+1),o=ka[n],a=ka[s],r=n===s?0:(e-o.h)/Math.max(1e-4,a.h-o.h),l=r*r*(3-2*r);fm(e,Gc),_n.hours=e,_n.formatted=um(e),_n.sunDir.copy(Gc),_n.sunAltitudeDeg=ue.radToDeg(Math.asin(ue.clamp(Gc.y,-1,1)));const c=ue.lerp(o.moonMix,a.moonMix,l);el.copy(Gc),el.y<.05&&(el.y=.05,el.normalize()),el.lerp(df,c).normalize(),_n.lightDir.copy(el),ts(_n.sunColor,H0,W0,o.sunCol,a.sunCol,l),ts(_n.hemiSkyColor,X0,q0,o.hemiSky,a.hemiSky,l),ts(_n.hemiGroundColor,Y0,Z0,o.hemiGnd,a.hemiGnd,l),t>0&&_n.hemiGroundColor.lerp(dm,Math.min(1,t)*.65),ts(_n.fillColor,j0,K0,o.fillCol,a.fillCol,l),ts(_n.zenithColor,$0,Q0,o.zenCol,a.zenCol,l),ts(_n.horizonColor,J0,tm,o.horCol,a.horCol,l),ts(_n.sunGlowColor,em,nm,o.glowCol,a.glowCol,l),ts(_n.fogColor,im,sm,o.fogCol,a.fogCol,l),ts(_n.mistColor,om,am,o.mistCol,a.mistCol,l),ts(_n.snowColor,rm,lm,o.snowCol,a.snowCol,l),ts(_n.trailTint,cm,hm,o.trailTint,a.trailTint,l),_n.sunIntensity=ue.lerp(o.sunInt,a.sunInt,l),_n.hemiIntensity=ue.lerp(o.hemiInt,a.hemiInt,l),_n.fillIntensity=ue.lerp(o.fillInt,a.fillInt,l),_n.mistOpacity=ue.lerp(o.mistOpacity,a.mistOpacity,l);const u=Math.min(1,Math.max(0,t)),f=ue.lerp(o.staticShadow,a.staticShadow,l),g=ue.lerp(o.dynShadowInt,a.dynShadowInt,l);return _n.staticShadowStrength=ue.lerp(f,Math.min(.92,f+.16),u),_n.dynamicShadowIntensity=ue.lerp(g,Math.min(.95,g+.16),u),_n.dynamicShadowRadius=ue.lerp(o.dynRadius,a.dynRadius,l),_n.starAlpha=ue.lerp(o.starAlpha,a.starAlpha,l),_n.windowEmissive=ue.lerp(o.winEmissive,a.winEmissive,l),_n.exposure=ue.lerp(o.exposure,a.exposure,l),_n}const vu=new y,nl=new y;function BS(i,t=0){const e=(i%1+1)%1;if(e<=.75)return pf(ua+e/.75*(Wl-ua),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=ka[ka.length-1],a=ka[0];fm(ua,vu),nl.copy(vu),nl.y<.05&&(nl.y=.05,nl.normalize()),nl.lerp(df,a.moonMix).normalize(),_n.hours=ua,_n.formatted=um(ua),_n.sunDir.copy(vu),_n.lightDir.copy(df).lerp(nl,s).normalize(),_n.sunAltitudeDeg=ue.radToDeg(Math.asin(ue.clamp(_n.sunDir.y,-1,1))),ts(_n.sunColor,H0,W0,o.sunCol,a.sunCol,s),ts(_n.hemiSkyColor,X0,q0,o.hemiSky,a.hemiSky,s),ts(_n.hemiGroundColor,Y0,Z0,o.hemiGnd,a.hemiGnd,s),t>0&&_n.hemiGroundColor.lerp(dm,Math.min(1,t)*.65),ts(_n.fillColor,j0,K0,o.fillCol,a.fillCol,s),ts(_n.zenithColor,$0,Q0,o.zenCol,a.zenCol,s),ts(_n.horizonColor,J0,tm,o.horCol,a.horCol,s),ts(_n.sunGlowColor,em,nm,o.glowCol,a.glowCol,s),ts(_n.fogColor,im,sm,o.fogCol,a.fogCol,s),ts(_n.mistColor,om,am,o.mistCol,a.mistCol,s),ts(_n.snowColor,rm,lm,o.snowCol,a.snowCol,s),ts(_n.trailTint,cm,hm,o.trailTint,a.trailTint,s),_n.sunIntensity=ue.lerp(o.sunInt,a.sunInt,s),_n.hemiIntensity=ue.lerp(o.hemiInt,a.hemiInt,s),_n.fillIntensity=ue.lerp(o.fillInt,a.fillInt,s),_n.mistOpacity=ue.lerp(o.mistOpacity,a.mistOpacity,s);const r=Math.min(1,Math.max(0,t)),l=ue.lerp(o.staticShadow,a.staticShadow,s),c=ue.lerp(o.dynShadowInt,a.dynShadowInt,s);return _n.staticShadowStrength=ue.lerp(l,Math.min(.92,l+.16),r),_n.dynamicShadowIntensity=ue.lerp(c,Math.min(.95,c+.16),r),_n.dynamicShadowRadius=ue.lerp(o.dynRadius,a.dynRadius,s),_n.starAlpha=ue.lerp(o.starAlpha,a.starAlpha,s),_n.windowEmissive=ue.lerp(o.winEmissive,a.winEmissive,s),_n.exposure=ue.lerp(o.exposure,a.exposure,s),_n}async function Hc(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function OS(){var br,Er;const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=i.get("map_mode"),n=i.has("map_mode")&&e!=="0"&&e!=="false"||window.location.hash.includes("map_mode");let s=n?DS(i):null,o=n?null:IS(i);const a=(i.get("rivers")||"flat").toLowerCase(),r=a==="nowater"||a==="off"?a:"flat",l=i.get("perf")==="1",c=document.getElementById("app"),u=new Dy({antialias:!t,powerPreference:"high-performance"});u.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),u.setSize(window.innerWidth,window.innerHeight),u.toneMapping=$p,u.toneMappingExposure=1.02,u.shadowMap.enabled=!n,u.shadowMap.type=jo,c.appendChild(u.domElement);const f=l?pS(u):null,g=Ww({renderer:u,isMobile:t}),x=68e-5,_=18e-5,v=new y0;v.fog=new Ef("#d2e2f2",x);const d=new mo(42,window.innerWidth/window.innerHeight,.5,4e3);let m=Kc;const A=pf(m),C=A.lightDir.clone(),w=jy(A.sunDir);v.add(w);const P=new Jd("#ffefd6",A.sunIntensity);P.position.copy(C).multiplyScalar(300),P.castShadow=!n;const R=t?512:1024;P.shadow.mapSize.set(R,R),P.shadow.camera.near=25,P.shadow.camera.far=520,P.shadow.camera.left=-185,P.shadow.camera.right=185,P.shadow.camera.top=185,P.shadow.camera.bottom=-185,P.shadow.bias=-4e-4,P.shadow.normalBias=.008,P.shadow.radius=A.dynamicShadowRadius*1.75,P.shadow.blurSamples=t?6:8,P.shadow.intensity=n?0:A.dynamicShadowIntensity,v.add(P),v.add(P.target);const z=new Wx("#7caee5","#b0c7de",A.hemiIntensity);v.add(z);const L=new Jd("#b0cce9",A.fillIntensity);L.position.set(220,120,-210),v.add(L);const b=kw({renderer:u,scene:v,sun:P,sunDir:C,isMobile:t}),S=new Hx,U=k=>`./assets/${k}`,Y=n?15:16;let Z=0;const Q=k=>Promise.resolve(k).then(Dt=>{var se;return(se=window.__loader)==null||se.progress(++Z/Y),Dt}),[nt,j,lt,X,N,B,G,ot,st,K,W,rt,_t,dt,bt,ht]=await Promise.all([Q(fetch(U("sim_meta.json")).then(k=>k.json())),Q(Hc(U("terrain_hi_u16.bin"),Uint16Array)),Q(Hc(U("horizon_lo.bin"),Float32Array)),Q(Hc(U("horizon_lo_idx.bin"),Uint32Array)),Q(fetch(U("trees_chunks.json")).then(k=>k.json())),Q(Hc(U("trees_chunks_u16.bin"),Uint16Array)),Q(fetch(U("lifts_sim.json")).then(k=>k.json())),n?Promise.resolve(null):Q(fetch(U("ski_graph.json")).then(k=>k.json())),Q(fetch(U("landmarks.json")).then(k=>k.json())),Q(fetch(U("paths__fused/routes.json")).then(k=>k.json())),Q(S.loadAsync(U("terrain_normal_3m.png"))),Q(S.loadAsync(U("terrain_surface_3m.png"))),Q(S.loadAsync(U("terrain_road_3m.png"))),Q(S.loadAsync(U("terrain_stream_sdf.png")).catch(()=>null)),Q(S.loadAsync(U("terrain_summer_3m.jpg"))),Q(fetch(U("streams.json")).then(k=>k.json()).catch(()=>null))]),{width_u:tt,height_u:te,rows:V,cols:E,z_min_u:Mt,z_max_u:yt}=nt.terrain,Et=new Float32Array(V*E),Ft=yt-Mt;for(let k=0;k<Et.length;k++)Et[k]=Mt+j[k]/65535*Ft;const qt=new y(nt.summit_top_3[0],0,nt.summit_top_3[2]),Gt=ue.degToRad(26),I=ue.degToRad(60),T=ue.degToRad(40),H=ue.degToRad(60),O=qt.clone(),at=qt.clone().add(new y(120,194,-144));d.position.copy(at);const D=new zy(d,u.domElement),it={...D.mouseButtons},mt={...D.touches};D.target.copy(O),D.enableDamping=!0,D.dampingFactor=.06,D.enablePan=!1,D.screenSpacePanning=!1,D.zoomToCursor=!1,D.minDistance=85,D.maxDistance=460,D.minPolarAngle=Gt,D.maxPolarAngle=I,D.update();const pt=new Os(0,0,0,"YXZ");function Ht(k,Dt){const se=k.x-qt.x,ye=k.y-qt.y,zt=k.z-qt.z,de=Math.max(1e-4,Math.hypot(se,ye,zt)),sn=Math.acos(ue.clamp(ye/de,-1,1)),tn=ue.clamp((sn-Gt)/(I-Gt),0,1),rn=ue.lerp(T,H,tn),Cn=Math.atan2(se,zt),Ve=-(Math.PI*.5-rn);return pt.set(Ve,Cn,0,"YXZ"),Dt.setFromEuler(pt)}Ht(d.position,d.quaternion);const wt=t?2:1,oe=Math.floor((V-1)/wt)+1,Me=Math.floor((E-1)/wt)+1,Re=ht?eS(ht,tt,te):null,ce=ht&&Re&&r!=="off"?nS({streamsData:ht,streamField:Re,terrainHiY:Et,rows:V,cols:E,mRows:oe,mCols:Me,meshStep:wt,widthU:tt,heightU:te,isMobile:t}):null,ie=(k,Dt)=>{const se=Math.max(0,Math.min(1,k/tt+.5))*(Me-1),ye=Math.max(0,Math.min(1,Dt/te+.5))*(oe-1),zt=Math.min(Me-2,Math.floor(se)),de=Math.min(oe-2,Math.floor(ye));if(ce&&ce.isSwappedCell(de,zt)){const qo=ce.sampleValleyY(de,zt,se,ye);if(qo!==null)return qo}const sn=se-zt,tn=ye-de,rn=Math.min(E-1,zt*wt),Cn=Math.min(E-1,(zt+1)*wt),Ve=Math.min(V-1,de*wt),Ne=Math.min(V-1,(de+1)*wt),xn=Et[Ve*E+rn],un=Et[Ne*E+rn],Xn=Et[Ne*E+Cn],Gn=Et[Ve*E+Cn];return sn+tn<=1?xn+sn*(Gn-xn)+tn*(un-xn):Xn+(1-sn)*(un-Xn)+(1-tn)*(Gn-Xn)},fe=(k,Dt,se)=>{const ye=t?.9:.6,zt=ie(k-ye,Dt),de=ie(k+ye,Dt),sn=ie(k,Dt-ye),tn=ie(k,Dt+ye);return se.set(zt-de,2*ye,sn-tn).normalize()},Ee=Ky(W,rt,_t,bt,C,{useValleyNormalBlend:!!(ce&&ce.swappedCount>0),streamTex:r==="flat"?dt:null}),q=fS({terrainHiY:Et,rows:V,cols:E,mRows:oe,mCols:Me,meshStep:wt,widthU:tt,heightU:te,terrMat:Ee,springCarve:ce});v.add(q.group);const Yt=ht&&r==="flat"?aS(ht,ie,{snowMixUniform:Ee.userData.snowMixUniform}):null;Yt!=null&&Yt.mesh&&v.add(Yt.mesh);const vt=nt.horizon.n_verts,Xt=new Float32Array(vt*3),ae=new Float32Array(vt*3),Jt=new Float32Array(vt*3),Ie=new Ut("#eef4fb"),on=new Ut("#395047"),gn=new Ut("#4f7039"),We=new Ut("#28402d"),ke=new Ut;for(let k=0;k<vt;k++){const Dt=k*4;Xt[k*3+0]=lt[Dt+0],Xt[k*3+1]=lt[Dt+1],Xt[k*3+2]=lt[Dt+2];const se=lt[Dt+3],ye=Math.min(1,Math.max(0,(lt[Dt+1]-10)/48));ke.copy(Ie).lerp(on,se*(.78-.28*ye)),ae[k*3+0]=ke.r,ae[k*3+1]=ke.g,ae[k*3+2]=ke.b,ke.copy(gn).lerp(We,Math.min(1,se*1.15)),Jt[k*3+0]=ke.r,Jt[k*3+1]=ke.g,Jt[k*3+2]=ke.b}const Se=new li;Se.setAttribute("position",new Ye(Xt,3)),Se.setAttribute("color",new Ye(ae,3)),Se.setAttribute("aSummerColor",new Ye(Jt,3)),Se.setIndex(new Ye(X,1)),Se.computeVertexNormals();const In=$y(),Wn=new nn(Se,In);Wn.receiveShadow=!0,v.add(Wn);const fn=Uw({chunksMeta:N,treesU16:B,isMobile:t,enableExpSnowStrip:uu});v.add(fn.group);const Bi=tw(),ni=ew(),Dn=sw(G,Bi,ie,ni,{sampleTerrainNormal:fe,snowMixUniform:Ee.userData.snowMixUniform,sunDirUniform:Ee.userData.sunDirUniform,enableExpPoleShader:uu});v.add(Dn.group);const ii=ww(st,Bi,ie,Ee.userData.snowMixUniform,{enableExpHutBreak:uu});v.add(ii.group);const Mi=tS({mapRoutesData:K,sampleTerrainY:ie,horizonMesh:Wn});v.add(Mi.group);const bi=ES({container:document.body,isMobile:t}),Oi=(st.huts||[]).find(k=>Number(k.osm_id)===194251368||k.kind==="center_station_house");if(Oi){const[k,Dt,se]=Oi.pos,ye=(Oi.length_u||1.9)*.55,zt=(Oi.width_u||.96)*.55,de=(Oi.height_u||.64)+.25,sn=Oi.yaw||0,tn=Math.cos(sn),rn=Math.sin(sn),Cn=[[k,Dt+de,se]];for(const Ve of[-1,1])for(const Ne of[-1,1]){const xn=Ve*ye,un=Ne*zt,Xn=k+xn*tn+un*rn,Gn=se-xn*rn+un*tn;Cn.push([Xn,Dt,Gn],[Xn,Dt+de,Gn])}for(const Ve of G)if(Ve.id===1||Ve.id===8){const Ne=(br=Ve.pylons)==null?void 0:br[0];Ne!=null&&Ne.pos&&Cn.push(Ne.pos,[Ne.pos[0],Ne.pos[1]+1.1,Ne.pos[2]])}bi.registerBubble({id:"center_ticket_house",name:"Каса «Центр»",anchorPos:[k,Dt+de*.85,se],avoidPts:Cn,badges:["skipass"],details:{text:"Нащо тобі ще одна каса?"},initiallyOpen:!0,maxDistance:21.5,seed:194251368})}for(const k of G){if(k.type!=="t-bar"&&k.type!=="chair_lift")continue;const Dt=k.type==="chair_lift",se=(Er=Dn.liftPolesById)==null?void 0:Er.get(k.id);if(!se||se.length===0)continue;const ye=Dt?"Крісельний витяг":k.name.replace(/^Бугель\s*/i,"").replace(/\s*\([^)]*\)\s*/g,"").replace(/["«»]/g,"").trim();bi.registerBubble({id:`lift_${k.id}`,name:ye,variant:"lift",poleData:se,badges:[],showInMapMode:!1,details:{text:k.name},initiallyOpen:!0,maxDistance:28,seed:700+k.id*37})}b.attachToScene(v,{skipObjects:[w,Wn,Mi.group,fn.group],spruceMat:fn.treeMat});let es=ot,Ui=null,Ei=null,yn=null,dn=null,ci=null,wi=[],F=[],ft=!1,Lt=null;const kt=new y,ut=new Ut;let ve=0,we="winter",re="winter",Le=!1,Ke=0;const cn=2.2,pn=9;let On=0,qn=Kc,wn=null,gi=!1,Tn=n,$e=!1,si=null,kn=n?"map":"mount",xi="high",fi=null,$=!1,gt=!1;const It=Zy({timeMinH:ua,timeMaxH:Wl,getCurrentTimeH:()=>m,getFollowingDog:()=>$,getFollowedSkierId:()=>fi,onSelectViewMode:(k,Dt)=>_r(k,Dt),onTimeChange:(k,Dt)=>Ze(k,{immediateBake:Dt}),onToggleDof:()=>vn(!$e),onFollowDog:()=>_a(),onSwitchSeason:()=>gl(),onToggleLowGraphics:()=>wo(!gi),onResetMapView:()=>Uo({immediate:!1}),onRotateMap:k=>ks(k)});It.setLowGraphicsActive(Tn);function _e(k){const Dt=!!k;yn&&(yn.group.visible=Dt),dn&&(dn.group.visible=Dt&&we==="winter"),Ui&&(Ui.mesh.visible=Dt&&we==="winter"),Ei&&(Ei.points.visible=Dt),ci&&(ci.group.visible=Dt)}async function Te(){if(!ft)return Lt||(Lt=(async()=>{es||(es=await fetch(U("ski_graph.json")).then(k=>k.json())),Ui=fw(t,ie),v.add(Ui.mesh),Ei=mw(t),v.add(Ei.points),yn=lw(Dn,es,ie,fe,Ui,t,Ei,st,ni,fn.treeObstacles,{onHitTree:fn.stripTreeSnow,onHitHut:ii.hideHut,onHitPole:Dn.markPoleBlack}),v.add(yn.group),dn=Tw({skiGraph:es,liftsData:G,landmarksData:st,treeObstacles:fn.treeObstacles,sampleTerrainY:ie,sampleTerrainNormal:fe,sprayController:Ei}),v.add(dn.group),ci=cw(tt,te,t),v.add(ci.group),b.attachToScene(yn.group),b.attachToScene(dn.group),wi=yn.pickableMeshes,F=dn.pickableMeshes,ft=!0,we==="summer"&&yn.setSeason("summer"),_e(!gt),Ze(m,{skipForestBake:!0})})(),Lt)}n||await Te();function ge(){return wn||(wn=Pw({summerImg:bt.image,surfaceImg:rt.image,roadImg:_t.image,landmarksData:st,streamField:Re,widthU:tt,heightU:te,sampleTerrainY:ie,sampleTerrainNormal:fe,isMobile:t}),b.attachToMaterial(wn.shrubMat,{normalBias:.02,depthBias:-15e-5}),v.add(wn.group),wn)}function je(k){const Dt=ue.clamp(k,0,1),se=1-Dt;Ee.userData.snowMixUniform.value=se,fn.treeMat.userData.treeSnowUniform.value=se,fn.treeMat.userData.treeScaleUniform.value=1+.1*Dt,In.userData.summerTUniform.value=Dt;const ye=ue.smoothstep(Dt,0,.55);ci&&ci.setSnowOpacity(1-ye);const zt=se>.35;if(ii.setSnowVisible(zt),Dn.setSnowVisible(zt),wn||Dt>.74){const de=ge(),sn=ue.smoothstep(Dt,.74,1);de.setGrowth(sn)}}function Ze(k,{immediateBake:Dt=!1,skipForestBake:se=!1,todOverride:ye=null}={}){m=ue.clamp(k,ua,Wl);const zt=ye||pf(m,On);P.color.copy(zt.sunColor),P.intensity=zt.sunIntensity,P.shadow.radius=zt.dynamicShadowRadius*1.75,P.shadow.intensity=Tn?0:zt.dynamicShadowIntensity,z.color.copy(zt.hemiSkyColor),z.groundColor.copy(zt.hemiGroundColor),z.intensity=zt.hemiIntensity,L.color.copy(zt.fillColor),L.intensity=zt.fillIntensity,u.toneMappingExposure=zt.exposure,v.fog.color.copy(zt.fogColor),document.body.style.background=`#${zt.fogColor.getHexString()}`;const de=w.material.uniforms;de.uZenith.value.copy(zt.zenithColor),de.uHorizon.value.copy(zt.horizonColor),de.uSunGlow.value.copy(zt.sunGlowColor),de.uStarAlpha.value=zt.starAlpha,de.uSunDir.value.copy(zt.sunDir);const sn=ue.clamp((zt.sunIntensity*.24+zt.hemiIntensity*.55)/1.28,.36,1);ut.copy(zt.snowColor).multiplyScalar(sn),ci&&ci.setTimeColors(zt.mistColor,zt.snowColor,zt.mistOpacity),Ui&&Ui.setTimeColors(zt.fogColor,zt.trailTint),Dn.setTimeColors(zt.fogColor,zt.trailTint,zt.sunIntensity),Ei&&Ei.setTimeColors(zt.fogColor,ut),ii.setTimeColors(zt.fogColor,ut),Yt&&Yt.setLighting(zt.fogColor,ut),ii.setNightGlow(zt.windowEmissive),yn&&yn.setNightGlow(zt.windowEmissive),b.setStaticShadowStrength(Tn?0:zt.staticShadowStrength),It.setTimeDisplay(m,zt.formatted),b.setSunDirection(zt.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Ee}),!(se||Tn)&&(Dt?(ve&&(cancelAnimationFrame(ve),ve=0),b.setSunDirection(zt.lightDir,{forestCtrl:fn,skyDome:null,terrainMat:Ee})):(kt.copy(zt.lightDir),ve||(ve=requestAnimationFrame(()=>{ve=0,b.setSunDirection(kt,{forestCtrl:fn,skyDome:null,terrainMat:Ee})}))))}Ze(Kc,{immediateBake:!0});const hn=new y,Je=new y;function vn(k){$e=!!k,$e||(si=null),It.setDofActive($e)}function an(k){fi!==null&&fi!==k&&yn.defocusTempSleigher(fi),fi=k}function oi(k,Dt){const se=yn.getSkierStatus(Dt);return k!=null&&k.name?`Following ${se}`:`Following #${Dt+1} - ${se}`}let Un=null;const De=new y,Mn=at.clone(),en=O.clone(),Ge=new nh,An=new Ln,zn=new y(0,1,0),jn=new y,ei=new y,Is=new y,zi=new y(0,1,0);let $i=360;function ks(k){!gt||Kn!=="none"||!Number.isFinite(k)||Math.abs(k)<1e-6||(Is.subVectors(d.position,D.target),Is.applyAxisAngle(zi,k),d.position.copy(D.target).add(Is),d.lookAt(D.target),D.update(),Ds())}function Io(k,Dt){const se=Mi.bounds;k.set(se.centerX,se.centerY,se.centerZ);const ye=ue.degToRad(d.fov),zt=Math.max(1e-4,Math.tan(ye*.5)),de=Math.max(1e-4,zt*d.aspect),sn=se.spanW*.5*1.15/de,tn=se.spanH*.5*1.24/zt,rn=Math.max(sn,tn)+Math.max(0,se.maxY-se.centerY);return Ge.set(rn,Oc,ih),Dt.setFromSpherical(Ge).add(k),rn}function Do(k){var se,ye;const Dt=t||!!((ye=(se=window.matchMedia)==null?void 0:se.call(window,"(pointer: coarse)"))!=null&&ye.matches);D.enableDamping=!Dt,D.enableRotate=!1,D.enablePan=!0,D.enableZoom=!0,D.screenSpacePanning=!1,D.zoomToCursor=!0,D.mouseButtons.LEFT=Ha.PAN,D.mouseButtons.RIGHT=Ha.PAN,D.touches.ONE=Va.PAN,D.touches.TWO=Va.DOLLY_PAN,D.minPolarAngle=Oc,D.maxPolarAngle=Oc,D.minAzimuthAngle=-1/0,D.maxAzimuthAngle=1/0,D.minDistance=42,D.maxDistance=Math.max(k*1.75,520)}function Qi(){D.enableDamping=!0,D.enableRotate=!0,D.enableZoom=!0,D.screenSpacePanning=!1,D.zoomToCursor=!1,D.minAzimuthAngle=-1/0,D.maxAzimuthAngle=1/0,D.mouseButtons.LEFT=it.LEFT,D.mouseButtons.MIDDLE=it.MIDDLE,D.mouseButtons.RIGHT=it.RIGHT,D.touches.ONE=mt.ONE,D.touches.TWO=mt.TWO}let is=ue.radToDeg(ih);function Ds(){jn.set(1,0,0).applyQuaternion(d.quaternion),ei.set(0,1,0).applyQuaternion(d.quaternion);const k=ue.radToDeg(Math.atan2(-jn.z,-ei.z));is=k,It.setCompassAngle(k)}function Zs(){const k=d.position.distanceTo(D.target),Dt=ue.radToDeg(Math.atan2(d.position.x-D.target.x,d.position.z-D.target.z));return{x:D.target.x,z:D.target.z,dist:k,azimDeg:Dt,compassDeg:is}}function js(){return Bn?{mode:"fly",cx:d.position.x,cy:d.position.y,cz:d.position.z,yaw:ue.radToDeg(ls),pitch:ue.radToDeg(Xi)}:Un!==null?{mode:kn||"mount",west:xi,cx:d.position.x,cy:d.position.y,cz:d.position.z,tx:D.target.x,ty:D.target.y,tz:D.target.z}:fi!==null||$?{mode:"orbit",cx:d.position.x,cy:d.position.y,cz:d.position.z,tx:D.target.x,ty:D.target.y,tz:D.target.z}:{mode:"mount",cx:d.position.x,cy:d.position.y,cz:d.position.z}}function Uo({immediate:k=!1}={}){It.closeMenus(),Bn&&cs(),kn==="mount"&&Kn!=="to_mount"&&(Mn.copy(d.position),en.copy(qt)),an(null),$=!1,Un=null,si=null,It.setFollowPillVisible(!1),gt=!0,vr({skipForestBake:!0}),It.setMapModeActive(!0),Mi.setVisible(!0),_e(!1),v.fog.density=_,u.domElement.style.cursor="grab",$i=Io(Ti,xs);let Dt=$i;if(k&&s){const se=s;s=null;const ye=Mi.bounds,zt=45;Ti.set(ue.clamp(se.x,ye.minX-zt,ye.maxX+zt),ye.centerY,ue.clamp(se.z,ye.minZ-zt,ye.maxZ+zt)),Dt=ue.clamp(se.dist,42,Math.max($i*1.75,520)),Ge.set(Dt,Oc,se.azimRad),xs.setFromSpherical(Ge).add(Ti)}An.lookAt(xs,Ti,zn),Nn.setFromRotationMatrix(An),k?(Kn="none",D.target.copy(Ti),d.position.copy(xs),d.quaternion.copy(Nn),Do($i),D.update(),Ds(),Mi.update(d,Dt,$i,!0)):(Qi(),D.enablePan=!1,D.zoomToCursor=!1,Kn="to_map",so=0,No=.85,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion)),Mo("map",!k)}function zo(){gt&&(Qs.close(),gt=!1,It.setMapModeActive(!1),Mi.setVisible(!1),v.fog.density=x,Qi(),vr(),ft&&_e(!0))}let Kn="none",so=0,No=.7;const Fo=new y,_o=new y,xs=new y,Ti=new y,vo=new Vi,Nn=new Vi;let Ae=0,Bn=!1,ls=0,Xi=0;const Zi=new Set,_s=new Os(0,0,0,"YXZ"),Gi=new y,Qe=new y,bs=new y,Es=new y,Sn=new y,Fn=1,qi=.2,di=document.getElementById("fly-hint"),Vn=document.getElementById("fly-joy"),Hn=document.getElementById("fly-joy-knob"),ri=document.getElementById("fly-vert"),yi=document.getElementById("fly-vert-knob");let Ai=0;const Ni={jx:0,jy:0,v:0};t&&document.body.classList.add("is-fly-touch");function $n(){t||!di||window.matchMedia("(pointer: coarse)").matches||(di.classList.add("is-visible"),clearTimeout(Ai),Ai=setTimeout(()=>di.classList.remove("is-visible"),6e3))}function cs(){Bn=!1,D.enabled=!0,Zi.clear(),Ni.jx=Ni.jy=Ni.v=0,clearTimeout(Ai),di&&di.classList.remove("is-visible"),document.body.classList.remove("is-flying"),u.domElement.style.cursor="",Hn&&(Hn.style.transform=""),yi&&(yi.style.transform="")}function vs(){if(It.closeMenus(),Bn){$n();return}kn==="mount"&&Kn!=="to_mount"&&(Mn.copy(d.position),en.copy(qt)),an(null),$=!1,Un=null,si=null,Kn="none",It.setFollowPillVisible(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),_s.setFromQuaternion(d.quaternion,"YXZ"),ls=_s.y,Xi=_s.x,Es.set(0,0,0),Bn=!0,D.enabled=!1,document.body.classList.add("is-flying"),u.domElement.style.cursor="grab",Mo("fly"),$n()}function Ms(k){Xi=ue.clamp(Xi,-1.48,1.48),_s.set(Xi,ls,0,"YXZ"),d.quaternion.setFromEuler(_s),Gi.set(0,0,-1).applyQuaternion(d.quaternion),Qe.set(1,0,0).applyQuaternion(d.quaternion);let Dt=(Zi.has("KeyD")?1:0)-(Zi.has("KeyA")?1:0)+Ni.jx,se=(Zi.has("KeyW")?1:0)-(Zi.has("KeyS")?1:0)-Ni.jy,ye=(Zi.has("Space")?1:0)-(Zi.has("ShiftLeft")||Zi.has("ShiftRight")?1:0)+Ni.v;const zt=Math.hypot(Dt,se);zt>1&&(Dt/=zt,se/=zt),ye=ue.clamp(ye,-1,1),bs.set(0,0,0).addScaledVector(Gi,se).addScaledVector(Qe,Dt),bs.y+=ye;const de=ie(d.position.x,d.position.z),sn=Math.hypot(d.position.x-qt.x,d.position.y-30,d.position.z-qt.z),tn=Math.min(sn,Math.max(0,d.position.y-de)*3+4),rn=ue.clamp(2.5+.2*tn,2.5,90);Sn.subVectors(bs,Es);const Cn=Sn.length();if(Cn>1e-6){const Ne=1/(bs.length()>Es.length()+1e-4?Fn:qi);Es.addScaledVector(Sn,Math.min(1,Ne*k/Cn))}d.position.addScaledVector(Es,rn*k),d.position.y=ue.clamp(d.position.y,de+.8,420),D.target.copy(d.position).addScaledVector(Gi,30)}window.addEventListener("keydown",k=>{!Bn||k.metaKey||k.altKey||k.ctrlKey||["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight"].includes(k.code)&&(k.preventDefault(),Zi.add(k.code))}),window.addEventListener("keyup",k=>Zi.delete(k.code)),window.addEventListener("blur",()=>Zi.clear());let Us=null,zs=0,Ks=0;u.domElement.addEventListener("pointerdown",k=>{if(!(!Bn||Us!==null||k.pointerType==="mouse"&&k.button!==0)){Us=k.pointerId,zs=k.clientX,Ks=k.clientY;try{u.domElement.setPointerCapture(k.pointerId)}catch{}u.domElement.style.cursor="grabbing"}}),u.domElement.addEventListener("pointermove",k=>{if(!Bn||k.pointerId!==Us)return;const Dt=t?.005:.0035;ls-=(k.clientX-zs)*Dt,Xi-=(k.clientY-Ks)*Dt,zs=k.clientX,Ks=k.clientY});const oo=k=>{k.pointerId===Us&&(Us=null,Bn&&(u.domElement.style.cursor="grab"))};u.domElement.addEventListener("pointerup",oo),u.domElement.addEventListener("pointercancel",oo);function xr(k,Dt,se,ye){if(!k)return;let zt=null;const de=tn=>{const rn=k.getBoundingClientRect();se(tn.clientX-(rn.left+rn.width/2),tn.clientY-(rn.top+rn.height/2),rn)};k.addEventListener("pointerdown",tn=>{zt===null&&(zt=tn.pointerId,k.setPointerCapture(tn.pointerId),k.classList.add("is-dragging"),tn.stopPropagation(),de(tn))}),k.addEventListener("pointermove",tn=>{tn.pointerId===zt&&de(tn)});const sn=tn=>{tn.pointerId===zt&&(zt=null,k.classList.remove("is-dragging"),Dt.style.transform="",ye())};k.addEventListener("pointerup",sn),k.addEventListener("pointercancel",sn)}xr(Vn,Hn,(k,Dt,se)=>{const ye=se.width/2-23,zt=Math.hypot(k,Dt),de=zt>ye?ye/zt:1;k*=de,Dt*=de,Hn.style.transform=`translate(${k}px, ${Dt}px)`,Ni.jx=k/ye,Ni.jy=Dt/ye},()=>{Ni.jx=0,Ni.jy=0}),xr(ri,yi,(k,Dt,se)=>{const ye=se.height/2-19;Dt=ue.clamp(Dt,-ye,ye),yi.style.transform=`translate(0, ${Dt}px)`,Ni.v=-Dt/ye},()=>{Ni.v=0});function Mo(k,Dt=!0){k!=="fly"&&Bn&&cs(),kn=k,It.updateModeUI(k,xi,Dt)}function ml(k){const Dt=yn.getActivePeople();if(Dt.length===0)return-1;const se=[],ye=[];for(let de=0;de<Dt.length;de++)Dt[de].id!==k&&(ye.push(Dt[de].id),(Dt[de].state==="SKIING"||Dt[de].state==="RIDING")&&se.push(Dt[de].id));const zt=se.length>0?se:ye;return zt.length===0?Dt[0].id:zt[Math.floor(Math.random()*zt.length)]}function xa(k){const Dt=yn.getActivePeople()[k];if(!Dt)return;kn==="mount"&&Kn!=="to_mount"&&(Mn.copy(d.position),en.copy(qt)),Un=null,$=!1,si=null,an(k),De.copy(Dt.pos),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=2.6,D.maxDistance=48,D.minPolarAngle=ue.degToRad(15),D.maxPolarAngle=ue.degToRad(82),Kn="to_follow",so=0,No=.72,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion),Ti.set(Dt.pos.x,Dt.pos.y+.25,Dt.pos.z);const se=-Math.sin(Dt.yaw),ye=-Math.cos(Dt.yaw),zt=9.5,de=ue.degToRad(62),sn=zt*Math.sin(de),tn=zt*Math.cos(de);xs.set(Ti.x+(se*.85-ye*.52)*sn,Math.max(ie(Ti.x,Ti.z)+2.5,Ti.y+tn),Ti.z+(ye*.85+se*.52)*sn),It.setFollowStatus(oi(Dt,k)),It.setFollowPillVisible(!0),Mo("follow")}async function _a(){if(we==="summer")return;gt&&zo(),ft||await Te(),kn==="mount"&&Kn!=="to_mount"&&(Mn.copy(d.position),en.copy(qt)),Un=null,an(null),si=null,$=!0,De.copy(dn.pos),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=1.6,D.maxDistance=42,D.minPolarAngle=ue.degToRad(15),D.maxPolarAngle=ue.degToRad(82),Kn="to_follow_dog",so=0,No=.72,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion),Ti.set(dn.pos.x,dn.pos.y+.16,dn.pos.z);const k=-Math.sin(dn.yaw),Dt=-Math.cos(dn.yaw),se=6.2,ye=ue.degToRad(62),zt=se*Math.sin(ye),de=se*Math.cos(ye);xs.set(Ti.x+(k*.85-Dt*.52)*zt,Math.max(ie(Ti.x,Ti.z)+1.8,Ti.y+de),Ti.z+(Dt*.85+k*.52)*zt),It.setFollowStatus(`Following Dog - ${dn.getStatusText()}`),It.setFollowPillVisible(!0),Mo("follow")}function ao(k,Dt,se,ye,zt,de,sn,tn){kn==="mount"&&Kn!=="to_mount"&&(Mn.copy(d.position),en.copy(qt)),an(null),$=!1,si=null,Un=new y(se,ye,zt),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=4.5,D.maxDistance=120,D.minPolarAngle=ue.degToRad(18),D.maxPolarAngle=ue.degToRad(82),Kn="to_inspect",so=0,No=.72,Fo.copy(d.position),_o.copy(D.target),Ti.copy(Un),xs.set(se+de,Math.max(ie(se+de,zt+tn)+2,ye+sn),zt+tn),It.setFollowPillVisible(!1),Mo(k)}function yo(k=!1){gt&&(zo(),k=!0);const Dt=Bn;It.setFollowPillVisible(!1),Mo("mount"),!(!k&&!Dt&&fi===null&&!$&&Un===null&&Kn==="none")&&(an(null),$=!1,Un=null,si=null,D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=85,D.maxDistance=460,D.minPolarAngle=Gt,D.maxPolarAngle=I,Kn="to_mount",so=0,No=.65,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion),xs.copy(Mn),Ti.copy(qt),Ht(Mn,Nn))}async function _r(k,Dt="high"){var ye,zt;if(It.closeMenus(),k==="map"){Uo();return}const se=gt;if(gt&&zo(),ft||await Te(),k==="mount")yo(se);else if(k==="top"){const de=ie(-82,56);ao("top","Summit Huts & 50m Radio Tower",-82,de+1.2,56,14,10,-14)}else if(k==="seat"){const de=((ye=st.mid_station)==null?void 0:ye.platform_pos)||((zt=st.bridge)==null?void 0:zt.p1)||[51,13.1,96.3],sn=ie(de[0]+1.5,de[2]+1);ao("seat","Chairlift Spring, Bridge & 12-та станція",de[0]+1,sn+.5,de[2]+1,9,7,-10)}else if(k==="center"){const de=ie(30.5,35.5);ao("center","Center Бугель Base Huts",30.5,de+.5,35.5,11,7.5,-11)}else if(k==="north"){const de=ie(-24.5,-47.5);ao("north","North Бугель Base Huts",-24.5,de+.5,-47.5,10,7,-11)}else if(k==="west")if(xi=Dt==="mid"||Dt==="low"?Dt:"high",xi==="mid"){const de=ie(-149.2,-80.4);ao("west","Mid West Бугель",-149.2,de+.5,-80.4,11,8,-12)}else if(xi==="low"){const de=ie(-131.6,-128.3);ao("west","Low West Бугель",-131.6,de+.5,-128.3,11,8,-12)}else{const de=ie(-122,-49.5);ao("west","High West Бугель",-122,de+.5,-49.5,11,8,-12)}else if(k==="fly")vs();else if(k==="follow"){const de=ml(fi);de>=0&&xa(de)}}function gl(){Le||(re=we==="winter"?"summer":"winter",qn=m,Le=!0,Ke=0,re==="summer"?(ge(),we="summer",Dn.setSeason("summer"),yn&&yn.setSeason("summer"),ii.setSeason("summer"),dn&&(dn.group.visible=!1),Ui&&(Ui.mesh.visible=!1),It.setDogButtonVisible(!1),($||fi!==null)&&yo()):fi!==null&&yo(),It.setSeasonLabel(re==="summer"?"Switch to Winter":"Switch to Summer"))}function vr({skipForestBake:k=!1}={}){Tn=gi||gt,u.shadowMap.enabled=!Tn,P.castShadow=!Tn,It.setLowGraphicsActive(Tn),Ze(m,{immediateBake:!Tn&&!k,skipForestBake:Tn||k})}function wo(k){gi=!!k,vr()}D.addEventListener("start",()=>{Kn!=="none"&&(Kn==="to_map"&&gt&&Do($i),Kn="none")});const ji=new Df,Ts=new ln,Fi=new y;function Mr(k,Dt,se=28){if(!ft||gt)return null;const ye=u.domElement.getBoundingClientRect(),zt=k-ye.left,de=Dt-ye.top;if(Ts.set(zt/ye.width*2-1,-(de/ye.height)*2+1),ji.setFromCamera(Ts,d),we==="winter"&&!Le&&ji.intersectObjects(F,!1).length>0)return{type:"dog"};const sn=ji.intersectObjects(wi,!1);if(sn.length>0&&sn[0].instanceId!==void 0){const Ve=yn.resolveSkierId(sn[0].object,sn[0].instanceId);if(Ve>=0)return{type:"skier",id:Ve}}let tn=null,rn=1/0;if(we==="winter"&&!Le&&(Fi.set(dn.pos.x,dn.pos.y+.14,dn.pos.z).project(d),Fi.z>=-1&&Fi.z<=1)){const Ve=(Fi.x*.5+.5)*ye.width,Ne=(-Fi.y*.5+.5)*ye.height,xn=Math.hypot(Ve-zt,Ne-de);xn<=se&&(rn=xn+Fi.z*2,tn={type:"dog"})}const Cn=yn.getActivePeople();for(let Ve=0;Ve<Cn.length;Ve++){const Ne=Cn[Ve].pos;if(Fi.set(Ne.x,Ne.y+.22,Ne.z).project(d),Fi.z<-1||Fi.z>1)continue;const xn=(Fi.x*.5+.5)*ye.width,un=(-Fi.y*.5+.5)*ye.height,Xn=Math.hypot(xn-zt,un-de);if(Xn<=se){const Gn=Xn+Fi.z*2;Gn<rn&&(rn=Gn,tn={type:"skier",id:Ve})}}return tn}function As(k,Dt){const se=u.domElement.getBoundingClientRect(),ye=k-se.left,zt=Dt-se.top;Ts.set(ye/se.width*2-1,-(zt/se.height)*2+1),ji.setFromCamera(Ts,d);const de=[...q.getVisibleMeshes(),ii.group,Dn.group];for(let Cn=0;Cn<fn.chunks.length;Cn++){const Ve=fn.chunks[Cn];Ve.mesh.visible&&ji.ray.intersectsBox(Ve.bounds)&&de.push(Ve.mesh)}const tn=ji.intersectObjects(de,!0).find(Cn=>!Cn.object.isPoints);if(tn)return tn.point.clone();const rn=ji.intersectObject(Wn,!1);return rn.length>0?rn[0].point.clone():null}let $s=null;const Qs=US({menuEl:document.getElementById("map-ctx-menu"),shareBtn:document.getElementById("map-ctx-share"),gmapsBtn:document.getElementById("map-ctx-gmaps"),getMapState:Zs,onCopyShareUrl:k=>{$s=k}}),Vs=document.getElementById("ctx-menu"),ro=document.getElementById("ctx-share"),Bo=ro==null?void 0:ro.querySelector(".map-ctx-share-status"),lo=document.getElementById("ctx-summon-sleigher");let va=null,Js=0;const So=()=>{Js&&(window.clearTimeout(Js),Js=0),Vs&&Vs.classList.remove("is-open"),ro&&ro.classList.remove("is-copied"),Bo&&(Bo.textContent=""),va=null};Vs&&ro&&(u.domElement.addEventListener("contextmenu",k=>{if(gt)return;k.preventDefault();const Dt=Sa&&Math.hypot(k.clientX-Ma,k.clientY-ya)>6;if(Sa=!1,Dt)return;Qs.close(),It.closeMenus(),Js&&(window.clearTimeout(Js),Js=0),ro.classList.remove("is-copied"),Bo&&(Bo.textContent="");let se=null;if(we==="winter"&&ft){const tn=u.domElement.getBoundingClientRect(),rn=k.clientX-tn.left,Cn=k.clientY-tn.top;Ts.set(rn/tn.width*2-1,-(Cn/tn.height)*2+1),ji.setFromCamera(Ts,d);const Ve=ji.intersectObjects(q.getVisibleMeshes(),!1);Ve.length>0&&(se=Ve[0].point.clone())}va=se,lo&&(lo.style.display=se?"":"none"),Vs.classList.add("is-open");const ye=Math.max(Vs.offsetWidth||180,170),zt=Math.max(Vs.offsetHeight||82,46),de=Math.min(k.clientX,window.innerWidth-ye-8),sn=Math.min(k.clientY,window.innerHeight-zt-8);Vs.style.left=`${Math.max(8,de)}px`,Vs.style.top=`${Math.max(8,sn)}px`}),ro.addEventListener("pointerdown",k=>k.stopPropagation()),ro.addEventListener("click",async k=>{k.stopPropagation();const Dt=qp(js());await G0(Dt),$s=Dt,ro.classList.add("is-copied"),Bo&&(Bo.textContent="Copied"),Js&&window.clearTimeout(Js),Js=window.setTimeout(()=>{Js=0,So()},650)}),lo&&(lo.addEventListener("pointerdown",k=>k.stopPropagation()),lo.addEventListener("click",k=>{k.stopPropagation();const Dt=va;if(So(),lo.blur(),!Dt||we!=="winter"||!yn)return;const se=yn.summonSleigherAt(Dt.x,Dt.z);se>=0&&xa(se)})),window.addEventListener("pointerdown",k=>{Vs.classList.contains("is-open")&&!Vs.contains(k.target)&&So()}),window.addEventListener("keydown",k=>{k.key==="Escape"&&So()}));let yr=0,co=0,Ma=0,ya=0,wa=!1,Sa=!1;u.domElement.addEventListener("pointerdown",k=>{yr=k.clientX,co=k.clientY,wa=!0,k.button===2&&(Ma=k.clientX,ya=k.clientY,Sa=!0)}),u.domElement.addEventListener("contextmenu",k=>{if(!gt)return;k.preventDefault();const Dt=Sa&&Math.hypot(k.clientX-Ma,k.clientY-ya)>6;if(Sa=!1,Dt)return;So(),It.closeMenus();const se=u.domElement.getBoundingClientRect(),ye=k.clientX-se.left,zt=k.clientY-se.top;Ts.set(ye/se.width*2-1,-(zt/se.height)*2+1),ji.setFromCamera(Ts,d);const de=ji.intersectObjects([...q.getVisibleMeshes(),Wn],!1),sn=de.length>0?de[0].point:D.target;Qs.openAt(k.clientX,k.clientY,sn)}),u.domElement.addEventListener("pointermove",k=>{if(t||wa)return;if(gt){u.domElement.style.cursor="grab";return}const Dt=Mr(k.clientX,k.clientY,20),se=Dt||Bn?null:bi.pickBuildingAtClientXY(k.clientX,k.clientY,d,36);u.domElement.style.cursor=Dt||se?"pointer":"grab"}),u.domElement.addEventListener("pointerup",k=>{if(wa=!1,k.button===2&&(Sa=!1),Math.hypot(k.clientX-yr,k.clientY-co)>6||k.button===2||gt)return;const se=Bn?null:Mr(k.clientX,k.clientY,28);if((se==null?void 0:se.type)==="dog")_a();else if((se==null?void 0:se.type)==="skier")xa(se.id);else{const ye=Bn?null:bi.pickBuildingAtClientXY(k.clientX,k.clientY,d,44);if(ye)bi.open(ye);else if($e&&fi===null&&!$){const zt=As(k.clientX,k.clientY);zt&&(si=zt,It.triggerFocusPing(k.clientX,k.clientY))}}});let ja=!1,bo=!1,Jo=0,Xo=0;const wr=(k,Dt)=>Math.atan2(Dt.clientY-k.clientY,Dt.clientX-k.clientX),Gs=k=>Math.atan2(Math.sin(k),Math.cos(k));u.domElement.addEventListener("touchstart",k=>{gt&&(D.enableDamping=!1),gt&&Kn==="none"&&k.touches.length===2?(ja=!0,bo=!1,Jo=wr(k.touches[0],k.touches[1]),Xo=0):(ja=!1,bo=!1)},{passive:!0}),u.domElement.addEventListener("touchmove",k=>{if(!ja||!gt||Kn!=="none"||k.touches.length!==2){ja=!1,bo=!1;return}const Dt=wr(k.touches[0],k.touches[1]),se=Gs(Dt-Jo);Jo=Dt,bo?ks(se):(Xo+=se,Math.abs(Xo)>.04&&(bo=!0,ks(Xo)))},{passive:!0});const hs=k=>{k.touches.length<2&&(ja=!1,bo=!1)};u.domElement.addEventListener("touchend",hs,{passive:!0}),u.domElement.addEventListener("touchcancel",hs,{passive:!0}),window.addEventListener("resize",()=>{if(d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),u.setSize(window.innerWidth,window.innerHeight),g.setSize(window.innerWidth,window.innerHeight),It.repositionThumb(),gt){const k=new y,Dt=new y;$i=Io(Dt,k),D.maxDistance=Math.max($i*1.75,520),Mi.update(d,d.position.distanceTo(D.target),$i,!0)}});function xl(k,Dt,se,ye,zt,de){Kn="none",an(null),$=!1,si=null,It.setFollowPillVisible(!1),D.target.set(k,Dt,se);const sn=new nh(ye,ue.degToRad(zt),ue.degToRad(de)),tn=new y().setFromSpherical(sn);d.position.copy(D.target).add(tn),D.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:d,controls:D,nTrees:fn.totalTrees,forestInfo:{totalTrees:fn.totalTrees,baseTrees:fn.baseTrees,extraTrees:fn.extraTrees,chunkCount:fn.chunks.length},get nRoutes(){return es?es.routes.length:0},nLifts:G.length,setLiftActive:Dn.setLiftActive,switchSeason:gl,getSeason:()=>we,getShrubCount:()=>(wn==null?void 0:wn.totalShrubs)??0,get nSkiers(){return yn?yn.skiers.length:0},landmarks:st,enterFollowMode:xa,enterFollowDogMode:_a,isMapMode:()=>gt,isSimInitialized:()=>ft,resetMapView:()=>Uo({immediate:!1}),getCullingStats:()=>to.getStats(),getShadowStats:()=>b.getStats(),getTerrainStats:()=>q.stats,getTerrainLodStats:()=>q.getLodStats(),getTreeLodStats:()=>fn.getLodStats(),getMacroDofState:()=>g.getState(),getPerfSnapshot:()=>f?f.snapshot({riversMode:r,mapMode:gt,valleyStats:q.stats,terrainLod:q.getLodStats(),treeLod:fn.getLodStats(),cullingStats:to.getStats()}):null,resetPerfSamples:()=>{f&&f.reset()},...l?{__perfRefs:{scene:v,renderer:u,terrainCtrl:q,streamsWater:Yt,forestCtrl:fn,get shrubsCtrl(){return wn}}}:{},setDofEnabled:vn,isDofEnabled:()=>$e,setLowGraphics:wo,isLowGraphics:()=>Tn,isUserLowGraphics:()=>gi,infoBubbles:bi,rotateMapByAzimuth:ks,getMapShareUrl:()=>k0(Zs()),getViewShareUrl:()=>qp(js()),getMapGoogleMapsUrl:()=>V0(Zs()),getLastCopiedShareUrl:()=>$s,getCustomFocusPoint:()=>si?si.toArray():null,setTimeOfDay:k=>Ze(k,{immediateBake:!0}),getTimeOfDay:()=>m,setSunDirection:(k,Dt,se)=>b.setSunDirection(new y(k,Dt,se),{forestCtrl:fn,skyDome:w,terrainMat:Ee}),getDogState:()=>dn?dn.getStateSummary():null,getDogScreenPos:()=>{if(!dn)return null;const k=new y(dn.pos.x,dn.pos.y+.14,dn.pos.z).project(d),Dt=u.domElement.getBoundingClientRect();return{x:Dt.left+(k.x*.5+.5)*Dt.width,y:Dt.top+(-k.y*.5+.5)*Dt.height,ndcZ:k.z}},enterInspectLandmark:ao,returnToMountView:yo,selectViewMode:_r,getActiveMode:()=>kn,focusPoint:xl,getSkierSummary:k=>{if(!yn)return null;const Dt=yn.getActivePeople()[k];return Dt?{id:Dt.id,isAero:Dt.isAero,state:Dt.state,yaw:Dt.yaw,skiPitch:Dt.skiPitch}:null},findSkierByFilter:k=>{var Dt;return yn?((Dt=yn.getActivePeople().find(k))==null?void 0:Dt.id)??-1:-1},getMountAngles:()=>{const k=d.position.x-qt.x,Dt=d.position.y-qt.y,se=d.position.z-qt.z,ye=Math.hypot(k,Dt,se)||1,zt=ue.radToDeg(Math.acos(ue.clamp(Dt/ye,-1,1))),de=new y(0,0,-1).applyQuaternion(d.quaternion),sn=ue.radToDeg(Math.acos(ue.clamp(-de.y,-1,1)));return{target:D.target.toArray(),camPos:d.position.toArray(),orbitPolarDeg:zt,lookFromVertDeg:sn}},getFollowedSkierId:()=>fi,getSkierScreenPos:k=>{if(!yn)return null;const Dt=yn.getActivePeople()[k];if(!Dt)return null;const se=new y(Dt.pos.x,Dt.pos.y+.22,Dt.pos.z).project(d),ye=u.domElement.getBoundingClientRect();return{x:ye.left+(se.x*.5+.5)*ye.width,y:ye.top+(-se.y*.5+.5)*ye.height,ndcZ:se.z}},getVisibleSkiers:()=>{if(!yn)return[];const k=u.domElement.getBoundingClientRect(),Dt=[],se=yn.getActivePeople();for(let ye=0;ye<se.length;ye++){const zt=se[ye],de=new y(zt.pos.x,zt.pos.y+.22,zt.pos.z).project(d);de.z>=-1&&de.z<=1&&Math.abs(de.x)<=.85&&Math.abs(de.y)<=.85&&Dt.push({id:ye,x:k.left+(de.x*.5+.5)*k.width,y:k.top+(-de.y*.5+.5)*k.height,dist:d.position.distanceTo(zt.pos)})}return Dt.sort((ye,zt)=>ye.dist-zt.dist),Dt}};const to=iw({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Yi=new y,ys=new y;let ta=performance.now(),Ka=0,Hs=ta;function Sr(k){requestAnimationFrame(Sr);const Dt=f?performance.now():0,se=k-ta,ye=Math.min(.05,se/1e3);ta=k,Ka++;const zt=k-Hs;zt>=1e3&&(It.setFpsText(`${Math.round(Ka*1e3/zt)} fps`),Ka=0,Hs=k);const de=f?performance.now():0,sn=gt&&d.position.distanceTo(D.target)>210;if(to.updateFromCamera(d),q.updateVisibility(to,{forceLow:sn}),fn.updateVisibility(to,{forceLow:sn}),wn&&wn.group.visible&&wn.updateVisibility(to),f&&f.record("cullForest",performance.now()-de),Le){Ke+=ye;const xn=Math.min(1,Ke/cn),un=xn*xn*(3-2*xn);On=re==="summer"?un:1-un,je(On);const Xn=xn*pn%1,Gn=BS(Xn,On);Ze(Gn.hours,{skipForestBake:!0,todOverride:Gn}),xn>=1&&(Le=!1,On=re==="summer"?1:0,je(On),re==="winter"&&(we="winter",Dn.setSeason("winter"),yn&&yn.setSeason("winter"),ii.setSeason("winter"),dn&&(dn.group.visible=!gt),Ui&&(Ui.mesh.visible=!gt),It.setDogButtonVisible(!0)),Ze(qn,{immediateBake:!0}))}if(!gt&&ft){ni.userData.timeUniform.value=k*.001;const xn=f?performance.now():0;Dn.advanceLifts(ye);let un=f?performance.now()-xn:0;const Xn=f?performance.now():0;yn.updateSkiers(ye,k*.001,d.position,to,fi),f&&f.record("skiers",performance.now()-Xn);const Gn=f?performance.now():0;we==="winter"&&(dn.update(ye,k*.001,yn.skiers,d.position),Ui.update(k*.001),Ei.update(k*.001,u.domElement.height)),f&&f.record("dogTrailsSpray",performance.now()-Gn);const qo=f?performance.now():0;ii.updateLandmarks(k*.001),f&&f.record("landmarks",performance.now()-qo);const Qn=f?performance.now():0;Dn.updateCarrierVisuals(to),f&&(un+=performance.now()-Qn,f.record("lifts",un));const _l=f?performance.now():0;ci.updateAtmosphere(ye),f&&f.record("atmosphere",performance.now()-_l)}const tn=f?performance.now():0;if(Bn)Ms(ye);else if(Kn!=="none"){so+=ye;const xn=Math.min(1,so/No),un=1-Math.pow(1-xn,3);if(Kn==="to_follow"&&fi!==null&&yn){const Xn=yn.getActivePeople()[fi];Xn&&(Yi.subVectors(Xn.pos,De),Ti.add(Yi),xs.add(Yi),De.copy(Xn.pos))}else Kn==="to_follow_dog"&&$&&dn&&(Yi.subVectors(dn.pos,De),Ti.add(Yi),xs.add(Yi),De.copy(dn.pos));D.target.lerpVectors(_o,Ti,un),d.position.lerpVectors(Fo,xs,un),Kn==="to_mount"||Kn==="to_map"?d.quaternion.slerpQuaternions(vo,Nn,un):D.update(),xn>=1&&(Kn==="to_mount"?(D.target.copy(qt),D.update(),Ht(d.position,d.quaternion)):Kn==="to_map"&&(Do($i),D.update()),Kn="none")}else if(gt){D.update();const xn=Mi.bounds,un=45,Xn=ue.clamp(D.target.x,xn.minX-un,xn.maxX+un),Gn=ue.clamp(D.target.z,xn.minZ-un,xn.maxZ+un);(Xn!==D.target.x||Gn!==D.target.z)&&(d.position.x+=Xn-D.target.x,d.position.z+=Gn-D.target.z,D.target.x=Xn,D.target.z=Gn),D.target.y!==xn.centerY&&(d.position.y+=xn.centerY-D.target.y,D.target.y=xn.centerY)}else if(fi!==null&&yn){const xn=yn.getActivePeople()[fi];if(!xn)yo();else{ys.set(xn.pos.x,xn.pos.y+.25,xn.pos.z),Yi.subVectors(ys,D.target),D.target.addScaledVector(Yi,Math.min(1,ye*12)),d.position.addScaledVector(Yi,Math.min(1,ye*12)),De.copy(xn.pos),D.update();const un=ie(d.position.x,d.position.z);d.position.y<un+1.1&&(d.position.y=un+1.1,d.lookAt(D.target)),k-Ae>180&&(Ae=k,It.setFollowStatus(oi(xn,fi)))}}else if($){ys.set(dn.pos.x,dn.pos.y+.16,dn.pos.z),Yi.subVectors(ys,D.target),D.target.addScaledVector(Yi,Math.min(1,ye*12)),d.position.addScaledVector(Yi,Math.min(1,ye*12)),De.copy(dn.pos),D.update();const xn=ie(d.position.x,d.position.z);d.position.y<xn+1&&(d.position.y=xn+1,d.lookAt(D.target)),k-Ae>180&&(Ae=k,It.setFollowStatus(`Following Dog - ${dn.getStatusText()}`))}else if(Un!==null){D.target.copy(Un),D.update();const xn=ie(d.position.x,d.position.z);d.position.y<xn+1.5&&(d.position.y=xn+1.5,d.lookAt(D.target))}else{D.target.copy(qt),D.update();const xn=ie(d.position.x,d.position.z);d.position.y<xn+2.5&&(d.position.y=xn+2.5),Ht(d.position,d.quaternion)}f&&f.record("controls",performance.now()-tn);const rn=f?performance.now():0;gt&&(Ds(),Mi.update(d,d.position.distanceTo(D.target),$i)),f&&f.record("mapOverlay",performance.now()-rn);const Cn=f?performance.now():0;if(!Tn&&!gt&&b.updateDynamicShadow(d,D.target),f&&f.record("shadowUpdate",performance.now()-Cn),fi!==null&&yn){const xn=yn.getActivePeople()[fi];xn?ys.set(xn.pos.x,xn.pos.y+.25,xn.pos.z):ys.copy(D.target)}else $&&dn?ys.set(dn.pos.x,dn.pos.y+.16,dn.pos.z):si!==null?ys.copy(si):Un!==null?ys.copy(D.target):Bn?ys.copy(d.position).addScaledVector(Gi,20):ys.set(qt.x,38,qt.z);hn.set(0,0,-1).applyQuaternion(d.quaternion);const Ve=Math.max(d.near+.1,Je.subVectors(ys,d.position).dot(hn));bi.update(d,{mapMode:gt,dt:ye});const Ne=f?performance.now():0;if(f&&f.beginGpuFrame(),g.render(v,d,{active:$e&&!gt,focusDist:Ve,isDog:$,dt:ye}),f){f.endGpuFrame();const xn=performance.now();f.record("renderCpu",xn-Ne),f.record("totalCpu",xn-Dt),se>0&&f.record("frameInterval",se)}}if(n)Uo({immediate:!0});else if(o){const k=o;o=null,k.mode==="fly"?(d.position.set(k.cx,k.cy,k.cz),_s.set(k.pitch,k.yaw,0,"YXZ"),d.quaternion.setFromEuler(_s),vs()):k.mode==="mount"?(d.position.set(k.cx,k.cy,k.cz),D.target.copy(qt),D.update(),Ht(d.position,d.quaternion)):(k.mode==="west"&&(xi=k.west),Un=new y(k.tx,k.ty,k.tz),D.target.copy(Un),d.position.set(k.cx,k.cy,k.cz),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=4.5,D.maxDistance=120,D.minPolarAngle=ue.degToRad(18),D.maxPolarAngle=ue.degToRad(82),D.update(),Mo(k.mode==="orbit"?"mount":k.mode,!1))}requestAnimationFrame(Sr),requestAnimationFrame(()=>requestAnimationFrame(()=>{var k;return(k=window.__loader)==null?void 0:k.finish()}))}OS().catch(i=>{var t;console.error("Trostian 3D init failed:",i),(t=window.__loader)==null||t.finish()});

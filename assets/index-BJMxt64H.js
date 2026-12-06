(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="174",ko={ROTATE:0,DOLLY:1,PAN:2},Oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,Oc=1,wd=2,ic=1,$h=2,bs=3,ms=0,Mi=1,Ki=2,Gs=0,Vo=1,Bc=2,kc=3,Vc=4,Jh=5,Es=100,bd=101,Ed=102,Td=103,Ad=104,Cd=200,Qh=201,Rd=202,Pd=203,pa=204,gr=205,Dd=206,Ld=207,Id=208,Ud=209,Fd=210,Nd=211,zd=212,Od=213,Bd=214,dl=0,fl=1,pl=2,Yo=3,ml=4,gl=5,_l=6,vl=7,tu=0,kd=1,Vd=2,Hs=0,Gd=1,Hd=2,Wd=3,eu=4,Xd=5,Yd=6,qd=7,nu=300,qo=301,Zo=302,xl=303,Ml=304,va=306,oo=1e3,xi=1001,Sl=1002,si=1003,Zd=1004,Ar=1005,ki=1006,Pa=1007,ro=1008,Qi=1009,iu=1010,su=1011,_r=1012,sc=1013,Ws=1014,ps=1015,Qo=1016,oc=1017,rc=1018,jo=1020,ou=35902,ru=1021,au=1022,Vi=1023,lu=1024,cu=1025,ao=1026,Ko=1027,ac=1028,lc=1029,hu=1030,cc=1031,hc=1033,ra=33776,aa=33777,la=33778,ca=33779,yl=35840,wl=35841,bl=35842,El=35843,Tl=36196,Al=37492,Cl=37496,Rl=37808,Pl=37809,Dl=37810,Ll=37811,Il=37812,Ul=37813,Fl=37814,Nl=37815,zl=37816,Ol=37817,Bl=37818,kl=37819,Vl=37820,Gl=37821,ha=36492,Hl=36494,Wl=36495,uu=36283,Xl=36284,Yl=36285,ql=36286,jd=3200,du=3201,fu=0,pu=1,$i="",ui="srgb",$o="srgb-linear",ma="linear",vn="srgb",mo=7680,Gc=519,Kd=512,$d=513,Jd=514,mu=515,Qd=516,tf=517,ef=518,nf=519,Zl=35044,ds=35048,Hc="300 es",Ts=2e3,ga=2001;class lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wc=1234567;const pr=Math.PI/180,vr=180/Math.PI;function As(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function uc(i,t){return(i%t+t)%t}function sf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function of(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function rf(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function af(i,t=1){return t-Math.abs(uc(i,t*2)-t)}function lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function uf(i,t){return i+Math.random()*(t-i)}function df(i){return i*(.5-Math.random())}function ff(i){i!==void 0&&(Wc=i);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pf(i){return i*pr}function mf(i){return i*vr}function gf(i){return(i&i-1)===0&&i!==0}function _f(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),m=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:pr,RAD2DEG:vr,generateUUID:As,clamp:Ze,euclideanModulo:uc,mapLinear:sf,inverseLerp:of,lerp:mr,damp:rf,pingpong:af,smoothstep:lf,smootherstep:cf,randInt:hf,randFloat:uf,randFloatSpread:df,seededRandom:ff,degToRad:pf,radToDeg:mf,isPowerOfTwo:gf,ceilPowerOfTwo:_f,floorPowerOfTwo:vf,setQuaternionFromProperEuler:xf,normalize:pn,denormalize:Ji};class Ee{constructor(t=0,e=0){Ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(t,e,n,s,o,r,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],v=s[0],p=s[3],u=s[6],E=s[1],A=s[4],S=s[7],I=s[2],D=s[5],L=s[8];return o[0]=r*v+a*E+l*I,o[3]=r*p+a*A+l*D,o[6]=r*u+a*S+l*L,o[1]=c*v+h*E+d*I,o[4]=c*p+h*A+d*D,o[7]=c*u+h*S+d*L,o[2]=f*v+m*E+_*I,o[5]=f*p+m*A+_*D,o[8]=f*u+m*S+_*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,f=a*l-h*o,m=c*o-r*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new We;function gu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){const i=xr("canvas");return i.style.display="block",i}const Xc={};function no(i){i in Xc||(Xc[i]=!0,console.warn(i))}function Sf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function yf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){const i={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===vn&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===vn&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$o]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:n,transfer:vn,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}const on=bf();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let go;class Ef{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{go===void 0&&(go=xr("canvas")),go.width=t.width,go.height=t.height;const n=go.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=go}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Cs(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tf=0;class dc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(La(s[r].image)):o.push(La(s[r]))}else o=La(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ef.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Af=0;class oi extends lo{constructor(t=oi.DEFAULT_IMAGE,e=oi.DEFAULT_MAPPING,n=xi,s=xi,o=ki,r=ro,a=Vi,l=Qi,c=oi.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=As(),this.name="",this.source=new dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=nu;oi.DEFAULT_ANISOTROPY=1;class Ln{constructor(t=0,e=0,n=0,s=1){Ln.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],_=l[9],v=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,S=(m+1)/2,I=(u+1)/2,D=(h+f)/4,L=(d+v)/4,P=(_+p)/4;return A>S&&A>I?A<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(A),s=D/n,o=L/n):S>I?S<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),n=D/s,o=P/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=L/o,s=P/o),this.set(n,s,o,e),this}let E=Math.sqrt((p-_)*(p-_)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(d-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this.w=Ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this.w=Ze(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cf extends lo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ln(0,0,t,e),this.scissorTest=!1,this.viewport=new Ln(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new oi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new dc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _u extends oi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rf extends oi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=o[r+0],m=o[r+1],_=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(d!==v||l!==f||c!==m||h!==_){let p=1-a;const u=l*f+c*m+h*_+d*v,E=u>=0?1:-1,A=1-u*u;if(A>Number.EPSILON){const I=Math.sqrt(A),D=Math.atan2(I,u*E);p=Math.sin(p*D)/I,a=Math.sin(a*D)/I}const S=a*E;if(l=l*p+f*S,c=c*p+m*S,h=h*p+_*S,d=d*p+v*S,p===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=o[r],f=o[r+1],m=o[r+2],_=o[r+3];return t[e]=a*_+h*d+l*m-c*f,t[e+1]=l*_+h*f+c*d-a*m,t[e+2]=c*_+h*m+a*f-l*d,t[e+3]=h*_-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(o/2),f=l(n/2),m=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"YZX":this._x=f*h*d+c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d-f*m*_;break;case"XZY":this._x=f*h*d-c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new w,Zc=new Zn;class ts{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Xi):Xi.fromBufferAttribute(o,r),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Rr.subVectors(this.max,ir),_o.subVectors(t.a,ir),vo.subVectors(t.b,ir),xo.subVectors(t.c,ir),Ls.subVectors(vo,_o),Is.subVectors(xo,vo),Zs.subVectors(_o,xo);let e=[0,-Ls.z,Ls.y,0,-Is.z,Is.y,0,-Zs.z,Zs.y,Ls.z,0,-Ls.x,Is.z,0,-Is.x,Zs.z,0,-Zs.x,-Ls.y,Ls.x,0,-Is.y,Is.x,0,-Zs.y,Zs.x,0];return!Ua(e,_o,vo,xo,Rr)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,_o,vo,xo,Rr))?!1:(Pr.crossVectors(Ls,Is),e=[Pr.x,Pr.y,Pr.z],Ua(e,_o,vo,xo,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xs=[new w,new w,new w,new w,new w,new w,new w,new w],Xi=new w,Cr=new ts,_o=new w,vo=new w,xo=new w,Ls=new w,Is=new w,Zs=new w,ir=new w,Rr=new w,Pr=new w,js=new w;function Ua(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){js.fromArray(i,o);const a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Pf=new ts,sr=new w,Fa=new w;class es{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Fa)),this.expandByPoint(sr.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ms=new w,Na=new w,Dr=new w,Us=new w,za=new w,Lr=new w,Oa=new w;class xa{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,e),Ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Na.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),Us.copy(this.origin).sub(Na);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Dr),a=Us.dot(this.direction),l=-Us.dot(Dr),c=Us.lengthSq(),h=Math.abs(1-r*r);let d,f,m,_;if(h>0)if(d=r*l-a,f=r*a-l,_=o*h,d>=0)if(f>=-_)if(f<=_){const v=1/h;d*=v,f*=v,m=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Na).addScaledVector(Dr,f),m}intersectSphere(t,e){Ms.subVectors(t.center,this.origin);const n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,e,n,s,o){za.subVectors(e,t),Lr.subVectors(n,t),Oa.crossVectors(za,Lr);let r=this.direction.dot(Oa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Us.subVectors(this.origin,t);const l=a*this.direction.dot(Lr.crossVectors(Us,Lr));if(l<0)return null;const c=a*this.direction.dot(za.cross(Us));if(c<0||l+c>r)return null;const h=-a*Us.dot(Oa);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(t,e,n,s,o,r,a,l,c,h,d,f,m,_,v,p){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,d,f,m,_,v,p)}set(t,e,n,s,o,r,a,l,c,h,d,f,m,_,v,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=o,u[5]=r,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=_,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),o=1/Mo.setFromMatrixColumn(t,1).length(),r=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*h,m=r*d,_=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=_+m*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,m=l*d,_=c*h,v=c*d;e[0]=f+v*a,e[4]=_*a-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=m*a-_,e[6]=v+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,m=l*d,_=c*h,v=c*d;e[0]=f-v*a,e[4]=-r*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,m=r*d,_=a*h,v=a*d;e[0]=l*h,e[4]=_*c-m,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,m=r*c,_=a*l,v=a*c;e[0]=l*h,e[4]=v-f*d,e[8]=_*d+m,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+_,e[10]=f-v*d}else if(t.order==="XZY"){const f=r*l,m=r*c,_=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=r*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Lf)}lookAt(t,e,n){const s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Fs.crossVectors(n,Li),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Fs.crossVectors(n,Li)),Fs.normalize(),Ir.crossVectors(Li,Fs),s[0]=Fs.x,s[4]=Ir.x,s[8]=Li.x,s[1]=Fs.y,s[5]=Ir.y,s[9]=Li.y,s[2]=Fs.z,s[6]=Ir.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],v=n[6],p=n[10],u=n[14],E=n[3],A=n[7],S=n[11],I=n[15],D=s[0],L=s[4],P=s[8],y=s[12],x=s[1],U=s[5],G=s[9],N=s[13],Y=s[2],X=s[6],q=s[10],J=s[14],V=s[3],et=s[7],B=s[11],rt=s[15];return o[0]=r*D+a*x+l*Y+c*V,o[4]=r*L+a*U+l*X+c*et,o[8]=r*P+a*G+l*q+c*B,o[12]=r*y+a*N+l*J+c*rt,o[1]=h*D+d*x+f*Y+m*V,o[5]=h*L+d*U+f*X+m*et,o[9]=h*P+d*G+f*q+m*B,o[13]=h*y+d*N+f*J+m*rt,o[2]=_*D+v*x+p*Y+u*V,o[6]=_*L+v*U+p*X+u*et,o[10]=_*P+v*G+p*q+u*B,o[14]=_*y+v*N+p*J+u*rt,o[3]=E*D+A*x+S*Y+I*V,o[7]=E*L+A*U+S*X+I*et,o[11]=E*P+A*G+S*q+I*B,o[15]=E*y+A*N+S*J+I*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],_=t[3],v=t[7],p=t[11],u=t[15];return _*(+o*l*d-s*c*d-o*a*f+n*c*f+s*a*m-n*l*m)+v*(+e*l*m-e*c*f+o*r*f-s*r*m+s*c*h-o*l*h)+p*(+e*c*d-e*a*m-o*r*d+n*r*m+o*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*r*d-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],_=t[12],v=t[13],p=t[14],u=t[15],E=d*p*c-v*f*c+v*l*m-a*p*m-d*l*u+a*f*u,A=_*f*c-h*p*c-_*l*m+r*p*m+h*l*u-r*f*u,S=h*v*c-_*d*c+_*a*m-r*v*m-h*a*u+r*d*u,I=_*d*l-h*v*l-_*a*f+r*v*f+h*a*p-r*d*p,D=e*E+n*A+s*S+o*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/D;return t[0]=E*L,t[1]=(v*f*o-d*p*o-v*s*m+n*p*m+d*s*u-n*f*u)*L,t[2]=(a*p*o-v*l*o+v*s*c-n*p*c-a*s*u+n*l*u)*L,t[3]=(d*l*o-a*f*o-d*s*c+n*f*c+a*s*m-n*l*m)*L,t[4]=A*L,t[5]=(h*p*o-_*f*o+_*s*m-e*p*m-h*s*u+e*f*u)*L,t[6]=(_*l*o-r*p*o-_*s*c+e*p*c+r*s*u-e*l*u)*L,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*m+e*l*m)*L,t[8]=S*L,t[9]=(_*d*o-h*v*o-_*n*m+e*v*m+h*n*u-e*d*u)*L,t[10]=(r*v*o-_*a*o+_*n*c-e*v*c-r*n*u+e*a*u)*L,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*m-e*a*m)*L,t[12]=I*L,t[13]=(h*v*s-_*d*s+_*n*f-e*v*f-h*n*p+e*d*p)*L,t[14]=(_*a*s-r*v*s-_*n*l+e*v*l+r*n*p-e*a*p)*L,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*f+e*a*f)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,f=o*c,m=o*h,_=o*d,v=r*h,p=r*d,u=a*d,E=l*c,A=l*h,S=l*d,I=n.x,D=n.y,L=n.z;return s[0]=(1-(v+u))*I,s[1]=(m+S)*I,s[2]=(_-A)*I,s[3]=0,s[4]=(m-S)*D,s[5]=(1-(f+u))*D,s[6]=(p+E)*D,s[7]=0,s[8]=(_+A)*L,s[9]=(p-E)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Mo.set(s[0],s[1],s[2]).length();const r=Mo.set(s[4],s[5],s[6]).length(),a=Mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Yi.copy(this);const c=1/o,h=1/r,d=1/a;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=d,Yi.elements[9]*=d,Yi.elements[10]*=d,e.setFromRotationMatrix(Yi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Ts){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(a===Ts)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===ga)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Ts){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(r-o),f=(e+t)*c,m=(n+s)*h;let _,v;if(a===Ts)_=(r+o)*d,v=-2*d;else if(a===ga)_=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mo=new w,Yi=new Ve,Df=new w(0,0,0),Lf=new w(1,1,1),Fs=new w,Ir=new w,Li=new w,jc=new Ve,Kc=new Zn;class Fi{constructor(t=0,e=0,n=0,s=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let If=0;const $c=new w,So=new Zn,Ss=new Ve,Ur=new w,or=new w,Uf=new w,Ff=new Zn,Jc=new w(1,0,0),Qc=new w(0,1,0),th=new w(0,0,1),eh={type:"added"},Nf={type:"removed"},yo={type:"childadded",child:null},Ba={type:"childremoved",child:null};class Hn extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const t=new w,e=new Fi,n=new Zn,s=new w(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new We}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(or,Ur,this.up):Ss.lookAt(Ur,or,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),So.setFromRotationMatrix(Ss),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),m=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Hn.DEFAULT_UP=new w(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new w,ys=new w,ka=new w,ws=new w,wo=new w,bo=new w,nh=new w,Va=new w,Ga=new w,Ha=new w,Wa=new Ln,Xa=new Ln,Ya=new Ln;class Oi{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qi.subVectors(t,e),s.cross(qi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){qi.subVectors(s,e),ys.subVectors(n,e),ka.subVectors(t,e);const r=qi.dot(qi),a=qi.dot(ys),l=qi.dot(ka),c=ys.dot(ys),h=ys.dot(ka),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,m=(c*l-a*h)*f,_=(r*h-a*l)*f;return o.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ws.x),l.addScaledVector(r,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Wa.setScalar(0),Xa.setScalar(0),Ya.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Wa,o.x),r.addScaledVector(Xa,o.y),r.addScaledVector(Ya,o.z),r}static isFrontFacing(t,e,n,s){return qi.subVectors(n,e),ys.subVectors(t,e),qi.cross(ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),qi.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Oi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;wo.subVectors(s,n),bo.subVectors(o,n),Va.subVectors(t,n);const l=wo.dot(Va),c=bo.dot(Va);if(l<=0&&c<=0)return e.copy(n);Ga.subVectors(t,s);const h=wo.dot(Ga),d=bo.dot(Ga);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(wo,r);Ha.subVectors(t,o);const m=wo.dot(Ha),_=bo.dot(Ha);if(_>=0&&m<=_)return e.copy(o);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(bo,a);const p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return nh.subVectors(o,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(nh,a);const u=1/(p+v+f);return r=v*u,a=f*u,e.copy(n).addScaledVector(wo,r).addScaledVector(bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,on.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=on.workingColorSpace){return this.r=t,this.g=e,this.b=n,on.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=on.workingColorSpace){if(t=uc(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=qa(r,o,t+1/3),this.g=qa(r,o,t),this.b=qa(r,o,t-1/3)}return on.toWorkingColorSpace(this,s),this}setStyle(t,e=ui){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){const n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return on.fromWorkingColorSpace(hi.copy(this),t),Math.round(Ze(hi.r*255,0,255))*65536+Math.round(Ze(hi.g*255,0,255))*256+Math.round(Ze(hi.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=on.workingColorSpace){on.fromWorkingColorSpace(hi.copy(this),e);const n=hi.r,s=hi.g,o=hi.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=on.workingColorSpace){return on.fromWorkingColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=ui){on.fromWorkingColorSpace(hi.copy(this),t);const e=hi.r,n=hi.g,s=hi.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(Fr);const n=mr(Ns.h,Fr.h,e),s=mr(Ns.s,Fr.s,e),o=mr(Ns.l,Fr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new xt;xt.NAMES=vu;let zf=0;class Xs extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Vo,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=gr,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vo&&(n.blending=this.blending),this.side!==ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ma extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qn=new w,Nr=new Ee;let Of=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=ps,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix3(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),o=pn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zl&&(t.usage=this.usage),t}}class xu extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mu extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ri extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Bf=0;const Ni=new Ve,Za=new Hn,Eo=new w,Ii=new ts,rr=new ts,ni=new w;class wn extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gu(t)?Mu:xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new We().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,n){return Ni.makeTranslation(t,e,n),this.applyMatrix4(Ni),this}scale(t,e,n){return Ni.makeScale(t,e,n),this.applyMatrix4(Ni),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ri(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ii.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(ni.addVectors(Ii.min,rr.min),Ii.expandByPoint(ni),ni.addVectors(Ii.max,rr.max),Ii.expandByPoint(ni)):(Ii.expandByPoint(rr.min),Ii.expandByPoint(rr.max))}Ii.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)ni.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(ni));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ni.fromBufferAttribute(a,c),l&&(Eo.fromBufferAttribute(t,c),ni.add(Eo)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new w,l[P]=new w;const c=new w,h=new w,d=new w,f=new Ee,m=new Ee,_=new Ee,v=new w,p=new w;function u(P,y,x){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,x),f.fromBufferAttribute(o,P),m.fromBufferAttribute(o,y),_.fromBufferAttribute(o,x),h.sub(c),d.sub(c),m.sub(f),_.sub(f);const U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(U),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(U),a[P].add(v),a[y].add(v),a[x].add(v),l[P].add(p),l[y].add(p),l[x].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,y=E.length;P<y;++P){const x=E[P],U=x.start,G=x.count;for(let N=U,Y=U+G;N<Y;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const A=new w,S=new w,I=new w,D=new w;function L(P){I.fromBufferAttribute(s,P),D.copy(I);const y=a[P];A.copy(y),A.sub(I.multiplyScalar(I.dot(y))).normalize(),S.crossVectors(D,y);const U=S.dot(l[P])<0?-1:1;r.setXYZW(P,A.x,A.y,A.z,U)}for(let P=0,y=E.length;P<y;++P){const x=E[P],U=x.start,G=x.count;for(let N=U,Y=U+G;N<Y;N+=3)L(t.getX(N+0)),L(t.getX(N+1)),L(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new w,o=new w,r=new w,a=new w,l=new w,c=new w,h=new w,d=new w;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let u=0;u<h;u++)f[_++]=c[m++]}return new be(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new wn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ih=new Ve,Ks=new xa,zr=new es,sh=new w,Or=new w,Br=new w,kr=new w,ja=new w,Vr=new w,oh=new w,Gr=new w;class we extends Hn{constructor(t=new wn,e=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Vr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(ja.fromBufferAttribute(d,t),r?Vr.addScaledVector(ja,h):Vr.addScaledVector(ja.sub(e),h))}e.add(Vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(o),Ks.copy(t.ray).recast(t.near),!(zr.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(zr,sh)===null||Ks.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(o).invert(),Ks.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,v=f.length;_<v;_++){const p=f[_],u=r[p.materialIndex],E=Math.max(p.start,m.start),A=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=E,I=A;S<I;S+=3){const D=a.getX(S),L=a.getX(S+1),P=a.getX(S+2);s=Hr(this,u,t,n,c,h,d,D,L,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=_,u=v;p<u;p+=3){const E=a.getX(p),A=a.getX(p+1),S=a.getX(p+2);s=Hr(this,r,t,n,c,h,d,E,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=f.length;_<v;_++){const p=f[_],u=r[p.materialIndex],E=Math.max(p.start,m.start),A=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=E,I=A;S<I;S+=3){const D=S,L=S+1,P=S+2;s=Hr(this,u,t,n,c,h,d,D,L,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,u=v;p<u;p+=3){const E=p,A=p+1,S=p+2;s=Hr(this,r,t,n,c,h,d,E,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function kf(i,t,e,n,s,o,r,a){let l;if(t.side===Mi?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===ms,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:i}}function Hr(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Or),i.getVertexPosition(l,Br),i.getVertexPosition(c,kr);const h=kf(i,t,e,n,Or,Br,kr,oh);if(h){const d=new w;Oi.getBarycoord(oh,Or,Br,kr,d),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,l,c,d,new Ee)),o&&(h.uv1=Oi.getInterpolatedAttribute(o,a,l,c,d,new Ee)),r&&(h.normal=Oi.getInterpolatedAttribute(r,a,l,c,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new w,materialIndex:0};Oi.getNormal(Or,Br,kr,f.normal),h.face=f,h.barycoord=d}return h}class De extends wn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(h,3)),this.setAttribute("uv",new ri(d,2));function _(v,p,u,E,A,S,I,D,L,P,y){const x=S/L,U=I/P,G=S/2,N=I/2,Y=D/2,X=L+1,q=P+1;let J=0,V=0;const et=new w;for(let B=0;B<q;B++){const rt=B*U-N;for(let yt=0;yt<X;yt++){const Wt=yt*x-G;et[v]=Wt*E,et[p]=rt*A,et[u]=Y,c.push(et.x,et.y,et.z),et[v]=0,et[p]=0,et[u]=D>0?1:-1,h.push(et.x,et.y,et.z),d.push(yt/L),d.push(1-B/P),J+=1}}for(let B=0;B<P;B++)for(let rt=0;rt<L;rt++){const yt=f+rt+X*B,Wt=f+rt+X*(B+1),j=f+(rt+1)+X*(B+1),lt=f+(rt+1)+X*B;l.push(yt,Wt,lt),l.push(Wt,j,lt),V+=6}a.addGroup(m,V,y),m+=V,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Jo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vi(i){const t={};for(let e=0;e<i.length;e++){const n=Jo(i[e]);for(const s in n)t[s]=n[s]}return t}function Vf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:on.workingColorSpace}const Gf={clone:Jo,merge:vi};var Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jo(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yu extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Ts}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zs=new w,rh=new Ee,ah=new Ee;class zi extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,rh,ah),e.subVectors(ah,rh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const To=-90,Ao=1;class Xf extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zi(To,Ao,t,e);s.layers=this.layers,this.add(s);const o=new zi(To,Ao,t,e);o.layers=this.layers,this.add(o);const r=new zi(To,Ao,t,e);r.layers=this.layers,this.add(r);const a=new zi(To,Ao,t,e);a.layers=this.layers,this.add(a);const l=new zi(To,Ao,t,e);l.layers=this.layers,this.add(l);const c=new zi(To,Ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ts)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class wu extends oi{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qo,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yf extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ki}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),o=new Ri({name:"CubemapFromEquirect",uniforms:Jo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mi,blending:Gs});o.uniforms.tEquirect.value=e;const r=new we(s,o),a=e.minFilter;return e.minFilter===ro&&(e.minFilter=ki),new Xf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class ii extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qf={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),u=this._getHandJoint(c,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new pc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bu extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _i=new w;class _a{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ji(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),o=pn(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Eu extends Xs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Co;const ar=new w,Ro=new w,Po=new w,Do=new Ee,lr=new Ee,Tu=new Ve,Wr=new w,cr=new w,Xr=new w,lh=new Ee,$a=new Ee,ch=new Ee;class jf extends Hn{constructor(t=new Eu){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new wn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zf(e,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new _a(n,3,0,!1)),Co.setAttribute("uv",new _a(n,2,3,!1))}this.geometry=Co,this.material=t,this.center=new Ee(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),Tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Po.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Yr(Wr.set(-.5,-.5,0),Po,r,Ro,s,o),Yr(cr.set(.5,-.5,0),Po,r,Ro,s,o),Yr(Xr.set(.5,.5,0),Po,r,Ro,s,o),lh.set(0,0),$a.set(1,0),ch.set(1,1);let a=t.ray.intersectTriangle(Wr,cr,Xr,!1,ar);if(a===null&&(Yr(cr.set(-.5,.5,0),Po,r,Ro,s,o),$a.set(0,1),a=t.ray.intersectTriangle(Wr,Xr,cr,!1,ar),a===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Oi.getInterpolation(ar,Wr,cr,Xr,lh,$a,ch,new Ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yr(i,t,e,n,s,o){Do.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lr.x=o*Do.x-s*Do.y,lr.y=s*Do.x+o*Do.y):lr.copy(Do),i.copy(t),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(Tu)}class Kf extends oi{constructor(t=null,e=1,n=1,s,o,r,a,l,c=si,h=si,d,f){super(null,r,a,l,c,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Lo=new Ve,hh=new Ve,qr=[],uh=new ts,$f=new Ve,hr=new we,ur=new es;class Ci extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lo),uh.copy(t.boundingBox).applyMatrix4(Lo),this.boundingBox.union(uh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lo),ur.copy(t.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Lo),hh.multiplyMatrices(n,Lo),hr.matrixWorld=hh,hr.raycast(t,qr);for(let r=0,a=qr.length;r<a;r++){const l=qr[r];l.instanceId=o,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kf(new Float32Array(s*this.count),s,this.count,ac,ps));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ja=new w,Jf=new w,Qf=new We;class ks{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ja.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new es,Zr=new w;class Ho{constructor(t=new ks,e=new ks,n=new ks,s=new ks,o=new ks,r=new ks){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ts){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],v=s[10],p=s[11],u=s[12],E=s[13],A=s[14],S=s[15];if(n[0].setComponents(l-o,f-c,p-m,S-u).normalize(),n[1].setComponents(l+o,f+c,p+m,S+u).normalize(),n[2].setComponents(l+r,f+h,p+_,S+E).normalize(),n[3].setComponents(l-r,f-h,p-_,S-E).normalize(),n[4].setComponents(l-a,f-d,p-v,S-A).normalize(),e===Ts)n[5].setComponents(l+a,f+d,p+v,S+A).normalize();else if(e===ga)n[5].setComponents(a,d,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Au extends Xs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dh=new Ve,jl=new xa,jr=new es,Kr=new w;class Cu extends Hn{constructor(t=new wn,e=new Au){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=o,t.ray.intersectsSphere(jr)===!1)return;dh.copy(s).invert(),jl.copy(t.ray).applyMatrix4(dh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,v=m;_<v;_++){const p=c.getX(_);Kr.fromBufferAttribute(d,p),fh(Kr,p,l,s,t,e,this)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,v=m;_<v;_++)Kr.fromBufferAttribute(d,_),fh(Kr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function fh(i,t,e,n,s,o,r){const a=jl.distanceSqToPoint(i);if(a<e){const l=new w;jl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Kl extends oi{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mc extends oi{constructor(t,e,n,s,o,r,a,l,c,h=ao){if(h!==ao&&h!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ao&&(n=Ws),n===void 0&&h===Ko&&(n=jo),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gn extends wn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],m=[];let _=0;const v=[],p=n/2;let u=0;E(),r===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ri(d,3)),this.setAttribute("normal",new ri(f,3)),this.setAttribute("uv",new ri(m,2));function E(){const S=new w,I=new w;let D=0;const L=(e-t)/n;for(let P=0;P<=o;P++){const y=[],x=P/o,U=x*(e-t)+t;for(let G=0;G<=s;G++){const N=G/s,Y=N*l+a,X=Math.sin(Y),q=Math.cos(Y);I.x=U*X,I.y=-x*n+p,I.z=U*q,d.push(I.x,I.y,I.z),S.set(X,L,q).normalize(),f.push(S.x,S.y,S.z),m.push(N,1-x),y.push(_++)}v.push(y)}for(let P=0;P<s;P++)for(let y=0;y<o;y++){const x=v[y][P],U=v[y+1][P],G=v[y+1][P+1],N=v[y][P+1];(t>0||y!==0)&&(h.push(x,U,N),D+=3),(e>0||y!==o-1)&&(h.push(U,G,N),D+=3)}c.addGroup(u,D,0),u+=D}function A(S){const I=_,D=new Ee,L=new w;let P=0;const y=S===!0?t:e,x=S===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),_++;const U=_;for(let G=0;G<=s;G++){const Y=G/s*l+a,X=Math.cos(Y),q=Math.sin(Y);L.x=y*q,L.y=p*x,L.z=y*X,d.push(L.x,L.y,L.z),f.push(0,x,0),D.x=X*.5+.5,D.y=q*.5*x+.5,m.push(D.x,D.y),_++}for(let G=0;G<s;G++){const N=I+G,Y=U+G;S===!0?h.push(Y,Y+1,N):h.push(Y+1,Y,N),P+=3}c.addGroup(u,P,S===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ji extends Gn{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gc extends wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new ri(o,3)),this.setAttribute("normal",new ri(o.slice(),3)),this.setAttribute("uv",new ri(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const A=new w,S=new w,I=new w;for(let D=0;D<e.length;D+=3)m(e[D+0],A),m(e[D+1],S),m(e[D+2],I),l(A,S,I,E)}function l(E,A,S,I){const D=I+1,L=[];for(let P=0;P<=D;P++){L[P]=[];const y=E.clone().lerp(S,P/D),x=A.clone().lerp(S,P/D),U=D-P;for(let G=0;G<=U;G++)G===0&&P===D?L[P][G]=y:L[P][G]=y.clone().lerp(x,G/U)}for(let P=0;P<D;P++)for(let y=0;y<2*(D-P)-1;y++){const x=Math.floor(y/2);y%2===0?(f(L[P][x+1]),f(L[P+1][x]),f(L[P][x])):(f(L[P][x+1]),f(L[P+1][x+1]),f(L[P+1][x]))}}function c(E){const A=new w;for(let S=0;S<o.length;S+=3)A.x=o[S+0],A.y=o[S+1],A.z=o[S+2],A.normalize().multiplyScalar(E),o[S+0]=A.x,o[S+1]=A.y,o[S+2]=A.z}function h(){const E=new w;for(let A=0;A<o.length;A+=3){E.x=o[A+0],E.y=o[A+1],E.z=o[A+2];const S=p(E)/2/Math.PI+.5,I=u(E)/Math.PI+.5;r.push(S,1-I)}_(),d()}function d(){for(let E=0;E<r.length;E+=6){const A=r[E+0],S=r[E+2],I=r[E+4],D=Math.max(A,S,I),L=Math.min(A,S,I);D>.9&&L<.1&&(A<.2&&(r[E+0]+=1),S<.2&&(r[E+2]+=1),I<.2&&(r[E+4]+=1))}}function f(E){o.push(E.x,E.y,E.z)}function m(E,A){const S=E*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function _(){const E=new w,A=new w,S=new w,I=new w,D=new Ee,L=new Ee,P=new Ee;for(let y=0,x=0;y<o.length;y+=9,x+=6){E.set(o[y+0],o[y+1],o[y+2]),A.set(o[y+3],o[y+4],o[y+5]),S.set(o[y+6],o[y+7],o[y+8]),D.set(r[x+0],r[x+1]),L.set(r[x+2],r[x+3]),P.set(r[x+4],r[x+5]),I.copy(E).add(A).add(S).divideScalar(3);const U=p(I);v(D,x+0,E,U),v(L,x+2,A,U),v(P,x+4,S,U)}}function v(E,A,S,I){I<0&&E.x===1&&(r[A]=E.x-1),S.x===0&&S.z===0&&(r[A]=I/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function u(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.vertices,t.indices,t.radius,t.details)}}class Wo extends gc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class tr extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],_=[],v=[],p=[];for(let u=0;u<h;u++){const E=u*f-r;for(let A=0;A<c;A++){const S=A*d-o;_.push(S,-E,0),v.push(0,0,1),p.push(A/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<a;E++){const A=E+c*u,S=E+c*(u+1),I=E+1+c*(u+1),D=E+1+c*u;m.push(A,S,D),m.push(S,I,D)}this.setIndex(m),this.setAttribute("position",new ri(_,3)),this.setAttribute("normal",new ri(v,3)),this.setAttribute("uv",new ri(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mr extends wn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new w,f=new w,m=[],_=[],v=[],p=[];for(let u=0;u<=n;u++){const E=[],A=u/n;let S=0;u===0&&r===0?S=.5/e:u===n&&l===Math.PI&&(S=-.5/e);for(let I=0;I<=e;I++){const D=I/e;d.x=-t*Math.cos(s+D*o)*Math.sin(r+A*a),d.y=t*Math.cos(r+A*a),d.z=t*Math.sin(s+D*o)*Math.sin(r+A*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(D+S,1-A),E.push(c++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){const A=h[u][E+1],S=h[u][E],I=h[u+1][E],D=h[u+1][E+1];(u!==0||r>0)&&m.push(A,S,D),(u!==n-1||l<Math.PI)&&m.push(S,I,D)}this.setIndex(m),this.setAttribute("position",new ri(_,3)),this.setAttribute("normal",new ri(v,3)),this.setAttribute("uv",new ri(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class un extends Xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ru extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tp extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ph={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ep{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}}const np=new ep;class _c{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_c.DEFAULT_MATERIAL_NAME="__DEFAULT";class ip extends _c{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=ph.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=xr("img");function l(){h(),ph.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class sp extends _c{constructor(t){super(t)}load(t,e,n,s){const o=new oi,r=new ip(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Pu extends Hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class op extends Pu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qa=new Ve,mh=new w,gh=new w;class rp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Sa extends yu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ap extends rp{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _h extends Pu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lp extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cp extends zi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const vh=new Ve;class hp{constructor(t,e,n=0,s=1/0){this.ray=new xa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(t,e=!0,n=[]){return $l(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)$l(t[s],this,n,e);return n.sort(xh),n}}function xh(i,t){return i.distance-t.distance}function $l(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)$l(o[r],t,e,!0)}}class Jl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class up extends lo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Mh(i,t,e,n){const s=dp(n);switch(e){case ru:return i*t;case lu:return i*t;case cu:return i*t*2;case ac:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case hu:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case au:return i*t*3/s.components*s.byteLength;case Vi:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case El:return Math.max(i,16)*Math.max(t,8)/4;case yl:case bl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uu:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(i){switch(i){case Qi:case iu:return{byteLength:1,components:1};case _r:case su:case Qo:return{byteLength:2,components:1};case oc:case rc:return{byteLength:2,components:4};case Ws:case sc:case ps:return{byteLength:4,components:1};case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function fp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const v=d[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,k0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:xp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:yp,batching_vertex:wp,begin_vertex:bp,beginnormal_vertex:Ep,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Lp,color_fragment:Ip,color_pars_fragment:Up,color_pars_vertex:Fp,color_vertex:Np,common:zp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Hp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:Yp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Zp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:rm,envmap_vertex:Kp,fog_vertex:$p,fog_pars_vertex:Jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:om,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:xm,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:ym,map_particle_pars_fragment:wm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Pm,normal_fragment_begin:Dm,normal_fragment_maps:Lm,normal_pars_fragment:Im,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Hm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:Ym,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Km,shadowmap_vertex:$m,shadowmask_pars_fragment:Jm,skinbase_vertex:Qm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:o0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:v0,depth_vert:x0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:y0,equirect_vert:w0,equirect_frag:b0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:P0,meshmatcap_vert:D0,meshmatcap_frag:L0,meshnormal_vert:I0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:N0,meshphysical_vert:z0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:k0,points_vert:V0,points_frag:G0,shadow_vert:H0,shadow_frag:W0,sprite_vert:X0,sprite_frag:Y0},ie={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},fs={basic:{uniforms:vi([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:vi([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new xt(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:vi([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:vi([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:vi([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new xt(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:vi([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:vi([ie.points,ie.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:vi([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:vi([ie.common,ie.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:vi([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:vi([ie.sprite,ie.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:vi([ie.common,ie.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:vi([ie.lights,ie.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};fs.physical={uniforms:vi([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const $r={r:0,b:0,g:0},Js=new Fi,q0=new Ve;function Z0(i,t,e,n,s,o,r){const a=new xt(0);let l=o===!0?0:1,c,h,d=null,f=0,m=null;function _(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function v(A){let S=!1;const I=_(A);I===null?u(a,l):I&&I.isColor&&(u(I,1),S=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(A,S){const I=_(S);I&&(I.isCubeTexture||I.mapping===va)?(h===void 0&&(h=new we(new De(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Jo(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(S.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Js)),h.material.toneMapped=on.getTransfer(I.colorSpace)!==vn,(d!==I||f!==I.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new we(new tr(2,2),new Ri({name:"BackgroundMaterial",uniforms:Jo(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=on.getTransfer(I.colorSpace)!==vn,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function u(A,S){A.getRGB($r,Su(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,S,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,u(a,l)},render:v,addToRenderList:p,dispose:E}}function j0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(x,U,G,N,Y){let X=!1;const q=d(N,G,U);o!==q&&(o=q,c(o.object)),X=m(x,N,G,Y),X&&_(x,N,G,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,S(x,U,G,N),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,U,G){const N=G.wireframe===!0;let Y=n[x.id];Y===void 0&&(Y={},n[x.id]=Y);let X=Y[U.id];X===void 0&&(X={},Y[U.id]=X);let q=X[N];return q===void 0&&(q=f(l()),X[N]=q),q}function f(x){const U=[],G=[],N=[];for(let Y=0;Y<e;Y++)U[Y]=0,G[Y]=0,N[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:N,object:x,attributes:{},index:null}}function m(x,U,G,N){const Y=o.attributes,X=U.attributes;let q=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){const B=Y[V];let rt=X[V];if(rt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),B===void 0||B.attribute!==rt||rt&&B.data!==rt.data)return!0;q++}return o.attributesNum!==q||o.index!==N}function _(x,U,G,N){const Y={},X=U.attributes;let q=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){let B=X[V];B===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(B=x.instanceColor));const rt={};rt.attribute=B,B&&B.data&&(rt.data=B.data),Y[V]=rt,q++}o.attributes=Y,o.attributesNum=q,o.index=N}function v(){const x=o.newAttributes;for(let U=0,G=x.length;U<G;U++)x[U]=0}function p(x){u(x,0)}function u(x,U){const G=o.newAttributes,N=o.enabledAttributes,Y=o.attributeDivisors;G[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),Y[x]!==U&&(i.vertexAttribDivisor(x,U),Y[x]=U)}function E(){const x=o.newAttributes,U=o.enabledAttributes;for(let G=0,N=U.length;G<N;G++)U[G]!==x[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function A(x,U,G,N,Y,X,q){q===!0?i.vertexAttribIPointer(x,U,G,Y,X):i.vertexAttribPointer(x,U,G,N,Y,X)}function S(x,U,G,N){v();const Y=N.attributes,X=G.getAttributes(),q=U.defaultAttributeValues;for(const J in X){const V=X[J];if(V.location>=0){let et=Y[J];if(et===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const B=et.normalized,rt=et.itemSize,yt=t.get(et);if(yt===void 0)continue;const Wt=yt.buffer,j=yt.type,lt=yt.bytesPerElement,Lt=j===i.INT||j===i.UNSIGNED_INT||et.gpuType===sc;if(et.isInterleavedBufferAttribute){const gt=et.data,ut=gt.stride,Tt=et.offset;if(gt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<V.locationSize;Ct++)u(V.location+Ct,gt.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ct=0;Ct<V.locationSize;Ct++)p(V.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Ct=0;Ct<V.locationSize;Ct++)A(V.location+Ct,rt/V.locationSize,j,B,ut*lt,(Tt+rt/V.locationSize*Ct)*lt,Lt)}else{if(et.isInstancedBufferAttribute){for(let gt=0;gt<V.locationSize;gt++)u(V.location+gt,et.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let gt=0;gt<V.locationSize;gt++)p(V.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let gt=0;gt<V.locationSize;gt++)A(V.location+gt,rt/V.locationSize,j,B,rt*lt,rt/V.locationSize*gt*lt,Lt)}}else if(q!==void 0){const B=q[J];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(V.location,B);break;case 3:i.vertexAttrib3fv(V.location,B);break;case 4:i.vertexAttrib4fv(V.location,B);break;default:i.vertexAttrib1fv(V.location,B)}}}}E()}function I(){P();for(const x in n){const U=n[x];for(const G in U){const N=U[G];for(const Y in N)h(N[Y].object),delete N[Y];delete U[G]}delete n[x]}}function D(x){if(n[x.id]===void 0)return;const U=n[x.id];for(const G in U){const N=U[G];for(const Y in N)h(N[Y].object),delete N[Y];delete U[G]}delete n[x.id]}function L(x){for(const U in n){const G=n[U];if(G[x.id]===void 0)continue;const N=G[x.id];for(const Y in N)h(N[Y].object),delete N[Y];delete G[x.id]}}function P(){y(),r=!0,o!==s&&(o=s,c(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function K0(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)r(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v]*f[v];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==Vi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const P=L===Qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Qi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ps&&!P)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:I,maxSamples:D}}function J0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ks,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||o&&!p)o?h(null):c();else{const E=o?0:n,A=E*4;let S=u.clippingState||null;l.value=S,S=h(_,f,A,m);for(let I=0;I!==A;++I)S[I]=e[I];u.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,_){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const u=m+v*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<u)&&(p=new Float32Array(u));for(let A=0,S=m;A!==v;++A,S+=4)r.copy(d[A]).applyMatrix4(E,a),r.normal.toArray(p,S),p[S+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Q0(i){let t=new WeakMap;function e(r,a){return a===xl?r.mapping=qo:a===Ml&&(r.mapping=Zo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===xl||a===Ml)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Yf(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Bo=4,Sh=[.125,.215,.35,.446,.526,.582],so=20,tl=new Sa,yh=new xt;let el=null,nl=0,il=0,sl=!1;const io=(1+Math.sqrt(5))/2,Io=1/io,wh=[new w(-io,Io,0),new w(io,Io,0),new w(-Io,0,io),new w(Io,0,io),new w(0,io,-Io),new w(0,io,Io),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],tg=new w;class bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=tg}=o;el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qo||t.mapping===Zo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:Qo,format:Vi,colorSpace:$o,depthBuffer:!1},s=Eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(o)),this._blurMaterial=ng(o,t,e)}return s}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,s,o){const l=new zi(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(yh),d.toneMapping=Hs,d.autoClear=!1;const _=new Ma({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1}),v=new we(new De,_);let p=!1;const u=t.background;u?u.isColor&&(_.color.copy(u),t.background=null,p=!0):(_.color.copy(yh),p=!0);for(let E=0;E<6;E++){const A=E%3;A===0?(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[E],o.y,o.z)):A===1?(l.up.set(0,0,c[E]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[E],o.z)):(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[E]));const S=this._cubeSize;Jr(s,A*S,E>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qo||t.mapping===Zo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new we(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,tl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=wh[(s-o-1)%wh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new we(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*so-1),v=o/_,p=isFinite(o)?1+Math.floor(h*v):so;p>so&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${so}`);const u=[];let E=0;for(let L=0;L<so;++L){const P=L/v,y=Math.exp(-P*P/2);u.push(y),L===0?E+=y:L<p&&(E+=2*y)}for(let L=0;L<u.length;L++)u[L]=u[L]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:A}=this;f.dTheta.value=_,f.mipInt.value=A-n;const S=this._sizeLods[s],I=3*S*(s>A-Bo?s-A+Bo:0),D=4*(this._cubeSize-S);Jr(e,I,D,3*S,2*S),l.setRenderTarget(e),l.render(d,tl)}}function eg(i){const t=[],e=[],n=[];let s=i;const o=i-Bo+1+Sh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Bo?l=Sh[r-i+Bo-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,v=3,p=2,u=1,E=new Float32Array(v*_*m),A=new Float32Array(p*_*m),S=new Float32Array(u*_*m);for(let D=0;D<m;D++){const L=D%3*2/3-1,P=D>2?0:-1,y=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];E.set(y,v*_*D),A.set(f,p*_*D);const x=[D,D,D,D,D,D];S.set(x,u*_*D)}const I=new wn;I.setAttribute("position",new be(E,v)),I.setAttribute("uv",new be(A,p)),I.setAttribute("faceIndex",new be(S,u)),t.push(I),s>Bo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eh(i,t,e){const n=new Rs(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){const n=new Float32Array(so),s=new w(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Th(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Ah(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===xl||l===Ml,h=l===qo||l===Zo;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new bh(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new bh(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(t.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let v=0;if(m!==null){const E=m.array;v=m.version;for(let A=0,S=E.length;A<S;A+=3){const I=E[A+0],D=E[A+1],L=E[A+2];f.push(I,D,D,L,L,I)}}else if(_!==void 0){const E=_.array;v=_.version;for(let A=0,S=E.length/3-1;A<S;A+=3){const I=A+0,D=A+1,L=A+2;f.push(I,D,D,L,L,I)}}else return;const p=new(gu(f)?Mu:xu)(f,1);p.version=v;const u=o.get(d);u&&t.remove(u),o.set(d,p)}function h(d){const f=o.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function rg(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,m){i.drawElements(n,m,o,f*r),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,o,f*r,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,_);let p=0;for(let u=0;u<_;u++)p+=m[u];e.update(p,n,1)}function d(f,m,_,v){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)c(f[u]/r,m[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,v,0,_);let u=0;for(let E=0;E<_;E++)u+=m[E]*v[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ag(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){const n=new WeakMap,s=new Ln;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let x=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var m=x;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let S=0;_===!0&&(S=1),v===!0&&(S=2),p===!0&&(S=3);let I=a.attributes.position.count*S,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const L=new Float32Array(I*D*4*d),P=new _u(L,I,D,d);P.type=ps,P.needsUpdate=!0;const y=S*4;for(let U=0;U<d;U++){const G=u[U],N=E[U],Y=A[U],X=I*D*4*U;for(let q=0;q<G.count;q++){const J=q*y;_===!0&&(s.fromBufferAttribute(G,q),L[X+J+0]=s.x,L[X+J+1]=s.y,L[X+J+2]=s.z,L[X+J+3]=0),v===!0&&(s.fromBufferAttribute(N,q),L[X+J+4]=s.x,L[X+J+5]=s.y,L[X+J+6]=s.z,L[X+J+7]=0),p===!0&&(s.fromBufferAttribute(Y,q),L[X+J+8]=s.x,L[X+J+9]=s.y,L[X+J+10]=s.z,L[X+J+11]=Y.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new Ee(I,D)},n.set(a,f),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function cg(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Lu=new oi,Ch=new mc(1,1),Iu=new _u,Uu=new Rf,Fu=new wu,Rh=[],Ph=[],Dh=new Float32Array(16),Lh=new Float32Array(9),Ih=new Float32Array(4);function er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Rh[s];if(o===void 0&&(o=new Float32Array(s),Rh[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Qn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ti(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;i.uniform2fv(this.addr,t),ti(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qn(e,t))return;i.uniform3fv(this.addr,t),ti(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;i.uniform4fv(this.addr,t),ti(e,t)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),ti(e,n)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),ti(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),ti(e,n)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;i.uniform2iv(this.addr,t),ti(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qn(e,t))return;i.uniform3iv(this.addr,t),ti(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;i.uniform4iv(this.addr,t),ti(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;i.uniform2uiv(this.addr,t),ti(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qn(e,t))return;i.uniform3uiv(this.addr,t),ti(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;i.uniform4uiv(this.addr,t),ti(e,t)}}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=mu,o=Ch):o=Lu,e.setTexture2D(t||o,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uu,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fu,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function Rg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return yg;case 36295:return wg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Cg}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){const e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){const e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){const e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function Ug(i,t){const e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){const e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ng(i,t){const e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function Og(i,t){i.uniform2iv(this.addr,t)}function Bg(i,t){i.uniform3iv(this.addr,t)}function kg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function Hg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){const n=this.cache,s=t.length,o=ya(e,s);Qn(n,o)||(i.uniform1iv(this.addr,o),ti(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Lu,o[r])}function Yg(i,t,e){const n=this.cache,s=t.length,o=ya(e,s);Qn(n,o)||(i.uniform1iv(this.addr,o),ti(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Uu,o[r])}function qg(i,t,e){const n=this.cache,s=t.length,o=ya(e,s);Qn(n,o)||(i.uniform1iv(this.addr,o),ti(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Fu,o[r])}function Zg(i,t,e){const n=this.cache,s=t.length,o=ya(e,s);Qn(n,o)||(i.uniform1iv(this.addr,o),ti(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Iu,o[r])}function jg(i){switch(i){case 5126:return Pg;case 35664:return Dg;case 35665:return Lg;case 35666:return Ig;case 35674:return Ug;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Gg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Zg}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rg(e.type)}}class $g{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Jg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){const n=i.name,s=n.length;for(ol.lastIndex=0;;){const o=ol.exec(n),r=ol.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Uh(e,c===void 0?new Kg(a,i,t):new $g(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Jg(a),Uh(e,d)),e=d}}}class ua{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Qg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Fh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const t_=37297;let e_=0;function n_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Nh=new We;function i_(i){on._getMatrix(Nh,on.workingColorSpace,i);const t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(on.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case vn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(t),r)}else return s}function s_(i,t){const e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e;switch(t){case Gd:e="Linear";break;case Hd:e="Reinhard";break;case Wd:e="Cineon";break;case eu:e="ACESFilmic";break;case Yd:e="AgX";break;case qd:e="Neutral";break;case Xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qr=new w;function r_(){on.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function l_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function fr(i){return i!==""}function Oh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(h_,d_)}const u_=new Map;function d_(i,t){let e=He[t];if(e===void 0){const n=u_.get(t);if(n!==void 0)e=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(f_,p_)}function p_(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bs&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qo:case Zo:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function __(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zo:t="ENVMAP_MODE_REFRACTION";break}return t}function v_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function x_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M_(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=m_(e),c=g_(e),h=__(e),d=v_(e),f=x_(e),m=a_(e),_=l_(o),v=s.createProgram();let p,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(fr).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(fr).join(`
`),u.length>0&&(u+=`
`)):(p=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),u=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hs?"#define TONE_MAPPING":"",e.toneMapping!==Hs?He.tonemapping_pars_fragment:"",e.toneMapping!==Hs?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),r=Ql(r),r=Oh(r,e),r=Bh(r,e),a=Ql(a),a=Oh(a,e),a=Bh(a,e),r=kh(r),a=kh(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const A=E+p+r,S=E+u+a,I=Fh(s,s.VERTEX_SHADER,A),D=Fh(s,s.FRAGMENT_SHADER,S);s.attachShader(v,I),s.attachShader(v,D),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(U){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(I).trim(),Y=s.getShaderInfoLog(D).trim();let X=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,D);else{const J=zh(s,I,"vertex"),V=zh(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+J+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(N===""||Y==="")&&(q=!1);q&&(U.diagnostics={runnable:X,programLog:G,vertexShader:{log:N,prefix:p},fragmentShader:{log:Y,prefix:u}})}s.deleteShader(I),s.deleteShader(D),P=new ua(s,v),y=c_(s,v)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,t_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=D,this}let S_=0;class y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w_(t),e.set(t,n)),n}}class w_{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}}function b_(i,t,e,n,s,o,r){const a=new fc,l=new y_,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,x,U,G,N){const Y=G.fog,X=N.geometry,q=y.isMeshStandardMaterial?G.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),V=J&&J.mapping===va?J.image.height:null,et=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const B=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rt=B!==void 0?B.length:0;let yt=0;X.morphAttributes.position!==void 0&&(yt=1),X.morphAttributes.normal!==void 0&&(yt=2),X.morphAttributes.color!==void 0&&(yt=3);let Wt,j,lt,Lt;if(et){const qt=fs[et];Wt=qt.vertexShader,j=qt.fragmentShader}else Wt=y.vertexShader,j=y.fragmentShader,l.update(y),lt=l.getVertexShaderID(y),Lt=l.getFragmentShaderID(y);const gt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,Dt=!!y.map,Q=!!y.matcap,It=!!J,T=!!y.aoMap,Ut=!!y.lightMap,mt=!!y.bumpMap,pt=!!y.normalMap,tt=!!y.displacementMap,Nt=!!y.emissiveMap,vt=!!y.metalnessMap,C=!!y.roughnessMap,M=y.anisotropy>0,k=y.clearcoat>0,st=y.dispersion>0,nt=y.iridescence>0,at=y.sheen>0,ft=y.transmission>0,Mt=M&&!!y.anisotropyMap,Pt=k&&!!y.clearcoatMap,Kt=k&&!!y.clearcoatNormalMap,ct=k&&!!y.clearcoatRoughnessMap,kt=nt&&!!y.iridescenceMap,Qt=nt&&!!y.iridescenceThicknessMap,oe=at&&!!y.sheenColorMap,Yt=at&&!!y.sheenRoughnessMap,pe=!!y.specularMap,re=!!y.specularColorMap,Te=!!y.specularIntensityMap,O=ft&&!!y.transmissionMap,Bt=ft&&!!y.thicknessMap,F=!!y.gradientMap,Z=!!y.alphaMap,wt=y.alphaTest>0,Ft=!!y.alphaHash,ee=!!y.extensions;let Jt=Hs;y.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const xe={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:Wt,fragmentShader:j,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:Lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:$o,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:Q,envMap:It,envMapMode:It&&J.mapping,envMapCubeUVHeight:V,aoMap:T,lightMap:Ut,bumpMap:mt,normalMap:pt,displacementMap:f&&tt,emissiveMap:Nt,normalMapObjectSpace:pt&&y.normalMapType===pu,normalMapTangentSpace:pt&&y.normalMapType===fu,metalnessMap:vt,roughnessMap:C,anisotropy:M,anisotropyMap:Mt,clearcoat:k,clearcoatMap:Pt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ct,dispersion:st,iridescence:nt,iridescenceMap:kt,iridescenceThicknessMap:Qt,sheen:at,sheenColorMap:oe,sheenRoughnessMap:Yt,specularMap:pe,specularColorMap:re,specularIntensityMap:Te,transmission:ft,transmissionMap:O,thicknessMap:Bt,gradientMap:F,opaque:y.transparent===!1&&y.blending===Vo&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:wt,alphaHash:Ft,combine:y.combine,mapUv:Dt&&v(y.map.channel),aoMapUv:T&&v(y.aoMap.channel),lightMapUv:Ut&&v(y.lightMap.channel),bumpMapUv:mt&&v(y.bumpMap.channel),normalMapUv:pt&&v(y.normalMap.channel),displacementMapUv:tt&&v(y.displacementMap.channel),emissiveMapUv:Nt&&v(y.emissiveMap.channel),metalnessMapUv:vt&&v(y.metalnessMap.channel),roughnessMapUv:C&&v(y.roughnessMap.channel),anisotropyMapUv:Mt&&v(y.anisotropyMap.channel),clearcoatMapUv:Pt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&v(y.sheenRoughnessMap.channel),specularMapUv:pe&&v(y.specularMap.channel),specularColorMapUv:re&&v(y.specularColorMap.channel),specularIntensityMapUv:Te&&v(y.specularIntensityMap.channel),transmissionMapUv:O&&v(y.transmissionMap.channel),thicknessMapUv:Bt&&v(y.thicknessMap.channel),alphaMapUv:Z&&v(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(pt||M),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Dt||Z),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:yt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&on.getTransfer(y.map.colorSpace)===vn,decodeVideoTextureEmissive:Nt&&y.emissiveMap.isVideoTexture===!0&&on.getTransfer(y.emissiveMap.colorSpace)===vn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ki,flipSided:y.side===Mi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function u(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const U in y.defines)x.push(U),x.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(E(x,y),A(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function E(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function A(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const x=_[y.type];let U;if(x){const G=fs[x];U=Gf.clone(G.uniforms)}else U=y.uniforms;return U}function I(y,x){let U;for(let G=0,N=h.length;G<N;G++){const Y=h[G];if(Y.cacheKey===x){U=Y,++U.usedTimes;break}}return U===void 0&&(U=new M_(i,x,y,o),h.push(U)),U}function D(y){if(--y.usedTimes===0){const x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function L(y){l.remove(y)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:S,acquireProgram:I,releaseProgram:D,releaseShaderCache:L,programs:h,dispose:P}}function E_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,m,_,v,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:v,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=v,u.group=p),t++,u}function a(d,f,m,_,v,p){const u=r(d,f,m,_,v,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,f,m,_,v,p){const u=r(d,f,m,_,v,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||T_),n.length>1&&n.sort(f||Gh),s.length>1&&s.sort(f||Gh)}function h(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function A_(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Hh,i.set(n,[r])):s>=o.length?(r=new Hh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function C_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new xt};break;case"SpotLight":e={position:new w,direction:new w,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function R_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let P_=0;function D_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){const t=new C_,e=R_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const s=new w,o=new Ve,r=new Ve;function a(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,_=0,v=0,p=0,u=0,E=0,A=0,S=0,I=0,D=0,L=0;c.sort(D_);for(let y=0,x=c.length;y<x;y++){const U=c[y],G=U.color,N=U.intensity,Y=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=G.r*N,d+=G.g*N,f+=G.b*N;else if(U.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(U.sh.coefficients[q],N);L++}else if(U.isDirectionalLight){const q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const J=U.shadow,V=e.get(U);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=q,m++}else if(U.isSpotLight){const q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(G).multiplyScalar(N),q.distance=Y,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,n.spot[v]=q;const J=U.shadow;if(U.map&&(n.spotLightMap[I]=U.map,I++,J.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[v]=J.matrix,U.castShadow){const V=e.get(U);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=X,S++}v++}else if(U.isRectAreaLight){const q=t.get(U);q.color.copy(G).multiplyScalar(N),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=q,p++}else if(U.isPointLight){const q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){const J=U.shadow,V=e.get(U);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=U.shadow.matrix,A++}n.point[_]=q,_++}else if(U.isHemisphereLight){const q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(N),q.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[u]=q,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==u||P.numDirectionalShadows!==E||P.numPointShadows!==A||P.numSpotShadows!==S||P.numSpotMaps!==I||P.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=S+I-D,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=L,P.directionalLength=m,P.pointLength=_,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=u,P.numDirectionalShadows=E,P.numPointShadows=A,P.numSpotShadows=S,P.numSpotMaps=I,P.numLightProbes=L,n.version=P_++)}function l(c,h){let d=0,f=0,m=0,_=0,v=0;const p=h.matrixWorldInverse;for(let u=0,E=c.length;u<E;u++){const A=c[u];if(A.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(A.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(A.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),r.identity(),o.copy(A.matrixWorld),o.premultiply(p),r.extractRotation(o),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),_++}else if(A.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),f++}else if(A.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Wh(i){const t=new L_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function I_(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Wh(i),t.set(s,[a])):o>=r.length?(a=new Wh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`;function N_(i,t,e){let n=new Ho;const s=new Ee,o=new Ee,r=new Ln,a=new Ru({depthPacking:du}),l=new tp,c={},h=e.maxTextureSize,d={[ms]:Mi,[Mi]:ms,[Ki]:Ki},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new wn;_.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new we(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let u=this.type;this.render=function(D,L,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Gs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const N=u!==bs&&this.type===bs,Y=u===bs&&this.type!==bs;for(let X=0,q=D.length;X<q;X++){const J=D[X],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const et=V.getFrameExtents();if(s.multiply(et),o.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/et.x),s.x=o.x*et.x,V.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/et.y),s.y=o.y*et.y,V.mapSize.y=o.y)),V.map===null||N===!0||Y===!0){const rt=this.type!==bs?{minFilter:si,magFilter:si}:{};V.map!==null&&V.map.dispose(),V.map=new Rs(s.x,s.y,rt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const B=V.getViewportCount();for(let rt=0;rt<B;rt++){const yt=V.getViewport(rt);r.set(o.x*yt.x,o.y*yt.y,o.x*yt.z,o.y*yt.w),G.viewport(r),V.updateMatrices(J,rt),n=V.getFrustum(),S(L,P,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===bs&&E(V,P),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(y,x,U)};function E(D,L){const P=t.update(v);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Rs(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(L,null,P,f,v,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(L,null,P,m,v,null)}function A(D,L,P,y){let x=null;const U=P.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(U!==void 0)x=U;else if(x=P.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const G=x.uuid,N=L.uuid;let Y=c[G];Y===void 0&&(Y={},c[G]=Y);let X=Y[N];X===void 0&&(X=x.clone(),Y[N]=X,L.addEventListener("dispose",I)),x=X}if(x.visible=L.visible,x.wireframe=L.wireframe,y===bs?x.side=L.shadowSide!==null?L.shadowSide:L.side:x.side=L.shadowSide!==null?L.shadowSide:d[L.side],x.alphaMap=L.alphaMap,x.alphaTest=L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=i.properties.get(x);G.light=P}return x}function S(D,L,P,y,x){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&x===bs)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,D.matrixWorld);const N=t.update(D),Y=D.material;if(Array.isArray(Y)){const X=N.groups;for(let q=0,J=X.length;q<J;q++){const V=X[q],et=Y[V.materialIndex];if(et&&et.visible){const B=A(D,et,y,x);D.onBeforeShadow(i,D,L,P,N,B,V),i.renderBufferDirect(P,null,N,B,D,V),D.onAfterShadow(i,D,L,P,N,B,V)}}}else if(Y.visible){const X=A(D,Y,y,x);D.onBeforeShadow(i,D,L,P,N,X,null),i.renderBufferDirect(P,null,N,X,D,null),D.onAfterShadow(i,D,L,P,N,X,null)}}const G=D.children;for(let N=0,Y=G.length;N<Y;N++)S(G[N],L,P,y,x)}function I(D){D.target.removeEventListener("dispose",I);for(const P in c){const y=c[P],x=D.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const z_={[dl]:fl,[pl]:_l,[ml]:vl,[Yo]:gl,[fl]:dl,[_l]:pl,[vl]:ml,[gl]:Yo};function O_(i,t){function e(){let O=!1;const Bt=new Ln;let F=null;const Z=new Ln(0,0,0,0);return{setMask:function(wt){F!==wt&&!O&&(i.colorMask(wt,wt,wt,wt),F=wt)},setLocked:function(wt){O=wt},setClear:function(wt,Ft,ee,Jt,xe){xe===!0&&(wt*=Jt,Ft*=Jt,ee*=Jt),Bt.set(wt,Ft,ee,Jt),Z.equals(Bt)===!1&&(i.clearColor(wt,Ft,ee,Jt),Z.copy(Bt))},reset:function(){O=!1,F=null,Z.set(-1,0,0,0)}}}function n(){let O=!1,Bt=!1,F=null,Z=null,wt=null;return{setReversed:function(Ft){if(Bt!==Ft){const ee=t.get("EXT_clip_control");Bt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Jt=wt;wt=null,this.setClear(Jt)}Bt=Ft},getReversed:function(){return Bt},setTest:function(Ft){Ft?gt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Ft){F!==Ft&&!O&&(i.depthMask(Ft),F=Ft)},setFunc:function(Ft){if(Bt&&(Ft=z_[Ft]),Z!==Ft){switch(Ft){case dl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Yo:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Ft}},setLocked:function(Ft){O=Ft},setClear:function(Ft){wt!==Ft&&(Bt&&(Ft=1-Ft),i.clearDepth(Ft),wt=Ft)},reset:function(){O=!1,F=null,Z=null,wt=null,Bt=!1}}}function s(){let O=!1,Bt=null,F=null,Z=null,wt=null,Ft=null,ee=null,Jt=null,xe=null;return{setTest:function(qt){O||(qt?gt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(qt){Bt!==qt&&!O&&(i.stencilMask(qt),Bt=qt)},setFunc:function(qt,ge,Ae){(F!==qt||Z!==ge||wt!==Ae)&&(i.stencilFunc(qt,ge,Ae),F=qt,Z=ge,wt=Ae)},setOp:function(qt,ge,Ae){(Ft!==qt||ee!==ge||Jt!==Ae)&&(i.stencilOp(qt,ge,Ae),Ft=qt,ee=ge,Jt=Ae)},setLocked:function(qt){O=qt},setClear:function(qt){xe!==qt&&(i.clearStencil(qt),xe=qt)},reset:function(){O=!1,Bt=null,F=null,Z=null,wt=null,Ft=null,ee=null,Jt=null,xe=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],_=null,v=!1,p=null,u=null,E=null,A=null,S=null,I=null,D=null,L=new xt(0,0,0),P=0,y=!1,x=null,U=null,G=null,N=null,Y=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=J>=2);let et=null,B={};const rt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Wt=new Ln().fromArray(rt),j=new Ln().fromArray(yt);function lt(O,Bt,F,Z){const wt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(O,Ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<F;ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Bt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Bt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Ft}const Lt={};Lt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),r.setFunc(Yo),mt(!1),pt(Oc),gt(i.CULL_FACE),T(Gs);function gt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ut(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Tt(O,Bt){return d[O]!==Bt?(i.bindFramebuffer(O,Bt),d[O]=Bt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Bt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Ct(O,Bt){let F=m,Z=!1;if(O){F=f.get(Bt),F===void 0&&(F=[],f.set(Bt,F));const wt=O.textures;if(F.length!==wt.length||F[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ee=wt.length;Ft<ee;Ft++)F[Ft]=i.COLOR_ATTACHMENT0+Ft;F.length=wt.length,Z=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,Z=!0);Z&&i.drawBuffers(F)}function Dt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}const Q={[Es]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Q[Td]=i.MIN,Q[Ad]=i.MAX;const It={[Cd]:i.ZERO,[Qh]:i.ONE,[Rd]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(O,Bt,F,Z,wt,Ft,ee,Jt,xe,qt){if(O===Gs){v===!0&&(ut(i.BLEND),v=!1);return}if(v===!1&&(gt(i.BLEND),v=!0),O!==Jh){if(O!==p||qt!==y){if((u!==Es||S!==Es)&&(i.blendEquation(i.FUNC_ADD),u=Es,S=Es),qt)switch(O){case Vo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,A=null,I=null,D=null,L.set(0,0,0),P=0,p=O,y=qt}return}wt=wt||Bt,Ft=Ft||F,ee=ee||Z,(Bt!==u||wt!==S)&&(i.blendEquationSeparate(Q[Bt],Q[wt]),u=Bt,S=wt),(F!==E||Z!==A||Ft!==I||ee!==D)&&(i.blendFuncSeparate(It[F],It[Z],It[Ft],It[ee]),E=F,A=Z,I=Ft,D=ee),(Jt.equals(L)===!1||xe!==P)&&(i.blendColor(Jt.r,Jt.g,Jt.b,xe),L.copy(Jt),P=xe),p=O,y=!1}function Ut(O,Bt){O.side===Ki?ut(i.CULL_FACE):gt(i.CULL_FACE);let F=O.side===Mi;Bt&&(F=!F),mt(F),O.blending===Vo&&O.transparent===!1?T(Gs):T(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const Z=O.stencilWrite;a.setTest(Z),Z&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(O){x!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),x=O)}function pt(O){O!==yd?(gt(i.CULL_FACE),O!==U&&(O===Oc?i.cullFace(i.BACK):O===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),U=O}function tt(O){O!==G&&(q&&i.lineWidth(O),G=O)}function Nt(O,Bt,F){O?(gt(i.POLYGON_OFFSET_FILL),(N!==Bt||Y!==F)&&(i.polygonOffset(Bt,F),N=Bt,Y=F)):ut(i.POLYGON_OFFSET_FILL)}function vt(O){O?gt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function C(O){O===void 0&&(O=i.TEXTURE0+X-1),et!==O&&(i.activeTexture(O),et=O)}function M(O,Bt,F){F===void 0&&(et===null?F=i.TEXTURE0+X-1:F=et);let Z=B[F];Z===void 0&&(Z={type:void 0,texture:void 0},B[F]=Z),(Z.type!==O||Z.texture!==Bt)&&(et!==F&&(i.activeTexture(F),et=F),i.bindTexture(O,Bt||Lt[O]),Z.type=O,Z.texture=Bt)}function k(){const O=B[et];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(O){Wt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Wt.copy(O))}function Yt(O){j.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function pe(O,Bt){let F=c.get(Bt);F===void 0&&(F=new WeakMap,c.set(Bt,F));let Z=F.get(O);Z===void 0&&(Z=i.getUniformBlockIndex(Bt,O.name),F.set(O,Z))}function re(O,Bt){const Z=c.get(Bt).get(O);l.get(Bt)!==Z&&(i.uniformBlockBinding(Bt,Z,O.__bindingPointIndex),l.set(Bt,Z))}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,B={},d={},f=new WeakMap,m=[],_=null,v=!1,p=null,u=null,E=null,A=null,S=null,I=null,D=null,L=new xt(0,0,0),P=0,y=!1,x=null,U=null,G=null,N=null,Y=null,Wt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:gt,disable:ut,bindFramebuffer:Tt,drawBuffers:Ct,useProgram:Dt,setBlending:T,setMaterial:Ut,setFlipSided:mt,setCullFace:pt,setLineWidth:tt,setPolygonOffset:Nt,setScissorTest:vt,activeTexture:C,bindTexture:M,unbindTexture:k,compressedTexImage2D:st,compressedTexImage3D:nt,texImage2D:kt,texImage3D:Qt,updateUBOMapping:pe,uniformBlockBinding:re,texStorage2D:Kt,texStorage3D:ct,texSubImage2D:at,texSubImage3D:ft,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Pt,scissor:oe,viewport:Yt,reset:Te}}function B_(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return m?new OffscreenCanvas(C,M):xr("canvas")}function v(C,M,k){let st=1;const nt=vt(C);if((nt.width>k||nt.height>k)&&(st=k/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const at=Math.floor(st*nt.width),ft=Math.floor(st*nt.height);d===void 0&&(d=_(at,ft));const Mt=M?_(at,ft):d;return Mt.width=at,Mt.height=ft,Mt.getContext("2d").drawImage(C,0,0,at,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+at+"x"+ft+")."),Mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function p(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,M,k,st,nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at=M;if(M===i.RED&&(k===i.FLOAT&&(at=i.R32F),k===i.HALF_FLOAT&&(at=i.R16F),k===i.UNSIGNED_BYTE&&(at=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.R8UI),k===i.UNSIGNED_SHORT&&(at=i.R16UI),k===i.UNSIGNED_INT&&(at=i.R32UI),k===i.BYTE&&(at=i.R8I),k===i.SHORT&&(at=i.R16I),k===i.INT&&(at=i.R32I)),M===i.RG&&(k===i.FLOAT&&(at=i.RG32F),k===i.HALF_FLOAT&&(at=i.RG16F),k===i.UNSIGNED_BYTE&&(at=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.RG8UI),k===i.UNSIGNED_SHORT&&(at=i.RG16UI),k===i.UNSIGNED_INT&&(at=i.RG32UI),k===i.BYTE&&(at=i.RG8I),k===i.SHORT&&(at=i.RG16I),k===i.INT&&(at=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.RGB8UI),k===i.UNSIGNED_SHORT&&(at=i.RGB16UI),k===i.UNSIGNED_INT&&(at=i.RGB32UI),k===i.BYTE&&(at=i.RGB8I),k===i.SHORT&&(at=i.RGB16I),k===i.INT&&(at=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),k===i.UNSIGNED_INT&&(at=i.RGBA32UI),k===i.BYTE&&(at=i.RGBA8I),k===i.SHORT&&(at=i.RGBA16I),k===i.INT&&(at=i.RGBA32I)),M===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),M===i.RGBA){const ft=nt?ma:on.getTransfer(st);k===i.FLOAT&&(at=i.RGBA32F),k===i.HALF_FLOAT&&(at=i.RGBA16F),k===i.UNSIGNED_BYTE&&(at=ft===vn?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function S(C,M){let k;return C?M===null||M===Ws||M===jo?k=i.DEPTH24_STENCIL8:M===ps?k=i.DEPTH32F_STENCIL8:M===_r&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ws||M===jo?k=i.DEPTH_COMPONENT24:M===ps?k=i.DEPTH_COMPONENT32F:M===_r&&(k=i.DEPTH_COMPONENT16),k}function I(C,M){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==si&&C.minFilter!==ki?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function D(C){const M=C.target;M.removeEventListener("dispose",D),P(M),M.isVideoTexture&&h.delete(M)}function L(C){const M=C.target;M.removeEventListener("dispose",L),x(M)}function P(C){const M=n.get(C);if(M.__webglInit===void 0)return;const k=C.source,st=f.get(k);if(st){const nt=st[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(C),Object.keys(st).length===0&&f.delete(k)}n.remove(C)}function y(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const k=C.source,st=f.get(k);delete st[M.__cacheKey],r.memory.textures--}function x(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let nt=0;nt<M.__webglFramebuffer[st].length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[st][nt]);else i.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)i.deleteFramebuffer(M.__webglFramebuffer[st]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=C.textures;for(let st=0,nt=k.length;st<nt;st++){const at=n.get(k[st]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),r.memory.textures--),n.remove(k[st])}n.remove(C)}let U=0;function G(){U=0}function N(){const C=U;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function Y(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){const k=n.get(C);if(C.isVideoTexture&&tt(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){const st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,C,M);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function q(C,M){const k=n.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function J(C,M){const k=n.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function V(C,M){const k=n.get(C);if(C.version>0&&k.__version!==C.version){lt(k,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const et={[oo]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},B={[si]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[ki]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[ro]:i.LINEAR_MIPMAP_LINEAR},rt={[Kd]:i.NEVER,[nf]:i.ALWAYS,[$d]:i.LESS,[mu]:i.LEQUAL,[Jd]:i.EQUAL,[ef]:i.GEQUAL,[Qd]:i.GREATER,[tf]:i.NOTEQUAL};function yt(C,M){if(M.type===ps&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ki||M.magFilter===Pa||M.magFilter===Ar||M.magFilter===ro||M.minFilter===ki||M.minFilter===Pa||M.minFilter===Ar||M.minFilter===ro)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,et[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,B[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,B[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===si||M.minFilter!==Ar&&M.minFilter!==ro||M.type===ps&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Wt(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",D));const st=M.source;let nt=f.get(st);nt===void 0&&(nt={},f.set(st,nt));const at=Y(M);if(at!==C.__cacheKey){nt[at]===void 0&&(nt[at]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),nt[at].usedTimes++;const ft=nt[C.__cacheKey];ft!==void 0&&(nt[C.__cacheKey].usedTimes--,ft.usedTimes===0&&y(M)),C.__cacheKey=at,C.__webglTexture=nt[at].texture}return k}function j(C,M,k){let st=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=i.TEXTURE_3D);const nt=Wt(C,M),at=M.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+k);const ft=n.get(at);if(at.version!==ft.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);const Mt=on.getPrimaries(on.workingColorSpace),Pt=M.colorSpace===$i?null:on.getPrimaries(M.colorSpace),Kt=M.colorSpace===$i||Mt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ct=v(M.image,!1,s.maxTextureSize);ct=Nt(M,ct);const kt=o.convert(M.format,M.colorSpace),Qt=o.convert(M.type);let oe=A(M.internalFormat,kt,Qt,M.colorSpace,M.isVideoTexture);yt(st,M);let Yt;const pe=M.mipmaps,re=M.isVideoTexture!==!0,Te=ft.__version===void 0||nt===!0,O=at.dataReady,Bt=I(M,ct);if(M.isDepthTexture)oe=S(M.format===Ko,M.type),Te&&(re?e.texStorage2D(i.TEXTURE_2D,1,oe,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,oe,ct.width,ct.height,0,kt,Qt,null));else if(M.isDataTexture)if(pe.length>0){re&&Te&&e.texStorage2D(i.TEXTURE_2D,Bt,oe,pe[0].width,pe[0].height);for(let F=0,Z=pe.length;F<Z;F++)Yt=pe[F],re?O&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,Yt.width,Yt.height,kt,Qt,Yt.data):e.texImage2D(i.TEXTURE_2D,F,oe,Yt.width,Yt.height,0,kt,Qt,Yt.data);M.generateMipmaps=!1}else re?(Te&&e.texStorage2D(i.TEXTURE_2D,Bt,oe,ct.width,ct.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,kt,Qt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,oe,ct.width,ct.height,0,kt,Qt,ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,oe,pe[0].width,pe[0].height,ct.depth);for(let F=0,Z=pe.length;F<Z;F++)if(Yt=pe[F],M.format!==Vi)if(kt!==null)if(re){if(O)if(M.layerUpdates.size>0){const wt=Mh(Yt.width,Yt.height,M.format,M.type);for(const Ft of M.layerUpdates){const ee=Yt.data.subarray(Ft*wt/Yt.data.BYTES_PER_ELEMENT,(Ft+1)*wt/Yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,Ft,Yt.width,Yt.height,1,kt,ee)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,Yt.width,Yt.height,ct.depth,kt,Yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,oe,Yt.width,Yt.height,ct.depth,0,Yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,Yt.width,Yt.height,ct.depth,kt,Qt,Yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,F,oe,Yt.width,Yt.height,ct.depth,0,kt,Qt,Yt.data)}else{re&&Te&&e.texStorage2D(i.TEXTURE_2D,Bt,oe,pe[0].width,pe[0].height);for(let F=0,Z=pe.length;F<Z;F++)Yt=pe[F],M.format!==Vi?kt!==null?re?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,Yt.width,Yt.height,kt,Yt.data):e.compressedTexImage2D(i.TEXTURE_2D,F,oe,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?O&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,Yt.width,Yt.height,kt,Qt,Yt.data):e.texImage2D(i.TEXTURE_2D,F,oe,Yt.width,Yt.height,0,kt,Qt,Yt.data)}else if(M.isDataArrayTexture)if(re){if(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,oe,ct.width,ct.height,ct.depth),O)if(M.layerUpdates.size>0){const F=Mh(ct.width,ct.height,M.format,M.type);for(const Z of M.layerUpdates){const wt=ct.data.subarray(Z*F/ct.data.BYTES_PER_ELEMENT,(Z+1)*F/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ct.width,ct.height,1,kt,Qt,wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,kt,Qt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ct.width,ct.height,ct.depth,0,kt,Qt,ct.data);else if(M.isData3DTexture)re?(Te&&e.texStorage3D(i.TEXTURE_3D,Bt,oe,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,kt,Qt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,oe,ct.width,ct.height,ct.depth,0,kt,Qt,ct.data);else if(M.isFramebufferTexture){if(Te)if(re)e.texStorage2D(i.TEXTURE_2D,Bt,oe,ct.width,ct.height);else{let F=ct.width,Z=ct.height;for(let wt=0;wt<Bt;wt++)e.texImage2D(i.TEXTURE_2D,wt,oe,F,Z,0,kt,Qt,null),F>>=1,Z>>=1}}else if(pe.length>0){if(re&&Te){const F=vt(pe[0]);e.texStorage2D(i.TEXTURE_2D,Bt,oe,F.width,F.height)}for(let F=0,Z=pe.length;F<Z;F++)Yt=pe[F],re?O&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,kt,Qt,Yt):e.texImage2D(i.TEXTURE_2D,F,oe,kt,Qt,Yt);M.generateMipmaps=!1}else if(re){if(Te){const F=vt(ct);e.texStorage2D(i.TEXTURE_2D,Bt,oe,F.width,F.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,Qt,ct)}else e.texImage2D(i.TEXTURE_2D,0,oe,kt,Qt,ct);p(M)&&u(st),ft.__version=at.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function lt(C,M,k){if(M.image.length!==6)return;const st=Wt(C,M),nt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);const at=n.get(nt);if(nt.version!==at.__version||st===!0){e.activeTexture(i.TEXTURE0+k);const ft=on.getPrimaries(on.workingColorSpace),Mt=M.colorSpace===$i?null:on.getPrimaries(M.colorSpace),Pt=M.colorSpace===$i||ft===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,ct=M.image[0]&&M.image[0].isDataTexture,kt=[];for(let Z=0;Z<6;Z++)!Kt&&!ct?kt[Z]=v(M.image[Z],!0,s.maxCubemapSize):kt[Z]=ct?M.image[Z].image:M.image[Z],kt[Z]=Nt(M,kt[Z]);const Qt=kt[0],oe=o.convert(M.format,M.colorSpace),Yt=o.convert(M.type),pe=A(M.internalFormat,oe,Yt,M.colorSpace),re=M.isVideoTexture!==!0,Te=at.__version===void 0||st===!0,O=nt.dataReady;let Bt=I(M,Qt);yt(i.TEXTURE_CUBE_MAP,M);let F;if(Kt){re&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,pe,Qt.width,Qt.height);for(let Z=0;Z<6;Z++){F=kt[Z].mipmaps;for(let wt=0;wt<F.length;wt++){const Ft=F[wt];M.format!==Vi?oe!==null?re?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Ft.width,Ft.height,oe,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,pe,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Ft.width,Ft.height,oe,Yt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,pe,Ft.width,Ft.height,0,oe,Yt,Ft.data)}}}else{if(F=M.mipmaps,re&&Te){F.length>0&&Bt++;const Z=vt(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,pe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ct){re?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,kt[Z].width,kt[Z].height,oe,Yt,kt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,pe,kt[Z].width,kt[Z].height,0,oe,Yt,kt[Z].data);for(let wt=0;wt<F.length;wt++){const ee=F[wt].image[Z].image;re?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,ee.width,ee.height,oe,Yt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,pe,ee.width,ee.height,0,oe,Yt,ee.data)}}else{re?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,oe,Yt,kt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,pe,oe,Yt,kt[Z]);for(let wt=0;wt<F.length;wt++){const Ft=F[wt];re?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,oe,Yt,Ft.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,pe,oe,Yt,Ft.image[Z])}}}p(M)&&u(i.TEXTURE_CUBE_MAP),at.__version=nt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Lt(C,M,k,st,nt,at){const ft=o.convert(k.format,k.colorSpace),Mt=o.convert(k.type),Pt=A(k.internalFormat,ft,Mt,k.colorSpace),Kt=n.get(M),ct=n.get(k);if(ct.__renderTarget=M,!Kt.__hasExternalTextures){const kt=Math.max(1,M.width>>at),Qt=Math.max(1,M.height>>at);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,at,Pt,kt,Qt,M.depth,0,ft,Mt,null):e.texImage2D(nt,at,Pt,kt,Qt,0,ft,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,ct.__webglTexture,0,mt(M)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,ct.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(C,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const st=M.depthTexture,nt=st&&st.isDepthTexture?st.type:null,at=S(M.stencilBuffer,nt),ft=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=mt(M);pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,at,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,C)}else{const st=M.textures;for(let nt=0;nt<st.length;nt++){const at=st[nt],ft=o.convert(at.format,at.colorSpace),Mt=o.convert(at.type),Pt=A(at.internalFormat,ft,Mt,at.colorSpace),Kt=mt(M);k&&pt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Pt,M.width,M.height):pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(M.depthTexture);st.__renderTarget=M,(!st.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const nt=st.__webglTexture,at=mt(M);if(M.depthTexture.format===ao)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Ko)pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Tt(C){const M=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const st=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){const nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=st}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ut(M.__webglFramebuffer,C)}else if(k){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=i.createRenderbuffer(),gt(M.__webglDepthbuffer[st],C,!1);else{const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),gt(M.__webglDepthbuffer,C,!1);else{const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(C,M,k){const st=n.get(C);M!==void 0&&Lt(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Tt(C)}function Dt(C){const M=C.texture,k=n.get(C),st=n.get(M);C.addEventListener("dispose",L);const nt=C.textures,at=C.isWebGLCubeRenderTarget===!0,ft=nt.length>1;if(ft||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=M.version,r.memory.textures++),at){k.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[Mt]=[];for(let Pt=0;Pt<M.mipmaps.length;Pt++)k.__webglFramebuffer[Mt][Pt]=i.createFramebuffer()}else k.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)k.__webglFramebuffer[Mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Mt=0,Pt=nt.length;Mt<Pt;Mt++){const Kt=n.get(nt[Mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&pt(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Mt=0;Mt<nt.length;Mt++){const Pt=nt[Mt];k.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Mt]);const Kt=o.convert(Pt.format,Pt.colorSpace),ct=o.convert(Pt.type),kt=A(Pt.internalFormat,Kt,ct,Pt.colorSpace,C.isXRRenderTarget===!0),Qt=mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,kt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),yt(i.TEXTURE_CUBE_MAP,M);for(let Mt=0;Mt<6;Mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Lt(k.__webglFramebuffer[Mt][Pt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt);else Lt(k.__webglFramebuffer[Mt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(M)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let Mt=0,Pt=nt.length;Mt<Pt;Mt++){const Kt=nt[Mt],ct=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),yt(i.TEXTURE_2D,Kt),Lt(k.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),p(Kt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),yt(Mt,M),M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Lt(k.__webglFramebuffer[Pt],C,M,i.COLOR_ATTACHMENT0,Mt,Pt);else Lt(k.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Mt,0);p(M)&&u(Mt),e.unbindTexture()}C.depthBuffer&&Tt(C)}function Q(C){const M=C.textures;for(let k=0,st=M.length;k<st;k++){const nt=M[k];if(p(nt)){const at=E(C),ft=n.get(nt).__webglTexture;e.bindTexture(at,ft),u(at),e.unbindTexture()}}}const It=[],T=[];function Ut(C){if(C.samples>0){if(pt(C)===!1){const M=C.textures,k=C.width,st=C.height;let nt=i.COLOR_BUFFER_BIT;const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(C),Mt=M.length>1;if(Mt)for(let Pt=0;Pt<M.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Pt=0;Pt<M.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Pt]);const Kt=n.get(M[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,k,st,0,0,k,st,nt,i.NEAREST),l===!0&&(It.length=0,T.length=0,It.push(i.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(It.push(at),T.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Pt=0;Pt<M.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Pt]);const Kt=n.get(M[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(C){return Math.min(s.maxSamples,C.samples)}function pt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tt(C){const M=r.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Nt(C,M){const k=C.colorSpace,st=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==$o&&k!==$i&&(on.getTransfer(k)===vn?(st!==Vi||nt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=G,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Ct,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=pt}function k_(i,t){function e(n,s=$i){let o;const r=on.getTransfer(s);if(n===Qi)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===ps)return i.FLOAT;if(n===Qo)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===au)return i.RGB;if(n===Vi)return i.RGBA;if(n===lu)return i.LUMINANCE;if(n===cu)return i.LUMINANCE_ALPHA;if(n===ao)return i.DEPTH_COMPONENT;if(n===Ko)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===ra||n===aa||n===la||n===ca)if(r===vn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ra)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ra)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===wl||n===bl||n===El)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===yl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Cl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Tl||n===Al)return r===vn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Cl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Pl||n===Dl||n===Ll||n===Il||n===Ul||n===Fl||n===Nl||n===zl||n===Ol||n===Bl||n===kl||n===Vl||n===Gl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Rl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return r===vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===Hl||n===Wl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ha)return r===vn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===Xl||n===Yl||n===ql)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ha)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`;class H_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new oi,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ri({vertexShader:V_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends lo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,_=null;const v=new H_,p=e.getContextAttributes();let u=null,E=null;const A=[],S=[],I=new Ee;let D=null;const L=new zi;L.viewport=new Ln;const P=new zi;P.viewport=new Ln;const y=[L,P],x=new cp;let U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=A[j];return lt===void 0&&(lt=new Ka,A[j]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=A[j];return lt===void 0&&(lt=new Ka,A[j]=lt),lt.getGripSpace()},this.getHand=function(j){let lt=A[j];return lt===void 0&&(lt=new Ka,A[j]=lt),lt.getHandSpace()};function N(j){const lt=S.indexOf(j.inputSource);if(lt===-1)return;const Lt=A[lt];Lt!==void 0&&(Lt.update(j.inputSource,j.frame,c||r),Lt.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",X);for(let j=0;j<A.length;j++){const lt=S[j];lt!==null&&(S[j]=null,A[j].disconnect(lt))}U=null,G=null,v.reset(),t.setRenderTarget(u),m=null,f=null,d=null,s=null,E=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,gt=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=p.stencil?Ko:ao,gt=p.stencil?jo:Ws);const Tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Rs(f.textureWidth,f.textureHeight,{format:Vi,type:Qi,depthTexture:new mc(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Lt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Rs(m.framebufferWidth,m.framebufferHeight,{format:Vi,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(j){for(let lt=0;lt<j.removed.length;lt++){const Lt=j.removed[lt],gt=S.indexOf(Lt);gt>=0&&(S[gt]=null,A[gt].disconnect(Lt))}for(let lt=0;lt<j.added.length;lt++){const Lt=j.added[lt];let gt=S.indexOf(Lt);if(gt===-1){for(let Tt=0;Tt<A.length;Tt++)if(Tt>=S.length){S.push(Lt),gt=Tt;break}else if(S[Tt]===null){S[Tt]=Lt,gt=Tt;break}if(gt===-1)break}const ut=A[gt];ut&&ut.connect(Lt)}}const q=new w,J=new w;function V(j,lt,Lt){q.setFromMatrixPosition(lt.matrixWorld),J.setFromMatrixPosition(Lt.matrixWorld);const gt=q.distanceTo(J),ut=lt.projectionMatrix.elements,Tt=Lt.projectionMatrix.elements,Ct=ut[14]/(ut[10]-1),Dt=ut[14]/(ut[10]+1),Q=(ut[9]+1)/ut[5],It=(ut[9]-1)/ut[5],T=(ut[8]-1)/ut[0],Ut=(Tt[8]+1)/Tt[0],mt=Ct*T,pt=Ct*Ut,tt=gt/(-T+Ut),Nt=tt*-T;if(lt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Nt),j.translateZ(tt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ut[10]===-1)j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const vt=Ct+tt,C=Dt+tt,M=mt-Nt,k=pt+(gt-Nt),st=Q*Dt/C*vt,nt=It*Dt/C*vt;j.projectionMatrix.makePerspective(M,k,st,nt,vt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function et(j,lt){lt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let lt=j.near,Lt=j.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),x.near=P.near=L.near=lt,x.far=P.far=L.far=Lt,(U!==x.near||G!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),U=x.near,G=x.far),L.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,x.layers.mask=L.layers.mask|P.layers.mask;const gt=j.parent,ut=x.cameras;et(x,gt);for(let Tt=0;Tt<ut.length;Tt++)et(ut[Tt],gt);ut.length===2?V(x,L,P):x.projectionMatrix.copy(L.projectionMatrix),B(j,x,gt)};function B(j,lt,Lt){Lt===null?j.matrix.copy(lt.matrixWorld):(j.matrix.copy(Lt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=vr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let rt=null;function yt(j,lt){if(h=lt.getViewerPose(c||r),_=lt,h!==null){const Lt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let gt=!1;Lt.length!==x.cameras.length&&(x.cameras.length=0,gt=!0);for(let Ct=0;Ct<Lt.length;Ct++){const Dt=Lt[Ct];let Q=null;if(m!==null)Q=m.getViewport(Dt);else{const T=d.getViewSubImage(f,Dt);Q=T.viewport,Ct===0&&(t.setRenderTargetTextures(E,T.colorTexture,f.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(E))}let It=y[Ct];It===void 0&&(It=new zi,It.layers.enable(Ct),It.viewport=new Ln,y[Ct]=It),It.matrix.fromArray(Dt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Dt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Q.x,Q.y,Q.width,Q.height),Ct===0&&(x.matrix.copy(It.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),gt===!0&&x.cameras.push(It)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Ct=d.getDepthInformation(Lt[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,s.renderState)}}for(let Lt=0;Lt<A.length;Lt++){const gt=S[Lt],ut=A[Lt];gt!==null&&ut!==void 0&&ut.update(gt,lt,c||r)}rt&&rt(j,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),_=null}const Wt=new Du;Wt.setAnimationLoop(yt),this.setAnimationLoop=function(j){rt=j},this.dispose=function(){}}}const Qs=new Fi,X_=new Ve;function Y_(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Su(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,E,A,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(p,u):u.isMeshToonMaterial?(o(p,u),d(p,u)):u.isMeshPhongMaterial?(o(p,u),h(p,u)):u.isMeshStandardMaterial?(o(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,S)):u.isMeshMatcapMaterial?(o(p,u),_(p,u)):u.isMeshDepthMaterial?o(p,u):u.isMeshDistanceMaterial?(o(p,u),v(p,u)):u.isMeshNormalMaterial?o(p,u):u.isLineBasicMaterial?(r(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,E,A):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Mi&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Mi&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const E=t.get(u),A=E.envMap,S=E.envMapRotation;A&&(p.envMap.value=A,Qs.copy(S),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),p.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Qs)),p.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function r(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,E,A){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*E,p.scale.value=A*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,E){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Mi&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){const E=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q_(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,A){const S=A.program;n.uniformBlockBinding(E,S)}function c(E,A){let S=s[E.id];S===void 0&&(_(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",p));const I=A.program;n.updateUBOMapping(E,I);const D=t.render.frame;o[E.id]!==D&&(f(E),o[E.id]=D)}function h(E){const A=d();E.__bindingPointIndex=A;const S=i.createBuffer(),I=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function d(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const A=s[E.id],S=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,L=S.length;D<L;D++){const P=Array.isArray(S[D])?S[D]:[S[D]];for(let y=0,x=P.length;y<x;y++){const U=P[y];if(m(U,D,y,I)===!0){const G=U.__offset,N=Array.isArray(U.value)?U.value:[U.value];let Y=0;for(let X=0;X<N.length;X++){const q=N[X],J=v(q);typeof q=="number"||typeof q=="boolean"?(U.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,G+Y,U.__data)):q.isMatrix3?(U.__data[0]=q.elements[0],U.__data[1]=q.elements[1],U.__data[2]=q.elements[2],U.__data[3]=0,U.__data[4]=q.elements[3],U.__data[5]=q.elements[4],U.__data[6]=q.elements[5],U.__data[7]=0,U.__data[8]=q.elements[6],U.__data[9]=q.elements[7],U.__data[10]=q.elements[8],U.__data[11]=0):(q.toArray(U.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,A,S,I){const D=E.value,L=A+"_"+S;if(I[L]===void 0)return typeof D=="number"||typeof D=="boolean"?I[L]=D:I[L]=D.clone(),!0;{const P=I[L];if(typeof D=="number"||typeof D=="boolean"){if(P!==D)return I[L]=D,!0}else if(P.equals(D)===!1)return P.copy(D),!0}return!1}function _(E){const A=E.uniforms;let S=0;const I=16;for(let L=0,P=A.length;L<P;L++){const y=Array.isArray(A[L])?A[L]:[A[L]];for(let x=0,U=y.length;x<U;x++){const G=y[x],N=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,X=N.length;Y<X;Y++){const q=N[Y],J=v(q),V=S%I,et=V%J.boundary,B=V+et;S+=et,B!==0&&I-B<J.storage&&(S+=I-B),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=J.storage}}}const D=S%I;return D>0&&(S+=I-D),E.__size=S,E.__cache={},this}function v(E){const A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),A}function p(E){const A=E.target;A.removeEventListener("dispose",p);const S=r.indexOf(A.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete o[A.id]}function u(){for(const E in s)i.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:l,update:c,dispose:u}}class Z_{constructor(t={}){const{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,u=null;const E=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=Hs,this.toneMappingExposure=1;const S=this;let I=!1,D=0,L=0,P=null,y=-1,x=null;const U=new Ln,G=new Ln;let N=null;const Y=new xt(0);let X=0,q=e.width,J=e.height,V=1,et=null,B=null;const rt=new Ln(0,0,q,J),yt=new Ln(0,0,q,J);let Wt=!1;const j=new Ho;let lt=!1,Lt=!1;this.transmissionResolutionScale=1;const gt=new Ve,ut=new Ve,Tt=new w,Ct=new Ln,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function It(){return P===null?V:1}let T=n;function Ut(b,z){return e.getContext(b,z)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),T===null){const z="webgl2";if(T=Ut(z,b),T===null)throw Ut(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let mt,pt,tt,Nt,vt,C,M,k,st,nt,at,ft,Mt,Pt,Kt,ct,kt,Qt,oe,Yt,pe,re,Te,O;function Bt(){mt=new sg(T),mt.init(),re=new k_(T,mt),pt=new $0(T,mt,t,re),tt=new O_(T,mt),pt.reverseDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),Nt=new ag(T),vt=new E_,C=new B_(T,mt,tt,vt,pt,re,Nt),M=new Q0(S),k=new ig(S),st=new fp(T),Te=new j0(T,st),nt=new og(T,st,Nt,Te),at=new cg(T,nt,st,Nt),oe=new lg(T,pt,C),ct=new J0(vt),ft=new b_(S,M,k,mt,pt,Te,ct),Mt=new Y_(S,vt),Pt=new A_,Kt=new I_(mt),Qt=new Z0(S,M,k,tt,at,m,l),kt=new N_(S,at,pt),O=new q_(T,Nt,pt,tt),Yt=new K0(T,mt,Nt),pe=new rg(T,mt,Nt),Nt.programs=ft.programs,S.capabilities=pt,S.extensions=mt,S.properties=vt,S.renderLists=Pt,S.shadowMap=kt,S.state=tt,S.info=Nt}Bt();const F=new W_(S,T);this.xr=F,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(q,J,!1))},this.getSize=function(b){return b.set(q,J)},this.setSize=function(b,z,K=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,J=z,e.width=Math.floor(b*V),e.height=Math.floor(z*V),K===!0&&(e.style.width=b+"px",e.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(q*V,J*V).floor()},this.setDrawingBufferSize=function(b,z,K){q=b,J=z,V=K,e.width=Math.floor(b*K),e.height=Math.floor(z*K),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(rt)},this.setViewport=function(b,z,K,$){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,z,K,$),tt.viewport(U.copy(rt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(yt)},this.setScissor=function(b,z,K,$){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,z,K,$),tt.scissor(G.copy(yt).multiplyScalar(V).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(b){tt.setScissorTest(Wt=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){B=b},this.getClearColor=function(b){return b.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,K=!0){let $=0;if(b){let W=!1;if(P!==null){const St=P.texture.format;W=St===hc||St===cc||St===lc}if(W){const St=P.texture.type,Vt=St===Qi||St===Ws||St===_r||St===jo||St===oc||St===rc,Zt=Qt.getClearColor(),jt=Qt.getClearAlpha(),te=Zt.r,le=Zt.g,Xt=Zt.b;Vt?(_[0]=te,_[1]=le,_[2]=Xt,_[3]=jt,T.clearBufferuiv(T.COLOR,0,_)):(v[0]=te,v[1]=le,v[2]=Xt,v[3]=jt,T.clearBufferiv(T.COLOR,0,v))}else $|=T.COLOR_BUFFER_BIT}z&&($|=T.DEPTH_BUFFER_BIT),K&&($|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Qt.dispose(),Pt.dispose(),Kt.dispose(),vt.dispose(),M.dispose(),k.dispose(),at.dispose(),Te.dispose(),O.dispose(),ft.dispose(),F.dispose(),F.removeEventListener("sessionstart",In),F.removeEventListener("sessionend",Tn),Mn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const b=Nt.autoReset,z=kt.enabled,K=kt.autoUpdate,$=kt.needsUpdate,W=kt.type;Bt(),Nt.autoReset=b,kt.enabled=z,kt.autoUpdate=K,kt.needsUpdate=$,kt.type=W}function Ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){const z=b.target;z.removeEventListener("dispose",ee),Jt(z)}function Jt(b){xe(b),vt.remove(b)}function xe(b){const z=vt.get(b).programs;z!==void 0&&(z.forEach(function(K){ft.releaseProgram(K)}),b.isShaderMaterial&&ft.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,K,$,W,St){z===null&&(z=Dt);const Vt=W.isMesh&&W.matrixWorld.determinant()<0,Zt=Qe(b,z,K,$,W);tt.setMaterial($,Vt);let jt=K.index,te=1;if($.wireframe===!0){if(jt=nt.getWireframeAttribute(K),jt===void 0)return;te=2}const le=K.drawRange,Xt=K.attributes.position;let Ce=le.start*te,ye=(le.start+le.count)*te;St!==null&&(Ce=Math.max(Ce,St.start*te),ye=Math.min(ye,(St.start+St.count)*te)),jt!==null?(Ce=Math.max(Ce,0),ye=Math.min(ye,jt.count)):Xt!=null&&(Ce=Math.max(Ce,0),ye=Math.min(ye,Xt.count));const Oe=ye-Ce;if(Oe<0||Oe===1/0)return;Te.setup(W,$,Zt,K,jt);let Re,ne=Yt;if(jt!==null&&(Re=st.get(jt),ne=pe,ne.setIndex(Re)),W.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*It()),ne.setMode(T.LINES)):ne.setMode(T.TRIANGLES);else if(W.isLine){let ve=$.linewidth;ve===void 0&&(ve=1),tt.setLineWidth(ve*It()),W.isLineSegments?ne.setMode(T.LINES):W.isLineLoop?ne.setMode(T.LINE_LOOP):ne.setMode(T.LINE_STRIP)}else W.isPoints?ne.setMode(T.POINTS):W.isSprite&&ne.setMode(T.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ve=W._multiDrawStarts,je=W._multiDrawCounts,Ue=W._multiDrawCount,mn=jt?st.get(jt).bytesPerElement:1,rn=vt.get($).currentProgram.getUniforms();for(let ke=0;ke<Ue;ke++)rn.setValue(T,"_gl_DrawID",ke),ne.render(ve[ke]/mn,je[ke])}else if(W.isInstancedMesh)ne.renderInstances(Ce,Oe,W.count);else if(K.isInstancedBufferGeometry){const ve=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,je=Math.min(K.instanceCount,ve);ne.renderInstances(Ce,Oe,je)}else ne.render(Ce,Oe)};function qt(b,z,K){b.transparent===!0&&b.side===Ki&&b.forceSinglePass===!1?(b.side=Mi,b.needsUpdate=!0,Pi(b,z,K),b.side=ms,b.needsUpdate=!0,Pi(b,z,K),b.side=Ki):Pi(b,z,K)}this.compile=function(b,z,K=null){K===null&&(K=b),u=Kt.get(K),u.init(z),A.push(u),K.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),b!==K&&b.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),u.setupLights();const $=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const St=W.material;if(St)if(Array.isArray(St))for(let Vt=0;Vt<St.length;Vt++){const Zt=St[Vt];qt(Zt,K,W),$.add(Zt)}else qt(St,K,W),$.add(St)}),u=A.pop(),$},this.compileAsync=function(b,z,K=null){const $=this.compile(b,z,K);return new Promise(W=>{function St(){if($.forEach(function(Vt){vt.get(Vt).currentProgram.isReady()&&$.delete(Vt)}),$.size===0){W(b);return}setTimeout(St,10)}mt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ge=null;function Ae(b){ge&&ge(b)}function In(){Mn.stop()}function Tn(){Mn.start()}const Mn=new Du;Mn.setAnimationLoop(Ae),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(b){ge=b,F.setAnimationLoop(b),b===null?Mn.stop():Mn.start()},F.addEventListener("sessionstart",In),F.addEventListener("sessionend",Tn),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(z),z=F.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,z,P),u=Kt.get(b,A.length),u.init(z),A.push(u),ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(ut),Lt=this.localClippingEnabled,lt=ct.init(this.clippingPlanes,Lt),p=Pt.get(b,E.length),p.init(),E.push(p),F.enabled===!0&&F.isPresenting===!0){const St=S.xr.getDepthSensingMesh();St!==null&&ei(St,z,-1/0,S.sortObjects)}ei(b,z,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(et,B),Q=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,Q&&Qt.addToRenderList(p,b),this.info.render.frame++,lt===!0&&ct.beginShadows();const K=u.state.shadowsArray;kt.render(K,b,z),lt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,W=p.transmissive;if(u.setupLights(),z.isArrayCamera){const St=z.cameras;if(W.length>0)for(let Vt=0,Zt=St.length;Vt<Zt;Vt++){const jt=St[Vt];dn($,W,b,jt)}Q&&Qt.render(b);for(let Vt=0,Zt=St.length;Vt<Zt;Vt++){const jt=St[Vt];di(p,b,jt,jt.viewport)}}else W.length>0&&dn($,W,b,z),Q&&Qt.render(b),di(p,b,z);P!==null&&L===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(S,b,z),Te.resetDefaultState(),y=-1,x=null,A.pop(),A.length>0?(u=A[A.length-1],lt===!0&&ct.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function ei(b,z,K,$){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){$&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ut);const Vt=at.update(b),Zt=b.material;Zt.visible&&p.push(b,Vt,Zt,K,Ct.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const Vt=at.update(b),Zt=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Ct.copy(Vt.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(ut)),Array.isArray(Zt)){const jt=Vt.groups;for(let te=0,le=jt.length;te<le;te++){const Xt=jt[te],Ce=Zt[Xt.materialIndex];Ce&&Ce.visible&&p.push(b,Vt,Ce,K,Ct.z,Xt)}}else Zt.visible&&p.push(b,Vt,Zt,K,Ct.z,null)}}const St=b.children;for(let Vt=0,Zt=St.length;Vt<Zt;Vt++)ei(St[Vt],z,K,$)}function di(b,z,K,$){const W=b.opaque,St=b.transmissive,Vt=b.transparent;u.setupLightsView(K),lt===!0&&ct.setGlobalState(S.clippingPlanes,K),$&&tt.viewport(U.copy($)),W.length>0&&Xe(W,z,K),St.length>0&&Xe(St,z,K),Vt.length>0&&Xe(Vt,z,K),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function dn(b,z,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new Rs(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Qo:Qi,minFilter:ro,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:on.workingColorSpace}));const St=u.state.transmissionRenderTarget[$.id],Vt=$.viewport||U;St.setSize(Vt.z*S.transmissionResolutionScale,Vt.w*S.transmissionResolutionScale);const Zt=S.getRenderTarget();S.setRenderTarget(St),S.getClearColor(Y),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),Q&&Qt.render(K);const jt=S.toneMapping;S.toneMapping=Hs;const te=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),lt===!0&&ct.setGlobalState(S.clippingPlanes,$),Xe(b,K,$),C.updateMultisampleRenderTarget(St),C.updateRenderTargetMipmap(St),mt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Xt=0,Ce=z.length;Xt<Ce;Xt++){const ye=z[Xt],Oe=ye.object,Re=ye.geometry,ne=ye.material,ve=ye.group;if(ne.side===Ki&&Oe.layers.test($.layers)){const je=ne.side;ne.side=Mi,ne.needsUpdate=!0,ai(Oe,K,$,Re,ne,ve),ne.side=je,ne.needsUpdate=!0,le=!0}}le===!0&&(C.updateMultisampleRenderTarget(St),C.updateRenderTargetMipmap(St))}S.setRenderTarget(Zt),S.setClearColor(Y,X),te!==void 0&&($.viewport=te),S.toneMapping=jt}function Xe(b,z,K){const $=z.isScene===!0?z.overrideMaterial:null;for(let W=0,St=b.length;W<St;W++){const Vt=b[W],Zt=Vt.object,jt=Vt.geometry,te=$===null?Vt.material:$,le=Vt.group;Zt.layers.test(K.layers)&&ai(Zt,z,K,jt,te,le)}}function ai(b,z,K,$,W,St){b.onBeforeRender(S,z,K,$,W,St),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(S,z,K,$,b,St),W.transparent===!0&&W.side===Ki&&W.forceSinglePass===!1?(W.side=Mi,W.needsUpdate=!0,S.renderBufferDirect(K,z,$,W,b,St),W.side=ms,W.needsUpdate=!0,S.renderBufferDirect(K,z,$,W,b,St),W.side=Ki):S.renderBufferDirect(K,z,$,W,b,St),b.onAfterRender(S,z,K,$,W,St)}function Pi(b,z,K){z.isScene!==!0&&(z=Dt);const $=vt.get(b),W=u.state.lights,St=u.state.shadowsArray,Vt=W.state.version,Zt=ft.getParameters(b,W.state,St,z,K),jt=ft.getProgramCacheKey(Zt);let te=$.programs;$.environment=b.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(b.isMeshStandardMaterial?k:M).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,te===void 0&&(b.addEventListener("dispose",ee),te=new Map,$.programs=te);let le=te.get(jt);if(le!==void 0){if($.currentProgram===le&&$.lightsStateVersion===Vt)return Si(b,Zt),le}else Zt.uniforms=ft.getUniforms(b),b.onBeforeCompile(Zt,S),le=ft.acquireProgram(Zt,jt),te.set(jt,le),$.uniforms=Zt.uniforms;const Xt=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),Si(b,Zt),$.needsLights=en(b),$.lightsStateVersion=Vt,$.needsLights&&(Xt.ambientLightColor.value=W.state.ambient,Xt.lightProbe.value=W.state.probe,Xt.directionalLights.value=W.state.directional,Xt.directionalLightShadows.value=W.state.directionalShadow,Xt.spotLights.value=W.state.spot,Xt.spotLightShadows.value=W.state.spotShadow,Xt.rectAreaLights.value=W.state.rectArea,Xt.ltc_1.value=W.state.rectAreaLTC1,Xt.ltc_2.value=W.state.rectAreaLTC2,Xt.pointLights.value=W.state.point,Xt.pointLightShadows.value=W.state.pointShadow,Xt.hemisphereLights.value=W.state.hemi,Xt.directionalShadowMap.value=W.state.directionalShadowMap,Xt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xt.spotShadowMap.value=W.state.spotShadowMap,Xt.spotLightMatrix.value=W.state.spotLightMatrix,Xt.spotLightMap.value=W.state.spotLightMap,Xt.pointShadowMap.value=W.state.pointShadowMap,Xt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=le,$.uniformsList=null,le}function Di(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=ua.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Si(b,z){const K=vt.get(b);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Qe(b,z,K,$,W){z.isScene!==!0&&(z=Dt),C.resetTextureUnits();const St=z.fog,Vt=$.isMeshStandardMaterial?z.environment:null,Zt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$o,jt=($.isMeshStandardMaterial?k:M).get($.envMap||Vt),te=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,le=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!K.morphAttributes.position,Ce=!!K.morphAttributes.normal,ye=!!K.morphAttributes.color;let Oe=Hs;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=S.toneMapping);const Re=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ne=Re!==void 0?Re.length:0,ve=vt.get($),je=u.state.lights;if(lt===!0&&(Lt===!0||b!==x)){const fn=b===x&&$.id===y;ct.setState($,b,fn)}let Ue=!1;$.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==je.state.version||ve.outputColorSpace!==Zt||W.isBatchedMesh&&ve.batching===!1||!W.isBatchedMesh&&ve.batching===!0||W.isBatchedMesh&&ve.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ve.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ve.instancing===!1||!W.isInstancedMesh&&ve.instancing===!0||W.isSkinnedMesh&&ve.skinning===!1||!W.isSkinnedMesh&&ve.skinning===!0||W.isInstancedMesh&&ve.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ve.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ve.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ve.instancingMorph===!1&&W.morphTexture!==null||ve.envMap!==jt||$.fog===!0&&ve.fog!==St||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==ct.numPlanes||ve.numIntersection!==ct.numIntersection)||ve.vertexAlphas!==te||ve.vertexTangents!==le||ve.morphTargets!==Xt||ve.morphNormals!==Ce||ve.morphColors!==ye||ve.toneMapping!==Oe||ve.morphTargetsCount!==ne)&&(Ue=!0):(Ue=!0,ve.__version=$.version);let mn=ve.currentProgram;Ue===!0&&(mn=Pi($,z,W));let rn=!1,ke=!1,zn=!1;const Ke=mn.getUniforms(),kn=ve.uniforms;if(tt.useProgram(mn.program)&&(rn=!0,ke=!0,zn=!0),$.id!==y&&(y=$.id,ke=!0),rn||x!==b){tt.buffers.depth.getReversed()?(gt.copy(b.projectionMatrix),yf(gt),wf(gt),Ke.setValue(T,"projectionMatrix",gt)):Ke.setValue(T,"projectionMatrix",b.projectionMatrix),Ke.setValue(T,"viewMatrix",b.matrixWorldInverse);const Be=Ke.map.cameraPosition;Be!==void 0&&Be.setValue(T,Tt.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&Ke.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ke.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,ke=!0,zn=!0)}if(W.isSkinnedMesh){Ke.setOptional(T,W,"bindMatrix"),Ke.setOptional(T,W,"bindMatrixInverse");const fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ke.setValue(T,"boneTexture",fn.boneTexture,C))}W.isBatchedMesh&&(Ke.setOptional(T,W,"batchingTexture"),Ke.setValue(T,"batchingTexture",W._matricesTexture,C),Ke.setOptional(T,W,"batchingIdTexture"),Ke.setValue(T,"batchingIdTexture",W._indirectTexture,C),Ke.setOptional(T,W,"batchingColorTexture"),W._colorsTexture!==null&&Ke.setValue(T,"batchingColorTexture",W._colorsTexture,C));const Un=K.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&oe.update(W,K,mn),(ke||ve.receiveShadow!==W.receiveShadow)&&(ve.receiveShadow=W.receiveShadow,Ke.setValue(T,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(kn.envMap.value=jt,kn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(kn.envMapIntensity.value=z.environmentIntensity),ke&&(Ke.setValue(T,"toneMappingExposure",S.toneMappingExposure),ve.needsLights&&Ie(kn,zn),St&&$.fog===!0&&Mt.refreshFogUniforms(kn,St),Mt.refreshMaterialUniforms(kn,$,V,J,u.state.transmissionRenderTarget[b.id]),ua.upload(T,Di(ve),kn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ua.upload(T,Di(ve),kn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ke.setValue(T,"center",W.center),Ke.setValue(T,"modelViewMatrix",W.modelViewMatrix),Ke.setValue(T,"normalMatrix",W.normalMatrix),Ke.setValue(T,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const fn=$.uniformsGroups;for(let Be=0,yn=fn.length;Be<yn;Be++){const sn=fn[Be];O.update(sn,mn),O.bind(sn,mn)}}return mn}function Ie(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function en(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,z,K){vt.get(b.texture).__webglTexture=z,vt.get(b.depthTexture).__webglTexture=K;const $=vt.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=K===void 0,$.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,z){const K=vt.get(b);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0};const bn=T.createFramebuffer();this.setRenderTarget=function(b,z=0,K=0){P=b,D=z,L=K;let $=!0,W=null,St=!1,Vt=!1;if(b){const jt=vt.get(b);if(jt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(T.FRAMEBUFFER,null),$=!1;else if(jt.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(jt.__hasExternalTextures)C.rebindTextures(b,vt.get(b.texture).__webglTexture,vt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Xt=b.depthTexture;if(jt.__boundDepthTexture!==Xt){if(Xt!==null&&vt.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const te=b.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Vt=!0);const le=vt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(le[z])?W=le[z][K]:W=le[z],St=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?W=vt.get(b).__webglMultisampledFramebuffer:Array.isArray(le)?W=le[K]:W=le,U.copy(b.viewport),G.copy(b.scissor),N=b.scissorTest}else U.copy(rt).multiplyScalar(V).floor(),G.copy(yt).multiplyScalar(V).floor(),N=Wt;if(K!==0&&(W=bn),tt.bindFramebuffer(T.FRAMEBUFFER,W)&&$&&tt.drawBuffers(b,W),tt.viewport(U),tt.scissor(G),tt.setScissorTest(N),St){const jt=vt.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+z,jt.__webglTexture,K)}else if(Vt){const jt=vt.get(b.texture),te=z;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,jt.__webglTexture,K,te)}else if(b!==null&&K!==0){const jt=vt.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,jt.__webglTexture,K)}y=-1},this.readRenderTargetPixels=function(b,z,K,$,W,St,Vt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Vt!==void 0&&(Zt=Zt[Vt]),Zt){tt.bindFramebuffer(T.FRAMEBUFFER,Zt);try{const jt=b.texture,te=jt.format,le=jt.type;if(!pt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-$&&K>=0&&K<=b.height-W&&T.readPixels(z,K,$,W,re.convert(te),re.convert(le),St)}finally{const jt=P!==null?vt.get(P).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(b,z,K,$,W,St,Vt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Vt!==void 0&&(Zt=Zt[Vt]),Zt){const jt=b.texture,te=jt.format,le=jt.type;if(!pt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=b.width-$&&K>=0&&K<=b.height-W){tt.bindFramebuffer(T.FRAMEBUFFER,Zt);const Xt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Xt),T.bufferData(T.PIXEL_PACK_BUFFER,St.byteLength,T.STREAM_READ),T.readPixels(z,K,$,W,re.convert(te),re.convert(le),0);const Ce=P!==null?vt.get(P).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,Ce);const ye=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Sf(T,ye,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Xt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,St),T.deleteBuffer(Xt),T.deleteSync(ye),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,z=null,K=0){b.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1]);const $=Math.pow(2,-K),W=Math.floor(b.image.width*$),St=Math.floor(b.image.height*$),Vt=z!==null?z.x:0,Zt=z!==null?z.y:0;C.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,K,0,0,Vt,Zt,W,St),tt.unbindTexture()};const Ye=T.createFramebuffer(),Sn=T.createFramebuffer();this.copyTextureToTexture=function(b,z,K=null,$=null,W=0,St=null){b.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],z=arguments[2],St=arguments[3]||0,K=null),St===null&&(W!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=W,W=0):St=0);let Vt,Zt,jt,te,le,Xt,Ce,ye,Oe;const Re=b.isCompressedTexture?b.mipmaps[St]:b.image;if(K!==null)Vt=K.max.x-K.min.x,Zt=K.max.y-K.min.y,jt=K.isBox3?K.max.z-K.min.z:1,te=K.min.x,le=K.min.y,Xt=K.isBox3?K.min.z:0;else{const Un=Math.pow(2,-W);Vt=Math.floor(Re.width*Un),Zt=Math.floor(Re.height*Un),b.isDataArrayTexture?jt=Re.depth:b.isData3DTexture?jt=Math.floor(Re.depth*Un):jt=1,te=0,le=0,Xt=0}$!==null?(Ce=$.x,ye=$.y,Oe=$.z):(Ce=0,ye=0,Oe=0);const ne=re.convert(z.format),ve=re.convert(z.type);let je;z.isData3DTexture?(C.setTexture3D(z,0),je=T.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),je=T.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),je=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,z.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,z.unpackAlignment);const Ue=T.getParameter(T.UNPACK_ROW_LENGTH),mn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),rn=T.getParameter(T.UNPACK_SKIP_PIXELS),ke=T.getParameter(T.UNPACK_SKIP_ROWS),zn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Re.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Re.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,te),T.pixelStorei(T.UNPACK_SKIP_ROWS,le),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Xt);const Ke=b.isDataArrayTexture||b.isData3DTexture,kn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const Un=vt.get(b),fn=vt.get(z),Be=vt.get(Un.__renderTarget),yn=vt.get(fn.__renderTarget);tt.bindFramebuffer(T.READ_FRAMEBUFFER,Be.__webglFramebuffer),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let sn=0;sn<jt;sn++)Ke&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,vt.get(b).__webglTexture,W,Xt+sn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,vt.get(z).__webglTexture,St,Oe+sn)),T.blitFramebuffer(te,le,Vt,Zt,Ce,ye,Vt,Zt,T.DEPTH_BUFFER_BIT,T.NEAREST);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||vt.has(b)){const Un=vt.get(b),fn=vt.get(z);tt.bindFramebuffer(T.READ_FRAMEBUFFER,Ye),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Sn);for(let Be=0;Be<jt;Be++)Ke?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Un.__webglTexture,W,Xt+Be):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Un.__webglTexture,W),kn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,fn.__webglTexture,St,Oe+Be):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,fn.__webglTexture,St),W!==0?T.blitFramebuffer(te,le,Vt,Zt,Ce,ye,Vt,Zt,T.COLOR_BUFFER_BIT,T.NEAREST):kn?T.copyTexSubImage3D(je,St,Ce,ye,Oe+Be,te,le,Vt,Zt):T.copyTexSubImage2D(je,St,Ce,ye,te,le,Vt,Zt);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else kn?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(je,St,Ce,ye,Oe,Vt,Zt,jt,ne,ve,Re.data):z.isCompressedArrayTexture?T.compressedTexSubImage3D(je,St,Ce,ye,Oe,Vt,Zt,jt,ne,Re.data):T.texSubImage3D(je,St,Ce,ye,Oe,Vt,Zt,jt,ne,ve,Re):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,St,Ce,ye,Vt,Zt,ne,ve,Re.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,St,Ce,ye,Re.width,Re.height,ne,Re.data):T.texSubImage2D(T.TEXTURE_2D,St,Ce,ye,Vt,Zt,ne,ve,Re);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ue),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,mn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,rn),T.pixelStorei(T.UNPACK_SKIP_ROWS,ke),T.pixelStorei(T.UNPACK_SKIP_IMAGES,zn),St===0&&z.generateMipmaps&&T.generateMipmap(je),tt.unbindTexture()},this.copyTextureToTexture3D=function(b,z,K=null,$=null,W=0){return b.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,$=arguments[1]||null,b=arguments[2],z=arguments[3],W=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,z,K,$,W)},this.initRenderTarget=function(b){vt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),tt.unbindTexture()},this.resetState=function(){D=0,L=0,P=null,tt.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=on._getDrawingBufferColorSpace(t),e.unpackColorSpace=on._getUnpackColorSpace()}}const Xh={type:"change"},xc={type:"start"},Nu={type:"end"},ta=new xa,Yh=new ks,j_=Math.cos(70*$t.DEG2RAD),$n=new w,Ti=2*Math.PI,xn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rl=1e-6;class K_ extends up{constructor(t,e=null){super(t,e),this.state=xn.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ko.ROTATE,MIDDLE:ko.DOLLY,RIGHT:ko.PAN},this.touches={ONE:Oo.ROTATE,TWO:Oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Zn,this._lastTargetPosition=new w,this._quat=new Zn().setFromUnitVectors(t.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jl,this._sphericalDelta=new Jl,this._scale=1,this._panOffset=new w,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new w,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=Q_.bind(this),this._onContextMenu=rv.bind(this),this._onMouseWheel=nv.bind(this),this._onKeyDown=iv.bind(this),this._onTouchStart=sv.bind(this),this._onTouchMove=ov.bind(this),this._onMouseDown=tv.bind(this),this._onMouseMove=ev.bind(this),this._interceptControlDown=av.bind(this),this._interceptControlUp=lv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xh),this.update(),this.state=xn.NONE}update(t=null){const e=this.object.position;$n.copy(e).sub(this.target),$n.applyQuaternion(this._quat),this._spherical.setFromVector3($n),this.autoRotate&&this.state===xn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ti:n>Math.PI&&(n-=Ti),s<-Math.PI?s+=Ti:s>Math.PI&&(s-=Ti),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if($n.setFromSpherical(this._spherical),$n.applyQuaternion(this._quatInverse),e.copy(this.target).add($n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=$n.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new w(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=$n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<j_?this.object.lookAt(this.target):(Yh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(Yh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rl||this._lastTargetPosition.distanceToSquared(this.target)>rl?(this.dispatchEvent(Xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ti/60*this.autoRotateSpeed*t:Ti/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$n.setFromMatrixColumn(e,0),$n.multiplyScalar(-t),this._panOffset.add($n)}_panUp(t,e){this.screenSpacePanning===!0?$n.setFromMatrixColumn(e,1):($n.setFromMatrixColumn(e,0),$n.crossVectors(this.object.up,$n)),$n.multiplyScalar(t),this._panOffset.add($n)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;$n.copy(s).sub(this.target);let o=$n.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ee,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function $_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function J_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Q_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nu),this.state=xn.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ko.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xn.DOLLY;break;case ko.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xn.ROTATE}break;case ko.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xn.PAN}break;default:this.state=xn.NONE}this.state!==xn.NONE&&this.dispatchEvent(xc)}function ev(i){switch(this.state){case xn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nv(i){this.enabled===!1||this.enableZoom===!1||this.state!==xn.NONE||(i.preventDefault(),this.dispatchEvent(xc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nu))}function iv(i){this.enabled!==!1&&this._handleKeyDown(i)}function sv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xn.TOUCH_ROTATE;break;case Oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xn.TOUCH_PAN;break;default:this.state=xn.NONE}break;case 2:switch(this.touches.TWO){case Oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xn.TOUCH_DOLLY_PAN;break;case Oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xn.TOUCH_DOLLY_ROTATE;break;default:this.state=xn.NONE}break;default:this.state=xn.NONE}this.state!==xn.NONE&&this.dispatchEvent(xc)}function ov(i){switch(this._trackPointer(i),this.state){case xn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xn.NONE}}function rv(i){this.enabled!==!1&&i.preventDefault()}function av(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cv(i){const t=new Mr(2200,32,24),e=new Ri({side:Mi,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new xt("#2e61ad")},uHorizon:{value:new xt("#d2e2f2")},uSunGlow:{value:new xt("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new we(t,e)}function qh(i,t,e,n,s,o={}){var h,d;i.colorSpace=$i,i.wrapS=xi,i.wrapT=xi,t.colorSpace=$i,t.wrapS=xi,t.wrapT=xi,e&&(e.colorSpace=$i,e.wrapS=xi,e.wrapT=xi),n&&(n.colorSpace=ui,n.wrapS=xi,n.wrapT=xi);const r=((h=o.sharedUniforms)==null?void 0:h.sunDirUniform)||{value:s.clone().normalize()},a=((d=o.sharedUniforms)==null?void 0:d.snowMixUniform)||{value:1},l=o.surfUvTransform||new Ln(1,1,0,0),c=new un({color:16777215,normalMap:i,normalMapType:pu,normalScale:new Ee(1,1),roughness:.58,metalness:.02});return c.userData.sunDirUniform=r,c.userData.snowMixUniform=a,c.customProgramCacheKey=()=>"snow_terrain_season_v2",c.onBeforeCompile=f=>{f.uniforms.uSurfaceMap={value:t},f.uniforms.uRoadMap={value:e},f.uniforms.uSummerMap={value:n},f.uniforms.uSunDir=r,f.uniforms.uSnowMix=a,f.uniforms.uSurfUvTransform={value:l},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec4 uSurfUvTransform;
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSurfUv = uv * uSurfUvTransform.xy + uSurfUvTransform.zw;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uSurfaceMap;
        uniform sampler2D uRoadMap;
        uniform sampler2D uSummerMap;
        uniform float uSnowMix;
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
        float roadSdf = texture2D(uRoadMap, vSurfUv).r;
        float roadActive = smoothstep(0.01, 0.05, roadSdf);
        float roadDistM = (1.0 - roadSdf) * 6.0;
        float roadMask = smoothstep(3.8, 1.9, roadDistM) * roadActive;
        float tbarTrack = 0.0;
        vec3 winterCol = vec3(0.0);

        if (snowCoverage > 0.001) {
          float tireRut = exp(-pow((roadDistM - 1.1) / 0.52, 2.0)) * roadActive;
          float roadCenter = exp(-pow(roadDistM / 0.62, 2.0)) * roadActive;

          float pisteMask = surf.r;
          float forestFloor = surf.g;
          float slopeAmt = surf.b;
          float tbarSdf = clamp((surf.a - 0.502) * 2.0, 0.0, 1.0);
          float tbarDistM = (1.0 - tbarSdf) * 4.5;
          tbarTrack = smoothstep(1.85, 0.95, tbarDistM) * smoothstep(0.02, 0.08, tbarSdf);

          // Pure crisp alpine snow with subtle cool shadow under forest, icy compacted T-bar tracks, & granite cliffs
          vec3 snowClean = vec3(0.96, 0.98, 1.0);
          vec3 snowForest = vec3(0.76, 0.83, 0.89);
          vec3 rockTint = vec3(0.50, 0.54, 0.59);
          float corduroy = 0.03 * sin((vSnowWorldPos.x * 1.4 - vSnowWorldPos.z * 0.9) * 18.0);
          vec3 trackCol = vec3(0.56, 0.67, 0.80) + vec3(corduroy);

          winterCol = mix(snowClean, snowForest, forestFloor * 0.52 * (1.0 - tbarTrack));
          winterCol = mix(winterCol, snowClean * 1.02, pisteMask * 0.75 * (1.0 - tbarTrack));
          winterCol = mix(winterCol, trackCol, tbarTrack * 0.92);
          float cliff = smoothstep(0.68, 0.95, slopeAmt) * (1.0 - max(pisteMask, tbarTrack) * 0.85);
          winterCol = mix(winterCol, rockTint, cliff * 0.55);

          // Mountain dirt & crushed gravel road (вулиця Августина Волошина toward Slavsko) with damp wheel ruts
          float pebbleNoise = snowHash(floor(vSnowWorldPos * 26.0));
          vec3 gravelDry = mix(vec3(0.42, 0.37, 0.32), vec3(0.52, 0.48, 0.44), pebbleNoise);
          vec3 gravelRut = vec3(0.24, 0.20, 0.16);
          vec3 roadCol = mix(gravelDry, gravelRut, tireRut * 0.78);
          roadCol = mix(roadCol, vec3(0.66, 0.67, 0.68), roadCenter * (0.28 + 0.18 * pebbleNoise));
          winterCol = mix(winterCol, roadCol, roadMask * 0.94);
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
          float grassFactor = smoothstep(0.06, 0.20, exg) * (1.0 - roadMask);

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
        }

        vec3 baseCol = mix(summerCol, winterCol, snowCoverage);
        diffuseColor.rgb *= baseCol;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (summerWeight > 0.01) {
          normal = normalize(normal + (normalMatrix * vec3(-summerGrad.x, 0.0, -summerGrad.y)) * summerWeight);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float winterRough = 0.62;
        if (snowCoverage > 0.001) {
          winterRough = mix(0.62, 0.34, surf.r);
          winterRough = mix(winterRough, 0.78, surf.g * 0.4 * (1.0 - tbarTrack));
          winterRough = mix(winterRough, 0.46, tbarTrack * 0.85);
          winterRough = mix(winterRough, 0.90, roadMask);
        }
        float summerRough = mix(0.92, 0.80, summerReliefH);
        roughnessFactor = mix(summerRough, winterRough, snowCoverage);`).replace("#include <dithering_fragment>",`// Subtle view-dependent snow crystal micro-sparkle glints on sunlit slopes
        if (snowCoverage > 0.01) {
          vec3 halfVecView = normalize(normalize(vSunDirView) + normalize(vViewPosition));
          float glintCell = snowHash(floor(vSnowWorldPos * 14.0));
          float glintMask = smoothstep(0.965, 0.998, glintCell);
          float specAlign = pow(max(dot(normalize(normal), halfVecView), 0.0), 36.0);
          gl_FragColor.rgb += vec3(0.32, 0.35, 0.40) * glintMask * specAlign * (1.0 - roadMask) * snowCoverage;
        }
        #include <dithering_fragment>`)},c}function hv(){const i={value:0},t=new un({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function uv(){const i={value:1},t={value:1},e=new un({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:ms});return e.userData.treeSnowUniform=i,e.userData.treeScaleUniform=t,e.customProgramCacheKey=()=>"spruce_season_v1",e.onBeforeCompile=n=>{n.uniforms.uTreeSnow=i,n.uniforms.uTreeScale=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTreeScale;
        varying vec3 vTreeLocal;
        varying vec3 vTreeWorldPos;
        varying float vTreeSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTreeLocal = position;
        transformed *= uTreeScale;
        vTreeSeed = 0.37;
        vec4 treeWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          vTreeSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          treeWorld = instanceMatrix * treeWorld;
        #endif
        treeWorld = modelMatrix * treeWorld;
        vTreeWorldPos = treeWorld.xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTreeSnow;
        varying vec3 vTreeLocal;
        varying vec3 vTreeWorldPos;
        varying float vTreeSeed;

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
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha * uTreeSnow);
        }
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},e}function dv(i=null){const t=i||{value:1},e=new un({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function fv(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const h=r()*256,d=r()*256,f=1+r()*5,m=4+r()*24;r()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):r()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(h,d,f,m),s.fillRect(h,d,f,m)}const a=new Kl(t);a.wrapS=oo,a.wrapT=oo,a.colorSpace=ui;const l=new Kl(n);return l.wrapS=oo,l.wrapT=oo,new un({map:a,roughnessMap:l,roughness:.72,metalness:.38})}const Jn=new Ve().makeScale(0,0,0);function pv({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new Ho,o=new Ho,r=new Ho,a=new Ve,l=new Ve,c=new w,h=new es,d={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function f(S){S.updateMatrixWorld(),S.matrixWorldInverse.copy(S.matrixWorld).invert(),c.setFromMatrixPosition(S.matrixWorld);const I=(D,L,P)=>{const y=Math.min(L,S.fov+D),x=S.near*Math.tan($t.degToRad(.5*y))/S.zoom,U=2*x,G=S.aspect*U,N=-.5*G;a.makePerspective(N,N+G,x,x-U,S.near,S.far),l.multiplyMatrices(a,S.matrixWorldInverse),P.setFromProjectionMatrix(l)};I(i,135,s),I(t,145,o),I(e,162,r),d.skiersVisible=0,d.skiersCulled=0,d.skiersTrailOnly=0,d.carriersVisible=0,d.carriersCulled=0,d.wheelsVisible=0,d.wheelsCulled=0,d.treeChunksVisible=0,d.treeChunksCulled=0,d.treesVisible=0,d.treesCulled=0}function m(S,I=.6){return h.set(S,I),s.intersectsSphere(h)}function _(S,I=1.2){return h.set(S,I),o.intersectsSphere(h)}function v(S){return s.intersectsBox(S)}function p(S){return r.intersectsBox(S)||S.distanceToPoint(c)<=n}function u(S,I=1.4){return h.set(S,I),r.intersectsSphere(h)||E(S,n+I)}function E(S,I){const D=S.x-c.x,L=S.y-c.y,P=S.z-c.z;return D*D+L*L+P*P<=I*I}function A(){return{...d}}return{camPos:c,stats:d,updateFromCamera:f,isInVisualView:m,isInTrailView:_,isBoxInVisualView:v,isBoxInForestView:p,isInForestView:u,isWithinDist:E,getStats:A}}function us(i){let t=0,e=0;for(const h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),r=new Uint32Array(e);let a=0,l=0;for(const h of i){const d=h.attributes.position.array,f=h.attributes.normal.array,m=h.attributes.uv?h.attributes.uv.array:null,_=h.attributes.position.count;if(n.set(d,a*3),s.set(f,a*3),m&&o.set(m,a*2),h.index){const v=h.index.array;for(let p=0;p<v.length;p++)r[l+p]=v[p]+a;l+=v.length}else{for(let v=0;v<_;v++)r[l+v]=a+v;l+=_}a+=_}const c=new wn;return c.setAttribute("position",new be(n,3)),c.setAttribute("normal",new be(s,3)),c.setAttribute("uv",new be(o,2)),c.setIndex(new be(r,1)),c}function cn(i,t,e,n,s,o=6){const r=new w().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new Gn(s,n,a,o),c=new w().addVectors(t,e).multiplyScalar(.5),h=new Zn().setFromUnitVectors(new w(0,1,0),r.clone().normalize()),d=new Ve().compose(c,h,new w(1,1,1));l.applyMatrix4(d),i.push(l)}function Os(i,t,e,n,s,o,r,a,l=0){const c=new De(o,r,a);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function al(i,t,e,n,s,o,r,a,l,c=!0){const h=t-o.x*r,d=e-o.z*r,f=t+o.x*r,m=e+o.z*r,_=t-o.x*a,v=e-o.z*a,p=t+o.x*a,u=e+o.z*a,E=l?l(_,v):n,A=l?l(p,u):n,S=new w(h,s,d),I=new w(f,s,m),D=new w(_,E-.32,v),L=new w(p,A-.32,u);if(cn(i,D,S,.056,.042,4),cn(i,L,I,.056,.042,4),cn(i,S,I,.044,.044,4),c){const P=S.clone().lerp(I,.28),y=I.clone().lerp(S,.28),x=S.clone().lerp(D,Math.min(.45,.26/Math.max(.4,S.y-D.y))),U=I.clone().lerp(L,Math.min(.45,.26/Math.max(.4,I.y-L.y)));cn(i,x,P,.02,.02,4),cn(i,U,y,.02,.02,4)}return{lTop:S,rTop:I}}function mv(i,t,e){const n=new Set([2,3,4,6]),s=.55,o=1.2,r=.3,a=new ii,l=[],c=[],h=[],d=[],f=[],m=[],_=[],v=[],p=new un({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),u=new un({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),E=new un({color:2500910,roughness:.55,metalness:.65}),A=new un({color:3356477,roughness:.65,metalness:.45}),S=new un({color:15231511,roughness:.48,metalness:.12}),I=new un({color:16777215,roughness:.46,metalness:.24}),D=new un({color:6045995,roughness:.85,metalness:.04}),L=new un({color:15857404,roughness:.62,metalness:.02}),P={value:1},y=new un({color:13216126,roughness:.84,metalness:.02,flatShading:!0});y.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",y.onBeforeCompile=F=>{F.uniforms.uRampSnow=P,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uRampSnow;
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;

        float rampHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        if (uRampSnow > 0.001 && vRampWorldNormal.y > 0.35) {
          vec3 sqCell = floor(vRampWorldPos * 19.0);
          float sqH = rampHash3(sqCell);
          float isSnow = step(0.46, sqH);
          float sqAlpha = pow(max(rampHash3(sqCell + vec3(19.3, 7.1, 31.7)), 0.0001), 0.40);
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha * uRampSnow);
        }`)};const x=[],U=new w(0,1,0),G=new Ve,N=new Ve;for(const F of i){const Z=F.type==="chair_lift",wt=F.type==="rope_tow",Ft=!Z&&!wt&&n.has(F.id),ee=Z?1.85:wt?.95:1.5,Jt=Z?.27:wt?.14:.22,xe=Z?.085:.062,qt=Z?.055:.04,ge=F.pylons.map(Qe=>({...Qe,pos:[...Qe.pos]}));let Ae=0;if(Ft&&ge.length>=2){const Qe=ge[1].pos[0]-ge[0].pos[0],Ie=ge[1].pos[2]-ge[0].pos[2],en=Math.hypot(Qe,Ie)||1,bn=Qe/en,Ye=Ie/en;ge[0].pos[0]-=bn*s,ge[0].pos[2]-=Ye*s,e&&(ge[0].pos[1]=e(ge[0].pos[0],ge[0].pos[2])),Ae=s}const In=[],Tn=[],Mn=[];for(let Qe=0;Qe<ge.length;Qe++){const Ie=ge[Qe],en=Z&&!!Ie.is_mid_station,bn=en?.88:ee,Ye=new w(Ie.pos[0],Ie.pos[1]+bn,Ie.pos[2]);Z&&Mn.push(new w(Ye.x,Ye.y+.035,Ye.z));const Sn=Math.max(0,Qe-1),b=Math.min(ge.length-1,Qe+1),z=new w(ge[b].pos[0]-ge[Sn].pos[0],0,ge[b].pos[2]-ge[Sn].pos[2]).normalize(),K=new w(-z.z,0,z.x),$=Ye.clone().addScaledVector(K,-Jt),W=Ye.clone().addScaledVector(K,Jt);if(Z){const St=en?xe*.5:xe,Vt=en?qt*.5:qt,Zt=new w(Ie.pos[0],Ie.pos[1]-.18,Ie.pos[2]),jt=Ye.clone().add(new w(0,-.14,0));cn(l,Zt,jt,St,Vt*1.04,6);const te=Ye.clone().add(new w(0,.03,0));cn(c,jt,te,Vt*1.08,Vt*1.04,6),cn(c,$,W,en?.024:.03,en?.024:.03,5);const le=Ye.clone().add(new w(0,en?-.28:-.35,0)),Xt=en?.015:.019;cn(c,le,$.clone().lerp(Ye,.25),Xt,Xt,4),cn(c,le,W.clone().lerp(Ye,.25),Xt,Xt,4)}else if(!wt&&Ie.is_station){const St=Ye.y+.06,Vt=.24,Zt=Jt+.13,jt=Zt+.12,te=al(l,Ie.pos[0]+z.x*Vt,Ie.pos[2]+z.z*Vt,Ie.pos[1],St,K,Zt,jt,e,!1),le=al(l,Ie.pos[0]-z.x*Vt,Ie.pos[2]-z.z*Vt,Ie.pos[1],St,K,Zt,jt,e,!1);cn(l,te.lTop,le.lTop,.04,.04,4),cn(l,te.rTop,le.rTop,.04,.04,4),G.makeBasis(K.clone().negate(),U,z),N.makeTranslation(Ie.pos[0],St+.03,Ie.pos[2]);const Xt=N.clone().multiply(G),Ce=.44,ye=Zt*1.48,Oe=Vt*2+.3,Re=Math.cos(Ce)*ye*.5,ne=Math.sin(Ce)*ye*.5;if(Os(h,Xt,-Re,ne,0,ye,.028,Oe,Ce),Os(h,Xt,Re,ne,0,ye,.028,Oe,-Ce),Os(d,Xt,-Re,ne+.036,0,ye*1.04,.052,Oe+.03,Ce),Os(d,Xt,Re,ne+.036,0,ye*1.04,.052,Oe+.03,-Ce),Os(d,Xt,0,ne*2+.044,0,.09,.048,Oe+.03,0),F.id===3&&Qe===ge.length-1){const ve=Ie.pos[0]-z.x*o+K.x*Jt,je=Ie.pos[2]-z.z*o+K.z*Jt,Ue=Ie.pos[0]-z.x*r+K.x*Jt,mn=Ie.pos[2]-z.z*r+K.z*Jt,rn=(e?e(ve,je):Ie.pos[1])+.018,ke=(e?e(Ue,mn):Ie.pos[1])+.34,zn=new w(ve,rn,je),Ke=new w(Ue,ke,mn),kn=zn.distanceTo(Ke),Un=Ke.clone().sub(zn).normalize(),fn=K.clone().negate().normalize(),Be=new w().crossVectors(Un,fn).normalize();Be.y<0&&Be.negate();const yn=zn.clone().add(Ke).multiplyScalar(.5);G.makeBasis(fn,Be,Un),N.makeTranslation(yn.x,yn.y,yn.z);const sn=N.clone().multiply(G),yi=.44;Os(f,sn,0,-.021,0,yi,.042,kn),Os(f,sn,-.20400000000000001,.008,0,.032,.055,kn),Os(f,sn,yi*.5-.016,.008,0,.032,.055,kn);const ns=yi*.5-.045,is=[];for(const Rn of[.5,.93]){const ss=$t.lerp(zn.x,Ke.x,Rn),Gi=$t.lerp(zn.y,Ke.y,Rn),gs=$t.lerp(zn.z,Ke.z,Rn);for(const os of[-1,1]){const fi=ss+fn.x*(os*ns),An=gs+fn.z*(os*ns),Hi=e?e(fi,An):Gi-.25,R=new w(fi,Hi-.25,An),it=new w(fi,Gi-.03,An);cn(f,R,it,.026,.026,4),Rn>.9&&is.push(new w(fi,Hi+(Gi-Hi)*.55,An))}}is.length===2&&cn(f,is[0],is[1],.022,.022,4)}}else if(wt){const St=new w(Ie.pos[0],Ie.pos[1]-.18,Ie.pos[2]);cn(l,St,Ye,xe,qt,6),cn(l,$,W,.026,.026,5)}else{const St=Jt+.12,Vt=St+.12;al(l,Ie.pos[0],Ie.pos[2],Ie.pos[1],Ye.y,K,St,Vt,e,!0)}if(Ie.is_station)v.push({liftIdx:x.length,pos:new w(Ye.x,Ye.y-.07,Ye.z),radius:Jt*.95,wasVisible:!0});else if(en){const Vt=Ye.y+.02,Zt=.05,jt=Vt+Zt,te=jt+.036,le=new Zn().setFromUnitVectors(new w(1,0,0),K);for(const Xt of[$,W]){const Ce=new w(Xt.x-z.x*.3,te,Xt.z-z.z*.3),ye=new w(Xt.x+z.x*.3,te,Xt.z+z.z*.3),Oe=new w(Xt.x,Ye.y,Xt.z),Re=new w(Xt.x,te,Xt.z);cn(c,Ce,ye,.017,.017,5),cn(c,Oe,Re,.016,.016,4),cn(c,Oe,new w(Xt.x-z.x*.2,te,Xt.z-z.z*.2),.012,.012,4),cn(c,Oe,new w(Xt.x+z.x*.2,te,Xt.z+z.z*.2),.012,.012,4);for(let ne=-2;ne<=2;ne++){const ve=ne*.15,je=new Gn(Zt,Zt,.028,10);je.rotateZ(Math.PI*.5),je.applyQuaternion(le),je.translate(Xt.x+z.x*ve,jt,Xt.z+z.z*ve),m.push(je)}}In.push(new w(W.x-z.x*.3,Vt,W.z-z.z*.3)),In.push(new w(W.x+z.x*.3,Vt,W.z+z.z*.3)),Tn.push(new w($.x-z.x*.3,Vt,$.z-z.z*.3)),Tn.push(new w($.x+z.x*.3,Vt,$.z+z.z*.3))}else for(const St of[$,W]){const Vt=new Gn(.055,.055,.03,10);Vt.rotateZ(Math.PI*.5);const Zt=new Zn().setFromUnitVectors(new w(1,0,0),K);Vt.applyQuaternion(Zt),Vt.translate(St.x,Z||wt?St.y:St.y-.04,St.z),m.push(Vt)}if(!en){const St=Z||wt?.02:-.02;In.push(W.clone().add(new w(0,St,0))),Tn.push($.clone().add(new w(0,St,0)))}}const ei=(Qe,Ie=.013)=>{const en=[];let bn=0;const Ye=[0];for(let Sn=0;Sn<Qe.length-1;Sn++){const b=Qe[Sn],z=Qe[Sn+1],K=b.distanceTo(z),$=4;for(let W=0;W<$;W++){const St=W/$,Vt=(W+1)/$,Zt=new w().lerpVectors(b,z,St),jt=new w().lerpVectors(b,z,Vt),te=K<1.5?0:.14*Math.min(K/10,1.4),le=te*Math.sin(Math.PI*St),Xt=te*Math.sin(Math.PI*Vt);Zt.y-=le,jt.y-=Xt,cn(_,Zt,jt,Ie,Ie,4),en.length===0&&en.push(Zt.clone()),bn+=Zt.distanceTo(jt),en.push(jt.clone()),Ye.push(bn)}}return{samples:en,cumLens:Ye,totalLen:bn}},di=Z?.013/1.5:.013,dn=ei(In,di),Xe=ei(Tn.slice().reverse(),di);if(Z&&Mn.length>=2)for(let en=0;en<Mn.length-1;en++){const bn=Mn[en],Ye=Mn[en+1],Sn=bn.distanceTo(Ye),b=Sn<1.5?0:.24*Math.min(Sn/10,1.4);for(let z=0;z<6;z++){const K=z/6,$=(z+1)/6,W=new w().lerpVectors(bn,Ye,K),St=new w().lerpVectors(bn,Ye,$);W.y-=b*Math.sin(Math.PI*K),St.y-=b*Math.sin(Math.PI*$),cn(_,W,St,.013,.013,4)}}const ai=new ts;for(const Qe of dn.samples)ai.expandByPoint(Qe);for(const Qe of Xe.samples)ai.expandByPoint(Qe);ai.expandByScalar(Z?4:1.8);const Pi=Z?2.55:wt?1.55:1.65,Di=Math.max(4,Math.floor(dn.totalLen/Pi)),Si=Z?.62:wt?.55:.72;x.push({id:F.id,name:F.name,type:F.type,isChair:Z,active:!wt,activeSpeedU:Si,poleH:ee,crossHalf:Jt,upCable:dn,downCable:Xe,bounds:ai,nCarriers:Di,speedU:wt?0:Si,phase:0,carriers:[],midStation:F.mid_station||null,botExtendU:Ae,rampStartOffsetU:F.id===3?o:0})}const Y=new we(us(l),p);if(Y.castShadow=!0,Y.receiveShadow=!0,a.add(Y),c.length>0){const F=new we(us(c),u);F.castShadow=!0,F.receiveShadow=!0,a.add(F)}if(h.length>0){const F=new we(us(h),D);F.castShadow=!0,F.receiveShadow=!0,a.add(F)}let X=null;if(d.length>0&&(X=new we(us(d),L),X.castShadow=!0,X.receiveShadow=!0,a.add(X)),f.length>0){const F=new we(us(f),y);F.castShadow=!0,F.receiveShadow=!0,a.add(F)}const q=new we(us(m),A);q.castShadow=!0,a.add(q);const J=[new Gn(1,1,.045,10),new De(1.92,.024,.14),new De(.14,.024,1.92),new Gn(.24,.24,.075,8)],V=new Ci(us(J),A,Math.max(1,v.length));V.count=v.length,a.add(V);const et=new we(us(_),E);a.add(et);let B=0,rt=0;for(const F of x)F.isChair?rt+=F.nCarriers*2:B+=F.nCarriers*2;const yt=new Gn(.0085,.0085,1,4);yt.translate(0,.5,0);const Wt=new Ci(yt,A,B),j=new Gn(.0145,.0145,1,5);j.translate(0,.5,0);const lt=new Ci(j,S,B),Lt=new Gn(.015,.015,.3,5);Lt.rotateZ(Math.PI*.5);const gt=new Ci(Lt,A,B),ut=[];cn(ut,new w(0,0,-.045),new w(0,0,.045),.015,.015,5),cn(ut,new w(0,-.025,0),new w(0,-.004,0),.022,.022,6);const Tt=[new w(0,-.008,0),new w(-.088,-.042,0),new w(-.088,-.125,0),new w(.104,-.235,0),new w(.104,-.575,0),new w(.075,-.6,0),new w(-.082,-.6,0)];for(let F=0;F<Tt.length-1;F++)cn(ut,Tt[F],Tt[F+1],.0115,.0115,5);cn(ut,new w(-.088,-.575,.062),new w(-.088,-.495,.062),.008,.008,4),cn(ut,new w(-.088,-.495,.062),new w(-.088,-.495,-.064),.008,.008,4),cn(ut,new w(-.088,-.575,-.064),new w(-.088,-.415,-.064),.008,.008,4),cn(ut,new w(.088,-.575,-.064),new w(.088,-.415,-.064),.008,.008,4),cn(ut,new w(-.088,-.415,-.064),new w(.088,-.415,-.064),.008,.008,4);const Ct=new De(.165,.026,.132);Ct.translate(0,-.574,0),ut.push(Ct);for(const F of[-.528,-.492,-.456,-.424]){const Z=new De(.16,.022,.018);Z.translate(0,F,-.062),ut.push(Z)}const Dt=new Ci(us(ut),I,rt);Dt.castShadow=!1;const Q=[],It=new De(.05,.04,.09);It.translate(0,-.01,0),Q.push(It);const T=[new w(0,-.01,0),new w(-.088,-.08,0),new w(.104,-.235,0),new w(.104,-.575,0)];for(let F=0;F<T.length-1;F++)cn(Q,T[F],T[F+1],.02,.02,4);const Ut=new De(.175,.036,.145);Ut.translate(0,-.574,0),Q.push(Ut);const mt=new De(.175,.145,.03);mt.translate(0,-.482,-.06),Q.push(mt);const pt=new Ma({colorWrite:!1,depthWrite:!1}),tt=new Ci(us(Q),pt,rt);tt.castShadow=!0,tt.receiveShadow=!1;const Nt=(F,Z)=>{Dt.setMatrixAt(F,Z),tt.setMatrixAt(F,Z)},vt=()=>{Dt.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0},C=[new xt("#c9a83f"),new xt("#3c6ca2"),new xt("#b14340")];for(let F=0;F<rt;F++)Dt.setColorAt(F,C[F%3]);Dt.instanceColor&&(Dt.instanceColor.needsUpdate=!0),a.add(Wt,lt,gt,Dt,tt);for(const F of[V,Wt,lt,gt,Dt,tt])F.frustumCulled=!1;let M=0,k=0;for(const F of x)for(let Z=0;Z<F.nCarriers;Z++)F.carriers.push({baseU:Z/F.nCarriers,side:"up",instIdx:F.isChair?k++:M++,riders:[],isOccupied:!1,barPos:new w,barYaw:0,wasVisible:!0}),F.carriers.push({baseU:Z/F.nCarriers,side:"down",instIdx:F.isChair?k++:M++,riders:[],isOccupied:!1,barPos:new w,barYaw:0,wasVisible:!0});function st(F,Z,wt,Ft){const ee=(Z%1+1)%1*F.totalLen,Jt=F.cumLens;let xe=0,qt=Jt.length-1;for(;xe+1<qt;){const In=xe+qt>>1;Jt[In]<=ee?xe=In:qt=In}const ge=Math.max(Jt[qt]-Jt[xe],1e-5),Ae=(ee-Jt[xe])/ge;wt.lerpVectors(F.samples[xe],F.samples[qt],Ae),Ft.subVectors(F.samples[qt],F.samples[xe]).normalize()}const nt=new w,at=new w,ft=new w,Mt=new w,Pt=new w,Kt=new Zn,ct=new w(1,1,1),kt=new Ve,Qt=new w(0,1,0);{let F=!1,Z=!1,wt=!1;for(let Ft=0;Ft<x.length;Ft++){const ee=x[Ft];if(!ee.active){for(const Jt of ee.carriers)Jt.wasVisible=!1,ee.isChair?(Nt(Jt.instIdx,Jn),wt=!0):(Wt.setMatrixAt(Jt.instIdx,Jn),lt.setMatrixAt(Jt.instIdx,Jn),gt.setMatrixAt(Jt.instIdx,Jn),Z=!0);for(let Jt=0;Jt<v.length;Jt++){const xe=v[Jt];xe.liftIdx===Ft&&(Kt.setFromAxisAngle(Qt,0),ct.set(xe.radius,1,xe.radius),kt.compose(xe.pos,Kt,ct),V.setMatrixAt(Jt,kt),F=!0)}}}F&&(V.instanceMatrix.needsUpdate=!0),Z&&(Wt.instanceMatrix.needsUpdate=!0,lt.instanceMatrix.needsUpdate=!0,gt.instanceMatrix.needsUpdate=!0),wt&&vt()}function oe(F,Z,wt,Ft){const ee=(Z.baseU+F.phase)%1,Jt=Z.side==="up"?F.upCable:F.downCable;if(st(Jt,ee,wt,Ft),F.isChair){const In=Math.atan2(Ft.x,Ft.z);return Kt.setFromAxisAngle(Qt,In),ct.set(1,1,1),kt.compose(wt,Kt,ct),Nt(Z.instIdx,kt),"chair"}let xe;Z.isOccupied?(ft.copy(Z.barPos),xe=Z.barYaw):(ft.set(wt.x,wt.y-.32,wt.z),xe=Math.atan2(Ft.x,Ft.z)),Pt.subVectors(wt,ft);const qt=Math.max(.05,Pt.length());Pt.multiplyScalar(1/qt);const ge=Z.isOccupied?Math.min(.28,qt*.4):Math.min(.18,qt*.55),Ae=Math.max(.02,qt-ge);return Kt.setFromUnitVectors(Qt,Pt),ct.set(1,ge,1),kt.compose(ft,Kt,ct),lt.setMatrixAt(Z.instIdx,kt),Mt.copy(ft).addScaledVector(Pt,ge),ct.set(1,Ae,1),kt.compose(Mt,Kt,ct),Wt.setMatrixAt(Z.instIdx,kt),Kt.setFromAxisAngle(Qt,xe),ct.set(1,1,1),kt.compose(ft,Kt,ct),gt.setMatrixAt(Z.instIdx,kt),"tbar"}function Yt(F){for(const Z of x)!Z.active||Z.speedU===0||(Z.phase=(Z.phase+F*Z.speedU/Z.upCable.totalLen)%1)}function pe(F,Z,{hideCarriers:wt=!0}={}){const Ft=x.find(qt=>qt.id===F);if(!Ft)return!1;const ee=!!Z;if(Ft.active===ee&&(ee||!wt))return ee;Ft.active=ee,Ft.speedU=ee?Ft.activeSpeedU:0;let Jt=!1,xe=!1;for(const qt of Ft.carriers)ee?qt.wasVisible=!1:(qt.isOccupied=!1,qt.riders.length=0,wt?(qt.wasVisible=!1,Ft.isChair?(Nt(qt.instIdx,Jn),Jt=!0):(Wt.setMatrixAt(qt.instIdx,Jn),lt.setMatrixAt(qt.instIdx,Jn),gt.setMatrixAt(qt.instIdx,Jn),xe=!0)):(qt.wasVisible=!0,oe(Ft,qt,nt,at)==="chair"?Jt=!0:xe=!0));return Jt&&vt(),xe&&(Wt.instanceMatrix.needsUpdate=!0,lt.instanceMatrix.needsUpdate=!0,gt.instanceMatrix.needsUpdate=!0),ee}function re(F){const Z=!!F;X&&(X.visible=Z),P.value=Z?1:0}function Te(F){const Z=F==="summer";for(const wt of x)wt.type==="t-bar"&&(Z?pe(wt.id,!1,{hideCarriers:!1}):pe(wt.id,!0))}function O(F=null){let Z=!1,wt=!1,Ft=!1,ee=0;const Jt=(qt,ge)=>{qt.isChair?(Nt(ge.instIdx,Jn),Z=!0):(Wt.setMatrixAt(ge.instIdx,Jn),lt.setMatrixAt(ge.instIdx,Jn),gt.setMatrixAt(ge.instIdx,Jn),wt=!0)};for(const qt of x){if(!qt.active){if(qt.isChair)for(const Ae of qt.carriers)Ae.wasVisible&&ee++;continue}if(!(!F||(qt.isChair?F.isBoxInForestView(qt.bounds):F.isBoxInVisualView(qt.bounds)))){for(const Ae of qt.carriers)Ae.wasVisible&&(Jt(qt,Ae),Ae.wasVisible=!1),F&&F.stats.carriersCulled++;continue}for(const Ae of qt.carriers){const In=(Ae.baseU+qt.phase)%1,Tn=Ae.side==="up"?qt.upCable:qt.downCable;if(st(Tn,In,nt,at),!(!F||(qt.isChair?F.isInForestView(nt,2.5):F.isInVisualView(nt,1.4)))){Ae.wasVisible&&(Jt(qt,Ae),Ae.wasVisible=!1),F&&F.stats.carriersCulled++;continue}Ae.wasVisible=!0,qt.isChair&&ee++,F&&F.stats.carriersVisible++,oe(qt,Ae,nt,at)==="chair"?Z=!0:wt=!0}}const xe=ee>0;Dt.visible=xe,tt.visible=xe;for(let qt=0;qt<v.length;qt++){const ge=v[qt],Ae=x[ge.liftIdx];if(!Ae||!Ae.active)continue;if(!(!F||F.isInVisualView(ge.pos,1))){ge.wasVisible&&(V.setMatrixAt(qt,Jn),Ft=!0,ge.wasVisible=!1),F&&F.stats.wheelsCulled++;continue}ge.wasVisible=!0,F&&F.stats.wheelsVisible++;const Tn=Ae.phase*Ae.upCable.totalLen/ge.radius;Kt.setFromAxisAngle(Qt,Tn),ct.set(ge.radius,1,ge.radius),kt.compose(ge.pos,Kt,ct),V.setMatrixAt(qt,kt),Ft=!0}Ft&&(V.instanceMatrix.needsUpdate=!0),wt&&(Wt.instanceMatrix.needsUpdate=!0,lt.instanceMatrix.needsUpdate=!0,gt.instanceMatrix.needsUpdate=!0),Z&&vt()}function Bt(F,Z,wt,Ft){const ee=(Z.baseU+F.phase)%1,Jt=Z.side==="up"?F.upCable:F.downCable;return st(Jt,ee,wt,Ft),ee}return{group:a,liftSimData:x,advanceLifts:Yt,updateCarrierVisuals:O,getCarrierPoseInto:Bt,sampleCableInto:st,setLiftActive:pe,setSnowVisible:re,setSeason:Te}}function ea(i,t=null){let e=0,n=0;for(const m of i)e+=m.geo.attributes.position.count,n+=m.geo.index?m.geo.index.count:m.geo.attributes.position.count;const s=new Float32Array(e*3),o=new Float32Array(e*3),r=t?new Float32Array(e*3):null,a=t?new Float32Array(e*3):null,l=new Float32Array(e),c=new Uint32Array(n);let h=0,d=0;for(let m=0;m<i.length;m++){const _=i[m],v=_.geo,p=v.attributes.position.count;if(s.set(v.attributes.position.array,h*3),o.set(v.attributes.normal.array,h*3),t){const u=t[m].geo;r.set(u.attributes.position.array,h*3),a.set(u.attributes.normal.array,h*3)}if(l.fill(_.part,h,h+p),v.index){const u=v.index.array;for(let E=0;E<u.length;E++)c[d+E]=u[E]+h;d+=u.length}else{for(let u=0;u<p;u++)c[d+u]=h+u;d+=p}h+=p}const f=new wn;return f.setAttribute("position",new be(s,3)),f.setAttribute("normal",new be(o,3)),r&&a&&(f.setAttribute("aSitPos",new be(r,3)),f.setAttribute("aSitNormal",new be(a,3))),f.setAttribute("aPart",new be(l,1)),f.setIndex(new be(c,1)),f}function da(i,t,e){const n=new Gn(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function ll({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=da(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,r=t?.105:e?.135:.13,a=new De(o,r,o);a.rotateZ(-.14),a.rotateX(-.58),a.translate(-.07,.205,.016),n.push({geo:a,part:1});const l=new De(o,r,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,h=e?.04:.038,d=new De(c,.092,h);d.rotateX(Math.PI*.5-.06),d.translate(-.032,.146,.02),n.push({geo:d,part:0});const f=new De(c,.092,h);f.rotateX(Math.PI*.5-.06),f.translate(.032,.146,.02),n.push({geo:f,part:0});const m=new De(c,.092,h);m.rotateX(-.14),m.translate(-.032,.096,.068),n.push({geo:m,part:0});const _=new De(c,.092,h);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const p=t?.25:.22,u=new Gn(t?.0055:.006,.0045,p,3,1,!0);u.rotateX(1.18),u.translate(-.084,.162,.035),n.push({geo:u,part:0});const E=new Gn(t?.0055:.006,.0045,p,3,1,!0);E.rotateX(1.18),E.translate(.084,.162,.035),n.push({geo:E,part:0})}const v=new Wo(.044,0);return v.translate(0,.345,-.015),n.push({geo:v,part:2}),n}function gv(){const i=new De(.026,.012,.34);i.translate(-.034,.008,.02);const t=new De(.026,.012,.34);t.translate(.034,.008,.02);const e=ea([{geo:i,part:0},{geo:t,part:0}]),n=new De(.095,.014,.35);n.translate(0,.009,0);const s=[],o=da(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const r=new De(.03,.13,.03);r.rotateZ(-.26),r.rotateX(-.65),r.translate(-.072,.213,.039),s.push({geo:r,part:1});const a=new De(.03,.13,.03);a.rotateZ(.26),a.rotateX(-.65),a.translate(.072,.213,.039),s.push({geo:a,part:1});const l=new De(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new De(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const h=new De(.036,.076,.038);h.translate(-.032,.048,0),s.push({geo:h,part:0});const d=new De(.036,.076,.038);d.translate(.032,.048,0),s.push({geo:d,part:0});const f=new Gn(.006,.0045,.22,3,1,!0);f.rotateX(.22),f.translate(-.088,.115,.068),s.push({geo:f,part:0});const m=new Gn(.006,.0045,.22,3,1,!0);m.rotateX(.22),m.translate(.088,.115,.068),s.push({geo:m,part:0});const _=new Wo(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const v=[],p=da(.046,.06,.15);p.rotateX(.58),p.translate(0,.185,.03),v.push({geo:p,part:1});const u=new De(.028,.105,.028);u.rotateZ(-.2),u.rotateX(.6),u.translate(-.068,.212,.045),v.push({geo:u,part:1});const E=new De(.028,.105,.028);E.rotateZ(.2),E.rotateX(.6),E.translate(.068,.212,.045),v.push({geo:E,part:1});const A=new De(.036,.072,.038);A.rotateX(-.24),A.translate(-.032,.106,-.014),v.push({geo:A,part:0});const S=new De(.036,.072,.038);S.rotateX(-.24),S.translate(.032,.106,-.014),v.push({geo:S,part:0});const I=new De(.036,.072,.038);I.rotateX(-.1),I.translate(-.032,.044,-.002),v.push({geo:I,part:0});const D=new De(.036,.072,.038);D.rotateX(-.1),D.translate(.032,.044,-.002),v.push({geo:D,part:0});const L=new Gn(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(-.082,.195,-.09),v.push({geo:L,part:0});const P=new Gn(.0055,.0045,.25,3,1,!0);P.rotateX(Math.PI*.5+.09),P.translate(.082,.195,-.09),v.push({geo:P,part:0});const y=new Wo(.044,0);y.translate(0,.292,.095),v.push({geo:y,part:2});const x=[],U=da(.048,.062,.155);U.rotateY(1.32),U.translate(0,.2,0),x.push({geo:U,part:1});const G=new De(.028,.135,.028);G.rotateX(-1.12),G.translate(.024,.228,.092),x.push({geo:G,part:1});const N=new De(.028,.135,.028);N.rotateX(1.12),N.translate(-.024,.228,-.092),x.push({geo:N,part:1});const Y=new De(.038,.076,.04);Y.rotateX(-.24),Y.translate(.006,.106,.062),x.push({geo:Y,part:0});const X=new De(.038,.076,.04);X.rotateX(.24),X.translate(-.006,.106,-.062),x.push({geo:X,part:0});const q=new De(.038,.076,.04);q.rotateX(-.1),q.translate(.006,.044,.076),x.push({geo:q,part:0});const J=new De(.038,.076,.04);J.rotateX(.1),J.translate(-.006,.044,-.076),x.push({geo:J,part:0});const V=new Wo(.044,0);return V.translate(0,.322,.016),x.push({geo:V,part:2}),{skisGeo:e,boardGeo:n,stdBodyGeo:ea(s,ll({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:ea(v,ll({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:ea(x,ll({hasPoles:!1,isAero:!1,isSnowboarder:!0}))}}function _v(){const i=new un({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_v1",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute float aSit;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           objectNormal = normalize(mix(objectNormal, aSitNormal, aSit));
         #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
         #ifdef USE_INSTANCING
           transformed = mix(transformed, aSitPos, aSit);
         #endif`).replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
         attribute float aPart;
         attribute vec3 aHelmetColor;`).replace("#include <color_vertex>",`#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPart < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPart > 1.5) {
             vColor.xyz = aHelmetColor;
           }
         #endif`)},i}function Ai(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Zi(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function Uo(i,t,e){return i+Zi(t-i)*e}function vv(i,t,e,n,s=null,o=!1,r=null){var fi,An,Hi;const{liftSimData:a,getCarrierPoseInto:l,sampleCableInto:c}=i,h=t.routes,d=.58,f=1.08,m=1.05,_=.75,v=.42,p=.55,u=.52,E=.085,A=10;for(const R of a)R.boardOffsetU=R.isChair?0:R.id===5?m:R.id===1?f:d+(R.botExtendU||0),R.boardU=R.isChair?0:Math.min(.08,R.boardOffsetU/Math.max(1,R.upCable.totalLen)),R.disembarkOffsetU=R.isChair?p:R.rampStartOffsetU>0?R.rampStartOffsetU+v:_,R.disembarkU=1-R.disembarkOffsetU/Math.max(1,R.upCable.totalLen),R.tbarBatch={riders:[],slots:[],soloLocked:!1};const S=new Map(a.map(R=>[R.id,R])),I=S.get(1),D=I?I.upCable.samples[0]:null,L=I?new w().set(I.upCable.samples[1].x-D.x,0,I.upCable.samples[1].z-D.z).normalize():null,P=L?new w(-L.z,0,L.x).normalize():null,y=I&&D&&P?new w().copy(D).addScaledVector(P,-I.crossHalf):null,x=S.get(5),U=x?x.upCable.samples[0]:null,G=x?new w().subVectors(x.upCable.samples[1],U).normalize():null,N=G?new w(-G.z,0,G.x).normalize():null,Y=new Map;for(const R of a)Y.set(R.id,[]);for(const R of h){let it=R.points.map(At=>new w(At[0],At[1],At[2])),bt=R.points.map(At=>At[3]),_t=R.points.map(At=>At.length>4?At[4]:At[3]);const zt=S.get(R.from_lift);if(zt&&!zt.isChair&&zt.type==="t-bar"&&it.length>=4){const At=new w,ce=new w;c(zt.upCable,zt.disembarkU,At,ce),At.y=e(At.x,At.z);const Rt=new w(ce.x,0,ce.z).normalize(),g=new w(-Rt.z,0,Rt.x).normalize(),ae=zt.upCable.samples[zt.upCable.samples.length-1],he=ae.x-g.x*zt.crossHalf,Gt=ae.z-g.z*zt.crossHalf,an=it[2].x-he,ln=it[2].z-Gt,dt=an*Rt.x+ln*Rt.z,Se=an*g.x+ln*g.z;if(R.from_lift===3){let Ht=2;for(;Ht<it.length-2;){const _e=it[Ht].x-he,hn=it[Ht].z-Gt,$e=_e*Rt.x+hn*Rt.z,Le=Math.hypot(it[Ht].x-At.x,it[Ht].z-At.z);if($e<-1.75&&Le>.9)break;Ht++}const ue=(it[Ht].x-he)*g.x+(it[Ht].z-Gt)*g.z;if(Math.abs(ue)<.45){const _e=new w(he+Rt.x*-2.05+g.x*.62,0,Gt+Rt.z*-2.05+g.z*.62);_e.y=e(_e.x,_e.z),it=[At,_e,...it.slice(Ht)],bt=[.24,.24,...bt.slice(Ht)],_t=[.24,.24,..._t.slice(Ht)]}else if(ue<-.45){const _e=new w(he+Rt.x*-1.58+g.x*-.72,0,Gt+Rt.z*-1.58+g.z*-.72);_e.y=e(_e.x,_e.z),it=[At,_e,...it.slice(Ht)],bt=[.24,.24,...bt.slice(Ht)],_t=[.24,.24,..._t.slice(Ht)]}else it=[At,...it.slice(Ht)],bt=[.24,...bt.slice(Ht)],_t=[.24,..._t.slice(Ht)]}else if(R.from_lift===6&&dt>0&&Se<-.5){const Ht=new w(he+Rt.x*-.75+g.x*-.78,0,Gt+Rt.z*-.75+g.z*-.78);Ht.y=e(Ht.x,Ht.z),it=[At,Ht,...it.slice(2)],bt=[.24,.24,...bt.slice(2)],_t=[.24,.24,..._t.slice(2)]}else it=[At,...it.slice(2)],bt=[.24,...bt.slice(2)],_t=[.24,..._t.slice(2)]}if(I&&y&&R.to_lift===1&&it.length>=10){const At=it.length-9,ce=it[At],Rt=it[At-1],g=ce.x-Rt.x,ae=ce.z-Rt.z,he=Math.hypot(g,ae)||1,Gt=g/he,an=ae/he,ln=y.x+L.x*I.boardOffsetU+P.x*.64,dt=y.z+L.z*I.boardOffsetU+P.z*.64,Se=-P.x,Ht=-P.z,ue=.75*Math.hypot(ln-ce.x,dt-ce.z),_e=bt[At],hn=_t[At];for(let $e=1;$e<=8;$e++){const Le=$e/8,Ne=Le*Le,gn=Ne*Le,En=2*gn-3*Ne+1,H=gn-2*Ne+Le,ht=-2*gn+3*Ne,Ot=gn-Ne,ot=En*ce.x+H*Gt*ue+ht*ln+Ot*Se*ue,Et=En*ce.z+H*an*ue+ht*dt+Ot*Ht*ue,se=new w(ot,e(ot,Et),Et);it[At+$e]=se,bt[At+$e]=_e*(1-Le)+.24*Le,_t[At+$e]=hn*(1-Le)+.24*Le}}if(x&&R.to_lift===5&&it.length>=6){const At=[-2.25,-1.65,-1.15,-.72],ce=[1.02,1.03,1.04,x.boardOffsetU];for(let Rt=0;Rt<4;Rt++){const g=new w().copy(U).addScaledVector(G,ce[Rt]).addScaledVector(N,At[Rt]);g.y=e(g.x,g.z),it[it.length-4+Rt]=g,bt[bt.length-4+Rt]=.24,_t[_t.length-4+Rt]=.24}}const de=[0];let fe=0;for(let At=1;At<it.length;At++)fe+=it[At-1].distanceTo(it[At]),de.push(fe);const me=it.length,Me=new Float32Array(me),Fe=new Float32Array(me);for(let At=0;At<me;At++){let ce=0,Rt=0;if(At>0){const ae=it[At].x-it[At-1].x,he=it[At].z-it[At-1].z,Gt=Math.hypot(ae,he);Gt>1e-5&&(ce+=ae/Gt,Rt+=he/Gt)}if(At<me-1){const ae=it[At+1].x-it[At].x,he=it[At+1].z-it[At].z,Gt=Math.hypot(ae,he);Gt>1e-5&&(ce+=ae/Gt,Rt+=he/Gt)}const g=Math.hypot(ce,Rt)||1;ce/=g,Rt/=g,Me[At]=-Rt,Fe[At]=ce}(fi=Y.get(R.from_lift))==null||fi.push({...R,pts:it,leftWidths:bt,rightWidths:_t,cumLens:de,rightX:Me,rightZ:Fe,totalLen:fe})}const X=[];for(const R of a){if(R.isChair||R.type!=="t-bar"||!R.active)continue;const it=R.upCable.samples;if(!it||it.length<2)continue;const bt=it[0],_t=it[it.length-1],zt=_t.x-bt.x,de=_t.z-bt.z,fe=Math.hypot(zt,de);if(fe<2)continue;const me=zt/fe,Me=de/fe,Fe=-Me,At=me,ce=bt.x-Fe*R.crossHalf,Rt=bt.z-At*R.crossHalf,g=_t.x-Fe*R.crossHalf,ae=_t.z-At*R.crossHalf;X.push({id:R.id,ax:ce,az:Rt,bx:g,bz:ae,ux:me,uz:Me,len:fe,minX:Math.min(ce,g)-1.4,maxX:Math.max(ce,g)+1.4,minZ:Math.min(Rt,ae)-1.4,maxZ:Math.max(Rt,ae)+1.4})}const q=gv(),J=_v(),V=new un({color:16777215,roughness:.4,metalness:.14}),et=o?144:288,B=o?9:18,rt=o?4:6,yt=3,Wt=[],j=[],lt=[];for(let R=0;R<et;R++){const it=R%12,bt=R<B&&(it===3||it===11),_t=R>=B+rt+yt&&(it===3||it===7||it===11);bt||_t?lt.push(R):it===2||it===5||it===9?j.push(R):Wt.push(R)}const Lt=Wt.length+j.length,gt=lt.length,ut=new Ci(q.skisGeo,V,Lt),Tt=new Ci(q.boardGeo,V,gt);ut.castShadow=!1,Tt.castShadow=!1;const Ct=new Ci(q.stdBodyGeo,J,Wt.length),Dt=new Ci(q.aeroBodyGeo,J,j.length),Q=new Ci(q.snbBodyGeo,J,lt.length);for(const R of[Ct,Dt,Q])R.castShadow=!0;const It=a[0],T=[];if(It)for(let R=0;R<It.carriers.length;R+=5)T.push(It.carriers[R]);const Ut=Math.max(1,T.length),mt=q.snbBodyGeo.clone(),pt=new Float32Array(Ut).fill(1),tt=new Float32Array(Ut*3);mt.setAttribute("aSit",new Ui(pt,1)),mt.setAttribute("aHelmetColor",new Ui(tt,3));const Nt=new Ci(mt,J,Ut);Nt.count=T.length,Nt.castShadow=!0,Nt.visible=!1;const vt=[new xt("#2a8c6c"),new xt("#e05a2b"),new xt("#2c6fb8"),new xt("#d9a326"),new xt("#b83b4a"),new xt("#4a7c59"),new xt("#5a5f6b")],C=[new xt("#2b211b"),new xt("#5c402c"),new xt("#8c6745"),new xt("#d94b38"),new xt("#2e5c94")],M=[];for(let R=0;R<T.length;R++){const it=T[R],bt=vt[R%vt.length],_t=C[R*3%C.length];Nt.setColorAt(R,bt),tt[R*3]=_t.r,tt[R*3+1]=_t.g,tt[R*3+2]=_t.b,M.push({id:R,slot:R,liftId:0,baseU:it.baseU,side:it.side,prevU:(it.baseU+((It==null?void 0:It.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new w,yaw:0,wasVisible:!0})}Nt.instanceColor&&(Nt.instanceColor.needsUpdate=!0);const k=new ii;k.add(ut,Tt,Ct,Dt,Q,Nt);const st=[new xt("#e21d24"),new xt("#e21d24"),new xt("#c81922"),new xt("#f03a2f"),new xt("#ff5a1f"),new xt("#1d63dc"),new xt("#f2b705"),new xt("#239c88")],nt=[new xt("#aeb7c2"),new xt("#bac2cc"),new xt("#a3acb8"),new xt("#202630"),new xt("#d9232a")],at=[new xt("#ff5a1f"),new xt("#1e88e5"),new xt("#fdd835"),new xt("#8e24aa"),new xt("#00acc1")],ft=new Float32Array(Wt.length*3),Mt=new Float32Array(j.length*3),Pt=new Float32Array(lt.length*3),Kt=new Float32Array(Wt.length),ct=new Float32Array(j.length),kt=new Float32Array(lt.length),Qt=new Ui(Kt,1),oe=new Ui(ct,1),Yt=new Ui(kt,1);Qt.setUsage(ds),oe.setUsage(ds),Yt.setUsage(ds),q.stdBodyGeo.setAttribute("aSit",Qt),q.aeroBodyGeo.setAttribute("aSit",oe),q.snbBodyGeo.setAttribute("aSit",Yt);const pe=a.map(()=>[]),re=a.map(()=>[]),Te=[];function O(R,it){if(R.isChair)return;const bt=R.tbarBatch;if(bt.riders.length>0){let _t=bt.riders.length<=it.length;for(let zt=0;_t&&zt<bt.riders.length;zt++)it[zt]!==bt.riders[zt]&&(_t=!1);_t||(bt.riders.length=0,bt.slots.length=0,bt.soloLocked=!1)}if(bt.riders.length===0&&it.length>0){const _t=Math.random()<.5?-E:E,zt=Math.floor(Math.random()*A)===0;bt.riders.push(it[0]),bt.slots.push(_t),bt.soloLocked=zt,!zt&&it.length>=2&&(bt.riders.push(it[1]),bt.slots.push(-_t))}else bt.riders.length===1&&!bt.soloLocked&&it.length>=2&&(bt.riders.push(it[1]),bt.slots.push(-bt.slots[0]))}const Bt={std:new Int32Array(Wt.length),aero:new Int32Array(j.length),snb:new Int32Array(lt.length)},F=new Int32Array(Lt),Z=new Int32Array(gt),wt=(R,it=!1)=>{const bt=Y.get(R)||[];if(bt.length===0)return Y.get(5)[0];if(it){const _t=bt.filter(zt=>!zt.to_mid_station&&zt.to_lift!==7);if(_t.length>0)return _t[Math.floor(Math.random()*_t.length)]}else if(R===0){const _t=bt.find(zt=>zt.to_mid_station);if(_t&&Math.random()<.3)return _t}return bt[Math.floor(Math.random()*bt.length)]};let Ft=0,ee=0,Jt=0,xe=0,qt=0;const ge=[],Ae=[1,2,3,4,5,6].map(R=>{const it=a[R];if(!it)return[];const bt=it.carriers.filter(zt=>zt.side==="up"&&zt.baseU>=it.boardU+.015);if(R===4){const zt=o?1:2,de=[];for(let fe=0;fe<zt&&bt.length>0;fe++){const me=Math.min(bt.length-1,Math.floor((fe+.5)*bt.length/zt));de.push({lid:R,car:bt[me]})}return de}const _t=Math.max(2,Math.floor(bt.length/(o?7:14)));return bt.filter((zt,de)=>de%_t===0).map(zt=>({lid:R,car:zt}))});let In=!0,Tn=0;for(;In;){In=!1;for(const R of Ae)Tn<R.length&&(ge.push(R[Tn]),In=!0);Tn++}let Mn=0;function ei(R){R.laneBias=(Math.random()*2-1)*.82,R.driftAmp=.18+Math.random()*.24,R.driftFreq=.045+Math.random()*.065,R.driftPhase=Math.random()*Math.PI*2}const di=o?3:6,dn=o?1:2;let Xe=0,ai=0,Pi=0,Di=0;for(let R=0;R<et;R++){const it=R%12,bt=R<B&&(it===3||it===11)||R>=B+rt+yt&&(it===3||it===7||it===11),_t=!bt&&(it===2||it===5||it===9),zt=bt?"snb":_t?"aero":"std",de=bt?.45+Math.random()*.48:_t?.05+Math.random()*.14:.1+Math.random()*.88,fe=st[R%st.length],me=nt[R%nt.length];let Me=0,Fe=0;zt==="snb"?(Me=Jt++,Fe=qt++,Bt.snb[Me]=R,Z[Fe]=R,Q.setColorAt(Me,fe),Pt[Me*3]=me.r,Pt[Me*3+1]=me.g,Pt[Me*3+2]=me.b,Tt.setColorAt(Fe,at[R%at.length])):(Fe=xe++,F[Fe]=R,ut.setColorAt(Fe,_t?new xt("#d4242b"):new xt("#1a2029")),zt==="aero"?(Me=ee++,Bt.aero[Me]=R,Dt.setColorAt(Me,fe),Mt[Me*3]=me.r,Mt[Me*3+1]=me.g,Mt[Me*3+2]=me.b):(Me=Ft++,Bt.std[Me]=R,Ct.setColorAt(Me,fe),ft[Me*3]=me.r,ft[Me*3+1]=me.g,ft[Me*3+2]=me.b));let At,ce,Rt,g,ae,he;if(_t)At=1.65+Math.random()*.42,ce=.05+Math.random()*.25,Rt=.85+Math.random()*.3,g=.55+Math.random()*.35,ae=.68+Math.random()*.2,he=.03+Math.random()*.04;else if(bt)At=.92+(1-de)*.44+Math.random()*.14,ce=.25+Math.random()*.75,Rt=.58+Math.random()*.36,g=.48+Math.random()*.34,ae=1.1+Math.random()*.16,he=.12+Math.random()*.14;else{const Se=Math.random();Se<.35?(At=.85+Math.random()*.5,ce=1.4+Math.random()*1.5,Rt=1.05+Math.random()*.35,g=.9+Math.random()*.45,ae=1.16+Math.random()*.12,he=.22+Math.random()*.14):Se<.7?(At=.88+Math.random()*.52,ce=.05+Math.random()*.35,Rt=.46+Math.random()*.26,g=.68+Math.random()*.38,ae=1.12+Math.random()*.12,he=.06+Math.random()*.08):(At=.64+Math.random()*.28,ce=2.6+Math.random()*1.4,Rt=.55+Math.random()*.3,g=.38+Math.random()*.24,ae=1.25+Math.random()*.1,he=.15+Math.random()*.12)}const Gt={id:R,role:zt,isAero:_t,isSnowboarder:bt,swivelTrait:de,modelSlot:Me,gearSlot:Fe,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:At,turnHold:ce,turnAgility:Rt,traverseFreq:g,maxTraverseRad:ae,skidFactor:he,curSpeed:At*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:bt?.55+de*.65:_t?.1+de*.45:.2+de*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:bt?.52+de*.48:_t?.5+de*.4:.62+de*.88,rollGain:bt?.26+de*.16:_t?.08:.14+de*.24,pos:new w,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,queueSnap:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new w,lastTrailWidth:bt?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new w,lastTrailRight:new w,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};ei(Gt);const an=B+rt+yt,ln=an+Math.min(ge.length,o?42:84),dt=et-(o?16:36);if(R<B){const Ht=a[0].carriers.filter(_e=>_e.side==="up"),ue=Ht[Math.floor(R*Ht.length/B)%Ht.length];Gt.state="RIDING",Gt.liftId=0,Gt.carrier=ue,Gt.slotOffset=0,ue.riders.push(Gt)}else if(R<B+rt){const Se=(Y.get(0)||[]).find(Ht=>Ht.to_mid_station)||wt(0,!1);Gt.state="SKIING",Gt.route=Se,Gt.dist=((R-B)/rt+.08)*Se.totalLen*.8}else if(R<an&&((An=a[0])!=null&&An.midStation))Gt.state="QUEUE_MID",Gt.liftId=0,Gt.queueSnap=!0,re[0].push(Gt);else if(R<ln){const Se=ge[Mn],Ht=Math.random()<.5?-E:E;Se.car.riders.length===0?(Gt.slotOffset=Ht,Se.car.riders.push(Gt),Math.floor(Math.random()*A)!==0&&R+1<ln||Mn++):(Gt.slotOffset=-Se.car.riders[0].slotOffset,Se.car.riders.push(Gt),Mn++),Gt.state="RIDING",Gt.liftId=Se.lid,Gt.carrier=Se.car}else if(R<dt){const Se=[1,2,3,4,5,6],Ht=[0,1,2,3,4,5,6];let ue=bt?Se[R%Se.length]:Ht[R%Ht.length],_e=-1;if(ue===4)if(Xe<di)_e=Xe++;else{const $e=[1,2,3,5,6],Le=[0,1,2,3,5,6];ue=bt?$e[Pi++%$e.length]:Le[Pi++%Le.length]}const hn=wt(ue,bt);Gt.state="SKIING",Gt.route=hn,Gt.dist=_e>=0?(_e+.5)/di*hn.totalLen*.9:R*.6180339887%1*hn.totalLen*.88}else{let Se=[1,2,3,4,5,6][R%6];if(Se===4)if(ai<dn)ai++;else{const Ht=[1,2,3,5,6];Se=Ht[Di++%Ht.length]}Gt.state="QUEUE",Gt.liftId=Se,Gt.queueSnap=!0,pe[Se].push(Gt)}Te.push(Gt)}for(const R of a)O(R,pe[R.id]);q.stdBodyGeo.setAttribute("aHelmetColor",new Ui(ft,3)),q.aeroBodyGeo.setAttribute("aHelmetColor",new Ui(Mt,3)),q.snbBodyGeo.setAttribute("aHelmetColor",new Ui(Pt,3));for(const R of[ut,Tt,Ct,Dt,Q])R.instanceColor&&(R.instanceColor.needsUpdate=!0);const Si=new w,Qe=new w,Ie=new w,en=new w,bn=new w,Ye=new w,Sn=new w,b=new w,z={leftW:.5,rightW:.5,segIdx:0},K={leftW:.5,rightW:.5,segIdx:0},$={segIdx:0,dist:0,t:0},W={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function St(R,it,bt,_t,zt=z,de=null,fe=-1){const me=R.cumLens,Me=me.length-1,Fe=Math.max(0,Math.min(R.totalLen,it));let At=0,ce=Me;if(fe>=0&&fe<Me&&Fe>=me[fe]){const ae=Math.min(Me-1,fe+3);let he=!1;for(let Gt=fe;Gt<=ae;Gt++)if(Fe<=me[Gt+1]||Gt===Me-1){At=Gt,ce=Gt+1,he=!0;break}if(!he)for(;At+1<ce;){const Gt=At+ce>>1;me[Gt]<=Fe?At=Gt:ce=Gt}}else for(;At+1<ce;){const ae=At+ce>>1;me[ae]<=Fe?At=ae:ce=ae}const Rt=Math.max(me[ce]-me[At],1e-5),g=(Fe-me[At])/Rt;if(bt.lerpVectors(R.pts[At],R.pts[ce],g),_t.subVectors(R.pts[ce],R.pts[At]).normalize(),zt.leftW=R.leftWidths[At]*(1-g)+R.leftWidths[ce]*g,zt.rightW=R.rightWidths[At]*(1-g)+R.rightWidths[ce]*g,zt.segIdx=At,de&&R.rightX){const ae=R.rightX[At]*(1-g)+R.rightX[ce]*g,he=R.rightZ[At]*(1-g)+R.rightZ[ce]*g,Gt=Math.hypot(ae,he)||1;de.set(ae/Gt,0,he/Gt)}return .5*(zt.leftW+zt.rightW)}function Vt(R,it,bt,_t,zt=$){const de=R.pts,fe=R.cumLens,me=de.length-2,Me=Math.max(0,Math.min(me,_t)),Fe=Math.min(me,Me+2);let At=Me,ce=1/0,Rt=0;for(let ae=Me;ae<=Fe;ae++){const he=de[ae].x,Gt=de[ae].z,an=de[ae+1].x-he,ln=de[ae+1].z-Gt,dt=an*an+ln*ln,Se=dt>1e-8?Math.max(0,Math.min(1,((it-he)*an+(bt-Gt)*ln)/dt)):0,Ht=he+an*Se-it,ue=Gt+ln*Se-bt,_e=Ht*Ht+ue*ue;_e<=ce&&(ce=_e,At=ae,Rt=Se)}const g=fe[At+1]-fe[At];return zt.segIdx=At,zt.t=Rt,zt.dist=fe[At]+Rt*g,zt}function Zt(R,it,bt,_t,zt,de=W){const fe=Math.min(1,Math.min(bt/3.2,(it.totalLen-bt)/3.2)),me=Ai(.08,.35,_t),Me=.5*(zt.rightW-zt.leftW),Fe=$t.clamp(R.laneBias+R.driftAmp*Math.sin(bt*R.driftFreq+R.driftPhase),-.82,.82),At=(Me+Fe*_t*.68)*me*fe,ce=Math.max(0,zt.leftW-.16)*fe*me,Rt=Math.max(0,zt.rightW-.16)*fe*me;return de.lat=$t.clamp(At,-ce,Rt),de.maxLeft=ce,de.maxRight=Rt,de.edgeFade=fe,de.narrowScale=me,de}function jt(R,it,bt,_t,zt,de,fe){const me=R+bt*zt,Me=it+_t*zt;for(let Fe=0;Fe<X.length;Fe++){const At=X[Fe];if(me<At.minX||me>At.maxX||Me<At.minZ||Me>At.maxZ)continue;const ce=me-At.ax,Rt=Me-At.az,g=ce*At.ux+Rt*At.uz;if(g<2.5||g>At.len-2.5)continue;const ae=-At.uz,he=At.ux,Gt=ae*bt+he*_t;if(Math.abs(Gt)<=.25)continue;const an=ce*ae+Rt*he,ln=Math.abs(an);if(ln>=1.15)continue;const dt=(1.15-ln)*.95;let Se;if(ln>=.15)Se=an>=0?1:-1;else{const ue=Gt>=0?fe-zt:zt+de,_e=Gt>=0?zt+de:fe-zt;Se=ue>=_e?1:-1}const Ht=Se*(Gt>=0?1:-1)*dt;return $t.clamp(zt+Ht,-de,fe)}return zt}const te=new w,le=new w,Xt=new w,Ce=new w,ye=new w,Oe=new w,Re=new w,ne=new w,ve=new w,je=new Zn,Ue=new Fi(0,0,0,"YXZ"),mn=new w(1,1,1),rn=new Ve,ke={y:0,pitch:0,terrainRoll:0};function zn(R,it,bt,_t=ke){const zt=Math.sin(bt),de=Math.cos(bt),fe=de,me=-zt,Me=e(R,it),Fe=e(R+zt*.16,it+de*.16),At=e(R-zt*.16,it-de*.16),ce=e(R+fe*.048,it+me*.048),Rt=e(R-fe*.048,it-me*.048);return _t.pitch=Math.atan2(At-Fe,.32),_t.terrainRoll=Math.atan2(ce-Rt,.096),_t.y=Math.max(Me,.5*(Fe+At),.5*(Rt+ce))+.016,_t}for(const R of a){if(R.midCableU=-1,R.midApproachRoute=(Y.get(R.id)||[]).find(me=>me.to_mid_station)||null,!((Hi=R.midStation)!=null&&Hi.board_pos))continue;const[it,,bt]=R.midStation.board_pos,_t=R.upCable.samples,zt=R.upCable.cumLens;let de=1/0,fe=0;for(let me=0;me<_t.length;me++){const Me=_t[me].x-it,Fe=_t[me].z-bt,At=Me*Me+Fe*Fe;At<de&&(de=At,fe=me)}R.midCableU=zt[fe]/Math.max(R.upCable.totalLen,1e-4)}function Ke(R,it,bt){if(it===0||!R.midApproachRoute){const de=Math.max(.02,R.midCableU-4e-4);c(R.upCable,de,Xt,Ce);const fe=Math.hypot(Ce.x,Ce.z)||1,me=Ce.x/fe,Me=Ce.z/fe;return bt.set(Xt.x,e(Xt.x,Xt.z),Xt.z),Math.atan2(me,Me)}const _t=R.midApproachRoute,zt=Math.max(.5,_t.totalLen-.35-(it-1)*.32);return St(_t,zt,Si,Qe),bt.set(Si.x,e(Si.x,Si.z),Si.z),Math.atan2(Qe.x,Qe.z)}function kn(R,it,bt){const _t=R.upCable.samples[0];return ye.subVectors(R.upCable.samples[1],_t).normalize(),Oe.set(-ye.z,0,ye.x).normalize(),bt.copy(_t).addScaledVector(ye,R.boardOffsetU).addScaledVector(Oe,it),Math.atan2(ye.x,ye.z)}function Un(R,it,bt,_t,zt=null){if(!s)return;if(!R.hasLastTrail){R.lastTrailPos.copy(R.pos),R.lastTrailWidth=it,R.lastTrailSlip=0,R.lastTrailAlpha=0,R.lastTrailBirth=_t,R.hasLastTrail=!0,R.hasLastTrailEdge=!1;return}const de=R.pos.x-R.lastTrailPos.x,fe=R.pos.z-R.lastTrailPos.z,me=de*de+fe*fe;if(me>=.045){if(me>3.5*3.5){R.lastTrailPos.copy(R.pos),R.lastTrailWidth=it,R.lastTrailSlip=0,R.lastTrailAlpha=0,R.lastTrailBirth=_t,R.hasLastTrailEdge=!1;return}const Me=Math.atan2(de,fe),Fe=Math.min(Math.abs(Zi(R.yaw-Me)),Math.PI*.5),At=Math.sin(Fe),ce=Math.cos(Fe),Rt=Math.abs(R.roll),g=R.isSnowboarder?.38:.36,ae=Math.max(it,Math.min(R.isSnowboarder?.4:.38,it*ce+g*At+Rt*.05)),he=Math.min(1,At*1.35+Rt*.25),Gt=s.addTrailSegment(R.lastTrailPos.x,R.lastTrailPos.y,R.lastTrailPos.z,R.pos.x,R.pos.y,R.pos.z,R.lastTrailWidth,ae,R.lastTrailAlpha,bt,R.lastTrailBirth,_t,R.isSnowboarder,R.lastTrailSlip,he,R.hasLastTrailEdge?R.lastTrailLeft:null,R.hasLastTrailEdge?R.lastTrailRight:null,R.lastTrailLeft,R.lastTrailRight,zt);R.lastTrailPos.copy(R.pos),R.lastTrailWidth=ae,R.lastTrailSlip=he,R.lastTrailAlpha=bt,R.lastTrailBirth=_t,R.hasLastTrailEdge=!!Gt}}const fn=r?r.maxDist:0,Be=fn*fn;function yn(R,it,bt,_t,zt,de,fe=0,me=.25){if(!r||!_t)return;const Me=R.pos.x-_t.x,Fe=R.pos.y-_t.y,At=R.pos.z-_t.z;if(Me*Me+Fe*Fe+At*At>Be)return;const ce=fe>0?Ai(.55,1.3,zt):Ai(.92,1.78,zt),Rt=fe>0?1:Ai(.07,.22,me),g=Math.pow(ce,1.35)*(.12+.88*Rt),ae=de+Math.abs(R.roll)*.65,he=fe>0?Math.max(.75,Ai(.15,.65,ae)):Math.pow(Ai(.24,.78,ae),1.45),Gt=g*(.04+1.25*he+fe*.75);if(Gt<.1)return;R.sprayAccum+=it*(26+84*Gt),R.sprayAccum>10&&(R.sprayAccum=10);const an=Math.floor(R.sprayAccum);if(an<=0)return;R.sprayAccum-=an;const ln=Math.sin(R.yaw),dt=Math.cos(R.yaw),Se=dt,Ht=-ln,ue=Math.cos(R.skiPitch),_e=Math.sin(R.skiPitch),hn=-ue*ln,$e=_e,Le=-ue*dt,Ne=R.isSnowboarder?.178:.155,gn=Math.min(1.6,zt/1.35);for(let En=0;En<an;En++){const H=(En+.5)/an,ht=zt*it*H,Ot=bt-it*H,ot=Ne+Math.random()*.018+ht,Et=R.isSnowboarder?(Math.random()-.5)*.075:((En&1)===0?-.034:.034)+(Math.random()-.5)*.018,se=R.pos.x+hn*ot+Se*Et,Ge=R.pos.z+Le*ot+Ht*Et,Je=e(se,Ge)+.008,Fn=(.14+Math.random()*.14+.18*Gt)*gn,Pn=(Math.random()-.5)*.03,_n=hn*Fn+Se*Pn,ze=$e*Fn,qe=Le*Fn+Ht*Pn,jn=.03+.024*Math.min(1.2,Gt),Nn=.26+.28*Math.min(1.2,Gt),On=Math.min(.64,.28+.34*Gt);r.emit(se,Je,Ge,_n,ze,qe,jn,Nn,On,Ot)}}let sn="winter";function yi(R=null,it=-1){if(!It)return;let bt=!1;for(let _t=0;_t<M.length;_t++){const zt=M[_t],de=(zt.baseU+It.phase)%1;de<zt.prevU&&(zt.side=zt.side==="up"?"down":"up"),zt.prevU=de;const fe=zt.side==="up"?It.upCable:It.downCable;if(c(fe,de,te,le),zt.pos.set(te.x,te.y-.688,te.z),!(zt.id===it||!R||R.isInForestView(te,2.5))){zt.wasVisible&&(Nt.setMatrixAt(zt.slot,Jn),zt.wasVisible=!1,bt=!0),R&&R.stats.skiersCulled++;continue}zt.wasVisible=!0,R&&R.stats.skiersVisible++,zt.yaw=Math.atan2(le.x,le.z),Ue.set(0,zt.yaw,0,"YXZ"),je.setFromEuler(Ue),rn.compose(zt.pos,je,mn),Nt.setMatrixAt(zt.slot,rn),bt=!0}bt&&(Nt.instanceMatrix.needsUpdate=!0)}function ns(R){sn=R==="summer"?"summer":"winter";const it=sn==="summer";if(ut.visible=!it,Tt.visible=!it,Ct.visible=!it,Dt.visible=!it,Q.visible=!it,Nt.visible=it,it&&It)for(let bt=0;bt<M.length;bt++)M[bt].wasVisible=!1,M[bt].prevU=(M[bt].baseU+It.phase)%1;else for(let bt=0;bt<Te.length;bt++)Te[bt].wasVisible=!1}function is(R,it=0,bt=null,_t=null,zt=-1){var ce;if(sn==="summer"){yi(_t,zt);return}let de=!1,fe=!1,me=!1,Me=!1,Fe=!1;const At=Rt=>{Rt.isSnowboarder?(Tt.setMatrixAt(Rt.gearSlot,Jn),fe=!0):(ut.setMatrixAt(Rt.gearSlot,Jn),de=!0),Rt.role==="snb"?(Q.setMatrixAt(Rt.modelSlot,Jn),Fe=!0):Rt.role==="aero"?(Dt.setMatrixAt(Rt.modelSlot,Jn),Me=!0):(Ct.setMatrixAt(Rt.modelSlot,Jn),me=!0)};for(const Rt of a)for(const g of Rt.carriers)g.isOccupied=!1;for(const Rt of a){if(!Rt.active)continue;const g=pe[Rt.id],ae=re[Rt.id],he=Rt.midCableU;if(!(g.length===0&&ae.length===0))for(const Gt of Rt.carriers){if(Gt.side!=="up"||Gt.riders.length>0)continue;const an=l(Rt,Gt,te,le),ln=Math.min(.028,(Rt.isChair?.85:.28)/Math.max(1,Rt.upCable.totalLen));if(g.length>0&&(Rt.isChair?an<.045:an>=Rt.boardU&&an<=Rt.boardU+ln)){if(Rt.isChair){const dt=g.shift();dt.state="RIDING",dt.liftId=Rt.id,dt.carrier=Gt,dt.slotOffset=0,dt.posInitialized=!1,dt.hasLastTrail=!1,dt.queueSnap=!1,Gt.riders.push(dt)}else if(O(Rt,g),Rt.tbarBatch.riders.length>0){const dt=Rt.tbarBatch.riders[0];kn(Rt,Rt.tbarBatch.slots[0],Re);const Se=Math.hypot(dt.pos.x-Re.x,dt.pos.z-Re.z);if(dt.queueSnap||Se<.4){let Ht=1;if(Rt.tbarBatch.riders.length===2&&g.length>=2){const ue=Rt.tbarBatch.riders[1];kn(Rt,Rt.tbarBatch.slots[1],Re);const _e=Math.hypot(ue.pos.x-Re.x,ue.pos.z-Re.z);(ue.queueSnap||_e<.6)&&(Ht=2)}for(let ue=0;ue<Ht&&g.length>0;ue++){const _e=g.shift();_e.state="RIDING",_e.liftId=Rt.id,_e.carrier=Gt,_e.slotOffset=Rt.tbarBatch.slots[ue],_e.posInitialized=!1,_e.hasLastTrail=!1,_e.queueSnap=!1,Gt.riders.push(_e)}Rt.tbarBatch.riders.length=0,Rt.tbarBatch.slots.length=0,Rt.tbarBatch.soloLocked=!1,O(Rt,g)}}}else if(ae.length>0&&he>0&&an>=he-6e-4&&an<=he+.0011){const dt=ae[0];Ke(Rt,0,Re);const Se=Math.hypot(dt.pos.x-Re.x,dt.pos.z-Re.z);if(dt.queueSnap||Se<.25){const Ht=ae.shift();Ht.state="RIDING",Ht.liftId=Rt.id,Ht.carrier=Gt,Ht.slotOffset=0,Ht.posInitialized=!1,Ht.hasLastTrail=!1,Ht.queueSnap=!1,Gt.riders.push(Ht)}}if(g.length===0&&ae.length===0)break}}for(let Rt=0;Rt<Te.length;Rt++){const g=Te[Rt],ae=g.id===zt;let he=!0,Gt=0,an=g.yaw,ln=0;if(g.state==="QUEUE"){const dt=a[g.liftId],Se=pe[g.liftId];O(dt,Se);const Ht=Math.max(0,Se.indexOf(g)),ue=dt.upCable.samples[0];ye.subVectors(dt.upCable.samples[1],ue).normalize(),Oe.set(-ye.z,0,ye.x).normalize();let _e=Math.atan2(ye.x,ye.z);if(dt.isChair)Re.copy(ue).addScaledVector(ye,-.35-Ht*.22).addScaledVector(Oe,Ht%2===0?-.07:.07);else{const Ne=dt.tbarBatch.riders.indexOf(g);if(Ne>=0)Re.copy(ue).addScaledVector(ye,dt.boardOffsetU).addScaledVector(Oe,dt.tbarBatch.slots[Ne]);else{const gn=Math.max(0,Ht-dt.tbarBatch.riders.length),En=dt.id===5,H=En?-1:1,ht=En?.68:.52,Ot=Math.floor(gn/2),ot=gn%2,Et=H*(ht+Ot*.24),se=dt.boardOffsetU+(ot===0?.09:-.09)-Ot*.025;Re.copy(ue).addScaledVector(ye,se).addScaledVector(Oe,Et),_e=Math.atan2(ye.x*.88-H*Oe.x*.48,ye.z*.88-H*Oe.z*.48)}}const hn=Re.x-g.pos.x,$e=Re.z-g.pos.z,Le=Math.hypot(hn,$e);if(g.queueSnap||Le<.012)g.pos.copy(Re),g.yaw=_e,g.queueSnap=!1;else if(dt.isChair){const Ne=Math.min(1,R*6);g.pos.lerp(Re,Ne),g.yaw=Uo(g.yaw,_e,Ne)}else{const Ne=Math.min(Le,R*1.15);g.pos.x+=hn/Le*Ne,g.pos.z+=$e/Le*Ne,g.yaw=Uo(g.yaw,_e,Math.min(1,R*7.5))}if(g.bodyYaw=g.yaw,g.roll=0,g.hasLastTrail=!1,he=ae||!_t||_t.isInVisualView(g.pos,1.2),he){zn(g.pos.x,g.pos.z,g.yaw),g.pos.y=ke.y,g.skiPitch=ke.pitch,g.terrainRoll=ke.terrainRoll;const Ne=dt.midStation;if(Ne!=null&&Ne.platform_pos){const[gn,,En]=Ne.platform_pos,H=Ne.platform_width_u||1,ht=Ne.platform_depth_u||.72,Ot=Ne.platform_yaw??.29,ot=g.pos.x-gn,Et=g.pos.z-En,se=Math.cos(Ot),Ge=Math.sin(Ot),Je=ot*se-Et*Ge,Fn=ot*Ge+Et*se;if(Math.abs(Je)<=H*.5+.04&&Math.abs(Fn)<=ht*.5+.04){const Pn=e(gn,En)+.14;Pn+.012>g.pos.y&&(g.pos.y=Pn+.012,g.skiPitch=0,g.terrainRoll=0)}}}}else if(g.state==="QUEUE_MID"){const dt=a[g.liftId],Se=Math.max(0,re[g.liftId].indexOf(g)),Ht=Ke(dt,Se,Re);if(g.queueSnap||g.pos.distanceToSquared(Re)<1e-4)g.pos.copy(Re),g.yaw=Ht,g.queueSnap=!1;else{const ue=Math.min(1,R*4.5);g.pos.lerp(Re,ue),g.yaw=Uo(g.yaw,Ht,ue)}if(g.bodyYaw=g.yaw,g.roll=0,g.hasLastTrail=!1,he=ae||!_t||_t.isInVisualView(g.pos,1.2),he){zn(g.pos.x,g.pos.z,g.yaw),g.pos.y=ke.y,g.skiPitch=ke.pitch,g.terrainRoll=ke.terrainRoll;const ue=dt.midStation;if(ue!=null&&ue.platform_pos){const[_e,,hn]=ue.platform_pos,$e=ue.platform_width_u||1,Le=ue.platform_depth_u||.72,Ne=ue.platform_yaw??.29,gn=g.pos.x-_e,En=g.pos.z-hn,H=Math.cos(Ne),ht=Math.sin(Ne),Ot=gn*H-En*ht,ot=gn*ht+En*H;if(Math.abs(Ot)<=$e*.5+.04&&Math.abs(ot)<=Le*.5+.04){const Et=e(_e,hn)+.14;Et+.012>g.pos.y&&(g.pos.y=Et+.012,g.skiPitch=0,g.terrainRoll=0)}}}}else if(g.state==="RIDING"){const dt=a[g.liftId],Se=g.carrier,Ht=l(dt,Se,te,le);if(Ht>dt.disembarkU)Se.riders=Se.riders.filter(ue=>ue!==g),g.carrier=null,g.state="SKIING",g.route=wt(dt.id,g.isSnowboarder),g.dist=0,g.segIdx=0,g.slalomPhase=Math.random()*Math.PI*2,g.carvePhase=Math.random()*Math.PI*2,g.carveEffort=0,g.curSpeed=dt.isChair?g.desiredSpeed*.25:g.desiredSpeed*.55,g.pauseCooldown=10+Math.random()*20,g.hasLastTrail=!1,g.hasLastGrade=!1,ei(g),dt.isChair?(g.posInitialized=!1,g.accelStart=.15,g.accelDuration=2,g.accelTimer=2,g.resumeBlend=0):(g.moveYaw=g.yaw,g.posInitialized=!0,g.accelStart=.45,g.accelDuration=1.4,g.accelTimer=1,g.resumeBlend=.9),he=ae||!_t||_t.isInVisualView(g.pos,1.2);else if(he=ae||!_t||(dt.isChair?_t.isInForestView(te,2.5):_t.isInVisualView(te,1.8)),!he)g.pos.copy(te),g.hasLastTrail=!1;else if(dt.isChair){ln=1;const ue=Math.atan2(le.x,le.z),_e=Math.sin(ue),hn=Math.cos(ue);g.yaw=ue,g.bodyYaw=ue,an=g.isSnowboarder?ue+Math.PI*.47:ue,g.skiPitch=g.isSnowboarder?.05:.18,g.terrainRoll=g.isSnowboarder?.22:0,g.roll=0,g.pos.set(te.x+_e*.072,te.y-.635,te.z+hn*.072),ve.set(te.x,te.y-.688,te.z),g.hasLastTrail=!1}else{const ue=Ai(dt.boardU,dt.boardU+.035,Ht)*(1-Ai(dt.disembarkU-.015,dt.disembarkU,Ht)),_e=u*ue/dt.upCable.totalLen,hn=Math.max(0,Ht-_e);c(dt.upCable,hn,Xt,Ce);const $e=Math.hypot(Ce.x,Ce.z)||1,Le=Ce.x/$e,Ne=Ce.z/$e,gn=-Ne,En=Le,H=Xt.x+gn*g.slotOffset,ht=Xt.z+En*g.slotOffset;if(g.yaw=Math.atan2(Le,Ne),g.bodyYaw=g.yaw,zn(H,ht,g.yaw),g.pos.set(H,ke.y,ht),g.skiPitch=ke.pitch,g.terrainRoll=ke.terrainRoll,g.roll=0,!Se.isOccupied){const Ot=Xt.x-Le*.055,ot=Xt.z-Ne*.055,Et=e(Ot,ot);Se.barPos.set(Ot,Et+.19,ot),Se.barYaw=g.yaw,Se.isOccupied=!0}}}else if(g.state==="BRAKING"){const dt=g.route,Se=.7;g.stateTimer-=R;const Ht=Math.max(0,Math.min(1,1-g.stateTimer/Se)),ue=Ai(0,1,Ht),_e=Math.max(.55,g.curSpeed)*.48*(1-ue);g.pos.x+=Math.sin(g.moveYaw)*_e*R,g.pos.z+=Math.cos(g.moveYaw)*_e*R,Vt(dt,g.pos.x,g.pos.z,g.segIdx,$),g.segIdx=$.segIdx,g.dist=Math.min(dt.totalLen-.5,Math.max(g.dist,$.dist));const hn=g.pos.x,$e=g.pos.z;he=ae||!_t||_t.isInVisualView(g.pos,1.2);const Le=he||!_t||_t.isInTrailView(g.pos,1.5);if(he||Le){g.yaw=Uo(g.brakeStartYaw,g.brakeTargetYaw,ue),g.bodyYaw=g.yaw;const Ne=Math.sign(Zi(g.brakeTargetYaw-g.brakeStartYaw))||1;if(g.roll=-Ne*.34*Math.sin(Ht*Math.PI),he){zn(hn,$e,g.yaw),g.pos.y=ke.y,g.skiPitch=ke.pitch,g.terrainRoll=ke.terrainRoll,Un(g,g.isSnowboarder?.18:.14,.78,it,g.moveYaw),n(hn,$e,ne);const gn=Math.hypot(ne.x,ne.z);let En=.85;if(gn>.04){const H=ne.x/gn,ht=ne.z/gn;En=Math.abs(Math.sin(g.yaw)*ht-Math.cos(g.yaw)*H)}yn(g,R,it,bt,Math.max(.55,g.curSpeed)*Math.max(.25,1-ue),En,.55)}else g.pos.y=e(hn,$e)+.016,Un(g,g.isSnowboarder?.18:.14,.78,it,g.moveYaw),_t&&_t.stats.skiersTrailOnly++}else g.hasLastTrail=!1;g.stateTimer<=0&&(g.state="RESTING",g.stateTimer=3+Math.random()*2.5,g.yaw=g.brakeTargetYaw,g.bodyYaw=g.yaw,g.roll=0)}else if(g.state==="RESTING")g.stateTimer-=R,he=ae||!_t||_t.isInVisualView(g.pos,1.2),he&&(zn(g.pos.x,g.pos.z,g.yaw),g.pos.y=ke.y,g.skiPitch=ke.pitch,g.terrainRoll=ke.terrainRoll,g.roll=0,g.bodyYaw=g.yaw+Math.sin(it*1.15+g.slalomPhase)*.18,g.isSnowboarder&&(Gt=-.045)),g.stateTimer<=0&&(g.state="SKIING",g.posInitialized=!0,g.moveYaw=g.preBrakeMoveYaw,g.resumeBlend=.9,g.accelStart=.12,g.accelDuration=2.6,g.accelTimer=2.6,g.pauseCooldown=28+Math.random()*26,g.hasLastTrail=!1,g.hasLastGrade=!1,g.curSpeed=g.desiredSpeed*.22,g.carveEffort=0);else{const dt=g.route;if(!g.posInitialized){const nn=St(dt,g.dist,Ie,en,K,bn),Ei=Zt(g,dt,g.dist,nn,K,W).lat;g.curLat=Ei,g.pos.set(Ie.x+bn.x*Ei,Ie.y,Ie.z+bn.z*Ei),g.moveYaw=Math.atan2(en.x,en.z),g.yaw=g.moveYaw,g.bodyYaw=g.moveYaw,g.segIdx=K.segIdx,g.curSpeed=g.desiredSpeed*.85,g.carveEffort=0,g.hasLastGrade=!1,g.posInitialized=!0}const Se=dt.pts.length-2;for(;g.segIdx<Se&&g.dist>=dt.cumLens[g.segIdx+1];)g.segIdx++;const Ht=Math.max(0,Math.min(Se,g.segIdx)),ue=Math.max(dt.cumLens[Ht+1]-dt.cumLens[Ht],1e-5),_e=Math.max(0,Math.min(1,(g.dist-dt.cumLens[Ht])/ue)),hn=dt.leftWidths[Ht]+(dt.leftWidths[Ht+1]-dt.leftWidths[Ht])*_e,$e=dt.rightWidths[Ht]+(dt.rightWidths[Ht+1]-dt.rightWidths[Ht])*_e,Le=.5*(hn+$e),Ne=dt.pts[Ht].x+(dt.pts[Ht+1].x-dt.pts[Ht].x)*_e,gn=dt.pts[Ht].y+(dt.pts[Ht+1].y-dt.pts[Ht].y)*_e,En=dt.pts[Ht].z+(dt.pts[Ht+1].z-dt.pts[Ht].z)*_e,H=dt.rightX[Ht]+(dt.rightX[Ht+1]-dt.rightX[Ht])*_e,ht=dt.rightZ[Ht]+(dt.rightZ[Ht+1]-dt.rightZ[Ht])*_e,Ot=(g.pos.x-Ne)*H+(g.pos.z-En)*ht,ot=Math.min(1,g.dist/3.2),Et=Math.min(1,(dt.totalLen-g.dist)/5.5),se=Ai(.26,.72,Le)*ot*Et,Ge=Le<.28||dt.totalLen-g.dist<4.5?.85:Math.min(3.1,1.45+Le*.38+g.turnHold*.18),Je=Math.min(dt.totalLen,g.dist+Ge),Fn=St(dt,Je,Ye,Sn,z,b,g.segIdx),Pn=Math.min(hn,z.leftW),_n=Math.min($e,z.rightW),ze=Zt(g,dt,Je,Fn,z,W);let qe=ze.lat;g.avoidLiftTrack&&Je>2.8&&dt.totalLen-Je>2.8&&Le>.35&&(qe=jt(Ye.x,Ye.z,b.x,b.z,qe,ze.maxLeft,ze.maxRight)),g.curLat=qe;const jn=Ye.x+b.x*qe,Nn=Ye.z+b.z*qe,On=Math.atan2(jn-g.pos.x,Nn-g.pos.z),Kn=Math.max(0,-Sn.y),pi=.45+Kn*4.8,Vn=Math.max(0,(pi-g.desiredSpeed)/Math.max(.45,g.desiredSpeed)),Wn=Math.max(0,(g.curSpeed-g.desiredSpeed*.88)/Math.max(.4,g.desiredSpeed)),Xn=g.isAero?.55:1,mi=$t.clamp((.12*g.swivelTrait+Vn*.78+Wn*1.15)*Xn,0,1)*se;g.carveEffort+=(mi-g.carveEffort)*Math.min(1,R*3.2);const rs=Le<.8?1.35:1,tn=g.turnHold>1.5&&g.curSpeed<g.desiredSpeed*.56?1.65:1,Dn=(.7+g.traverseFreq*1.15)*(.72+.55*g.carveEffort)*rs*tn;g.carvePhase+=R*Dn;let Yn=Math.sin(g.carvePhase);const as=-Math.max(0,Pn-.24),wi=Math.max(0,_n-.24),Cn=.58+Math.max(0,1.2-g.turnAgility)*.45,bi=$t.clamp((wi-Ot)/Cn,0,1),li=$t.clamp((Ot-as)/Cn,0,1);Yn>.08&&bi<.35?(g.carvePhase+=R*(4.6+3.2*(1-bi)),Yn=Math.sin(g.carvePhase)):Yn<-.08&&li<.35&&(g.carvePhase+=R*(4.6+3.2*(1-li)),Yn=Math.sin(g.carvePhase));const _s=Yn*(1+g.turnHold)/(1+g.turnHold*Math.abs(Yn)),Wi=_s>=0?bi:li,co=-_s*(g.maxTraverseRad*g.carveEffort)*Wi,ls=Math.atan2(Sn.x,Sn.z),Ys=Zi(On-ls),Ps=Math.min(1.36,g.maxTraverseRad+.04),gi=$t.clamp(Ys+co,Math.min(-Ps,Ys),Math.max(Ps,Ys)),Sr=Zi(ls+gi),cs=Zi(Sr-g.moveYaw),wa=Math.abs(cs),Mc=Le<.3||g.dist<2.2||dt.totalLen-g.dist<4.5||bi<.15||li<.15,Sc=2.9*g.turnAgility,yc=Mc?Math.max(Sc,4.2):Sc,wc=wa>.8?Math.max(yc,5.6):yc,ld=Mc?7.5:2.2+4.8*g.turnAgility,ba=$t.clamp(cs*Math.min(1,R*ld),-wc*R,wc*R);g.moveYaw=Zi(g.moveYaw+ba);const bc=Math.abs(ba)/Math.max(R,1e-4),Ea=Math.sin(g.moveYaw),Ta=Math.cos(g.moveYaw);g.pos.y=gn,he=ae||!_t||_t.isInVisualView(g.pos,1.2);const cd=he||!_t||_t.isInTrailView(g.pos,1.5),hd=Math.hypot(Sn.x,Sn.z)||1,Ec=$t.clamp((Ea*Sn.x+Ta*Sn.z)/hd,-1,1),yr=g.hasLastGrade?g.lastGrade:Sn.y,ud=g.hasLastGrade?yr<0?-yr:0:Sn.y<0?-Sn.y*Math.max(0,Ec):0,Aa=yr>0?yr:0,dd=4.4*ud,fd=6.5*Aa,Tc=1-Math.max(0,Ec),pd=((.72+g.skidFactor*1.05)*Tc+(.14+g.skidFactor*.95)*Math.min(2.6,bc))*g.curSpeed,md=(.34+.17*g.curSpeed)*g.curSpeed,Ac=Aa>.01?g.desiredSpeed*Math.max(.24,1-Ai(.01,.2,Aa)*.76):g.desiredSpeed*.62*(1-Tc*.45),gd=g.curSpeed<Ac?(Ac-g.curSpeed)*1.4:0;g.curSpeed=$t.clamp(g.curSpeed+(dd+gd-fd-md-pd)*R,.2,2.4);const _d=Math.max(.25,1-Ai(.58,1.48,wa)*.75),Ca=dt.to_mid_station?Math.max(dt.totalLen-4.2,dt.totalLen-(re[dt.to_lift].length>0?.35+(re[dt.to_lift].length-1)*.32:0)):dt.totalLen,vd=.5+.5*Ai(0,2.4,Ca-g.dist);let Cc=1;if(g.accelTimer>0){g.accelTimer=Math.max(0,g.accelTimer-R);const nn=1-g.accelTimer/Math.max(.01,g.accelDuration);Cc=g.accelStart+(1-g.accelStart)*Ai(0,1,nn)}const wr=g.curSpeed*_d*vd*Cc;if(g.pos.x+=Ea*wr*R,g.pos.z+=Ta*wr*R,Vt(dt,g.pos.x,g.pos.z,g.segIdx,$),g.segIdx=$.segIdx,g.dist=Math.max(g.dist+wr*R*.1,Math.min(dt.totalLen,$.dist)),Le<.28||Ot<-hn||Ot>$e){const nn=g.segIdx,Ei=$.t,hs=dt.pts[nn].x+(dt.pts[nn+1].x-dt.pts[nn].x)*Ei,vs=dt.pts[nn].z+(dt.pts[nn+1].z-dt.pts[nn].z)*Ei,qs=dt.rightX[nn]+(dt.rightX[nn+1]-dt.rightX[nn])*Ei,fo=dt.rightZ[nn]+(dt.rightZ[nn+1]-dt.rightZ[nn])*Ei,Ra=dt.leftWidths[nn]+(dt.leftWidths[nn+1]-dt.leftWidths[nn])*Ei,Er=dt.rightWidths[nn]+(dt.rightWidths[nn+1]-dt.rightWidths[nn])*Ei,nr=g.pos.x-hs,Tr=g.pos.z-vs,Ds=nr*qs+Tr*fo,po=-(Ra+.02),Nc=Er+.02;if(Ds<po||Ds>Nc){const zc=($t.clamp(Ds,po,Nc)-Ds)*Math.min(1,R*10);g.pos.x+=qs*zc,g.pos.z+=fo*zc}}const Rc=dt.pts.length-1,br=dt.pts[Rc],Pc=dt.pts[Rc-1],Dc=br.x-Pc.x,Lc=br.z-Pc.z,xd=Math.hypot(Dc,Lc)||1,Ic=g.pos.x-br.x,Uc=g.pos.z-br.z,Fc=Math.hypot(Ic,Uc),Md=(Ic*Dc+Uc*Lc)/xd>-.15,Sd=!dt.to_mid_station&&g.dist>Ca-1.6&&(Fc<.95||Fc<1.8&&Md);if(g.dist>=Ca||Sd){if(g.hasLastTrail=!1,g.hasLastGrade=!1,g.posInitialized=!1,!g.isSnowboarder&&dt.to_mid_station&&((ce=a[dt.to_lift])!=null&&ce.midStation)){g.state="QUEUE_MID",g.liftId=dt.to_lift,g.queueSnap=!1,re[dt.to_lift].push(g);continue}let nn=dt.to_lift;if(g.isSnowboarder&&nn===7)nn=[1,5,6][Rt%3];else if(g.id<B&&!g.isSnowboarder){const hs=a[0].carriers.find(vs=>vs.side==="up"&&vs.riders.length===0);if(hs){g.state="RIDING",g.liftId=0,g.carrier=hs,g.slotOffset=0,hs.riders.push(g);continue}}g.state="QUEUE",g.liftId=nn,g.queueSnap=!1,pe[nn].push(g),O(a[nn],pe[nn]);continue}const ho=g.pos.x,uo=g.pos.z;if(g.resumeBlend>0&&(g.resumeBlend=Math.max(0,g.resumeBlend-R)),he||cd){const nn=g.isAero?.22:g.isSnowboarder?.62:.42+g.swivelTrait*.32,Ei=co*(.04+g.skidFactor*.85),hs=$t.clamp(cs*nn+Ei,-.65,.65),vs=Zi(g.moveYaw+hs);g.yaw=Uo(g.yaw,vs,Math.min(1,R*10)),g.bodyYaw=g.isSnowboarder?g.yaw:Uo(g.moveYaw,g.yaw,.58);const qs=ba/Math.max(R,1e-4),fo=$t.clamp((-qs*.55-co*.65)*g.rollGain,-.5,.5);g.roll+=(fo-g.roll)*Math.min(1,R*9);const Ra=Math.abs(Zi(g.yaw-g.moveYaw)),Er=Math.min(1,Math.sin(Math.min(Ra,Math.PI*.5))*1.4+Math.abs(g.roll)*1.6);if(he){if(Le<.1){const Ds=e(ho,uo);g.pos.y=Math.max(Ds+.014,gn);const po=(dt.pts[Ht+1].y-dt.pts[Ht].y)/ue;g.skiPitch=-Math.asin($t.clamp(po,-.5,.5)),g.terrainRoll=0}else zn(ho,uo,g.yaw),g.pos.y=ke.y,g.skiPitch=ke.pitch,g.terrainRoll=ke.terrainRoll;Un(g,g.isSnowboarder?.15:.11,.34+Er*.35,it,g.moveYaw),n(ho,uo,ne),g.lastGrade=-(ne.x*Ea+ne.z*Ta)/Math.max(.2,ne.y),g.hasLastGrade=!0;const nr=Math.hypot(ne.x,ne.z);let Tr=Math.min(.65,bc*.25);if(nr>.04){const Ds=ne.x/nr,po=ne.z/nr;Tr=Math.abs(Math.sin(g.yaw)*po-Math.cos(g.yaw)*Ds)}yn(g,R,it,bt,wr,Tr,0,Kn)}else g.hasLastGrade=!1,g.pos.y=Le<.1?Math.max(e(ho,uo)+.014,gn):e(ho,uo)+.016,Un(g,g.isSnowboarder?.15:.11,.34+Er*.35,it,g.moveYaw),_t&&_t.stats.skiersTrailOnly++}else g.hasLastGrade=!1,g.hasLastTrail=!1;if(g.pauseCooldown-=R,g.pauseCooldown<=0&&g.resumeBlend<=0&&Le>.35&&g.dist>5&&g.dist<dt.totalLen-16){const nn=g.isAero?.012:.032;if(Math.random()<nn*R&&(n(ho,uo,ne),Math.hypot(ne.x,ne.z)>.08)){const hs=Math.atan2(ne.x,ne.z),vs=hs+Math.PI*.5,qs=hs-Math.PI*.5,fo=Math.abs(Zi(vs-g.yaw))<=Math.abs(Zi(qs-g.yaw));g.preBrakeMoveYaw=g.moveYaw,g.brakeStartYaw=g.yaw,g.brakeTargetYaw=fo?vs:qs,g.state="BRAKING",g.stateTimer=.7}}}if(!he){g.wasVisible&&(At(g),g.wasVisible=!1),_t&&_t.stats.skiersCulled++;continue}g.wasVisible=!0,_t&&_t.stats.skiersVisible++,Ue.set(g.skiPitch,ln?an:g.yaw,g.terrainRoll+g.roll*.25,"YXZ"),je.setFromEuler(Ue),rn.compose(g.pos,je,mn),g.isSnowboarder?(Tt.setMatrixAt(g.gearSlot,rn),fe=!0):(ut.setMatrixAt(g.gearSlot,rn),de=!0),Ue.set(0,g.bodyYaw,g.roll*.65,"YXZ"),je.setFromEuler(Ue),ln?rn.compose(ve,je,mn):(Re.set(g.pos.x,g.pos.y+Gt,g.pos.z),rn.compose(Re,je,mn)),g.role==="snb"?(Q.setMatrixAt(g.modelSlot,rn),kt[g.modelSlot]=ln,Fe=!0):g.role==="aero"?(Dt.setMatrixAt(g.modelSlot,rn),ct[g.modelSlot]=ln,Me=!0):(Ct.setMatrixAt(g.modelSlot,rn),Kt[g.modelSlot]=ln,me=!0)}de&&(ut.instanceMatrix.needsUpdate=!0),fe&&(Tt.instanceMatrix.needsUpdate=!0),me&&(Ct.instanceMatrix.needsUpdate=!0,Qt.needsUpdate=!0),Me&&(Dt.instanceMatrix.needsUpdate=!0,oe.needsUpdate=!0),Fe&&(Q.instanceMatrix.needsUpdate=!0,Yt.needsUpdate=!0)}const Rn=new es(new w(0,35,0),320);for(const R of[ut,Tt,Ct,Dt,Q,Nt])R.boundingSphere=Rn;const ss=[Ct,Dt,Q,ut,Tt,Nt];function Gi(R,it){return it==null||it<0?-1:R===Nt?sn==="summer"&&it<M.length?it:-1:sn==="summer"?-1:R===Ct?Bt.std[it]??-1:R===Dt?Bt.aero[it]??-1:R===Q?Bt.snb[it]??-1:R===ut?F[it]??-1:R===Tt?Z[it]??-1:-1}function gs(){return sn==="summer"?M:Te}function os(R){var bt,_t,zt;if(sn==="summer")return M[R]?`Riding ${((bt=a[0])==null?void 0:bt.name)||"Lift"}`:"";const it=Te[R];return it?it.state==="RIDING"?`Riding ${((_t=a[it.liftId])==null?void 0:_t.name)||"Lift"}`:it.state==="QUEUE_MID"?"Waiting at 12-та станція":it.state==="QUEUE"?`Queuing at ${((zt=a[it.liftId])==null?void 0:zt.name)||"Lift"}`:it.state==="BRAKING"?"Braking":it.state==="RESTING"?"Resting":it.isSnowboarder?"Snowboarding":"Skiing":""}return{group:k,updateSkiers:is,skiers:Te,summerRiders:M,getActivePeople:gs,setSeason:ns,pickableMeshes:ss,resolveSkierId:Gi,getSkierStatus:os}}function Zh(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new Kl(e);return o.colorSpace=ui,o}function xv(i,t,e=!1){const n=new ii,s=Zh(.24),o=new ii,r=[],a=new Eu({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let P=0;P<l;P++){const y=P/l*Math.PI*2+P%3*.19,x=165+P%5*45,U=new jf(a),G=90+P%4*35;U.scale.set(G*1.8,G*.55,1);const N=Math.cos(y)*x,Y=Math.sin(y)*x,X=6+P%4*3.5;U.position.set(N,X,Y),o.add(U),r.push({sp:U,x0:N,z0:Y,phase:P*.7,speed:.14+P%3*.04})}n.add(o);const c=e?900:2200,h=new Float32Array(c*3),d=new Float32Array(c),f=new Float32Array(c),m=i*1.15,_=t*1.15;for(let P=0;P<c;P++)h[P*3+0]=(Math.random()-.5)*m,h[P*3+1]=2+Math.random()*88,h[P*3+2]=(Math.random()-.5)*_,d[P]=1.8+Math.random()*1.6,f[P]=Math.random()*Math.PI*2;const v=new wn;v.setAttribute("position",new be(h,3)),v.setAttribute("aVel",new be(d,1)),v.setAttribute("aPhase",new be(f,1));const p={value:0},u={value:new w(m,90,_)},E=new Au({map:Zh(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});E.customProgramCacheKey=()=>"winter_snow_gpu_v1",E.onBeforeCompile=P=>{P.uniforms.uTime=p,P.uniforms.uSnowSpan=u,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const A=new Cu(v,E);A.frustumCulled=!1,n.add(A);let S=0;function I(P){S+=P;for(const y of r)y.sp.position.x=y.x0+Math.sin(S*y.speed+y.phase)*14,y.sp.position.z=y.z0+Math.cos(S*y.speed*.8+y.phase)*10;p.value=S}function D(P,y,x){P&&a.color.copy(P),typeof x=="number"&&(a.opacity=x),y&&E.color.copy(y)}function L(P){const y=Math.max(0,Math.min(1,P));E.opacity=.78*y,A.visible=y>.005}return{group:n,updateAtmosphere:I,setTimeColors:D,setSnowOpacity:L}}const Mv=`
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
`,Sv=`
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
`;function yv(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),r=new Float32Array(n*2),a=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Float32Array(n);a.fill(-1e3);const d=new Uint16Array(s);for(let N=0;N<e;N++){const Y=N*4,X=N*6;d[X]=Y,d[X+1]=Y+1,d[X+2]=Y+2,d[X+3]=Y,d[X+4]=Y+2,d[X+5]=Y+3}const f=new wn,m=new be(o,3);m.setUsage(ds);const _=new be(r,2);_.setUsage(ds);const v=new be(a,1);v.setUsage(ds);const p=new be(l,1);p.setUsage(ds);const u=new be(c,1);u.setUsage(ds);const E=new be(h,1);E.setUsage(ds),f.setAttribute("position",m),f.setAttribute("aUvW",_),f.setAttribute("aBirth",v),f.setAttribute("aAlpha",p),f.setAttribute("aMode",u),f.setAttribute("aSlip",E),f.setIndex(new be(d,1)),f.boundingSphere=new es(new w(0,30,0),340);const A=new Ri({vertexShader:Mv,fragmentShader:Sv,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!1,blending:Jh,blendEquation:Es,blendSrc:pa,blendDst:gr,blendEquationAlpha:Es,blendSrcAlpha:Qh,blendDstAlpha:gr,depthTest:!0,depthWrite:!1,side:Ki,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),S=new we(f,A);S.name="CarvedSkiTrails",S.frustumCulled=!1,S.renderOrder=-1;let I=0,D=-1,L=0;const P=[m,_,v,p,u,E];function y(N,Y,X,q){return t?t(N,Y)+.014+q:X+.014}function x(N,Y,X,q,J,V,et,B,rt,yt,Wt,j,lt=!1,Lt=0,gt=0,ut=null,Tt=null,Ct=null,Dt=null,Q=null){const It=q-N,T=V-X,Ut=Math.hypot(It,T);if(Ut<.02||Ut>3.5)return!1;const mt=1/Ut,pt=It*mt,tt=T*mt,Nt=-tt,vt=pt;let C=Nt,M=vt;if(Q!==null&&Number.isFinite(Q)){const Jt=Math.sin(Q),xe=Math.cos(Q);Jt*pt+xe*tt>.85&&(C=-xe,M=Jt)}const k=B*.5,st=q-C*k,nt=V-M*k,at=q+C*k,ft=V+M*k,Mt=t?t(q,V):J,Pt=t?Math.max(0,J-Mt-.016):0,Kt=y(st,nt,J,Pt),ct=y(at,ft,J,Pt);let kt=!!(ut&&Tt),Qt=0,oe=0,Yt=0,pe=0,re=0,Te=0;if(kt){Qt=ut.x,oe=ut.y,Yt=ut.z,pe=Tt.x,re=Tt.y,Te=Tt.z;const Jt=(st-Qt)*pt+(nt-Yt)*tt,xe=(at-pe)*pt+(ft-Te)*tt;(Jt<=.005||xe<=.005)&&(kt=!1)}if(!kt){const Jt=et*.5;Qt=N-Nt*Jt,Yt=X-vt*Jt,pe=N+Nt*Jt,Te=X+vt*Jt;const xe=t?t(N,X):Y,qt=t?Math.max(0,Y-xe-.016):0;oe=y(Qt,Yt,Y,qt),re=y(pe,Te,Y,qt)}const O=I*4,Bt=O*3,F=O*2;o[Bt]=Qt,o[Bt+1]=oe,o[Bt+2]=Yt,o[Bt+3]=pe,o[Bt+4]=re,o[Bt+5]=Te,o[Bt+6]=at,o[Bt+7]=ct,o[Bt+8]=ft,o[Bt+9]=st,o[Bt+10]=Kt,o[Bt+11]=nt;const Z=Math.max(.01,Math.hypot(pe-Qt,Te-Yt)),wt=Math.max(.01,B);r[F]=0,r[F+1]=Z,r[F+2]=Z,r[F+3]=Z,r[F+4]=wt,r[F+5]=wt,r[F+6]=0,r[F+7]=wt,a[O]=Wt,a[O+1]=Wt,a[O+2]=j,a[O+3]=j;const Ft=kt?rt:0;l[O]=Ft,l[O+1]=Ft,l[O+2]=yt,l[O+3]=yt;const ee=lt?1:0;return c[O]=ee,c[O+1]=ee,c[O+2]=ee,c[O+3]=ee,h[O]=Lt,h[O+1]=Lt,h[O+2]=gt,h[O+3]=gt,Ct&&Ct.set(st,Kt,nt),Dt&&Dt.set(at,ct,ft),L===0&&(D=I),L=Math.min(e,L+1),I=(I+1)%e,!0}function U(N){if(A.uniforms.uTime.value=N,L>0){const Y=L>=e,X=Y?0:D,q=Y?e:Math.min(L,e-D),J=Y?0:L-q;for(let V=0;V<P.length;V++){const et=P[V],B=4*et.itemSize;et.clearUpdateRanges(),et.addUpdateRange(X*B,q*B),J>0&&et.addUpdateRange(0,J*B),et.needsUpdate=!0}L=0,D=-1}}function G(N,Y){N&&A.uniforms.uFogColor.value.copy(N),Y&&A.uniforms.uTint.value.copy(Y)}return{mesh:S,addTrailSegment:x,update:U,setTimeColors:G}}const wv=`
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
`,bv=`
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
`;function Ev(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);r.fill(-1e3),a.fill(.5);const h=new wn,d=(U,G)=>{const N=new be(U,G);return N.setUsage(ds),N},f=d(s,3),m=d(o,3),_=d(r,1),v=d(a,1),p=d(l,1),u=d(c,1);h.setAttribute("position",f),h.setAttribute("aVel",m),h.setAttribute("aBirth",_),h.setAttribute("aLife",v),h.setAttribute("aSize",p),h.setAttribute("aAlpha",u),h.boundingSphere=new es(new w(0,35,0),340);const E=new Ri({vertexShader:wv,fragmentShader:bv,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!0,depthWrite:!1}),A=new Cu(h,E);A.name="SnowSprayParticles",A.frustumCulled=!1,A.renderOrder=3;let S=0,I=-1,D=0;const L=[f,m,_,v,p,u];function P(U,G,N,Y,X,q,J,V,et,B){const rt=S,yt=rt*3;s[yt]=U,s[yt+1]=G,s[yt+2]=N,o[yt]=Y,o[yt+1]=X,o[yt+2]=q,r[rt]=B,a[rt]=V,l[rt]=J,c[rt]=et,D===0&&(I=S),D=Math.min(t,D+1),S=(S+1)%t}function y(U,G){if(E.uniforms.uTime.value=U,G>0&&(E.uniforms.uViewportH.value=G),D>0){const N=D>=t,Y=N?0:I,X=N?t:Math.min(D,t-I),q=N?0:D-X;for(let J=0;J<L.length;J++){const V=L[J],et=V.itemSize;V.clearUpdateRanges(),V.addUpdateRange(Y*et,X*et),q>0&&V.addUpdateRange(0,q*et),V.needsUpdate=!0}D=0,I=-1}}function x(U,G){U&&E.uniforms.uFogColor.value.copy(U),G&&E.uniforms.uTint.value.copy(G)}return{points:A,emit:P,update:y,setTimeColors:x,maxDist:e}}function Bs(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let r=0,a=0;for(const c of i){const h=c.attributes.position.count;if(n.set(c.attributes.position.array,r*3),s.set(c.attributes.normal.array,r*3),c.index){const d=c.index.array;for(let f=0;f<d.length;f++)o[a+f]=d[f]+r;a+=d.length}else{for(let d=0;d<h;d++)o[a+d]=r+d;a+=h}r+=h}const l=new wn;return l.setAttribute("position",new be(n,3)),l.setAttribute("normal",new be(s,3)),l.setIndex(new be(o,1)),l}function jh(i){let t=0,e=0;for(const h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Uint32Array(e);let a=0,l=0;for(const h of i){const d=h.attributes.position.count;if(n.set(h.attributes.position.array,a*3),s.set(h.attributes.normal.array,a*3),o.set(h.attributes.color.array,a*3),h.index){const f=h.index.array;for(let m=0;m<f.length;m++)r[l+m]=f[m]+a;l+=f.length}else{for(let f=0;f<d;f++)r[l+f]=a+f;l+=d}a+=d}const c=new wn;return c.setAttribute("position",new be(n,3)),c.setAttribute("normal",new be(s,3)),c.setAttribute("color",new be(o,3)),c.setIndex(new be(r,1)),c}function Tv(i,t,e,n,s,o){const r=new De(t,e,n);r.applyMatrix4(o);const a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;r.setAttribute("color",new be(l,3)),i.push(r)}function to(i,t,e,n,s){const o=new De(t,e,n);o.applyMatrix4(s),i.push(o)}function Av(i,t,e,n,s,o){const r=t*.5,a=e*.5,l=s+n,c=new Float32Array([-r,s,a,-r,l,0,-r,s,-a,r,s,-a,r,l,0,r,s,a]),h=new wn;h.setAttribute("position",new be(c,3)),h.computeVertexNormals(),h.applyMatrix4(o),i.push(h)}function eo(i,t,e,n,s,o=5){const r=new w().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new Gn(s,n,a,o),c=new w().addVectors(t,e).multiplyScalar(.5),h=new Zn().setFromUnitVectors(new w(0,1,0),r.normalize());l.applyMatrix4(new Ve().compose(c,h,new w(1,1,1))),i.push(l)}const Cv=`
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,Rv=`
  uniform float uTime;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
    if (edge < 0.02) discard;

    // Animated downstream mountain spring ripples
    float flow1 = sin(vUv.y * 14.0 - uTime * 5.2 + sin(vUv.x * 8.0) * 1.3);
    float flow2 = sin(vUv.y * 23.0 - uTime * 7.6 + vUv.x * 5.5);
    float riffle = smoothstep(0.45, 0.95, 0.5 * flow1 + 0.5 * flow2);

    vec3 deepWater = vec3(0.03, 0.11, 0.24);
    vec3 brightWater = vec3(0.07, 0.22, 0.42);
    vec3 foam = vec3(0.55, 0.70, 0.85);
    vec3 waterCol = mix(deepWater, brightWater, smoothstep(0.15, 0.85, sin(vUv.x * 3.14159)));
    waterCol = mix(waterCol, foam, riffle * 0.35);
    waterCol *= uTint;

    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, edge * 0.92);
  }
`;function Pv(i,t){const e=i.points||[];if(e.length<2)return{mesh:null,mat:null};const n=(i.width_u||.28)*.5,s=e.length,o=new Float32Array(s*2*3),r=new Float32Array(s*2*2),a=new Uint16Array((s-1)*6);let l=0;for(let f=0;f<s;f++){const m=e[f],_=e[Math.max(0,f-1)],v=e[Math.min(s-1,f+1)];f>0&&(l+=Math.hypot(m[0]-_[0],m[2]-_[2]));const p=v[0]-_[0],u=v[2]-_[2],E=Math.hypot(p,u)||1,A=-u/E,S=p/E,I=m[0]-A*n,D=m[2]-S*n,L=m[0]+A*n,P=m[2]+S*n,y=t(m[0],m[2]),x=t(m[0]-A*n*.45,m[2]-S*n*.45),U=t(m[0]+A*n*.45,m[2]+S*n*.45),G=Math.max(m[1],y+.042,Math.max(x,U)+.015),N=f*2;if(o[N*3]=I,o[N*3+1]=G,o[N*3+2]=D,o[(N+1)*3]=L,o[(N+1)*3+1]=G,o[(N+1)*3+2]=P,r[N*2]=0,r[N*2+1]=l,r[(N+1)*2]=1,r[(N+1)*2+1]=l,f<s-1){const Y=f*6;a[Y]=N,a[Y+1]=N+1,a[Y+2]=N+3,a[Y+3]=N,a[Y+4]=N+3,a[Y+5]=N+2}}const c=new wn;c.setAttribute("position",new be(o,3)),c.setAttribute("aUv",new be(r,2)),c.setIndex(new be(a,1)),c.computeVertexNormals();const h=new Ri({vertexShader:Cv,fragmentShader:Rv,uniforms:{uTime:{value:0},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!0,depthWrite:!1,side:Ki,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new we(c,h);return d.name="MountainSpring",{mesh:d,mat:h}}const Dv=`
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
`,Lv=`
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
`;function Iv(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new tr(1,1),s=new lp;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e);let l=0;for(let d=0;d<i.length;d++){const f=i[d];for(let m=0;m<t;m++)o[l*3]=f.x,o[l*3+1]=f.y,o[l*3+2]=f.z,r[l]=(m/t+d*.173%1)%1,a[l]=(d*19+m*37)%97/97,l++}s.setAttribute("aOrigin",new Ui(o,3)),s.setAttribute("aPhase",new Ui(r,1)),s.setAttribute("aSeed",new Ui(a,1)),s.boundingSphere=new es(new w(0,35,0),340);const c=new Ri({vertexShader:Dv,fragmentShader:Lv,uniforms:{uTime:{value:0},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!0,depthWrite:!1}),h=new we(s,c);return h.name="HutChimneySmoke",h.frustumCulled=!1,h.renderOrder=3,{mesh:h,mat:c}}function Uv(i,t,e,n=null){const s=new ii;s.name="TrostianLandmarks";const o=[],r=[],a=[],l=[],c=[],h=[],d=[],f=[],m=new Zn,_=new w(1,1,1),v=new Ve;new w;const p=new Fi;for(const B of i.huts||[]){const[rt,,yt]=B.pos,Wt=e(rt,yt),j=B.length_u,lt=B.width_u,Lt=B.height_u,gt=B.yaw||0,ut=new Ve().compose(new w(rt,Wt,yt),m.setFromAxisAngle(new w(0,1,0),gt),_),Tt=(M,k,st,nt,at,ft,Mt,Pt=0,Kt=0,ct=0)=>{p.set(Pt,Kt,ct,"YXZ"),v.compose(new w(k,st,nt),new Zn().setFromEuler(p),_),v.premultiply(ut),to(M,at,ft,Mt,v)};Tt(r,0,-.22,0,j*1.02,.56,lt*1.02),Tt(o,0,Lt*.5+.03,0,j*.96,Lt,lt*.96);const Ct=.5,Dt=lt*.62,Q=Math.sin(Ct)*Dt*.5,It=Math.cos(Ct)*Dt*.5,T=Lt+.02+Q;Av(o,j*.96,lt*.96,Q*1.9,Lt+.02,ut),Tt(o,0,T,-It,j*1.12,.04,Dt,-Ct,0,0),Tt(o,0,T,It,j*1.12,.04,Dt,Ct,0,0),Tt(a,0,T+.038,-It,j*1.14,.055,Dt*1.04,-Ct,0,0),Tt(a,0,T+.038,It,j*1.14,.055,Dt*1.04,Ct,0,0),Tt(a,0,Lt+.05+Q*2,0,j*1.14,.055,.1);const Ut=Math.min(.18,j*.22),mt=Math.min(.16,Lt*.34),pt=Lt*.55+.03,tt=j>1.1?2:1;for(let M=0;M<tt;M++){const k=tt===1?j*.18:M===0?-j*.24:j*.24;Tt(l,k,pt,lt*.485,Ut,mt,.02),Tt(l,k,pt,-lt*.485,Ut,mt,.02)}Tt(r,-j*.18,Lt*.34+.03,lt*.485,Math.min(.16,j*.18),Lt*.58,.025);const Nt=j*.22,vt=T+Q+.1,C=-lt*.14;Tt(r,Nt,vt,C,.065,.28,.065),B.has_smoke!==!1&&f.push(new w(Nt,vt+.16,C).applyMatrix4(ut))}const u=i.mid_station;if(u!=null&&u.platform_pos||u!=null&&u.board_pos){const[B,,rt]=u.platform_pos||u.board_pos,yt=u.platform_width_u||1,Wt=u.platform_depth_u||.72,j=.48,lt=u.platform_yaw??.29,Lt=e(B,rt)+.14,gt=new De(yt,j,Wt),ut=dv(n),Tt=new we(gt,ut);Tt.name="MidStationPlatform",Tt.position.set(B,Lt-j*.5,rt),Tt.rotation.y=lt,Tt.castShadow=!0,Tt.receiveShadow=!0,s.add(Tt)}if(i.radio_tower){const B=i.radio_tower,[rt,,yt]=B.pos,Wt=e(rt,yt),j=B.height_u||5,lt=B.base_half_u||.34,Lt=.09,gt=6,ut=(It,T,Ut)=>{const mt=$t.lerp(lt,Lt,It);return new w(rt+T*mt,Wt+It*j,yt+Ut*mt)},Tt=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[It,T]of Tt){const Ut=new w(rt+It*(lt+.03),Wt-.35,yt+T*(lt+.03)),mt=ut(1,It,T);eo(c,Ut,mt,.032,.02,5)}for(let It=0;It<gt;It++){const T=It/gt,Ut=(It+1)/gt;for(let mt=0;mt<4;mt++){const[pt,tt]=Tt[mt],[Nt,vt]=Tt[(mt+1)%4],C=ut(T,pt,tt),M=ut(T,Nt,vt),k=ut(Ut,pt,tt),st=ut(Ut,Nt,vt);eo(c,k,st,.016,.016,4),eo(c,C,st,.012,.012,4),eo(c,M,k,.012,.012,4)}}for(const It of[.78,.94]){const T=Wt+j*It,Ut=$t.lerp(lt,Lt,It)*2.55;v.makeTranslation(rt,T,yt),to(c,Ut,.03,Ut,v);const mt=It>.9?4:3;for(let pt=0;pt<mt;pt++){const tt=pt/mt*Math.PI*2+It,Nt=Ut*.52;v.compose(new w(rt+Math.cos(tt)*Nt,T+.14,yt+Math.sin(tt)*Nt),m.setFromAxisAngle(new w(0,1,0),-tt),_),to(h,.04,.24,.08,v)}}eo(c,new w(rt,Wt+j,yt),new w(rt,Wt+j+.68,yt),.018,.008,5),v.makeTranslation(rt+.56,Wt+.12,yt+.36),to(c,.38,.34,.32,v);const Ct=new Mr(.036,8,6),Dt=new un({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),Q=new we(Ct,Dt);Q.position.set(rt,Wt+j+.69,yt),s.add(Q),s.userData.beaconMat=Dt}if(i.bridge){const B=i.bridge,rt=new w(...B.p0),yt=new w(...B.p1),Wt=new w().subVectors(yt,rt),j=Math.hypot(Wt.x,Wt.z),lt=new w(Wt.x/j,0,Wt.z/j),Lt=new w(-lt.z,0,lt.x),gt=Math.atan2(lt.x,lt.z),ut=B.width_u||.3,Tt=ut*.5,Ct=Math.max(rt.y,yt.y),Dt=new w((rt.x+yt.x)*.5,Ct,(rt.z+yt.z)*.5),Q=new Zn().setFromAxisAngle(new w(0,1,0),gt);v.compose(new w(Dt.x,Ct,Dt.z),Q,_),to(o,ut,.055,j,v),v.compose(new w(Dt.x,Ct+.042,Dt.z),Q,_),to(a,ut*.88,.032,j,v);const It=(Ut,mt=0,pt=0)=>new w($t.lerp(rt.x,yt.x,Ut)+Lt.x*mt,Ct+pt,$t.lerp(rt.z,yt.z,Ut)+Lt.z*mt),T=.14;for(const Ut of[-1,1]){const mt=Ut*(Tt-.014);for(let pt=0;pt<5;pt++){const tt=.06+pt/4*.88;eo(o,It(tt,mt,-.02),It(tt,mt,T),.013,.013,4)}eo(o,It(.06,mt,T),It(.94,mt,T),.012,.012,4)}}const E=[],A=[],S=[],I=new xt,D=i.cars||[];for(let B=0;B<D.length;B++){const rt=D[B],yt=B===1||B===2,[Wt,,j]=rt.pos,lt=rt.yaw||0,Lt=rt.length_u||.45,gt=rt.width_u||.19,ut=rt.height_u||.18,Tt=Math.sin(lt),Ct=Math.cos(lt),Dt=Ct,Q=-Tt,It=e(Wt,j),T=e(Wt+Tt*.18,j+Ct*.18),Ut=e(Wt-Tt*.18,j-Ct*.18),mt=e(Wt+Dt*.08,j+Q*.08),pt=e(Wt-Dt*.08,j-Q*.08),tt=Math.atan2(Ut-T,.36),Nt=Math.atan2(mt-pt,.16),vt=Math.max(It,.5*(T+Ut),.5*(pt+mt));p.set(tt,lt,Nt,"YXZ");const C=new Ve().compose(new w(Wt,vt,j),m.setFromEuler(p),_),M=(ft,Mt,Pt,Kt,ct,kt,Qt,oe=!1)=>{v.makeTranslation(Mt,Pt,Kt),v.premultiply(C),oe?Tv(ft,ct,kt,Qt,I,v):to(ft,ct,kt,Qt,v)},k=yt?E:d,st=yt?A:r,nt=yt?S:l;I.set(rt.color||"#4a5d42"),M(k,0,ut*.42,0,gt,ut*.48,Lt,!0),M(k,0,ut*.8,-Lt*.07,gt*.88,ut*.38,Lt*.54,!0),M(st,0,ut*.78,-Lt*.07,gt*.9,ut*.24,Lt*.5);const at=ut*.36;for(const ft of[-1,1])for(const Mt of[-1,1])M(st,ft*(gt*.46),at*.44,Mt*(Lt*.31),gt*.14,at,at*1.15);M(a,0,ut*1.005,-Lt*.07,gt*.82,.018,Lt*.48);for(const ft of[-1,1])M(nt,ft*(gt*.32),ut*.44,Lt*.505,gt*.18,ut*.14,.015)}if(o.length>0){const B=new un({color:7359280,roughness:.82,metalness:.04}),rt=new we(Bs(o),B);rt.castShadow=!0,rt.receiveShadow=!0,s.add(rt)}let L=null;if(r.length>0){L=new un({color:2959654,roughness:.88,metalness:.12});const B=new we(Bs(r),L);B.castShadow=!0,B.receiveShadow=!0,s.add(B)}let P=null;if(a.length>0){const B=new un({color:15857404,roughness:.62,metalness:.02});P=new we(Bs(a),B),P.castShadow=!0,P.receiveShadow=!0,s.add(P)}let y=null;if(l.length>0){y=new un({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3});const B=new we(Bs(l),y);s.add(B)}if(c.length>0){const B=t||new un({color:8423826,roughness:.62,metalness:.45}),rt=new we(Bs(c),B);rt.castShadow=!0,rt.receiveShadow=!0,s.add(rt)}if(h.length>0){const B=new un({color:13357786,roughness:.45,metalness:.2}),rt=new we(Bs(h),B);rt.castShadow=!0,s.add(rt)}let x=null;if(d.length>0){x=new un({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const B=new we(jh(d),x);B.castShadow=!0,B.receiveShadow=!0,s.add(B)}const U=new ii;if(U.name="WinterOnlyCars",E.length>0&&x){const B=new we(jh(E),x);B.castShadow=!0,B.receiveShadow=!0,U.add(B)}if(A.length>0&&L){const B=new we(Bs(A),L);B.castShadow=!0,B.receiveShadow=!0,U.add(B)}if(S.length>0&&y){const B=new we(Bs(S),y);U.add(B)}s.add(U);let G=null;if(i.stream){const B=Pv(i.stream,e);B.mesh&&(s.add(B.mesh),G=B.mat)}let N=null,Y=null;if(f.length>0){const B=Iv(f);B.mesh&&(s.add(B.mesh),Y=B.mesh,N=B.mat)}function X(B){if(G&&(G.uniforms.uTime.value=B),N&&(N.uniforms.uTime.value=B),s.userData.beaconMat){const rt=.7+1.3*Math.max(0,Math.sin(B*2.8));s.userData.beaconMat.emissiveIntensity=rt}}function q(B){y&&(y.emissiveIntensity=B)}function J(B,rt){G&&(B&&G.uniforms.uFogColor.value.copy(B),rt&&G.uniforms.uTint.value.copy(rt)),N&&(B&&N.uniforms.uFogColor.value.copy(B),rt&&N.uniforms.uTint.value.copy(rt))}function V(B){P&&(P.visible=!!B)}function et(B){const rt=B==="summer";Y&&(Y.visible=!rt),U.visible=!rt}return{group:s,updateLandmarks:X,setNightGlow:q,setTimeColors:J,setSnowVisible:V,setSeason:et}}function Fv(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Nv(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Kh(i,t,e){return i+Nv(t-i)*e}function na(i,t,e,n,s,o){const r=new ii;r.position.set(e,s,n);const a=o?.054:.058,l=new De(.028,a,o?.03:.038);l.translate(0,-a*.5,0);const c=new we(l,i);c.castShadow=!0,c.receiveShadow=!0,r.add(c);const h=new ii;h.position.set(0,-a,o?0:-.004),r.add(h);const d=o?.048:.05,f=new De(.022,d,.024);f.translate(0,-d*.5,0);const m=new we(f,t);m.castShadow=!0,m.receiveShadow=!0,h.add(m);const _=new De(.025,.016,.034);_.translate(0,-d-.004,.008);const v=new we(_,t);return v.castShadow=!0,h.add(v),{hip:r,knee:h,meshes:[c,m,v]}}function zv(){const i=new ii;i.name="MountainDog";const t=new un({color:"#b87c3c",roughness:.78,metalness:.03}),e=new un({color:"#4b311d",roughness:.8,metalness:.03}),n=new un({color:"#e0c294",roughness:.82,metalness:.02}),s=new un({color:"#121114",roughness:.45,metalness:.08}),o=new un({color:"#8c1f1f",roughness:.55,metalness:.08}),r=new Ma({colorWrite:!1,depthWrite:!1}),a=.108,l=new ii;l.position.set(0,a,0),i.add(l);const c=[],h=It=>(It.castShadow=!0,It.receiveShadow=!0,c.push(It),It),d=new we(new Mr(.24,8,6),r);d.position.set(0,.035,.01),l.add(d),c.push(d);const f=new De(.098,.086,.132),m=h(new we(f,t));m.position.set(0,.006,.048),l.add(m);const _=new De(.09,.07,.052),v=h(new we(_,n));v.position.set(0,-.005,.098),l.add(v);const p=new De(.084,.076,.122),u=h(new we(p,t));u.position.set(0,.008,-.058),l.add(u);const E=new De(.092,.02,.142),A=h(new we(E,e));A.position.set(0,.044,-.008),l.add(A);const S=new ii;S.position.set(0,.038,.096),l.add(S);const I=new Gn(.034,.046,.068,6);I.rotateX(.42);const D=h(new we(I,t));D.position.set(0,.022,.015),S.add(D);const L=new Gn(.039,.042,.018,7);L.rotateX(.42);const P=h(new we(L,o));P.position.set(0,.02,.016),S.add(P);const y=new De(.07,.06,.072),x=h(new we(y,t));x.position.set(0,.06,.038),S.add(x);const U=new De(.042,.022,.06),G=h(new we(U,n));G.position.set(0,.042,.088),S.add(G);const N=new De(.04,.022,.058),Y=h(new we(N,e));Y.position.set(0,.056,.088),S.add(Y);const X=h(new we(new De(.021,.016,.016),s));X.position.set(0,.056,.118),S.add(X);const q=new ji(.022,.056,3);q.scale(1,1,.45),q.rotateZ(.2),q.rotateX(.14);const J=h(new we(q,t));J.position.set(-.025,.11,.03),S.add(J);const V=new ji(.013,.026,3);V.scale(1,1,.45),V.rotateZ(.2),V.rotateX(.14);const et=h(new we(V,e));et.position.set(-.029,.126,.032),S.add(et);const B=new ji(.022,.056,3);B.scale(1,1,.45),B.rotateZ(-.2),B.rotateX(.14);const rt=h(new we(B,t));rt.position.set(.025,.11,.03),S.add(rt);const yt=new ji(.013,.026,3);yt.scale(1,1,.45),yt.rotateZ(-.2),yt.rotateX(.14);const Wt=h(new we(yt,e));Wt.position.set(.029,.126,.032),S.add(Wt);const j=new ii;j.position.set(0,.032,-.112),l.add(j);const lt=new ji(.022,.105,5);lt.rotateX(-Math.PI*.5+.55),lt.translate(0,.025,-.042);const Lt=h(new we(lt,t));j.add(Lt);const gt=new ji(.015,.046,5);gt.rotateX(-Math.PI*.5+.72),gt.translate(0,.052,-.088);const ut=h(new we(gt,e));j.add(ut);const Tt=na(t,n,-.036,.08,-.012,!0),Ct=na(t,n,.036,.08,-.012,!0),Dt=na(t,n,-.033,-.084,-.01,!1),Q=na(t,n,.033,-.084,-.01,!1);for(const It of[Tt,Ct,Dt,Q])l.add(It.hip),c.push(...It.meshes);return{root:i,bodyPivot:l,headPivot:S,tailPivot:j,legs:{fl:Tt,fr:Ct,bl:Dt,br:Q},pickableMeshes:c,baseBodyY:a}}function Ov({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:r=null}){var Dt,Q,It;const l=new Map,c=(T,Ut)=>T+2048<<14^Ut+2048;if(n&&n.length>=3)for(let T=0;T<n.length;T+=3){const Ut=n[T],mt=n[T+1],pt=Math.max(.24,n[T+2]*.56),tt=Math.floor(Ut/2),Nt=Math.floor(mt/2),vt=c(tt,Nt);let C=l.get(vt);C||(C=[],l.set(vt,C)),C.push({x:Ut,z:mt,r:pt})}const h=[];if(e!=null&&e.huts)for(const T of e.huts){if(!T.pos)continue;const Ut=Math.hypot(T.length_u||1,T.width_u||.7)*.5+.28;h.push({x:T.pos[0],z:T.pos[2],r:Ut})}if((Dt=e==null?void 0:e.radio_tower)!=null&&Dt.pos){const T=e.radio_tower.pos;h.push({x:T[0],z:T[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((Q=e==null?void 0:e.mid_station)!=null&&Q.board_pos){const T=e.mid_station.board_pos;h.push({x:T[0],z:T[2],r:.65})}if(t)for(const T of t)for(const Ut of T.pylons||[])Ut.pos&&h.push({x:Ut.pos[0],z:Ut.pos[2],r:Ut.is_station?.65:.34});function d(T,Ut,mt=.2){const pt=Math.floor(T/2),tt=Math.floor(Ut/2);for(let Nt=-1;Nt<=1;Nt++)for(let vt=-1;vt<=1;vt++){const C=l.get(c(pt+Nt,tt+vt));if(C)for(let M=0;M<C.length;M++){const k=C[M];if(Math.hypot(T-k.x,Ut-k.z)<k.r+mt)return!1}}for(let Nt=0;Nt<h.length;Nt++){const vt=h[Nt];if(Math.hypot(T-vt.x,Ut-vt.z)<vt.r+mt)return!1}return!0}const f=[];for(const T of t||[])if(T.type!=="chair_lift"&&T.type!=="rope_tow"&&T.bot_3&&f.push(new w(T.bot_3[0],T.bot_3[1],T.bot_3[2])),(It=T.mid_station)!=null&&It.board_pos){const Ut=T.mid_station.board_pos;f.push(new w(Ut[0],Ut[1],Ut[2]))}const m=[];for(const T of(i==null?void 0:i.routes)||[]){if(T.from_lift!==1&&T.to_lift!==1)continue;const Ut=T.points||[];for(let mt=0;mt<Ut.length;mt+=2){const pt=Ut[mt];if(pt[1]>=55.5&&pt[0]>=-80.5&&pt[0]<=-60&&pt[2]>=50&&pt[2]<=63){const tt=mt>0?Ut[mt-1]:Ut[Math.min(Ut.length-1,mt+1)],Nt=mt+1<Ut.length?Ut[mt+1]:pt,vt=Nt[0]-tt[0],C=Nt[2]-tt[2],M=Math.hypot(vt,C)||1,k=-C/M,st=vt/M,nt=pt[3]??.24,at=pt[4]??nt,ft=[0];(nt>.6||at>.6)&&ft.push(-Math.min(nt*.55,1.4),Math.min(at*.55,1));for(const Mt of ft){const Pt=pt[0]+k*Mt,Kt=pt[2]+st*Mt,ct=s(Pt,Kt);ct>=55.5&&d(Pt,Kt,.25)&&m.push(new w(Pt,ct,Kt))}}}}if(m.length===0){const T=s(-69,56.8);m.push(new w(-69,T,56.8))}let _=m[0],v=1/0;for(const T of m){const Ut=(T.x+71.5)*(T.x+71.5)+(T.z-57.5)*(T.z-57.5);Ut<v&&(v=Ut,_=T)}const p=zv(),u=_.clone();u.y=s(u.x,u.z),p.root.position.copy(u);const E=1.22,A=E*.25,S=E*.5,I=4,D=6,L=7.5;let P="PATROLLING",y=A,x=1.2,U=0,G=0,N=0,Y=0,X=0,q=m[Math.floor(Math.random()*m.length)].clone(),J=0,V=0,et=null;const B=new w;function rt(T,Ut,mt=null){let pt=null,tt=Ut*Ut;for(let Nt=0;Nt<T.length;Nt++){const vt=T[Nt];if(vt===mt||vt.state!=="SKIING")continue;const C=vt.pos.x-u.x,M=vt.pos.z-u.z,k=C*C+M*M;k<tt&&(tt=k,pt=vt)}return pt}function yt(){let T=m[Math.floor(Math.random()*m.length)];for(let Ut=0;Ut<6;Ut++){const mt=m[Math.floor(Math.random()*m.length)];if(mt.distanceToSquared(u)>4){T=mt;break}}q.copy(T),V=0}function Wt(){if(u.y<25.5)return!0;for(let T=0;T<f.length;T++){const Ut=f[T],mt=u.x-Ut.x,pt=u.z-Ut.z;if(mt*mt+pt*pt<L*L)return!0}return!1}function j(T,Ut){let mt=T-u.x,pt=Ut-u.z;const tt=Math.hypot(mt,pt)||1;let Nt=mt/tt,vt=pt/tt,C=0,M=0;const k=(ft,Mt,Pt)=>{const Kt=u.x-ft,ct=u.z-Mt,kt=Math.hypot(Kt,ct)||.001,Qt=Pt+.16,oe=Qt+.85;if(kt<oe){const Yt=Kt/kt,pe=ct/kt,re=Math.pow((oe-kt)/(oe-Qt+.25),1.6)*2.2,Te=-pe,O=Yt,Bt=Te*Nt+O*vt>=0?1:-1;C+=Yt*re+Te*Bt*re*1.15,M+=pe*re+O*Bt*re*1.15}},st=Math.floor(u.x/2),nt=Math.floor(u.z/2);for(let ft=-1;ft<=1;ft++)for(let Mt=-1;Mt<=1;Mt++){const Pt=l.get(c(st+ft,nt+Mt));if(Pt)for(let Kt=0;Kt<Pt.length;Kt++)k(Pt[Kt].x,Pt[Kt].z,Pt[Kt].r)}for(let ft=0;ft<h.length;ft++)k(h[ft].x,h[ft].z,h[ft].r);Nt+=C,vt+=M;const at=Math.hypot(Nt,vt)||1;return[Nt/at,vt/at]}function lt(){const T=(pt,tt,Nt)=>{const vt=u.x-pt,C=u.z-tt,M=Math.hypot(vt,C),k=Nt+.12;if(M<k){const st=M>1e-4?vt/M:1,nt=M>1e-4?C/M:0;u.x=pt+st*k,u.z=tt+nt*k}},Ut=Math.floor(u.x/2),mt=Math.floor(u.z/2);for(let pt=-1;pt<=1;pt++)for(let tt=-1;tt<=1;tt++){const Nt=l.get(c(Ut+pt,mt+tt));if(Nt)for(let vt=0;vt<Nt.length;vt++)T(Nt[vt].x,Nt[vt].z,Nt[vt].r)}for(let pt=0;pt<h.length;pt++)T(h[pt].x,h[pt].z,h[pt].r)}function Lt(T,Ut,mt){if(!r||!mt)return;const pt=u.x-mt.x,tt=u.y-mt.y,Nt=u.z-mt.z,vt=r.maxDist;if(pt*pt+tt*tt+Nt*Nt>vt*vt)return;const C=.72+.72*Math.max(0,Math.sin(G)),M=Math.min(1.45,y/E*1.25*C);X+=T*(42+110*M),X>14&&(X=14);const k=Math.floor(X);if(k<=0)return;X-=k;const st=Math.sin(x),nt=Math.cos(x),at=nt,ft=-st,Mt=Math.cos(U),Pt=Math.sin(U),Kt=-Mt*st,ct=Pt,kt=-Mt*nt;for(let Qt=0;Qt<k;Qt++){const oe=(Qt+.5)/k,Yt=y*T*oe,pe=Ut-T*oe,re=.065+(Math.random()-.5)*.03,O=((Qt&1)===0?-.045:.045)+(Math.random()-.5)*.045,Bt=u.x+st*re+Kt*Yt+at*O,F=u.z+nt*re+kt*Yt+ft*O,Z=s(Bt,F)+.012+Math.random()*.016,wt=.24+Math.random()*.22+.24*M,Ft=(Math.random()-.5)*.1,ee=Kt*wt+at*Ft,Jt=ct*wt+.06+Math.random()*.05,xe=kt*wt+ft*Ft,qt=.058+.048*Math.min(1.2,M),ge=.36+.36*Math.min(1.2,M),Ae=Math.min(.56,.26+.26*M);r.emit(Bt,Z,F,ee,Jt,xe,qt,ge,Ae,pe)}}function gt(T,Ut,mt){const pt=Math.min(1,mt/E),Nt=P==="CHASING"&&pt>.35?1:0,vt=P==="FORCE_RETURN"?1:0;N+=(Nt-N)*Math.min(1,T*7),Y+=(vt-Y)*Math.min(1,T*6);const C=$t.lerp(7.5,16.5,N+Y*.35);mt>.02&&(G+=T*C*(.45+.75*pt));const M=Fv(.02,.12,mt),k=(1-N)*Math.min(1,mt/Math.max(.05,A))*M,st=N*M,nt=Math.max(0,Math.sin(G))*.088*st,at=Math.abs(Math.sin(G*2))*.012*k*(1-Y*.3),ft=Math.abs(Math.sin(G))*.024*Y*(1-st);p.bodyPivot.position.y=p.baseBodyY+nt+at+ft;const Mt=-Math.cos(G)*.25*st;p.bodyPivot.rotation.x=Mt;const Pt=P==="PATROLLING"?.16+Math.sin(Ut*2.1)*.06:0;p.headPivot.rotation.x=-Mt*.62+Pt,p.headPivot.rotation.y=P==="PATROLLING"?Math.sin(Ut*1.4)*.14:0;const Kt=P==="CHASING"?13:4.5,ct=P==="CHASING"?.42:.2;p.tailPivot.rotation.y=Math.sin(Ut*Kt)*ct,p.tailPivot.rotation.x=$t.lerp(.15,-.28,st)+Math.sin(G)*.18*st;const kt={fl:G,br:G+.35,fr:G+Math.PI,bl:G+Math.PI+.35},Qt={fl:G,fr:G+.48,bl:G+Math.PI+.15,br:G+Math.PI+.62},oe=(Yt,pe,re)=>{const Te=kt[pe],O=Qt[pe],Bt=Math.sin(Te)*(Y>.3?.52:.36)*k,F=Math.sin(O)*.88*st;Yt.hip.rotation.x=-(Bt+F);const Z=Math.max(0,Math.cos(Te))*.45*k,wt=Math.max(0,Math.cos(O))*(re?.85:.72)*st;Yt.knee.rotation.x=re?Z+wt:-(Z*.7+wt*.6)};oe(p.legs.fl,"fl",!0),oe(p.legs.fr,"fr",!0),oe(p.legs.bl,"bl",!1),oe(p.legs.br,"br",!1)}function ut(T,Ut,mt,pt=null){let tt=A,Nt=q.x,vt=q.z,C=2;if(P==="PATROLLING"){const ft=rt(mt,I);if(ft)et=ft,P="CHASING",J=0;else{tt=A,V+=T;const Mt=Math.hypot(q.x-u.x,q.z-u.z),Pt=Math.max(18,Mt/A+10);J>0?(J-=T,tt=0):(Mt<.5||V>Pt)&&(J=.4+Math.random()*.9,yt(),tt=0)}}if(P==="CHASING")if(C=2.8,Wt())et=null,P="FORCE_RETURN",yt();else if(!et||et.state==="RIDING"||et.state==="QUEUE"||et.state==="QUEUE_MID")et=null,P="PATROLLING",yt();else{const ft=Math.hypot(et.pos.x-u.x,et.pos.z-u.z);if(ft>D)et=null,P="PATROLLING",yt();else if(et.state==="RESTING"||et.state==="BRAKING"){const Mt=rt(mt,I,et);Mt?(et=Mt,tt=E,Nt=Mt.pos.x+Math.sin(Mt.yaw)*.35,vt=Mt.pos.z+Math.cos(Mt.yaw)*.35):ft<=.72?(tt=0,Nt=et.pos.x,vt=et.pos.z):(tt=ft>1.2?E*.65:A*1.4,Nt=et.pos.x,vt=et.pos.z)}else tt=ft<.55?E*.55:E,Nt=et.pos.x+Math.sin(et.yaw)*.35,vt=et.pos.z+Math.cos(et.yaw)*.35}if(P==="FORCE_RETURN"){tt=S,C=2.2;const ft=Math.hypot(q.x-u.x,q.z-u.z);V+=T,(ft<1.2||V>95)&&(P="PATROLLING",yt()),Nt=q.x,vt=q.z}if(y<tt?y=Math.min(tt,y+T*C):y=Math.max(tt,y-T*Math.max(C,3)),y>.015){const[ft,Mt]=j(Nt,vt),Pt=Math.atan2(ft,Mt);x=Kh(x,Pt,Math.min(1,T*(P==="CHASING"?9.5:6))),u.x+=Math.sin(x)*y*T,u.z+=Math.cos(x)*y*T,lt()}else if(P==="CHASING"&&et){const ft=Math.atan2(et.pos.x-u.x,et.pos.z-u.z);x=Kh(x,ft,Math.min(1,T*6))}u.y=s(u.x,u.z);const M=Math.sin(x),k=Math.cos(x),st=s(u.x+M*.16,u.z+k*.16),nt=s(u.x-M*.16,u.z-k*.16),at=Math.atan2(nt-st,.32);U+=(at-U)*Math.min(1,T*10),o(u.x,u.z,B),p.root.position.copy(u),p.root.rotation.order="YXZ",p.root.rotation.set(U,x,0),gt(T,Ut,y),P==="CHASING"&&y>E*.45&&Lt(T,Ut,pt)}function Tt(){return P==="CHASING"&&et?et.state!=="SKIING"&&y<.08?`Waiting by Skier #${et.id+1}`:`Chasing Skier #${et.id+1}`:P==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function Ct(){return{state:P,speed:y,speedPct:Math.round(y/E*100),pos:u.toArray(),preyId:et?et.id:null,preyDist:et?Math.hypot(et.pos.x-u.x,et.pos.z-u.z):null}}return{group:p.root,pos:u,get yaw(){return x},pickableMeshes:p.pickableMeshes,update:ut,getStatusText:Tt,getStateSummary:Ct}}function Bv(i){const t=i?4:5,e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(r*2.3+.7)));e.push(Math.sin(a)*c,-.18,Math.cos(a)*c)}for(let r=0;r<t;r++){const a=r/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(r*2.7+1.1)));e.push(Math.sin(a)*c,.5,Math.cos(a)*c)}const s=t*2;e.push(0,1,0);for(let r=0;r<t;r++){const a=(r+1)%t,l=r,c=a,h=t+r,d=t+a;n.push(l,c,d),n.push(l,d,h),n.push(h,d,s)}const o=new wn;return o.setAttribute("position",new ri(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function kv(){const i={value:0},t=new un({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function cl(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function Fo(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Vv(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-8){const _=i-e,v=t-n;return _*_+v*v}const c=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l)),h=e+r*c,d=n+a*c,f=i-h,m=t-d;return f*f+m*m}function Gv({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,widthU:s,heightU:o,sampleTerrainY:r,sampleTerrainNormal:a=null,isMobile:l=!1}){var Lt,gt;const c=i.naturalWidth||i.width||1180,h=i.naturalHeight||i.height||1025,d=cl(i,c,h),f=cl(t,c,h),m=cl(e,c,h),_=((n==null?void 0:n.huts)||[]).map(ut=>({x:ut.pos[0],z:ut.pos[2],r2:Math.pow(Math.hypot(ut.length_u||1,ut.width_u||.7)*.56+.18,2)})),v=((Lt=n==null?void 0:n.stream)==null?void 0:Lt.points)||[],p=Math.pow((((gt=n==null?void 0:n.stream)==null?void 0:gt.width_u)||.28)*.5+.18,2),u=(ut,Tt)=>{for(let Ct=0;Ct<_.length;Ct++){const Dt=_[Ct],Q=ut-Dt.x,It=Tt-Dt.z;if(Q*Q+It*It<Dt.r2)return!0}for(let Ct=0;Ct<v.length-1;Ct++){const Dt=v[Ct],Q=v[Ct+1];if(Vv(ut,Tt,Dt[0],Dt[2],Q[0],Q[2])<p)return!0}return!1},E=8,A=8,S=s*.5,I=o*.5,D=s/E,L=o/A,P=Array.from({length:E*A},(ut,Tt)=>({id:`shrub_chunk_${Tt%E}_${Math.floor(Tt/E)}`,items:[],bounds:new ts})),y=l?1.8:1.25,x=Math.floor((s-2)/y),U=Math.floor((o-2)/y);for(let ut=0;ut<U;ut++)for(let Tt=0;Tt<x;Tt++){const Ct=(Fo(Tt,ut)-.5)*y*.9,Dt=(Fo(Tt+97,ut+53)-.5)*y*.9,Q=-S+1+(Tt+.5)*y+Ct,It=-I+1+(ut+.5)*y+Dt,T=Math.max(0,Math.min(c-1,Math.round((Q/s+.5)*(c-1)))),mt=(Math.max(0,Math.min(h-1,Math.round((It/o+.5)*(h-1))))*c+T)*4;if(f[mt+1]>71||f[mt+2]>199||m[mt]>20)continue;const pt=d[mt],tt=d[mt+1],Nt=d[mt+2];if((2*tt-pt-Nt)/(pt+tt+Nt+.001)<=.12||tt<=pt+14)continue;const C=.5+.25*Math.sin(Q*.23+It*.17)+.25*Math.cos(Q*.37-It*.29+1.4),M=Math.max(-.08,Math.min(.12,(.45-(pt+tt+Nt)/765)*.4));if(C+M<=.46||u(Q,It))continue;const k=Math.max(0,Math.min(E-1,Math.floor((Q+S)/D))),st=Math.max(0,Math.min(A-1,Math.floor((It+I)/L))),nt=r(Q,It),at=Fo(Tt*3+11,ut*5+17),ft=Fo(Tt*7+29,ut*2+41),Mt=Fo(Tt*5+61,ut*11+73),Pt=Fo(Tt*13+3,ut*17+9)*Math.PI*2,Kt=.165+ft*.12,ct=.082+at*.06,kt=P[st*E+k];kt.items.push({x:Q,y:nt,z:It,rad:Kt,ht:ct,yaw:Pt,r:pt,g:tt,b:Nt,cRand:Mt}),kt.bounds.expandByPoint(new w(Q-Kt,nt-.05,It-Kt)),kt.bounds.expandByPoint(new w(Q+Kt,nt+ct+.05,It+Kt))}const G=Bv(l),N=kv(),Y=new ii;Y.name="BilberryShrubs",Y.visible=!1;const X=new Hn,q=new w(0,1,0),J=new w(0,1,0),V=new Zn,et=new Zn,B=new xt,rt=new xt("#234729"),yt=[];let Wt=0;for(const ut of P){const Tt=ut.items.length;if(Tt===0)continue;Wt+=Tt;const Ct=new Ci(G,N,Tt);Ct.name=ut.id,Ct.castShadow=!1,Ct.receiveShadow=!0,Ct.frustumCulled=!1;for(let Dt=0;Dt<Tt;Dt++){const Q=ut.items[Dt];X.position.set(Q.x,Q.y-.008,Q.z),a?(a(Q.x,Q.z,J),V.setFromUnitVectors(q,J),et.setFromAxisAngle(q,Q.yaw),X.quaternion.copy(V).multiply(et)):X.rotation.set(0,Q.yaw,0),X.scale.set(Q.rad,Q.ht,Q.rad*(.86+Q.cRand*.28)),X.updateMatrix(),Ct.setMatrixAt(Dt,X.matrix),B.setRGB(Q.r/255,Q.g/255,Q.b/255,ui),B.lerp(rt,.1+Q.cRand*.08),B.multiplyScalar(.84+Q.cRand*.14),Ct.setColorAt(Dt,B)}Ct.instanceMatrix.needsUpdate=!0,Ct.instanceColor&&(Ct.instanceColor.needsUpdate=!0),Y.add(Ct),yt.push({id:ut.id,mesh:Ct,count:Tt,bounds:ut.bounds.clone().expandByScalar(.25)})}function j(ut){const Tt=Math.max(0,Math.min(1,ut));N.userData.shrubScaleUniform.value=Tt,Y.visible=Tt>.001}function lt(ut){if(Y.visible)for(let Tt=0;Tt<yt.length;Tt++){const Ct=yt[Tt];Ct.mesh.visible=ut.isBoxInVisualView(Ct.bounds)}}return{group:Y,shrubMat:N,chunks:yt,totalShrubs:Wt,setGrowth:j,updateVisibility:lt}}function Hv(i){if(i){const _=new ji(1,1,5,1,!0);return _.translate(0,.5,0),_}const t=new ji(1,.72,5,1,!0);t.translate(0,.36,0);const e=new ji(.68,.56,5,1,!0);e.translate(0,.72,0);const n=t.attributes.position.array,s=t.attributes.normal.array,o=t.index.array,r=e.attributes.position.array,a=e.attributes.normal.array,l=e.index.array,c=t.attributes.position.count,h=new Float32Array(n.length+r.length),d=new Float32Array(s.length+a.length),f=new Uint32Array(o.length+l.length);h.set(n,0),h.set(r,n.length),d.set(s,0),d.set(a,s.length),f.set(o,0);for(let _=0;_<l.length;_++)f[o.length+_]=l[_]+c;const m=new wn;return m.setAttribute("position",new be(h,3)),m.setAttribute("normal",new be(d,3)),m.setIndex(new be(f,1)),m}const ia=i=>i-Math.floor(i);function Wv({chunksMeta:i,treesU16:t,isMobile:e}){const n=new ii;n.name="ChunkedForest";const s=Hv(e),o=uv(),r=i.ranges,a=(_,v)=>r[v][0]+_/65535*(r[v][1]-r[v][0]),l=new Float32Array(i.totalTrees*3),c=new Hn,h=new xt,d=new ts,f=[];for(const _ of i.chunks){const v=new Ci(s,o,_.count);v.name=_.id,v.castShadow=!1,v.receiveShadow=!0,v.frustumCulled=!1;for(let E=0;E<_.count;E++){const A=_.offset+E,S=A*6,I=a(t[S+0],0),D=a(t[S+1],1),L=a(t[S+2],2),P=a(t[S+3],3),y=a(t[S+4],4),x=a(t[S+5],5),U=ia(Math.sin(I*12.9898+L*78.233+x*37.719)*43758.5453),G=ia(Math.sin(I*39.3467+L*11.135+x*83.155)*24634.6345),N=ia(Math.sin(I*73.156+L*52.235+x*19.417)*61293.1234),Y=ia(Math.sin(I*27.482+L*91.714+x*61.903)*19283.7465),X=P*(.7+U*.62)+.08,q=y*(.72+G*.58),J=q*(.94+Y*.12),V=q*(1.06-Y*.12);l[A*3+0]=I,l[A*3+1]=L,l[A*3+2]=q,c.position.set(I,D-.16,L),c.rotation.set(0,x*Math.PI*2,0),c.scale.set(J,X,V),c.updateMatrix(),v.setMatrixAt(E,c.matrix);const et=.33+N*.11,B=.3+Y*.28,rt=.075+(.55*x+.45*(1-N))*.125;h.setHSL(et,B,rt),v.setColorAt(E,h)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v);const p=new ts(new w(_.boundsMin[0],_.boundsMin[1]-.1,_.boundsMin[2]),new w(_.boundsMax[0],_.boundsMax[1],_.boundsMax[2]));d.union(p);const u=p.clone().expandByScalar(4);f.push({id:_.id,mesh:v,count:_.count,baseCount:_.baseCount,extraCount:_.extraCount,bounds:p,cullBounds:u})}function m(_){for(let v=0;v<f.length;v++){const p=f[v],u=_.isBoxInForestView(p.cullBounds);p.mesh.visible=u,u?(_.stats.treeChunksVisible+=1,_.stats.treesVisible+=p.count):(_.stats.treeChunksCulled+=1,_.stats.treesCulled+=p.count)}}return{group:n,treeMat:o,chunks:f,forestBounds:d,treeObstacles:l,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:m}}const Xv=new Ve().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Yv="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",qv="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",Zv=new w(0,1,0),jv=new w(0,0,1);function Kv({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?2048:4096,r=s?2048:4096,a=n.clone().normalize(),l=new w;function c(X){if(l.copy(X).normalize(),l.y<.22){const q=Math.hypot(l.x,l.z)||1e-5,J=Math.sqrt(1-.22*.22);l.x=l.x/q*J,l.z=l.z/q*J,l.y=.22}}c(a);const h=new Rs(o,o,{format:Vi,type:Qi,minFilter:si,magFilter:si,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});h.texture.name="StaticTreeShadowMap";const d=new Ru({depthPacking:du,side:ms}),f=new Sa(-200,200,200,-200,10,500),m={uStaticTreeShadowMap:{value:h.texture},uStaticTreeShadowMatrix:{value:new Ve},uStaticTreeShadowMapSize:{value:new Ee(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,v=new w,p=new w,u=new w,E=new w(0,26,0),A=new w,S=new w,I=new xt,D={staticRes:o,dynamicRes:r,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:215,dynamicTexelU:0,dynamicNear:20,dynamicFar:600,sunDir:a.toArray()};function L(X,{normalBias:q=.02,depthBias:J=-25e-5}={}){if(!X||!X.isMeshStandardMaterial||_.has(X))return;_.add(X);const V=X.onBeforeCompile,B=typeof X.customProgramCacheKey=="function"&&X.customProgramCacheKey!==Xs.prototype.customProgramCacheKey?X.customProgramCacheKey:null,rt=V?V.toString():"std";X.customProgramCacheKey=function(){return`${B?B.call(this):rt}|static_tree_shadow_v1`},X.onBeforeCompile=function(yt,Wt){V&&V.call(this,yt,Wt),yt.uniforms.uStaticTreeShadowMap=m.uStaticTreeShadowMap,yt.uniforms.uStaticTreeShadowMatrix=m.uStaticTreeShadowMatrix,yt.uniforms.uStaticTreeShadowMapSize=m.uStaticTreeShadowMapSize,yt.uniforms.uStaticTreeShadowStrength=m.uStaticTreeShadowStrength,yt.uniforms.uStaticTreeNormalBias={value:q},yt.uniforms.uStaticTreeShadowBias={value:J},yt.vertexShader=yt.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const j=He.lights_fragment_begin.replace(Yv,qv);yt.fragmentShader=yt.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
            vec2 stepUv = invSize * 1.65;
            vec2 uvMin = invSize * 0.5;
            vec2 uvMax = 1.0 - uvMin;

            // 9-tap 3x3 Gaussian-weighted PCF rounds harsh cone tips for a soft miniature-diorama look
            float s = 0.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2( -stepUv.x, -stepUv.y ), uvMin, uvMax ), compareZ ) * 1.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2(       0.0, -stepUv.y ), uvMin, uvMax ), compareZ ) * 2.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2(  stepUv.x, -stepUv.y ), uvMin, uvMax ), compareZ ) * 1.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2( -stepUv.x,       0.0 ), uvMin, uvMax ), compareZ ) * 2.0;
            s += sampleStaticTreeDepth( clamp( coord.xy,                                 uvMin, uvMax ), compareZ ) * 4.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2(  stepUv.x,       0.0 ), uvMin, uvMax ), compareZ ) * 2.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2( -stepUv.x,  stepUv.y ), uvMin, uvMax ), compareZ ) * 1.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2(       0.0,  stepUv.y ), uvMin, uvMax ), compareZ ) * 2.0;
            s += sampleStaticTreeDepth( clamp( coord.xy + vec2(  stepUv.x,  stepUv.y ), uvMin, uvMax ), compareZ ) * 1.0;
            s *= ( 1.0 / 16.0 );

            return mix( 1.0, s, uStaticTreeShadowStrength );
          }`).replace("#include <lights_fragment_begin>",j)},X.needsUpdate=!0}function P(X,{skipObjects:q=[],spruceMat:J=null}={}){const V=new Set(q.filter(Boolean)),et=B=>{if(!V.has(B)){if(B.material){const rt=Array.isArray(B.material)?B.material:[B.material];for(let yt=0;yt<rt.length;yt++){const Wt=rt[yt];if(!Wt)continue;L(Wt,Wt===J?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let rt=0;rt<B.children.length;rt++)et(B.children[rt])}};et(X)}function y(X){if(!X||!X.forestBounds)return;const q=performance.now(),J=X.forestBounds;J.getCenter(v),f.position.copy(v).addScaledVector(l,320),f.up.set(0,1,0),f.lookAt(v),f.updateMatrixWorld(),f.matrixWorldInverse.copy(f.matrixWorld).invert();let V=1/0,et=-1/0,B=1/0,rt=-1/0,yt=1/0,Wt=-1/0;for(let Dt=0;Dt<2;Dt++)for(let Q=0;Q<2;Q++)for(let It=0;It<2;It++)p.set(Dt?J.max.x:J.min.x,Q?J.max.y:J.min.y,It?J.max.z:J.min.z),p.applyMatrix4(f.matrixWorldInverse),p.x<V&&(V=p.x),p.x>et&&(et=p.x),p.y<B&&(B=p.y),p.y>rt&&(rt=p.y),p.z<yt&&(yt=p.z),p.z>Wt&&(Wt=p.z);f.left=V-4,f.right=et+4,f.bottom=B-4,f.top=rt+4,f.near=Math.max(5,-Wt-6),f.far=-yt+6,f.updateProjectionMatrix(),m.uStaticTreeShadowMatrix.value.copy(Xv).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),D.staticNear=Number(f.near.toFixed(2)),D.staticFar=Number(f.far.toFixed(2)),D.staticSpan=Number(Math.max(f.right-f.left,f.top-f.bottom).toFixed(2));const j=i.getRenderTarget();i.getClearColor(I);const lt=i.getClearAlpha(),Lt=i.shadowMap.enabled,gt=i.autoClear,ut=t.overrideMaterial,Tt=new Array(t.children.length);for(let Dt=0;Dt<t.children.length;Dt++)Tt[Dt]=t.children[Dt].visible,t.children[Dt].visible=t.children[Dt]===X.group;const Ct=new Array(X.chunks.length);for(let Dt=0;Dt<X.chunks.length;Dt++)Ct[Dt]=X.chunks[Dt].mesh.visible,X.chunks[Dt].mesh.visible=!0;try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=d,i.setRenderTarget(h),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,f)}finally{t.overrideMaterial=ut;for(let Dt=0;Dt<t.children.length;Dt++)t.children[Dt].visible=Tt[Dt];for(let Dt=0;Dt<X.chunks.length;Dt++)X.chunks[Dt].mesh.visible=Ct[Dt];i.setRenderTarget(j),i.setClearColor(I,lt),i.shadowMap.enabled=Lt,i.autoClear=gt}D.bakeCount+=1,D.lastBakeMs=Number((performance.now()-q).toFixed(2))}function x(X,q){const J=X.position.distanceTo(q),V=$t.clamp(J*.9,26,215),et=2*V/r,B=$t.smoothstep(V,130,195);u.lerpVectors(q,E,B);const rt=Math.abs(l.y)>.98?jv:Zv;A.crossVectors(rt,l).normalize(),S.crossVectors(l,A).normalize();const yt=u.dot(A),Wt=u.dot(S),j=Math.round(yt/et)*et-yt,lt=Math.round(Wt/et)*et-Wt;u.addScaledVector(A,j).addScaledVector(S,lt),e.target.position.copy(u),e.position.copy(u).addScaledVector(l,300),e.target.updateMatrixWorld();const Lt=Math.min(260,V*1.15+95),gt=e.shadow.camera;gt.left=-V,gt.right=V,gt.top=V,gt.bottom=-V,gt.near=Math.max(15,300-Lt),gt.far=300+Lt,gt.updateProjectionMatrix(),e.shadow.bias=-8e-5,e.shadow.normalBias=Math.max(.012,et*.45),D.dynamicHalfSize=Number(V.toFixed(2)),D.dynamicTexelU=Number(et.toFixed(4)),D.dynamicNear=Number(gt.near.toFixed(2)),D.dynamicFar=Number(gt.far.toFixed(2))}const U=new w;function G(X,{forestCtrl:q=null,skyDome:J=null,terrainMat:V=null}={}){var et,B,rt;a.copy(X).normalize(),c(a),D.sunDir=a.toArray(),(B=(et=J==null?void 0:J.material)==null?void 0:et.uniforms)!=null&&B.uSunDir&&J.material.uniforms.uSunDir.value.copy(a),(rt=V==null?void 0:V.userData)!=null&&rt.sunDirUniform&&V.userData.sunDirUniform.value.copy(a),q&&(D.bakeCount===0||U.angleTo(l)>=.003)&&(y(q),U.copy(l))}function N(X){m.uStaticTreeShadowStrength.value=$t.clamp(X,0,1)}function Y(){return{...D,staticTreeShadowStrength:m.uStaticTreeShadowStrength.value}}return{attachToMaterial:L,attachToScene:P,bakeForestShadows:y,updateDynamicShadow:x,setSunDirection:G,setStaticShadowStrength:N,getStats:Y}}const $v=2.39996323,Jv=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function Qv(i){return`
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
          float ang = baseAngle + fi * ${$v};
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
  `}function tx({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?Qo:Qi,s=!t&&e?4:0,o=new Ee;i.getDrawingBufferSize(o);let r=Math.max(1,o.x),a=Math.max(1,o.y),l=null,c=null,h=null,d=null,f=null;function m(){if(c)return;l=new mc(r,a,Ws),l.format=ao,l.minFilter=si,l.magFilter=si,c=new Rs(r,a,{type:n,minFilter:ki,magFilter:ki,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const I=new wn;I.setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),I.setAttribute("uv",new be(new Float32Array([0,0,2,0,0,2]),2)),h=new Sa(-1,1,1,-1,0,1);const D=t?14:24;d=new Ri({vertexShader:Jv,fragmentShader:Qv(D),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new Ee(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),f=new bu,f.add(new we(I,d))}let _=0,v=12,p=!1,u=0;function E(I,D){const L=i.getPixelRatio();r=Math.max(1,Math.round(I*L)),a=Math.max(1,Math.round(D*L)),c&&c.setSize(r,a)}function A(I,D,{active:L=!1,focusDist:P=12,isDog:y=!1,dt:x=.016}={}){p=!!L;const U=p?1:0,G=_;if(_+=(U-_)*Math.min(1,x*4.2),!p&&_<.002&&(_=0),p&&(G<=.001?v=P:v+=(P-v)*Math.min(1,x*14)),_<=.001){u=0,i.render(I,D);return}m();const N=y?.64:.78,Y=a/800*(t?4.8:6.2)*_;u=Y,d.uniforms.uCameraNear.value=D.near,d.uniforms.uCameraFar.value=D.far,d.uniforms.uFocusDist.value=Math.max(.5,v),d.uniforms.uFocusRange.value=N,d.uniforms.uMaxBlurUv.value.set(Y/r,Y/a),d.uniforms.uStrength.value=_;const X=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(I,D),i.setRenderTarget(X),i.render(f,h)}finally{i.getRenderTarget()!==X&&i.setRenderTarget(X)}}function S(){return{active:p,strength:Number(_.toFixed(3)),focusDist:Number(v.toFixed(2)),maxBlurPx:Number(u.toFixed(2))}}return{setSize:E,render:A,getState:S}}const Bi=6,Xo=21,fa=14.5,sa=$t.degToRad(48.857),ex=23.39,nx=30,hl=$t.degToRad(-12.7),ix=-14.2,tc=new w(.38,.62,.68).normalize(),zu=new xt,Ou=new xt,Bu=new xt,ku=new xt,Vu=new xt,Gu=new xt,Hu=new xt,Wu=new xt,Xu=new xt,Yu=new xt,qu=new xt,Zu=new xt,ju=new xt,Ku=new xt,$u=new xt,Ju=new xt,Qu=new xt,td=new xt,ed=new xt,nd=new xt,id=new xt,sd=new xt,Vs=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.22,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#53688f",hemiInt:.62,fillCol:"#6179a8",fillInt:.2,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8644",sunInt:1.12,hemiSky:"#5e6ba8",hemiGnd:"#947e9e",hemiInt:.69,fillCol:"#9c8cb0",fillInt:.24,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffdcc9",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffae66",sunInt:1.75,hemiSky:"#95a8d4",hemiGnd:"#a8b2cc",hemiInt:.8,fillCol:"#b5c0de",fillInt:.28,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff3ea",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.72,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe2ba",sunInt:2.6,hemiSky:"#80b0e6",hemiGnd:"#adc4dc",hemiInt:.94,fillCol:"#b2d0ef",fillInt:.33,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.82,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff8ec",sunInt:3,hemiSky:"#7db2ea",hemiGnd:"#b8cfe5",hemiInt:1.02,fillCol:"#b4d1f0",fillInt:.36,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.84,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#ffefd6",sunInt:2.8,hemiSky:"#7caee5",hemiGnd:"#b0c7de",hemiInt:.96,fillCol:"#b0cce9",fillInt:.34,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffaf4",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.82,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb668",sunInt:2.15,hemiSky:"#7890c9",hemiGnd:"#b69eb2",hemiInt:.84,fillCol:"#c4b1cc",fillInt:.3,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffebd9",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.74,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff7e3d",sunInt:1.05,hemiSky:"#5966a3",hemiGnd:"#8f7999",hemiInt:.68,fillCol:"#9988ad",fillInt:.24,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffd8cc",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#4f658c",hemiInt:.62,fillCol:"#5d76a6",fillInt:.2,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.22,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],oa=new w,No=new w,Pe={hours:fa,formatted:"14:30",sunDir:new w,lightDir:new w,sunAltitudeDeg:23.9,sunColor:new xt,sunIntensity:2.8,hemiSkyColor:new xt,hemiGroundColor:new xt,hemiIntensity:.96,fillColor:new xt,fillIntensity:.34,zenithColor:new xt,horizonColor:new xt,sunGlowColor:new xt,fogColor:new xt,mistColor:new xt,snowColor:new xt,trailTint:new xt,mistOpacity:.34,staticShadowStrength:.82,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function od(i){const t=$t.clamp(i,Bi,Xo);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function rd(i,t=new w){const e=i*60+ix+4*(ex-nx),n=$t.degToRad(e/4-180),s=Math.sin(sa)*Math.sin(hl)+Math.cos(sa)*Math.cos(hl)*Math.cos(n),o=Math.asin($t.clamp(s,-1,1)),r=Math.max(1e-5,Math.cos(o)),a=(Math.sin(hl)-Math.sin(o)*Math.sin(sa))/(r*Math.cos(sa));let l=Math.acos($t.clamp(a,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(r*Math.sin(l),Math.sin(o),-r*Math.cos(l)).normalize(),t}const ad=new xt("#5a6b44");function Bn(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function ec(i,t=0){const e=$t.clamp(i,Bi,Xo);let n=0;for(let h=0;h<Vs.length-1;h++)e>=Vs[h].h&&(n=h);const s=Math.min(Vs.length-1,n+1),o=Vs[n],r=Vs[s],a=n===s?0:(e-o.h)/Math.max(1e-4,r.h-o.h),l=a*a*(3-2*a);rd(e,oa),Pe.hours=e,Pe.formatted=od(e),Pe.sunDir.copy(oa),Pe.sunAltitudeDeg=$t.radToDeg(Math.asin($t.clamp(oa.y,-1,1)));const c=$t.lerp(o.moonMix,r.moonMix,l);return No.copy(oa),No.y<.05&&(No.y=.05,No.normalize()),No.lerp(tc,c).normalize(),Pe.lightDir.copy(No),Bn(Pe.sunColor,zu,Ou,o.sunCol,r.sunCol,l),Bn(Pe.hemiSkyColor,Bu,ku,o.hemiSky,r.hemiSky,l),Bn(Pe.hemiGroundColor,Vu,Gu,o.hemiGnd,r.hemiGnd,l),t>0&&Pe.hemiGroundColor.lerp(ad,Math.min(1,t)*.65),Bn(Pe.fillColor,Hu,Wu,o.fillCol,r.fillCol,l),Bn(Pe.zenithColor,Xu,Yu,o.zenCol,r.zenCol,l),Bn(Pe.horizonColor,qu,Zu,o.horCol,r.horCol,l),Bn(Pe.sunGlowColor,ju,Ku,o.glowCol,r.glowCol,l),Bn(Pe.fogColor,$u,Ju,o.fogCol,r.fogCol,l),Bn(Pe.mistColor,Qu,td,o.mistCol,r.mistCol,l),Bn(Pe.snowColor,ed,nd,o.snowCol,r.snowCol,l),Bn(Pe.trailTint,id,sd,o.trailTint,r.trailTint,l),Pe.sunIntensity=$t.lerp(o.sunInt,r.sunInt,l),Pe.hemiIntensity=$t.lerp(o.hemiInt,r.hemiInt,l),Pe.fillIntensity=$t.lerp(o.fillInt,r.fillInt,l),Pe.mistOpacity=$t.lerp(o.mistOpacity,r.mistOpacity,l),Pe.staticShadowStrength=$t.lerp(o.staticShadow,r.staticShadow,l),Pe.dynamicShadowRadius=$t.lerp(o.dynRadius,r.dynRadius,l),Pe.starAlpha=$t.lerp(o.starAlpha,r.starAlpha,l),Pe.windowEmissive=$t.lerp(o.winEmissive,r.winEmissive,l),Pe.exposure=$t.lerp(o.exposure,r.exposure,l),Pe}const ul=new w,zo=new w;function sx(i,t=0){const e=(i%1+1)%1;if(e<=.75)return ec(Bi+e/.75*(Xo-Bi),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=Vs[Vs.length-1],r=Vs[0];return rd(Bi,ul),zo.copy(ul),zo.y<.05&&(zo.y=.05,zo.normalize()),zo.lerp(tc,r.moonMix).normalize(),Pe.hours=Bi,Pe.formatted=od(Bi),Pe.sunDir.copy(ul),Pe.lightDir.copy(tc).lerp(zo,s).normalize(),Pe.sunAltitudeDeg=$t.radToDeg(Math.asin($t.clamp(Pe.sunDir.y,-1,1))),Bn(Pe.sunColor,zu,Ou,o.sunCol,r.sunCol,s),Bn(Pe.hemiSkyColor,Bu,ku,o.hemiSky,r.hemiSky,s),Bn(Pe.hemiGroundColor,Vu,Gu,o.hemiGnd,r.hemiGnd,s),t>0&&Pe.hemiGroundColor.lerp(ad,Math.min(1,t)*.65),Bn(Pe.fillColor,Hu,Wu,o.fillCol,r.fillCol,s),Bn(Pe.zenithColor,Xu,Yu,o.zenCol,r.zenCol,s),Bn(Pe.horizonColor,qu,Zu,o.horCol,r.horCol,s),Bn(Pe.sunGlowColor,ju,Ku,o.glowCol,r.glowCol,s),Bn(Pe.fogColor,$u,Ju,o.fogCol,r.fogCol,s),Bn(Pe.mistColor,Qu,td,o.mistCol,r.mistCol,s),Bn(Pe.snowColor,ed,nd,o.snowCol,r.snowCol,s),Bn(Pe.trailTint,id,sd,o.trailTint,r.trailTint,s),Pe.sunIntensity=$t.lerp(o.sunInt,r.sunInt,s),Pe.hemiIntensity=$t.lerp(o.hemiInt,r.hemiInt,s),Pe.fillIntensity=$t.lerp(o.fillInt,r.fillInt,s),Pe.mistOpacity=$t.lerp(o.mistOpacity,r.mistOpacity,s),Pe.staticShadowStrength=$t.lerp(o.staticShadow,r.staticShadow,s),Pe.dynamicShadowRadius=$t.lerp(o.dynRadius,r.dynRadius,s),Pe.starAlpha=$t.lerp(o.starAlpha,r.starAlpha,s),Pe.windowEmissive=$t.lerp(o.winEmissive,r.winEmissive,s),Pe.exposure=$t.lerp(o.exposure,r.exposure,s),Pe}async function dr(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function ox(){const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=document.getElementById("app"),n=new Z_({antialias:!t,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=eu,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=t?ic:$h,e.appendChild(n.domElement);const s=tx({renderer:n,isMobile:t}),o=new bu;o.fog=new pc("#d2e2f2",68e-5);const r=new zi(42,window.innerWidth/window.innerHeight,.5,4e3);let a=fa;const l=ec(a),c=l.lightDir.clone(),h=cv(l.sunDir);o.add(h);const d=new _h("#ffefd6",l.sunIntensity);d.position.copy(c).multiplyScalar(300),d.castShadow=!0;const f=t?2048:4096;d.shadow.mapSize.set(f,f),d.shadow.camera.near=25,d.shadow.camera.far=560,d.shadow.camera.left=-215,d.shadow.camera.right=215,d.shadow.camera.top=215,d.shadow.camera.bottom=-215,d.shadow.bias=-8e-5,d.shadow.normalBias=.03,d.shadow.radius=l.dynamicShadowRadius,o.add(d),o.add(d.target);const m=new op("#7caee5","#b0c7de",l.hemiIntensity);o.add(m);const _=new _h("#b0cce9",l.fillIntensity);_.position.set(220,120,-210),o.add(_);const v=Kv({renderer:n,scene:o,sun:d,sunDir:c,isMobile:t}),p=new sp,u=H=>`./assets/${H}`,[E,A,S,I,D,L,P,y,x,U,G,N,Y,X,q]=await Promise.all([fetch(u("sim_meta.json")).then(H=>H.json()),dr(u("terrain_hi_u16.bin"),Uint16Array),dr(u("horizon_lo.bin"),Float32Array),dr(u("horizon_lo_idx.bin"),Uint32Array),fetch(u("trees_chunks.json")).then(H=>H.json()),dr(u("trees_chunks_u16.bin"),Uint16Array),fetch(u("lifts_sim.json")).then(H=>H.json()),fetch(u("ski_graph.json")).then(H=>H.json()),fetch(u("landmarks.json")).then(H=>H.json()),p.loadAsync(u("terrain_normal_3m.png")),p.loadAsync(u("terrain_surface_3m.png")),p.loadAsync(u("terrain_road_3m.png")),p.loadAsync(u("terrain_summer_3m.jpg")),dr(u("valley_hi_u16.bin"),Uint16Array).catch(()=>null),p.loadAsync(u("valley_normal_1m.png")).catch(()=>null)]),{width_u:J,height_u:V,rows:et,cols:B,z_min_u:rt,z_max_u:yt}=E.terrain,Wt=new Float32Array(et*B),j=yt-rt;for(let H=0;H<Wt.length;H++)Wt[H]=rt+A[H]/65535*j;const lt=new w(E.summit_top_3[0],0,E.summit_top_3[2]),Lt=$t.degToRad(26),gt=$t.degToRad(60),ut=$t.degToRad(40),Tt=$t.degToRad(60),Ct=lt.clone(),Dt=lt.clone().add(new w(120,194,-144));r.position.copy(Dt);const Q=new K_(r,n.domElement);Q.target.copy(Ct),Q.enableDamping=!0,Q.dampingFactor=.06,Q.enablePan=!1,Q.screenSpacePanning=!1,Q.zoomToCursor=!1,Q.minDistance=85,Q.maxDistance=460,Q.minPolarAngle=Lt,Q.maxPolarAngle=gt,Q.update();const It=new Fi(0,0,0,"YXZ");function T(H,ht){const Ot=H.x-lt.x,ot=H.y-lt.y,Et=H.z-lt.z,se=Math.max(1e-4,Math.hypot(Ot,ot,Et)),Ge=Math.acos($t.clamp(ot/se,-1,1)),Je=$t.clamp((Ge-Lt)/(gt-Lt),0,1),Fn=$t.lerp(ut,Tt,Je),Pn=Math.atan2(Ot,Et),_n=-(Math.PI*.5-Fn);return It.set(_n,Pn,0,"YXZ"),ht.setFromEuler(It)}T(r.position,r.quaternion);const Ut=t?2:1,mt=Math.floor((et-1)/Ut)+1,pt=Math.floor((B-1)/Ut)+1,tt=E.valley||null,Nt=!!(tt&&X&&q);let vt=null,C=0,M=0,k=0,st=0,nt=6,at=0,ft=0,Mt=null;const Pt=(H,ht)=>!vt||H<0||H>=mt-1||ht<0||ht>=pt-1?!1:vt[H*(pt-1)+ht]===1,Kt=(H,ht)=>{const Ot=Math.min(et-1,H*Ut),ot=Math.min(B-1,ht*Ut);return Wt[Ot*B+ot]},ct=(H,ht)=>{const Ot=Math.max(0,Math.min(1,H/J+.5))*(pt-1),ot=Math.max(0,Math.min(1,ht/V+.5))*(mt-1),Et=Math.min(pt-2,Math.floor(Ot)),se=Math.min(mt-2,Math.floor(ot));if(Mt&&Pt(se,Et)){const Kn=Math.max(0,Math.min(ft-1.0001,(Ot-k)*nt)),pi=Math.max(0,Math.min(at-1.0001,(ot-C)*nt)),Vn=Math.min(ft-2,Math.floor(Kn)),Wn=Math.min(at-2,Math.floor(pi)),Xn=Kn-Vn,mi=pi-Wn,rs=Mt[Wn*ft+Vn],tn=Mt[(Wn+1)*ft+Vn],Dn=Mt[(Wn+1)*ft+Vn+1],Yn=Mt[Wn*ft+Vn+1];return Xn+mi<=1?rs+Xn*(Yn-rs)+mi*(tn-rs):Dn+(1-Xn)*(tn-Dn)+(1-mi)*(Yn-Dn)}const Ge=Ot-Et,Je=ot-se,Fn=Math.min(B-1,Et*Ut),Pn=Math.min(B-1,(Et+1)*Ut),_n=Math.min(et-1,se*Ut),ze=Math.min(et-1,(se+1)*Ut),qe=Wt[_n*B+Fn],jn=Wt[ze*B+Fn],Nn=Wt[ze*B+Pn],On=Wt[_n*B+Pn];return Ge+Je<=1?qe+Ge*(On-qe)+Je*(jn-qe):Nn+(1-Ge)*(jn-Nn)+(1-Je)*(On-Nn)},kt=(H,ht,Ot)=>{const ot=t?.9:.6,Et=ct(H-ot,ht),se=ct(H+ot,ht),Ge=ct(H,ht-ot),Je=ct(H,ht+ot);return Ot.set(Et-se,2*ot,Ge-Je).normalize()},Qt=new tr(J,V,pt-1,mt-1);Qt.rotateX(-Math.PI/2);const oe=Qt.attributes.position.array;for(let H=0;H<mt;H++){const ht=Math.min(et-1,H*Ut);for(let Ot=0;Ot<pt;Ot++){const ot=Math.min(B-1,Ot*Ut);oe[(H*pt+Ot)*3+1]=Wt[ht*B+ot]}}Qt.computeVertexNormals();const Yt=qh(U,G,N,Y,c),pe=new we(Qt,Yt);pe.receiveShadow=!0,pe.renderOrder=-2,o.add(pe);let re=null;if(Nt){const H=tt.rows,ht=tt.cols,Ot=new Float32Array(H*ht),ot=tt.z_max_y-tt.z_min_y;for(let ze=0;ze<Ot.length;ze++)Ot[ze]=tt.z_min_y+X[ze]/65535*ot;const Et=atob(tt.cell_mask_b64);tt.r1-tt.r0;const se=tt.c1-tt.c0,Ge=new Uint8Array(Et.length);for(let ze=0;ze<Et.length;ze++)Ge[ze]=Et.charCodeAt(ze);const Je=tt.x_max_u-tt.x_min_u,Fn=tt.z_max_u-tt.z_min_u,Pn=(ze,qe)=>{const jn=Math.max(0,Math.min(1,(ze-tt.x_min_u)/Je))*(ht-1),Nn=Math.max(0,Math.min(1,(qe-tt.z_min_u)/Fn))*(H-1),On=Math.min(ht-2,Math.floor(jn)),Kn=Math.min(H-2,Math.floor(Nn)),pi=jn-On,Vn=Nn-Kn,Wn=Ot[Kn*ht+On],Xn=Ot[(Kn+1)*ht+On],mi=Ot[(Kn+1)*ht+On+1],rs=Ot[Kn*ht+On+1];return pi+Vn<=1?Wn+pi*(rs-Wn)+Vn*(Xn-Wn):mi+(1-pi)*(Xn-mi)+(1-Vn)*(rs-mi)};vt=new Uint8Array((mt-1)*(pt-1)),C=mt,M=0,k=pt,st=0;let _n=0;for(let ze=0;ze<mt-1;ze++)for(let qe=0;qe<pt-1;qe++){let jn=!1;if(Ut===1)ze>=tt.r0&&ze<tt.r1&&qe>=tt.c0&&qe<tt.c1&&(jn=Ge[(ze-tt.r0)*se+(qe-tt.c0)]===1);else{const Nn=(qe/(pt-1)-.5)*J,On=((qe+1)/(pt-1)-.5)*J,Kn=(ze/(mt-1)-.5)*V,pi=((ze+1)/(mt-1)-.5)*V;if(Nn>=tt.x_min_u&&On<=tt.x_max_u&&Kn>=tt.z_min_u&&pi<=tt.z_max_u){const Vn=.5*(Nn+On),Wn=.5*(Kn+pi),Xn=Math.floor((Vn/J+.5)*(B-1)),mi=Math.floor((Wn/V+.5)*(et-1));mi>=tt.r0&&mi<tt.r1&&Xn>=tt.c0&&Xn<tt.c1&&(jn=Ge[(mi-tt.r0)*se+(Xn-tt.c0)]===1)}}jn&&(vt[ze*(pt-1)+qe]=1,_n++,ze<C&&(C=ze),ze+1>M&&(M=ze+1),qe<k&&(k=qe),qe+1>st&&(st=qe+1))}if(_n>0){const ze=new Uint32Array(((mt-1)*(pt-1)-_n)*6);let qe=0;for(let tn=0;tn<mt-1;tn++)for(let Dn=0;Dn<pt-1;Dn++){if(vt[tn*(pt-1)+Dn]===1)continue;const Yn=tn*pt+Dn,as=(tn+1)*pt+Dn,wi=(tn+1)*pt+(Dn+1),Cn=tn*pt+(Dn+1);ze[qe++]=Yn,ze[qe++]=as,ze[qe++]=Cn,ze[qe++]=as,ze[qe++]=wi,ze[qe++]=Cn}Qt.setIndex(new be(ze,1)),at=(M-C)*nt+1,ft=(st-k)*nt+1,Mt=new Float32Array(at*ft);const jn=new Uint8Array(at*ft);for(let tn=C;tn<M;tn++)for(let Dn=k;Dn<st;Dn++){if(!Pt(tn,Dn))continue;const Yn=(tn-C)*nt,as=(Dn-k)*nt;for(let wi=0;wi<=nt;wi++){const Cn=(Yn+wi)*ft+as;for(let bi=0;bi<=nt;bi++)jn[Cn+bi]=1}}const Nn=new Int32Array(at*ft).fill(-1);let On=0;for(let tn=0;tn<jn.length;tn++)jn[tn]&&(Nn[tn]=On++);const Kn=new Float32Array(On*3),pi=new Float32Array(On*2);for(let tn=0;tn<at;tn++){const Yn=((C+tn/nt)/(mt-1)-.5)*V,as=1-(Yn-tt.z_min_u)/Fn,wi=tn%nt===0,Cn=C+Math.floor(tn/nt),bi=tn%nt/nt;for(let li=0;li<ft;li++){const _s=tn*ft+li,Wi=Nn[_s];if(Wi<0)continue;const ls=((k+li/nt)/(pt-1)-.5)*J,Ys=(ls-tt.x_min_u)/Je,Ps=li%nt===0,gi=k+Math.floor(li/nt),Sr=li%nt/nt;let cs;wi&&Ps?cs=Pt(Cn-1,gi-1)&&Pt(Cn-1,gi)&&Pt(Cn,gi-1)&&Pt(Cn,gi)?Pn(ls,Yn):Kt(Cn,gi):wi&&Pt(Cn-1,gi)!==Pt(Cn,gi)?cs=Kt(Cn,gi)*(1-Sr)+Kt(Cn,gi+1)*Sr:Ps&&Pt(Cn,gi-1)!==Pt(Cn,gi)?cs=Kt(Cn,gi)*(1-bi)+Kt(Cn+1,gi)*bi:cs=Pn(ls,Yn),Mt[_s]=cs,Kn[Wi*3+0]=ls,Kn[Wi*3+1]=cs,Kn[Wi*3+2]=Yn,pi[Wi*2+0]=Ys,pi[Wi*2+1]=as}}const Vn=new Uint32Array(_n*nt*nt*6);let Wn=0;for(let tn=C;tn<M;tn++)for(let Dn=k;Dn<st;Dn++){if(!Pt(tn,Dn))continue;const Yn=(tn-C)*nt,as=(Dn-k)*nt;for(let wi=0;wi<nt;wi++){const Cn=Yn+wi,bi=Cn+1;for(let li=0;li<nt;li++){const _s=as+li,Wi=_s+1,co=Nn[Cn*ft+_s],ls=Nn[bi*ft+_s],Ys=Nn[bi*ft+Wi],Ps=Nn[Cn*ft+Wi];Vn[Wn++]=co,Vn[Wn++]=ls,Vn[Wn++]=Ps,Vn[Wn++]=ls,Vn[Wn++]=Ys,Vn[Wn++]=Ps}}}const Xn=new wn;Xn.setAttribute("position",new be(Kn,3)),Xn.setAttribute("uv",new be(pi,2)),Xn.setIndex(new be(Vn,1)),Xn.computeVertexNormals(),Xn.computeBoundingBox(),Xn.computeBoundingSphere();const mi=new Ln(Je/J,Fn/V,tt.x_min_u/J+.5,.5-tt.z_max_u/V),rs=qh(q,G,N,Y,c,{sharedUniforms:Yt.userData,surfUvTransform:mi});re=new we(Xn,rs),re.name="RiverValleyLOD3",re.receiveShadow=!0,re.renderOrder=-2,o.add(re)}}const Te=E.horizon.n_verts,O=new Float32Array(Te*3),Bt=new Float32Array(Te*3),F=new Float32Array(Te*3),Z=new xt("#eef4fb"),wt=new xt("#395047"),Ft=new xt("#4f7039"),ee=new xt("#28402d"),Jt=new xt;for(let H=0;H<Te;H++){const ht=H*4;O[H*3+0]=S[ht+0],O[H*3+1]=S[ht+1],O[H*3+2]=S[ht+2];const Ot=S[ht+3],ot=Math.min(1,Math.max(0,(S[ht+1]-10)/48));Jt.copy(Z).lerp(wt,Ot*(.78-.28*ot)),Bt[H*3+0]=Jt.r,Bt[H*3+1]=Jt.g,Bt[H*3+2]=Jt.b,Jt.copy(Ft).lerp(ee,Math.min(1,Ot*1.15)),F[H*3+0]=Jt.r,F[H*3+1]=Jt.g,F[H*3+2]=Jt.b}const xe=new wn;xe.setAttribute("position",new be(O,3)),xe.setAttribute("color",new be(Bt,3)),xe.setAttribute("aSummerColor",new be(F,3)),xe.setIndex(new be(I,1)),xe.computeVertexNormals();const qt=hv(),ge=new we(xe,qt);ge.receiveShadow=!0,o.add(ge);const Ae=Wv({chunksMeta:D,treesU16:L,isMobile:t});o.add(Ae.group);const In=fv(),Tn=mv(P,In,ct);o.add(Tn.group);const Mn=Uv(x,In,ct,Yt.userData.snowMixUniform);o.add(Mn.group);const ei=yv(t,ct);o.add(ei.mesh);const di=Ev(t);o.add(di.points);const dn=vv(Tn,y,ct,kt,ei,t,di);o.add(dn.group);const Xe=Ov({skiGraph:y,liftsData:P,landmarksData:x,treeObstacles:Ae.treeObstacles,sampleTerrainY:ct,sampleTerrainNormal:kt,sprayController:di});o.add(Xe.group);const ai=xv(J,V,t);o.add(ai.group),v.attachToScene(o,{skipObjects:[h,ge,ei.mesh,di.points,ai.group],spruceMat:Ae.treeMat});const Pi=document.getElementById("mode-slider"),Di=document.getElementById("mode-thumb"),Si=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),Qe=document.getElementById("dof-toggle-btn"),Ie=document.getElementById("menu-wrap"),en=document.getElementById("menu-toggle-btn"),bn=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),Ye=document.querySelector('#menu-dropdown [data-action="switch-season"]'),Sn=document.getElementById("season-menu-label"),b=document.getElementById("time-slider-wrap"),z=document.getElementById("time-knob"),K=document.getElementById("time-label"),$=document.getElementById("follow-pill"),W=document.getElementById("follow-status"),St=new w,Vt=new xt;let Zt=0,jt="winter",te="winter",le=!1,Xt=0;const Ce=2.2,ye=9;let Oe=0,Re=fa,ne=null;function ve(){return ne||(ne=Gv({summerImg:Y.image,surfaceImg:G.image,roadImg:N.image,landmarksData:x,widthU:J,heightU:V,sampleTerrainY:ct,sampleTerrainNormal:kt,isMobile:t}),v.attachToMaterial(ne.shrubMat,{normalBias:.02,depthBias:-15e-5}),o.add(ne.group),ne)}function je(H){const ht=$t.clamp(H,0,1),Ot=1-ht;Yt.userData.snowMixUniform.value=Ot,Ae.treeMat.userData.treeSnowUniform.value=Ot,Ae.treeMat.userData.treeScaleUniform.value=1+.1*ht,qt.userData.summerTUniform.value=ht;const ot=$t.smoothstep(ht,0,.55);ai.setSnowOpacity(1-ot);const Et=Ot>.35;if(Mn.setSnowVisible(Et),Tn.setSnowVisible(Et),ne||ht>.74){const se=ve(),Ge=$t.smoothstep(ht,.74,1);se.setGrowth(Ge)}}function Ue(H,{immediateBake:ht=!1,skipForestBake:Ot=!1,todOverride:ot=null}={}){a=$t.clamp(H,Bi,Xo);const Et=ot||ec(a,Oe);d.color.copy(Et.sunColor),d.intensity=Et.sunIntensity,d.shadow.radius=Et.dynamicShadowRadius,m.color.copy(Et.hemiSkyColor),m.groundColor.copy(Et.hemiGroundColor),m.intensity=Et.hemiIntensity,_.color.copy(Et.fillColor),_.intensity=Et.fillIntensity,n.toneMappingExposure=Et.exposure,o.fog.color.copy(Et.fogColor),document.body.style.background=`#${Et.fogColor.getHexString()}`;const se=h.material.uniforms;se.uZenith.value.copy(Et.zenithColor),se.uHorizon.value.copy(Et.horizonColor),se.uSunGlow.value.copy(Et.sunGlowColor),se.uStarAlpha.value=Et.starAlpha,se.uSunDir.value.copy(Et.sunDir);const Ge=$t.clamp((Et.sunIntensity*.24+Et.hemiIntensity*.55)/1.28,.36,1);Vt.copy(Et.snowColor).multiplyScalar(Ge),ai.setTimeColors(Et.mistColor,Et.snowColor,Et.mistOpacity),ei.setTimeColors(Et.fogColor,Et.trailTint),di.setTimeColors(Et.fogColor,Vt),Mn.setTimeColors(Et.fogColor,Vt),Mn.setNightGlow(Et.windowEmissive),v.setStaticShadowStrength(Et.staticShadowStrength);const Je=(a-Bi)/(Xo-Bi);z&&(z.style.left=`${Je*100}%`),K&&(K.textContent=Et.formatted),b&&(b.setAttribute("aria-valuenow",a.toFixed(2)),b.setAttribute("aria-valuetext",Et.formatted)),v.setSunDirection(Et.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Yt}),!Ot&&(ht?(Zt&&(cancelAnimationFrame(Zt),Zt=0),v.setSunDirection(Et.lightDir,{forestCtrl:Ae,skyDome:null,terrainMat:Yt})):(St.copy(Et.lightDir),Zt||(Zt=requestAnimationFrame(()=>{Zt=0,v.setSunDirection(St,{forestCtrl:Ae,skyDome:null,terrainMat:Yt})}))))}if(Ue(fa,{immediateBake:!0}),b){let H=!1;const ht=ot=>{const Et=b.getBoundingClientRect();if(Et.width<=1)return;const se=$t.clamp((ot-Et.left)/Et.width,0,1);Ue(Bi+se*(Xo-Bi))};b.addEventListener("pointerdown",ot=>{ot.stopPropagation(),ot.preventDefault(),H=!0,b.setPointerCapture(ot.pointerId),b.classList.add("is-dragging"),ht(ot.clientX)}),b.addEventListener("pointermove",ot=>{H&&(ot.stopPropagation(),ht(ot.clientX))});const Ot=ot=>{H&&(ot.stopPropagation(),H=!1,b.classList.remove("is-dragging"),b.hasPointerCapture(ot.pointerId)&&b.releasePointerCapture(ot.pointerId))};b.addEventListener("pointerup",Ot),b.addEventListener("pointercancel",Ot),b.addEventListener("keydown",ot=>{const Et=ot.shiftKey?1:.25;ot.key==="ArrowLeft"||ot.key==="ArrowDown"?(ot.preventDefault(),Ue(a-Et,{immediateBake:!0})):(ot.key==="ArrowRight"||ot.key==="ArrowUp")&&(ot.preventDefault(),Ue(a+Et,{immediateBake:!0}))})}let mn=!1,rn=null;const ke=document.getElementById("focus-ping"),zn=new w,Ke=new w;function kn(H,ht){ke&&(ke.style.left=`${H}px`,ke.style.top=`${ht}px`,ke.classList.remove("is-pinging"),ke.offsetWidth,ke.classList.add("is-pinging"))}function Un(H){mn=!!H,mn||(rn=null),Qe&&(Qe.classList.toggle("is-active",mn),Qe.setAttribute("aria-pressed",mn?"true":"false"))}Qe&&(Qe.addEventListener("pointerdown",H=>H.stopPropagation()),Qe.addEventListener("pointerup",H=>H.stopPropagation()),Qe.addEventListener("click",H=>{H.stopPropagation(),Un(!mn)}));let fn="mount",Be=null,yn=!1,sn=null;const yi=new w,ns=Dt.clone(),is=Ct.clone();let Rn="none",ss=0,Gi=.7;const gs=new w,os=new w,fi=new w,An=new w,Hi=new Zn,R=new Zn;let it=0;function bt(H){$&&($.style.display=H?"inline-flex":"none")}let _t=!1;function zt(H){_t=!!H,Ie&&Ie.classList.toggle("is-open",_t),en&&(en.classList.toggle("is-active",_t),en.setAttribute("aria-expanded",_t?"true":"false"))}function de(){bn&&bn.classList.toggle("is-active",yn)}function fe(H,ht=!0){de(),fn=H;let Ot=null;for(const ot of Si){const Et=ot.dataset.mode===H;ot.classList.toggle("is-active",Et),ot.setAttribute("aria-pressed",Et?"true":"false"),Et&&(Ot=ot)}Di&&Ot&&(ht||(Di.style.transition="none"),Di.style.width=`${Ot.offsetWidth}px`,Di.style.transform=`translateX(${Ot.offsetLeft}px)`,ht||(Di.offsetWidth,Di.style.transition=""))}requestAnimationFrame(()=>fe(fn,!1)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>fe(fn,!1));function me(H){const ht=dn.getActivePeople();if(ht.length===0)return-1;const Ot=[],ot=[];for(let se=0;se<ht.length;se++)ht[se].id!==H&&(ot.push(ht[se].id),(ht[se].state==="SKIING"||ht[se].state==="RIDING")&&Ot.push(ht[se].id));const Et=Ot.length>0?Ot:ot;return Et.length===0?ht[0].id:Et[Math.floor(Math.random()*Et.length)]}function Me(H){const ht=dn.getActivePeople()[H];if(!ht)return;Be===null&&!yn&&sn===null&&Rn!=="to_mount"&&(ns.copy(r.position),is.copy(lt)),sn=null,yn=!1,rn=null,Be=H,yi.copy(ht.pos),Q.enablePan=!1,Q.zoomToCursor=!1,Q.minDistance=2.6,Q.maxDistance=48,Q.minPolarAngle=$t.degToRad(15),Q.maxPolarAngle=$t.degToRad(82),Rn="to_follow",ss=0,Gi=.72,gs.copy(r.position),os.copy(Q.target),Hi.copy(r.quaternion),An.set(ht.pos.x,ht.pos.y+.25,ht.pos.z);const Ot=-Math.sin(ht.yaw),ot=-Math.cos(ht.yaw),Et=9.5,se=$t.degToRad(62),Ge=Et*Math.sin(se),Je=Et*Math.cos(se);fi.set(An.x+(Ot*.85-ot*.52)*Ge,Math.max(ct(An.x,An.z)+2.5,An.y+Je),An.z+(ot*.85+Ot*.52)*Ge),W&&(W.textContent=`Following #${H+1} - ${dn.getSkierStatus(H)}`),bt(!0),fe("follow")}function Fe(){if(jt==="summer")return;Be===null&&!yn&&sn===null&&Rn!=="to_mount"&&(ns.copy(r.position),is.copy(lt)),sn=null,Be=null,rn=null,yn=!0,yi.copy(Xe.pos),Q.enablePan=!1,Q.zoomToCursor=!1,Q.minDistance=1.6,Q.maxDistance=42,Q.minPolarAngle=$t.degToRad(15),Q.maxPolarAngle=$t.degToRad(82),Rn="to_follow_dog",ss=0,Gi=.72,gs.copy(r.position),os.copy(Q.target),Hi.copy(r.quaternion),An.set(Xe.pos.x,Xe.pos.y+.16,Xe.pos.z);const H=-Math.sin(Xe.yaw),ht=-Math.cos(Xe.yaw),Ot=6.2,ot=$t.degToRad(62),Et=Ot*Math.sin(ot),se=Ot*Math.cos(ot);fi.set(An.x+(H*.85-ht*.52)*Et,Math.max(ct(An.x,An.z)+1.8,An.y+se),An.z+(ht*.85+H*.52)*Et),W&&(W.textContent=`Following Dog - ${Xe.getStatusText()}`),bt(!0),fe("follow")}function At(H,ht,Ot,ot,Et,se,Ge,Je){Be===null&&!yn&&sn===null&&Rn!=="to_mount"&&(ns.copy(r.position),is.copy(lt)),Be=null,yn=!1,rn=null,sn=new w(Ot,ot,Et),Q.enablePan=!1,Q.zoomToCursor=!1,Q.minDistance=4.5,Q.maxDistance=120,Q.minPolarAngle=$t.degToRad(18),Q.maxPolarAngle=$t.degToRad(82),Rn="to_inspect",ss=0,Gi=.72,gs.copy(r.position),os.copy(Q.target),An.copy(sn),fi.set(Ot+se,Math.max(ct(Ot+se,Et+Je)+2,ot+Ge),Et+Je),bt(!1),fe(H)}function ce(){bt(!1),fe("mount"),!(Be===null&&!yn&&sn===null&&Rn==="none")&&(Be=null,yn=!1,sn=null,rn=null,Q.enablePan=!1,Q.zoomToCursor=!1,Q.minDistance=85,Q.maxDistance=460,Q.minPolarAngle=Lt,Q.maxPolarAngle=gt,Rn="to_mount",ss=0,Gi=.65,gs.copy(r.position),os.copy(Q.target),Hi.copy(r.quaternion),fi.copy(ns),An.copy(lt),T(ns,R))}function Rt(H){var ht,Ot;if(zt(!1),H==="mount")ce();else if(H==="top"){const ot=ct(-82,56);At("top","Summit Huts & 50m Radio Tower",-82,ot+1.2,56,14,10,-14)}else if(H==="seat"){const ot=((ht=x.mid_station)==null?void 0:ht.platform_pos)||((Ot=x.bridge)==null?void 0:Ot.p1)||[51,13.1,96.3],Et=ct(ot[0]+1.5,ot[2]+1);At("seat","Chairlift Spring, Bridge & 12-та станція",ot[0]+1,Et+.5,ot[2]+1,9,7,-10)}else if(H==="center"){const ot=ct(30.5,35.5);At("center","Center Бугель Base Huts",30.5,ot+.5,35.5,11,7.5,-11)}else if(H==="north"){const ot=ct(-24.5,-47.5);At("north","North Бугель Base Huts",-24.5,ot+.5,-47.5,10,7,-11)}else if(H==="west"){const ot=ct(-122,-49.5);At("west","West Бугель Base Huts",-122,ot+.5,-49.5,11,8,-12)}else if(H==="follow"){const ot=me(Be);ot>=0&&Me(ot)}}Pi&&(Pi.addEventListener("pointerdown",H=>H.stopPropagation()),Pi.addEventListener("pointerup",H=>H.stopPropagation()));for(const H of Si)H.addEventListener("click",ht=>{ht.stopPropagation(),Rt(H.dataset.mode)});Ie&&(Ie.addEventListener("pointerdown",H=>H.stopPropagation()),Ie.addEventListener("pointerup",H=>H.stopPropagation())),en&&en.addEventListener("click",H=>{H.stopPropagation(),zt(!_t)});function g(){le||(te=jt==="winter"?"summer":"winter",Re=a,le=!0,Xt=0,te==="summer"?(ve(),jt="summer",Tn.setSeason("summer"),dn.setSeason("summer"),Mn.setSeason("summer"),Xe.group.visible=!1,ei.mesh.visible=!1,bn&&(bn.style.display="none"),(yn||Be!==null)&&ce()):Be!==null&&ce(),Sn&&(Sn.textContent=te==="summer"?"Switch to Winter":"Switch to Summer"))}bn&&bn.addEventListener("click",H=>{H.stopPropagation(),zt(!1),Fe()}),Ye&&Ye.addEventListener("click",H=>{H.stopPropagation(),zt(!1),g()}),window.addEventListener("pointerdown",H=>{_t&&Ie&&!Ie.contains(H.target)&&zt(!1)}),window.addEventListener("keydown",H=>{if(H.key==="Escape"&&_t){zt(!1);return}H.key==="Escape"||H.key==="1"?Rt("mount"):H.key==="2"?Rt("top"):H.key==="3"?Rt("seat"):H.key==="4"?Rt("center"):H.key==="5"?Rt("north"):H.key==="6"?Rt("west"):H.key==="7"&&Rt("follow")}),Q.addEventListener("start",()=>{Rn!=="none"&&(Rn="none")});const ae=new hp,he=new Ee,Gt=new w,an=dn.pickableMeshes,ln=Xe.pickableMeshes;function dt(H,ht,Ot=28){const ot=n.domElement.getBoundingClientRect(),Et=H-ot.left,se=ht-ot.top;if(he.set(Et/ot.width*2-1,-(se/ot.height)*2+1),ae.setFromCamera(he,r),jt==="winter"&&!le&&ae.intersectObjects(ln,!1).length>0)return{type:"dog"};const Ge=ae.intersectObjects(an,!1);if(Ge.length>0&&Ge[0].instanceId!==void 0){const _n=dn.resolveSkierId(Ge[0].object,Ge[0].instanceId);if(_n>=0)return{type:"skier",id:_n}}let Je=null,Fn=1/0;if(jt==="winter"&&!le&&(Gt.set(Xe.pos.x,Xe.pos.y+.14,Xe.pos.z).project(r),Gt.z>=-1&&Gt.z<=1)){const _n=(Gt.x*.5+.5)*ot.width,ze=(-Gt.y*.5+.5)*ot.height,qe=Math.hypot(_n-Et,ze-se);qe<=Ot&&(Fn=qe+Gt.z*2,Je={type:"dog"})}const Pn=dn.getActivePeople();for(let _n=0;_n<Pn.length;_n++){const ze=Pn[_n].pos;if(Gt.set(ze.x,ze.y+.22,ze.z).project(r),Gt.z<-1||Gt.z>1)continue;const qe=(Gt.x*.5+.5)*ot.width,jn=(-Gt.y*.5+.5)*ot.height,Nn=Math.hypot(qe-Et,jn-se);if(Nn<=Ot){const On=Nn+Gt.z*2;On<Fn&&(Fn=On,Je={type:"skier",id:_n})}}return Je}function Se(H,ht){const Ot=n.domElement.getBoundingClientRect(),ot=H-Ot.left,Et=ht-Ot.top;he.set(ot/Ot.width*2-1,-(Et/Ot.height)*2+1),ae.setFromCamera(he,r);const se=[pe,Mn.group,Tn.group];re&&se.push(re);for(let Pn=0;Pn<Ae.chunks.length;Pn++){const _n=Ae.chunks[Pn];_n.mesh.visible&&ae.ray.intersectsBox(_n.bounds)&&se.push(_n.mesh)}const Je=ae.intersectObjects(se,!0).find(Pn=>!Pn.object.isPoints);if(Je)return Je.point.clone();const Fn=ae.intersectObject(ge,!1);return Fn.length>0?Fn[0].point.clone():null}let Ht=0,ue=0,_e=!1;n.domElement.addEventListener("pointerdown",H=>{Ht=H.clientX,ue=H.clientY,_e=!0}),n.domElement.addEventListener("pointermove",H=>{if(t||_e)return;const ht=dt(H.clientX,H.clientY,20);n.domElement.style.cursor=ht?"pointer":"grab"}),n.domElement.addEventListener("pointerup",H=>{if(_e=!1,Math.hypot(H.clientX-Ht,H.clientY-ue)>6||H.button===2)return;const Ot=dt(H.clientX,H.clientY,28);if((Ot==null?void 0:Ot.type)==="dog")Fe();else if((Ot==null?void 0:Ot.type)==="skier")Me(Ot.id);else if(mn&&Be===null&&!yn){const ot=Se(H.clientX,H.clientY);ot&&(rn=ot,kn(H.clientX,H.clientY))}}),window.addEventListener("resize",()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),s.setSize(window.innerWidth,window.innerHeight),fe(fn,!1)});function hn(H,ht,Ot,ot,Et,se){Rn="none",Be=null,yn=!1,rn=null,bt(!1),Q.target.set(H,ht,Ot);const Ge=new Jl(ot,$t.degToRad(Et),$t.degToRad(se)),Je=new w().setFromSpherical(Ge);r.position.copy(Q.target).add(Je),Q.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:r,controls:Q,nTrees:Ae.totalTrees,forestInfo:{totalTrees:Ae.totalTrees,baseTrees:Ae.baseTrees,extraTrees:Ae.extraTrees,chunkCount:Ae.chunks.length},nRoutes:y.routes.length,nLifts:P.length,setLiftActive:Tn.setLiftActive,switchSeason:g,getSeason:()=>jt,getShrubCount:()=>(ne==null?void 0:ne.totalShrubs)??0,nSkiers:dn.skiers.length,landmarks:x,enterFollowMode:Me,enterFollowDogMode:Fe,getCullingStats:()=>$e.getStats(),getShadowStats:()=>v.getStats(),getMacroDofState:()=>s.getState(),setDofEnabled:Un,isDofEnabled:()=>mn,getCustomFocusPoint:()=>rn?rn.toArray():null,setTimeOfDay:H=>Ue(H,{immediateBake:!0}),getTimeOfDay:()=>a,setSunDirection:(H,ht,Ot)=>v.setSunDirection(new w(H,ht,Ot),{forestCtrl:Ae,skyDome:h,terrainMat:Yt}),getDogState:()=>Xe.getStateSummary(),getDogScreenPos:()=>{const H=new w(Xe.pos.x,Xe.pos.y+.14,Xe.pos.z).project(r),ht=n.domElement.getBoundingClientRect();return{x:ht.left+(H.x*.5+.5)*ht.width,y:ht.top+(-H.y*.5+.5)*ht.height,ndcZ:H.z}},enterInspectLandmark:At,returnToMountView:ce,selectViewMode:Rt,getActiveMode:()=>fn,focusPoint:hn,getSkierSummary:H=>{const ht=dn.getActivePeople()[H];return ht?{id:ht.id,isAero:ht.isAero,state:ht.state,yaw:ht.yaw,skiPitch:ht.skiPitch}:null},findSkierByFilter:H=>{var ht;return((ht=dn.getActivePeople().find(H))==null?void 0:ht.id)??-1},getMountAngles:()=>{const H=r.position.x-lt.x,ht=r.position.y-lt.y,Ot=r.position.z-lt.z,ot=Math.hypot(H,ht,Ot)||1,Et=$t.radToDeg(Math.acos($t.clamp(ht/ot,-1,1))),se=new w(0,0,-1).applyQuaternion(r.quaternion),Ge=$t.radToDeg(Math.acos($t.clamp(-se.y,-1,1)));return{target:Q.target.toArray(),camPos:r.position.toArray(),orbitPolarDeg:Et,lookFromVertDeg:Ge}},getFollowedSkierId:()=>Be,getSkierScreenPos:H=>{const ht=dn.getActivePeople()[H];if(!ht)return null;const Ot=new w(ht.pos.x,ht.pos.y+.22,ht.pos.z).project(r),ot=n.domElement.getBoundingClientRect();return{x:ot.left+(Ot.x*.5+.5)*ot.width,y:ot.top+(-Ot.y*.5+.5)*ot.height,ndcZ:Ot.z}},getVisibleSkiers:()=>{const H=n.domElement.getBoundingClientRect(),ht=[],Ot=dn.getActivePeople();for(let ot=0;ot<Ot.length;ot++){const Et=Ot[ot],se=new w(Et.pos.x,Et.pos.y+.22,Et.pos.z).project(r);se.z>=-1&&se.z<=1&&Math.abs(se.x)<=.85&&Math.abs(se.y)<=.85&&ht.push({id:ot,x:H.left+(se.x*.5+.5)*H.width,y:H.top+(-se.y*.5+.5)*H.height,dist:r.position.distanceTo(Et.pos)})}return ht.sort((ot,Et)=>ot.dist-Et.dist),ht}};const $e=pv({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Le=new w,Ne=new w;let gn=performance.now();function En(H){requestAnimationFrame(En);const ht=Math.min(.05,(H-gn)/1e3);if(gn=H,$e.updateFromCamera(r),Ae.updateVisibility($e),ne&&ne.group.visible&&ne.updateVisibility($e),le){Xt+=ht;const ot=Math.min(1,Xt/Ce),Et=ot*ot*(3-2*ot);Oe=te==="summer"?Et:1-Et,je(Oe);const se=ot*ye%1,Ge=sx(se,Oe);Ue(Ge.hours,{skipForestBake:!0,todOverride:Ge}),ot>=1&&(le=!1,Oe=te==="summer"?1:0,je(Oe),te==="winter"&&(jt="winter",Tn.setSeason("winter"),dn.setSeason("winter"),Mn.setSeason("winter"),Xe.group.visible=!0,ei.mesh.visible=!0,bn&&(bn.style.display="")),Ue(Re,{immediateBake:!0}))}if(Tn.advanceLifts(ht),dn.updateSkiers(ht,H*.001,r.position,$e,Be),jt==="winter"&&(Xe.update(ht,H*.001,dn.skiers,r.position),ei.update(H*.001),di.update(H*.001,n.domElement.height)),Mn.updateLandmarks(H*.001),Tn.updateCarrierVisuals($e),ai.updateAtmosphere(ht),Rn!=="none"){ss+=ht;const ot=Math.min(1,ss/Gi),Et=1-Math.pow(1-ot,3);if(Rn==="to_follow"&&Be!==null){const se=dn.getActivePeople()[Be];se&&(Le.subVectors(se.pos,yi),An.add(Le),fi.add(Le),yi.copy(se.pos))}else Rn==="to_follow_dog"&&yn&&(Le.subVectors(Xe.pos,yi),An.add(Le),fi.add(Le),yi.copy(Xe.pos));Q.target.lerpVectors(os,An,Et),r.position.lerpVectors(gs,fi,Et),Rn==="to_mount"?r.quaternion.slerpQuaternions(Hi,R,Et):Q.update(),ot>=1&&(Rn==="to_mount"&&(Q.target.copy(lt),Q.update(),T(r.position,r.quaternion)),Rn="none")}else if(Be!==null){const ot=dn.getActivePeople()[Be];if(!ot)ce();else{Ne.set(ot.pos.x,ot.pos.y+.25,ot.pos.z),Le.subVectors(Ne,Q.target),Q.target.addScaledVector(Le,Math.min(1,ht*12)),r.position.addScaledVector(Le,Math.min(1,ht*12)),yi.copy(ot.pos),Q.update();const Et=ct(r.position.x,r.position.z);r.position.y<Et+1.1&&(r.position.y=Et+1.1,r.lookAt(Q.target)),H-it>180&&W&&(it=H,W.textContent=`Following #${Be+1} - ${dn.getSkierStatus(Be)}`)}}else if(yn){Ne.set(Xe.pos.x,Xe.pos.y+.16,Xe.pos.z),Le.subVectors(Ne,Q.target),Q.target.addScaledVector(Le,Math.min(1,ht*12)),r.position.addScaledVector(Le,Math.min(1,ht*12)),yi.copy(Xe.pos),Q.update();const ot=ct(r.position.x,r.position.z);r.position.y<ot+1&&(r.position.y=ot+1,r.lookAt(Q.target)),H-it>180&&W&&(it=H,W.textContent=`Following Dog - ${Xe.getStatusText()}`)}else if(sn!==null){Q.target.copy(sn),Q.update();const ot=ct(r.position.x,r.position.z);r.position.y<ot+1.5&&(r.position.y=ot+1.5,r.lookAt(Q.target))}else{Q.target.copy(lt),Q.update();const ot=ct(r.position.x,r.position.z);r.position.y<ot+2.5&&(r.position.y=ot+2.5),T(r.position,r.quaternion)}if(v.updateDynamicShadow(r,Q.target),Be!==null){const ot=dn.getActivePeople()[Be];ot?Ne.set(ot.pos.x,ot.pos.y+.25,ot.pos.z):Ne.copy(Q.target)}else yn?Ne.set(Xe.pos.x,Xe.pos.y+.16,Xe.pos.z):rn!==null?Ne.copy(rn):sn!==null?Ne.copy(Q.target):Ne.set(lt.x,38,lt.z);zn.set(0,0,-1).applyQuaternion(r.quaternion);const Ot=Math.max(r.near+.1,Ke.subVectors(Ne,r.position).dot(zn));s.render(o,r,{active:mn,focusDist:Ot,isDog:yn,dt:ht})}requestAnimationFrame(En)}ox().catch(i=>{console.error("Trostian 3D init failed:",i)});

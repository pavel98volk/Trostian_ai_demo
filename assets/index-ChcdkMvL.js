(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ec="174",ko={ROTATE:0,DOLLY:1,PAN:2},Oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,Oc=1,wd=2,nc=1,$u=2,vs=3,cs=0,yi=1,Zi=2,zs=0,Vo=1,Bc=2,kc=3,Vc=4,Ju=5,xs=100,bd=101,Ed=102,Td=103,Ad=104,Cd=200,Qu=201,Rd=202,Pd=203,pa=204,gr=205,Dd=206,Ld=207,Id=208,Ud=209,Fd=210,Nd=211,zd=212,Od=213,Bd=214,hl=0,dl=1,fl=2,Yo=3,pl=4,ml=5,gl=6,_l=7,th=0,kd=1,Vd=2,Os=0,Gd=1,Hd=2,Wd=3,eh=4,Xd=5,Yd=6,qd=7,nh=300,qo=301,Zo=302,vl=303,xl=304,va=306,oo=1e3,Si=1001,Ml=1002,li=1003,Zd=1004,Ar=1005,Oi=1006,Ra=1007,ro=1008,$i=1009,ih=1010,sh=1011,_r=1012,ic=1013,Bs=1014,ls=1015,Qo=1016,sc=1017,oc=1018,jo=1020,oh=35902,rh=1021,ah=1022,Bi=1023,lh=1024,ch=1025,ao=1026,Ko=1027,rc=1028,ac=1029,uh=1030,lc=1031,cc=1033,ra=33776,aa=33777,la=33778,ca=33779,Sl=35840,yl=35841,wl=35842,bl=35843,El=36196,Tl=37492,Al=37496,Cl=37808,Rl=37809,Pl=37810,Dl=37811,Ll=37812,Il=37813,Ul=37814,Fl=37815,Nl=37816,zl=37817,Ol=37818,Bl=37819,kl=37820,Vl=37821,ua=36492,Gl=36494,Hl=36495,hh=36283,Wl=36284,Xl=36285,Yl=36286,jd=3200,dh=3201,fh=0,ph=1,ji="",pi="srgb",$o="srgb-linear",ma="linear",bn="srgb",mo=7680,Gc=519,Kd=512,$d=513,Jd=514,mh=515,Qd=516,tf=517,ef=518,nf=519,ql=35044,rs=35048,Hc="300 es",Ms=2e3,ga=2001;class lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wc=1234567;const pr=Math.PI/180,vr=180/Math.PI;function Ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function uc(i,t){return(i%t+t)%t}function sf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function of(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function rf(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function af(i,t=1){return t-Math.abs(uc(i,t*2)-t)}function lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function uf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hf(i,t){return i+Math.random()*(t-i)}function df(i){return i*(.5-Math.random())}function ff(i){i!==void 0&&(Wc=i);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pf(i){return i*pr}function mf(i){return i*vr}function gf(i){return(i&i-1)===0&&i!==0}function _f(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),u=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),m=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jt={DEG2RAD:pr,RAD2DEG:vr,generateUUID:Ss,clamp:Ze,euclideanModulo:uc,mapLinear:sf,inverseLerp:of,lerp:mr,damp:rf,pingpong:af,smoothstep:lf,smootherstep:cf,randInt:uf,randFloat:hf,randFloatSpread:df,seededRandom:ff,degToRad:pf,radToDeg:mf,isPowerOfTwo:gf,ceilPowerOfTwo:_f,floorPowerOfTwo:vf,setQuaternionFromProperEuler:xf,normalize:xn,denormalize:Ki};class Se{constructor(t=0,e=0){Se.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(t,e,n,s,o,r,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],p=s[3],h=s[6],E=s[1],C=s[4],S=s[7],I=s[2],D=s[5],L=s[8];return o[0]=r*x+a*E+l*I,o[3]=r*p+a*C+l*D,o[6]=r*h+a*S+l*L,o[1]=c*x+u*E+d*I,o[4]=c*p+u*C+d*D,o[7]=c*h+u*S+d*L,o[2]=f*x+m*E+_*I,o[5]=f*p+m*C+_*D,o[8]=f*h+m*S+_*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*r-a*c,f=a*l-u*o,m=c*o-r*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*r)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*o-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new We;function gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){const i=xr("canvas");return i.style.display="block",i}const Xc={};function no(i){i in Xc||(Xc[i]=!0,console.warn(i))}function Sf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function yf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){const i={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===bn&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bn&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$o]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:n,transfer:bn,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),i}const cn=bf();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let go;class Ef{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{go===void 0&&(go=xr("canvas")),go.width=t.width,go.height=t.height;const n=go.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=go}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ys(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tf=0;class hc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Da(s[r].image)):o.push(Da(s[r]))}else o=Da(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ef.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Af=0;class ci extends lo{constructor(t=ci.DEFAULT_IMAGE,e=ci.DEFAULT_MAPPING,n=Si,s=Si,o=Oi,r=ro,a=Bi,l=$i,c=ci.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Ss(),this.name="",this.source=new hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=nh;ci.DEFAULT_ANISOTROPY=1;class In{constructor(t=0,e=0,n=0,s=1){In.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],_=l[9],x=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,S=(m+1)/2,I=(h+1)/2,D=(u+f)/4,L=(d+x)/4,R=(_+p)/4;return C>S&&C>I?C<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(C),s=D/n,o=L/n):S>I?S<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),n=D/s,o=R/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=L/o,s=R/o),this.set(n,s,o,e),this}let E=Math.sqrt((p-_)*(p-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(d-x)/E,this.z=(f-u)/E,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this.w=Ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this.w=Ze(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cf extends lo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new In(0,0,t,e),this.scissorTest=!1,this.viewport=new In(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ci(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ws extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _h extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rf extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $n{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=o[r+0],m=o[r+1],_=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==f||c!==m||u!==_){let p=1-a;const h=l*f+c*m+u*_+d*x,E=h>=0?1:-1,C=1-h*h;if(C>Number.EPSILON){const I=Math.sqrt(C),D=Math.atan2(I,h*E);p=Math.sin(p*D)/I,a=Math.sin(a*D)/I}const S=a*E;if(l=l*p+f*S,c=c*p+m*S,u=u*p+_*S,d=d*p+x*S,p===1-a){const I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=o[r],f=o[r+1],m=o[r+2],_=o[r+3];return t[e]=a*_+u*d+l*m-c*f,t[e+1]=l*_+u*f+c*d-a*m,t[e+2]=c*_+u*m+a*f-l*d,t[e+3]=u*_-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(o/2),f=l(n/2),m=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"YZX":this._x=f*u*d+c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d-f*m*_;break;case"XZY":this._x=f*u*d-c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),u=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*u,this.y=n+l*u+a*c-o*d,this.z=s+l*d+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const La=new w,Zc=new $n;class Ji{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Hi):Hi.fromBufferAttribute(o,r),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Rr.subVectors(this.max,ir),_o.subVectors(t.a,ir),vo.subVectors(t.b,ir),xo.subVectors(t.c,ir),As.subVectors(vo,_o),Cs.subVectors(xo,vo),Zs.subVectors(_o,xo);let e=[0,-As.z,As.y,0,-Cs.z,Cs.y,0,-Zs.z,Zs.y,As.z,0,-As.x,Cs.z,0,-Cs.x,Zs.z,0,-Zs.x,-As.y,As.x,0,-Cs.y,Cs.x,0,-Zs.y,Zs.x,0];return!Ia(e,_o,vo,xo,Rr)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,_o,vo,xo,Rr))?!1:(Pr.crossVectors(As,Cs),e=[Pr.x,Pr.y,Pr.z],Ia(e,_o,vo,xo,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ds=[new w,new w,new w,new w,new w,new w,new w,new w],Hi=new w,Cr=new Ji,_o=new w,vo=new w,xo=new w,As=new w,Cs=new w,Zs=new w,ir=new w,Rr=new w,Pr=new w,js=new w;function Ia(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){js.fromArray(i,o);const a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=n.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Pf=new Ji,sr=new w,Ua=new w;class Qi{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Ua)),this.expandByPoint(sr.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fs=new w,Fa=new w,Dr=new w,Rs=new w,Na=new w,Lr=new w,za=new w;class xa{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fa.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(Fa);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Dr),a=Rs.dot(this.direction),l=-Rs.dot(Dr),c=Rs.lengthSq(),u=Math.abs(1-r*r);let d,f,m,_;if(u>0)if(d=r*l-a,f=r*a-l,_=o*u,d>=0)if(f>=-_)if(f<=_){const x=1/u;d*=x,f*=x,m=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fa).addScaledVector(Dr,f),m}intersectSphere(t,e){fs.subVectors(t.center,this.origin);const n=fs.dot(this.direction),s=fs.dot(fs)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(o=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,n,s,o){Na.subVectors(e,t),Lr.subVectors(n,t),za.crossVectors(Na,Lr);let r=this.direction.dot(za),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Rs.subVectors(this.origin,t);const l=a*this.direction.dot(Lr.crossVectors(Rs,Lr));if(l<0)return null;const c=a*this.direction.dot(Na.cross(Rs));if(c<0||l+c>r)return null;const u=-a*Rs.dot(za);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(t,e,n,s,o,r,a,l,c,u,d,f,m,_,x,p){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,u,d,f,m,_,x,p)}set(t,e,n,s,o,r,a,l,c,u,d,f,m,_,x,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=_,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),o=1/Mo.setFromMatrixColumn(t,1).length(),r=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*u,m=r*d,_=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=_+m*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,m=l*d,_=c*u,x=c*d;e[0]=f+x*a,e[4]=_*a-m,e[8]=r*c,e[1]=r*d,e[5]=r*u,e[9]=-a,e[2]=m*a-_,e[6]=x+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,m=l*d,_=c*u,x=c*d;e[0]=f-x*a,e[4]=-r*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=r*u,e[9]=x-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,m=r*d,_=a*u,x=a*d;e[0]=l*u,e[4]=_*c-m,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,m=r*c,_=a*l,x=a*c;e[0]=l*u,e[4]=x-f*d,e[8]=_*d+m,e[1]=d,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*d+_,e[10]=f-x*d}else if(t.order==="XZY"){const f=r*l,m=r*c,_=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+x,e[5]=r*u,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Lf)}lookAt(t,e,n){const s=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ps.crossVectors(n,Ri),Ps.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ps.crossVectors(n,Ri)),Ps.normalize(),Ir.crossVectors(Ri,Ps),s[0]=Ps.x,s[4]=Ir.x,s[8]=Ri.x,s[1]=Ps.y,s[5]=Ir.y,s[9]=Ri.y,s[2]=Ps.z,s[6]=Ir.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],p=n[10],h=n[14],E=n[3],C=n[7],S=n[11],I=n[15],D=s[0],L=s[4],R=s[8],y=s[12],M=s[1],F=s[5],k=s[9],N=s[13],H=s[2],G=s[6],q=s[10],K=s[14],B=s[3],Q=s[7],O=s[11],rt=s[15];return o[0]=r*D+a*M+l*H+c*B,o[4]=r*L+a*F+l*G+c*Q,o[8]=r*R+a*k+l*q+c*O,o[12]=r*y+a*N+l*K+c*rt,o[1]=u*D+d*M+f*H+m*B,o[5]=u*L+d*F+f*G+m*Q,o[9]=u*R+d*k+f*q+m*O,o[13]=u*y+d*N+f*K+m*rt,o[2]=_*D+x*M+p*H+h*B,o[6]=_*L+x*F+p*G+h*Q,o[10]=_*R+x*k+p*q+h*O,o[14]=_*y+x*N+p*K+h*rt,o[3]=E*D+C*M+S*H+I*B,o[7]=E*L+C*F+S*G+I*Q,o[11]=E*R+C*k+S*q+I*O,o[15]=E*y+C*N+S*K+I*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],m=t[14],_=t[3],x=t[7],p=t[11],h=t[15];return _*(+o*l*d-s*c*d-o*a*f+n*c*f+s*a*m-n*l*m)+x*(+e*l*m-e*c*f+o*r*f-s*r*m+s*c*u-o*l*u)+p*(+e*c*d-e*a*m-o*r*d+n*r*m+o*a*u-n*c*u)+h*(-s*a*u-e*l*d+e*a*f+s*r*d-n*r*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],m=t[11],_=t[12],x=t[13],p=t[14],h=t[15],E=d*p*c-x*f*c+x*l*m-a*p*m-d*l*h+a*f*h,C=_*f*c-u*p*c-_*l*m+r*p*m+u*l*h-r*f*h,S=u*x*c-_*d*c+_*a*m-r*x*m-u*a*h+r*d*h,I=_*d*l-u*x*l-_*a*f+r*x*f+u*a*p-r*d*p,D=e*E+n*C+s*S+o*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/D;return t[0]=E*L,t[1]=(x*f*o-d*p*o-x*s*m+n*p*m+d*s*h-n*f*h)*L,t[2]=(a*p*o-x*l*o+x*s*c-n*p*c-a*s*h+n*l*h)*L,t[3]=(d*l*o-a*f*o-d*s*c+n*f*c+a*s*m-n*l*m)*L,t[4]=C*L,t[5]=(u*p*o-_*f*o+_*s*m-e*p*m-u*s*h+e*f*h)*L,t[6]=(_*l*o-r*p*o-_*s*c+e*p*c+r*s*h-e*l*h)*L,t[7]=(r*f*o-u*l*o+u*s*c-e*f*c-r*s*m+e*l*m)*L,t[8]=S*L,t[9]=(_*d*o-u*x*o-_*n*m+e*x*m+u*n*h-e*d*h)*L,t[10]=(r*x*o-_*a*o+_*n*c-e*x*c-r*n*h+e*a*h)*L,t[11]=(u*a*o-r*d*o-u*n*c+e*d*c+r*n*m-e*a*m)*L,t[12]=I*L,t[13]=(u*x*s-_*d*s+_*n*f-e*x*f-u*n*p+e*d*p)*L,t[14]=(_*a*s-r*x*s-_*n*l+e*x*l+r*n*p-e*a*p)*L,t[15]=(r*d*s-u*a*s+u*n*l-e*d*l-r*n*f+e*a*f)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,d=a+a,f=o*c,m=o*u,_=o*d,x=r*u,p=r*d,h=a*d,E=l*c,C=l*u,S=l*d,I=n.x,D=n.y,L=n.z;return s[0]=(1-(x+h))*I,s[1]=(m+S)*I,s[2]=(_-C)*I,s[3]=0,s[4]=(m-S)*D,s[5]=(1-(f+h))*D,s[6]=(p+E)*D,s[7]=0,s[8]=(_+C)*L,s[9]=(p-E)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Mo.set(s[0],s[1],s[2]).length();const r=Mo.set(s[4],s[5],s[6]).length(),a=Mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Wi.copy(this);const c=1/o,u=1/r,d=1/a;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=d,Wi.elements[9]*=d,Wi.elements[10]*=d,e.setFromRotationMatrix(Wi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Ms){const l=this.elements,c=2*o/(e-t),u=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(a===Ms)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===ga)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Ms){const l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(r-o),f=(e+t)*c,m=(n+s)*u;let _,x;if(a===Ms)_=(r+o)*d,x=-2*d;else if(a===ga)_=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mo=new w,Wi=new Ve,Df=new w(0,0,0),Lf=new w(1,1,1),Ps=new w,Ir=new w,Ri=new w,jc=new Ve,Kc=new $n;class Ii{constructor(t=0,e=0,n=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let If=0;const $c=new w,So=new $n,ps=new Ve,Ur=new w,or=new w,Uf=new w,Ff=new $n,Jc=new w(1,0,0),Qc=new w(0,1,0),tu=new w(0,0,1),eu={type:"added"},Nf={type:"removed"},yo={type:"childadded",child:null},Oa={type:"childremoved",child:null};class Xn extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xn.DEFAULT_UP.clone();const t=new w,e=new Ii,n=new $n,s=new w(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new We}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(or,Ur,this.up):ps.lookAt(Ur,or,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),So.setFromRotationMatrix(ps),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),d=r(t.shapes),f=r(t.skeletons),m=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Xn.DEFAULT_UP=new w(0,1,0);Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xi=new w,ms=new w,Ba=new w,gs=new w,wo=new w,bo=new w,nu=new w,ka=new w,Va=new w,Ga=new w,Ha=new In,Wa=new In,Xa=new In;class Ni{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xi.subVectors(t,e),s.cross(Xi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Xi.subVectors(s,e),ms.subVectors(n,e),Ba.subVectors(t,e);const r=Xi.dot(Xi),a=Xi.dot(ms),l=Xi.dot(Ba),c=ms.dot(ms),u=ms.dot(Ba),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,m=(c*l-a*u)*f,_=(r*u-a*l)*f;return o.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,gs.x),l.addScaledVector(r,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ha.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ha.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ha,o.x),r.addScaledVector(Wa,o.y),r.addScaledVector(Xa,o.z),r}static isFrontFacing(t,e,n,s){return Xi.subVectors(n,e),ms.subVectors(t,e),Xi.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Xi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ni.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;wo.subVectors(s,n),bo.subVectors(o,n),ka.subVectors(t,n);const l=wo.dot(ka),c=bo.dot(ka);if(l<=0&&c<=0)return e.copy(n);Va.subVectors(t,s);const u=wo.dot(Va),d=bo.dot(Va);if(u>=0&&d<=u)return e.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(wo,r);Ga.subVectors(t,o);const m=wo.dot(Ga),_=bo.dot(Ga);if(_>=0&&m<=_)return e.copy(o);const x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(bo,a);const p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return nu.subVectors(o,s),a=(d-u)/(d-u+(m-_)),e.copy(s).addScaledVector(nu,a);const h=1/(p+x+f);return r=x*h,a=f*h,e.copy(n).addScaledVector(wo,r).addScaledVector(bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,cn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=cn.workingColorSpace){return this.r=t,this.g=e,this.b=n,cn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=cn.workingColorSpace){if(t=uc(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ya(r,o,t+1/3),this.g=Ya(r,o,t),this.b=Ya(r,o,t-1/3)}return cn.toWorkingColorSpace(this,s),this}setStyle(t,e=pi){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){const n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return cn.fromWorkingColorSpace(fi.copy(this),t),Math.round(Ze(fi.r*255,0,255))*65536+Math.round(Ze(fi.g*255,0,255))*256+Math.round(Ze(fi.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=cn.workingColorSpace){cn.fromWorkingColorSpace(fi.copy(this),e);const n=fi.r,s=fi.g,o=fi.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=u<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=cn.workingColorSpace){return cn.fromWorkingColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=pi){cn.fromWorkingColorSpace(fi.copy(this),t);const e=fi.r,n=fi.g,s=fi.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Fr);const n=mr(Ds.h,Fr.h,e),s=mr(Ds.s,Fr.s,e),o=mr(Ds.l,Fr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fi=new yt;yt.NAMES=vh;let zf=0;class ks extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Vo,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=gr,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vo&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fc extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kn=new w,Nr=new Se;let Of=0;class Me{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=ls,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix3(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),o=xn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}}class xh extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mh extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ui extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Bf=0;const Ui=new Ve,qa=new Xn,Eo=new w,Pi=new Ji,rr=new Ji,ri=new w;class An extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?Mh:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new We().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,n){return Ui.makeTranslation(t,e,n),this.applyMatrix4(Ui),this}scale(t,e,n){return Ui.makeScale(t,e,n),this.applyMatrix4(Ui),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ui(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Pi.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(Pi.min,rr.min),Pi.expandByPoint(ri),ri.addVectors(Pi.max,rr.max),Pi.expandByPoint(ri)):(Pi.expandByPoint(rr.min),Pi.expandByPoint(rr.max))}Pi.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)ri.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ri.fromBufferAttribute(a,c),l&&(Eo.fromBufferAttribute(t,c),ri.add(Eo)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new w,l[R]=new w;const c=new w,u=new w,d=new w,f=new Se,m=new Se,_=new Se,x=new w,p=new w;function h(R,y,M){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),d.fromBufferAttribute(n,M),f.fromBufferAttribute(o,R),m.fromBufferAttribute(o,y),_.fromBufferAttribute(o,M),u.sub(c),d.sub(c),m.sub(f),_.sub(f);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(F),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(F),a[R].add(x),a[y].add(x),a[M].add(x),l[R].add(p),l[y].add(p),l[M].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,y=E.length;R<y;++R){const M=E[R],F=M.start,k=M.count;for(let N=F,H=F+k;N<H;N+=3)h(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const C=new w,S=new w,I=new w,D=new w;function L(R){I.fromBufferAttribute(s,R),D.copy(I);const y=a[R];C.copy(y),C.sub(I.multiplyScalar(I.dot(y))).normalize(),S.crossVectors(D,y);const F=S.dot(l[R])<0?-1:1;r.setXYZW(R,C.x,C.y,C.z,F)}for(let R=0,y=E.length;R<y;++R){const M=E[R],F=M.start,k=M.count;for(let N=F,H=F+k;N<H;N+=3)L(t.getX(N+0)),L(t.getX(N+1)),L(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new w,o=new w,r=new w,a=new w,l=new w,c=new w,u=new w,d=new w;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let h=0;h<u;h++)f[_++]=c[m++]}return new Me(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new An,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],d=o[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const iu=new Ve,Ks=new xa,zr=new Qi,su=new w,Or=new w,Br=new w,kr=new w,Za=new w,Vr=new w,ou=new w,Gr=new w;class xe extends Xn{constructor(t=new An,e=new fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Vr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],d=o[l];u!==0&&(Za.fromBufferAttribute(d,t),r?Vr.addScaledVector(Za,u):Vr.addScaledVector(Za.sub(e),u))}e.add(Vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(o),Ks.copy(t.ray).recast(t.near),!(zr.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(zr,su)===null||Ks.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(o).invert(),Ks.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){const p=f[_],h=r[p.materialIndex],E=Math.max(p.start,m.start),C=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=E,I=C;S<I;S+=3){const D=a.getX(S),L=a.getX(S+1),R=a.getX(S+2);s=Hr(this,h,t,n,c,u,d,D,L,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=_,h=x;p<h;p+=3){const E=a.getX(p),C=a.getX(p+1),S=a.getX(p+2);s=Hr(this,r,t,n,c,u,d,E,C,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){const p=f[_],h=r[p.materialIndex],E=Math.max(p.start,m.start),C=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=E,I=C;S<I;S+=3){const D=S,L=S+1,R=S+2;s=Hr(this,h,t,n,c,u,d,D,L,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=_,h=x;p<h;p+=3){const E=p,C=p+1,S=p+2;s=Hr(this,r,t,n,c,u,d,E,C,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function kf(i,t,e,n,s,o,r,a){let l;if(t.side===yi?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===cs,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:i}}function Hr(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Or),i.getVertexPosition(l,Br),i.getVertexPosition(c,kr);const u=kf(i,t,e,n,Or,Br,kr,ou);if(u){const d=new w;Ni.getBarycoord(ou,Or,Br,kr,d),s&&(u.uv=Ni.getInterpolatedAttribute(s,a,l,c,d,new Se)),o&&(u.uv1=Ni.getInterpolatedAttribute(o,a,l,c,d,new Se)),r&&(u.normal=Ni.getInterpolatedAttribute(r,a,l,c,d,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new w,materialIndex:0};Ni.getNormal(Or,Br,kr,f.normal),u.face=f,u.barycoord=d}return u}class Ce extends An{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new ui(c,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(d,2));function _(x,p,h,E,C,S,I,D,L,R,y){const M=S/L,F=I/R,k=S/2,N=I/2,H=D/2,G=L+1,q=R+1;let K=0,B=0;const Q=new w;for(let O=0;O<q;O++){const rt=O*F-N;for(let wt=0;wt<G;wt++){const Yt=wt*M-k;Q[x]=Yt*E,Q[p]=rt*C,Q[h]=H,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[p]=0,Q[h]=D>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(wt/L),d.push(1-O/R),K+=1}}for(let O=0;O<R;O++)for(let rt=0;rt<L;rt++){const wt=f+rt+G*O,Yt=f+rt+G*(O+1),Z=f+(rt+1)+G*(O+1),at=f+(rt+1)+G*O;l.push(wt,Yt,at),l.push(Yt,Z,at),B+=6}a.addGroup(m,B,y),m+=B,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Jo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mi(i){const t={};for(let e=0;e<i.length;e++){const n=Jo(i[e]);for(const s in n)t[s]=n[s]}return t}function Vf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:cn.workingColorSpace}const Gf={clone:Jo,merge:Mi};var Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jo(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yh extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Ms}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ls=new w,ru=new Se,au=new Se;class Fi extends yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,ru,au),e.subVectors(au,ru)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const To=-90,Ao=1;class Xf extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fi(To,Ao,t,e);s.layers=this.layers,this.add(s);const o=new Fi(To,Ao,t,e);o.layers=this.layers,this.add(o);const r=new Fi(To,Ao,t,e);r.layers=this.layers,this.add(r);const a=new Fi(To,Ao,t,e);a.layers=this.layers,this.add(a);const l=new Fi(To,Ao,t,e);l.layers=this.layers,this.add(l);const c=new Fi(To,Ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ms)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class wh extends ci{constructor(t,e,n,s,o,r,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:qo,super(t,e,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yf extends ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),o=new Ci({name:"CubemapFromEquirect",uniforms:Jo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yi,blending:zs});o.uniforms.tEquirect.value=e;const r=new xe(s,o),a=e.minFilter;return e.minFilter===ro&&(e.minFilter=Oi),new Xf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class ai extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qf={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),h=this._getHandJoint(c,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new pc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bh extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xi=new w;class _a{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ki(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),o=xn(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Eh extends ks{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Co;const ar=new w,Ro=new w,Po=new w,Do=new Se,lr=new Se,Th=new Ve,Wr=new w,cr=new w,Xr=new w,lu=new Se,Ka=new Se,cu=new Se;class jf extends Xn{constructor(t=new Eh){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new An;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zf(e,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new _a(n,3,0,!1)),Co.setAttribute("uv",new _a(n,2,3,!1))}this.geometry=Co,this.material=t,this.center=new Se(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),Th.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Po.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Yr(Wr.set(-.5,-.5,0),Po,r,Ro,s,o),Yr(cr.set(.5,-.5,0),Po,r,Ro,s,o),Yr(Xr.set(.5,.5,0),Po,r,Ro,s,o),lu.set(0,0),Ka.set(1,0),cu.set(1,1);let a=t.ray.intersectTriangle(Wr,cr,Xr,!1,ar);if(a===null&&(Yr(cr.set(-.5,.5,0),Po,r,Ro,s,o),Ka.set(0,1),a=t.ray.intersectTriangle(Wr,Xr,cr,!1,ar),a===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:Ni.getInterpolation(ar,Wr,cr,Xr,lu,Ka,cu,new Se),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yr(i,t,e,n,s,o){Do.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lr.x=o*Do.x-s*Do.y,lr.y=s*Do.x+o*Do.y):lr.copy(Do),i.copy(t),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(Th)}class Kf extends ci{constructor(t=null,e=1,n=1,s,o,r,a,l,c=li,u=li,d,f){super(null,r,a,l,c,u,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Lo=new Ve,uu=new Ve,qr=[],hu=new Ji,$f=new Ve,ur=new xe,hr=new Qi;class Li extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lo),hu.copy(t.boundingBox).applyMatrix4(Lo),this.boundingBox.union(hu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lo),hr.copy(t.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Lo),uu.multiplyMatrices(n,Lo),ur.matrixWorld=uu,ur.raycast(t,qr);for(let r=0,a=qr.length;r<a;r++){const l=qr[r];l.instanceId=o,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kf(new Float32Array(s*this.count),s,this.count,rc,ls));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $a=new w,Jf=new w,Qf=new We;class Fs{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$a.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qf.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new Qi,Zr=new w;class Ho{constructor(t=new Fs,e=new Fs,n=new Fs,s=new Fs,o=new Fs,r=new Fs){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ms){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],_=s[9],x=s[10],p=s[11],h=s[12],E=s[13],C=s[14],S=s[15];if(n[0].setComponents(l-o,f-c,p-m,S-h).normalize(),n[1].setComponents(l+o,f+c,p+m,S+h).normalize(),n[2].setComponents(l+r,f+u,p+_,S+E).normalize(),n[3].setComponents(l-r,f-u,p-_,S-E).normalize(),n[4].setComponents(l-a,f-d,p-x,S-C).normalize(),e===Ms)n[5].setComponents(l+a,f+d,p+x,S+C).normalize();else if(e===ga)n[5].setComponents(a,d,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ah extends ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const du=new Ve,Zl=new xa,jr=new Qi,Kr=new w;class Ch extends Xn{constructor(t=new An,e=new Ah){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=o,t.ray.intersectsSphere(jr)===!1)return;du.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(du);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,x=m;_<x;_++){const p=c.getX(_);Kr.fromBufferAttribute(d,p),fu(Kr,p,l,s,t,e,this)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,x=m;_<x;_++)Kr.fromBufferAttribute(d,_),fu(Kr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function fu(i,t,e,n,s,o,r){const a=Zl.distanceSqToPoint(i);if(a<e){const l=new w;Zl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class jl extends ci{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mc extends ci{constructor(t,e,n,s,o,r,a,l,c,u=ao){if(u!==ao&&u!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ao&&(n=Bs),n===void 0&&u===Ko&&(n=jo),super(null,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wn extends An{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],d=[],f=[],m=[];let _=0;const x=[],p=n/2;let h=0;E(),r===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new ui(d,3)),this.setAttribute("normal",new ui(f,3)),this.setAttribute("uv",new ui(m,2));function E(){const S=new w,I=new w;let D=0;const L=(e-t)/n;for(let R=0;R<=o;R++){const y=[],M=R/o,F=M*(e-t)+t;for(let k=0;k<=s;k++){const N=k/s,H=N*l+a,G=Math.sin(H),q=Math.cos(H);I.x=F*G,I.y=-M*n+p,I.z=F*q,d.push(I.x,I.y,I.z),S.set(G,L,q).normalize(),f.push(S.x,S.y,S.z),m.push(N,1-M),y.push(_++)}x.push(y)}for(let R=0;R<s;R++)for(let y=0;y<o;y++){const M=x[y][R],F=x[y+1][R],k=x[y+1][R+1],N=x[y][R+1];(t>0||y!==0)&&(u.push(M,F,N),D+=3),(e>0||y!==o-1)&&(u.push(F,k,N),D+=3)}c.addGroup(h,D,0),h+=D}function C(S){const I=_,D=new Se,L=new w;let R=0;const y=S===!0?t:e,M=S===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),_++;const F=_;for(let k=0;k<=s;k++){const H=k/s*l+a,G=Math.cos(H),q=Math.sin(H);L.x=y*q,L.y=p*M,L.z=y*G,d.push(L.x,L.y,L.z),f.push(0,M,0),D.x=G*.5+.5,D.y=q*.5*M+.5,m.push(D.x,D.y),_++}for(let k=0;k<s;k++){const N=I+k,H=F+k;S===!0?u.push(H,H+1,N):u.push(H+1,H,N),R+=3}c.addGroup(h,R,S===!0?1:2),h+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qi extends Wn{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gc extends An{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),u(),this.setAttribute("position",new ui(o,3)),this.setAttribute("normal",new ui(o.slice(),3)),this.setAttribute("uv",new ui(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const C=new w,S=new w,I=new w;for(let D=0;D<e.length;D+=3)m(e[D+0],C),m(e[D+1],S),m(e[D+2],I),l(C,S,I,E)}function l(E,C,S,I){const D=I+1,L=[];for(let R=0;R<=D;R++){L[R]=[];const y=E.clone().lerp(S,R/D),M=C.clone().lerp(S,R/D),F=D-R;for(let k=0;k<=F;k++)k===0&&R===D?L[R][k]=y:L[R][k]=y.clone().lerp(M,k/F)}for(let R=0;R<D;R++)for(let y=0;y<2*(D-R)-1;y++){const M=Math.floor(y/2);y%2===0?(f(L[R][M+1]),f(L[R+1][M]),f(L[R][M])):(f(L[R][M+1]),f(L[R+1][M+1]),f(L[R+1][M]))}}function c(E){const C=new w;for(let S=0;S<o.length;S+=3)C.x=o[S+0],C.y=o[S+1],C.z=o[S+2],C.normalize().multiplyScalar(E),o[S+0]=C.x,o[S+1]=C.y,o[S+2]=C.z}function u(){const E=new w;for(let C=0;C<o.length;C+=3){E.x=o[C+0],E.y=o[C+1],E.z=o[C+2];const S=p(E)/2/Math.PI+.5,I=h(E)/Math.PI+.5;r.push(S,1-I)}_(),d()}function d(){for(let E=0;E<r.length;E+=6){const C=r[E+0],S=r[E+2],I=r[E+4],D=Math.max(C,S,I),L=Math.min(C,S,I);D>.9&&L<.1&&(C<.2&&(r[E+0]+=1),S<.2&&(r[E+2]+=1),I<.2&&(r[E+4]+=1))}}function f(E){o.push(E.x,E.y,E.z)}function m(E,C){const S=E*3;C.x=t[S+0],C.y=t[S+1],C.z=t[S+2]}function _(){const E=new w,C=new w,S=new w,I=new w,D=new Se,L=new Se,R=new Se;for(let y=0,M=0;y<o.length;y+=9,M+=6){E.set(o[y+0],o[y+1],o[y+2]),C.set(o[y+3],o[y+4],o[y+5]),S.set(o[y+6],o[y+7],o[y+8]),D.set(r[M+0],r[M+1]),L.set(r[M+2],r[M+3]),R.set(r[M+4],r[M+5]),I.copy(E).add(C).add(S).divideScalar(3);const F=p(I);x(D,M+0,E,F),x(L,M+2,C,F),x(R,M+4,S,F)}}function x(E,C,S,I){I<0&&E.x===1&&(r[C]=E.x-1),S.x===0&&S.z===0&&(r[C]=I/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function h(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.vertices,t.indices,t.radius,t.details)}}class Wo extends gc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class tr extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,f=e/l,m=[],_=[],x=[],p=[];for(let h=0;h<u;h++){const E=h*f-r;for(let C=0;C<c;C++){const S=C*d-o;_.push(S,-E,0),x.push(0,0,1),p.push(C/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<a;E++){const C=E+c*h,S=E+c*(h+1),I=E+1+c*(h+1),D=E+1+c*h;m.push(C,S,D),m.push(S,I,D)}this.setIndex(m),this.setAttribute("position",new ui(_,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mr extends An{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],d=new w,f=new w,m=[],_=[],x=[],p=[];for(let h=0;h<=n;h++){const E=[],C=h/n;let S=0;h===0&&r===0?S=.5/e:h===n&&l===Math.PI&&(S=-.5/e);for(let I=0;I<=e;I++){const D=I/e;d.x=-t*Math.cos(s+D*o)*Math.sin(r+C*a),d.y=t*Math.cos(r+C*a),d.z=t*Math.sin(s+D*o)*Math.sin(r+C*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(D+S,1-C),E.push(c++)}u.push(E)}for(let h=0;h<n;h++)for(let E=0;E<e;E++){const C=u[h][E+1],S=u[h][E],I=u[h+1][E],D=u[h+1][E+1];(h!==0||r>0)&&m.push(C,S,D),(h!==n-1||l<Math.PI)&&m.push(S,I,D)}this.setIndex(m),this.setAttribute("position",new ui(_,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rh extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tp extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const pu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ep{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const np=new ep;class _c{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_c.DEFAULT_MATERIAL_NAME="__DEFAULT";class ip extends _c{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=pu.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=xr("img");function l(){u(),pu.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(d){u(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class sp extends _c{constructor(t){super(t)}load(t,e,n,s){const o=new ci,r=new ip(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Ph extends Xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class op extends Ph{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new Ve,mu=new w,gu=new w;class rp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new In(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ma extends yh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ap extends rp{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _u extends Ph{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lp extends An{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cp extends Fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const vu=new Ve;class up{constructor(t,e,n=0,s=1/0){this.ray=new xa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return Kl(t,this,n,e),n.sort(xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Kl(t[s],this,n,e);return n.sort(xu),n}}function xu(i,t){return i.distance-t.distance}function Kl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Kl(o[r],t,e,!0)}}class $l{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hp extends lo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Mu(i,t,e,n){const s=dp(n);switch(e){case rh:return i*t;case lh:return i*t;case ch:return i*t*2;case rc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case bl:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hh:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(i){switch(i){case $i:case ih:return{byteLength:1,components:1};case _r:case sh:case Qo:return{byteLength:2,components:1};case sc:case oc:return{byteLength:2,components:4};case Bs:case ic:case ls:return{byteLength:4,components:1};case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function fp(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const x=d[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var pp=`#ifdef USE_ALPHAHASH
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
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,He={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:xp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:yp,batching_vertex:wp,begin_vertex:bp,beginnormal_vertex:Ep,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Lp,color_fragment:Ip,color_pars_fragment:Up,color_pars_vertex:Fp,color_vertex:Np,common:zp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Hp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:Yp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Zp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:rm,envmap_vertex:Kp,fog_vertex:$p,fog_pars_vertex:Jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:om,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:um,lights_physical_fragment:hm,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:xm,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:ym,map_particle_pars_fragment:wm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Pm,normal_fragment_begin:Dm,normal_fragment_maps:Lm,normal_pars_fragment:Im,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Hm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:Ym,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Km,shadowmap_vertex:$m,shadowmask_pars_fragment:Jm,skinbase_vertex:Qm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:o0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:u0,uv_vertex:h0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:v0,depth_vert:x0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:y0,equirect_vert:w0,equirect_frag:b0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:P0,meshmatcap_vert:D0,meshmatcap_frag:L0,meshnormal_vert:I0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:N0,meshphysical_vert:z0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:k0,points_vert:V0,points_frag:G0,shadow_vert:H0,shadow_frag:W0,sprite_vert:X0,sprite_frag:Y0},ne={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},as={basic:{uniforms:Mi([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Mi([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new yt(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Mi([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Mi([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Mi([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new yt(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Mi([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Mi([ne.points,ne.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Mi([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Mi([ne.common,ne.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Mi([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Mi([ne.sprite,ne.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Mi([ne.common,ne.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Mi([ne.lights,ne.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};as.physical={uniforms:Mi([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const $r={r:0,b:0,g:0},Js=new Ii,q0=new Ve;function Z0(i,t,e,n,s,o,r){const a=new yt(0);let l=o===!0?0:1,c,u,d=null,f=0,m=null;function _(C){let S=C.isScene===!0?C.background:null;return S&&S.isTexture&&(S=(C.backgroundBlurriness>0?e:t).get(S)),S}function x(C){let S=!1;const I=_(C);I===null?h(a,l):I&&I.isColor&&(h(I,1),S=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(C,S){const I=_(S);I&&(I.isCubeTexture||I.mapping===va)?(u===void 0&&(u=new xe(new Ce(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Jo(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Js.copy(S.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Js)),u.material.toneMapped=cn.getTransfer(I.colorSpace)!==bn,(d!==I||f!==I.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new xe(new tr(2,2),new Ci({name:"BackgroundMaterial",uniforms:Jo(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=cn.getTransfer(I.colorSpace)!==bn,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function h(C,S){C.getRGB($r,Sh(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,S,r)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,S=1){a.set(C),l=S,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,h(a,l)},render:x,addToRenderList:p,dispose:E}}function j0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(M,F,k,N,H){let G=!1;const q=d(N,k,F);o!==q&&(o=q,c(o.object)),G=m(M,N,k,H),G&&_(M,N,k,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,S(M,F,k,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,F,k){const N=k.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let G=H[F.id];G===void 0&&(G={},H[F.id]=G);let q=G[N];return q===void 0&&(q=f(l()),G[N]=q),q}function f(M){const F=[],k=[],N=[];for(let H=0;H<e;H++)F[H]=0,k[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:N,object:M,attributes:{},index:null}}function m(M,F,k,N){const H=o.attributes,G=F.attributes;let q=0;const K=k.getAttributes();for(const B in K)if(K[B].location>=0){const O=H[B];let rt=G[B];if(rt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),O===void 0||O.attribute!==rt||rt&&O.data!==rt.data)return!0;q++}return o.attributesNum!==q||o.index!==N}function _(M,F,k,N){const H={},G=F.attributes;let q=0;const K=k.getAttributes();for(const B in K)if(K[B].location>=0){let O=G[B];O===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(O=M.instanceColor));const rt={};rt.attribute=O,O&&O.data&&(rt.data=O.data),H[B]=rt,q++}o.attributes=H,o.attributesNum=q,o.index=N}function x(){const M=o.newAttributes;for(let F=0,k=M.length;F<k;F++)M[F]=0}function p(M){h(M,0)}function h(M,F){const k=o.newAttributes,N=o.enabledAttributes,H=o.attributeDivisors;k[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),H[M]!==F&&(i.vertexAttribDivisor(M,F),H[M]=F)}function E(){const M=o.newAttributes,F=o.enabledAttributes;for(let k=0,N=F.length;k<N;k++)F[k]!==M[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function C(M,F,k,N,H,G,q){q===!0?i.vertexAttribIPointer(M,F,k,H,G):i.vertexAttribPointer(M,F,k,N,H,G)}function S(M,F,k,N){x();const H=N.attributes,G=k.getAttributes(),q=F.defaultAttributeValues;for(const K in G){const B=G[K];if(B.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const O=Q.normalized,rt=Q.itemSize,wt=t.get(Q);if(wt===void 0)continue;const Yt=wt.buffer,Z=wt.type,at=wt.bytesPerElement,It=Z===i.INT||Z===i.UNSIGNED_INT||Q.gpuType===ic;if(Q.isInterleavedBufferAttribute){const xt=Q.data,ht=xt.stride,Ct=Q.offset;if(xt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<B.locationSize;Dt++)h(B.location+Dt,xt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Dt=0;Dt<B.locationSize;Dt++)p(B.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Dt=0;Dt<B.locationSize;Dt++)C(B.location+Dt,rt/B.locationSize,Z,O,ht*at,(Ct+rt/B.locationSize*Dt)*at,It)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<B.locationSize;xt++)h(B.location+xt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<B.locationSize;xt++)p(B.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let xt=0;xt<B.locationSize;xt++)C(B.location+xt,rt/B.locationSize,Z,O,rt*at,rt/B.locationSize*xt*at,It)}}else if(q!==void 0){const O=q[K];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(B.location,O);break;case 3:i.vertexAttrib3fv(B.location,O);break;case 4:i.vertexAttrib4fv(B.location,O);break;default:i.vertexAttrib1fv(B.location,O)}}}}E()}function I(){R();for(const M in n){const F=n[M];for(const k in F){const N=F[k];for(const H in N)u(N[H].object),delete N[H];delete F[k]}delete n[M]}}function D(M){if(n[M.id]===void 0)return;const F=n[M.id];for(const k in F){const N=F[k];for(const H in N)u(N[H].object),delete N[H];delete F[k]}delete n[M.id]}function L(M){for(const F in n){const k=n[F];if(k[M.id]===void 0)continue;const N=k[M.id];for(const H in N)u(N[H].object),delete N[H];delete k[M.id]}}function R(){y(),r=!0,o!==s&&(o=s,c(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:p,disableUnusedAttributes:E}}function K0(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];e.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)r(c[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==Bi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const R=L===Qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==$i&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ls&&!R)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:S,vertexTextures:I,maxSamples:D}}function J0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Fs,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||_===null||_.length===0||o&&!p)o?u(null):c();else{const E=o?0:n,C=E*4;let S=h.clippingState||null;l.value=S,S=u(_,f,C,m);for(let I=0;I!==C;++I)S[I]=e[I];h.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,m,_){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const h=m+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<h)&&(p=new Float32Array(h));for(let C=0,S=m;C!==x;++C,S+=4)r.copy(d[C]).applyMatrix4(E,a),r.normal.toArray(p,S),p[S+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Q0(i){let t=new WeakMap;function e(r,a){return a===vl?r.mapping=qo:a===xl&&(r.mapping=Zo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===vl||a===xl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Yf(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Bo=4,Su=[.125,.215,.35,.446,.526,.582],so=20,Qa=new Ma,yu=new yt;let tl=null,el=0,nl=0,il=!1;const io=(1+Math.sqrt(5))/2,Io=1/io,wu=[new w(-io,Io,0),new w(io,Io,0),new w(-Io,0,io),new w(Io,0,io),new w(0,io,-Io),new w(0,io,Io),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],tg=new w;class bu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=tg}=o;tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tl,el,nl),this._renderer.xr.enabled=il,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qo||t.mapping===Zo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Qo,format:Bi,colorSpace:$o,depthBuffer:!1},s=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(o)),this._blurMaterial=ng(o,t,e)}return s}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,s,o){const l=new Fi(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(yu),d.toneMapping=Os,d.autoClear=!1;const _=new fc({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),x=new xe(new Ce,_);let p=!1;const h=t.background;h?h.isColor&&(_.color.copy(h),t.background=null,p=!0):(_.color.copy(yu),p=!0);for(let E=0;E<6;E++){const C=E%3;C===0?(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[E],o.y,o.z)):C===1?(l.up.set(0,0,c[E]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[E],o.z)):(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[E]));const S=this._cubeSize;Jr(s,C*S,E>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=h}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qo||t.mapping===Zo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new xe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=wu[(s-o-1)%wu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new xe(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*so-1),x=o/_,p=isFinite(o)?1+Math.floor(u*x):so;p>so&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${so}`);const h=[];let E=0;for(let L=0;L<so;++L){const R=L/x,y=Math.exp(-R*R/2);h.push(y),L===0?E+=y:L<p&&(E+=2*y)}for(let L=0;L<h.length;L++)h[L]=h[L]/E;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:C}=this;f.dTheta.value=_,f.mipInt.value=C-n;const S=this._sizeLods[s],I=3*S*(s>C-Bo?s-C+Bo:0),D=4*(this._cubeSize-S);Jr(e,I,D,3*S,2*S),l.setRenderTarget(e),l.render(d,Qa)}}function eg(i){const t=[],e=[],n=[];let s=i;const o=i-Bo+1+Su.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Bo?l=Su[r-i+Bo-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,x=3,p=2,h=1,E=new Float32Array(x*_*m),C=new Float32Array(p*_*m),S=new Float32Array(h*_*m);for(let D=0;D<m;D++){const L=D%3*2/3-1,R=D>2?0:-1,y=[L,R,0,L+2/3,R,0,L+2/3,R+1,0,L,R,0,L+2/3,R+1,0,L,R+1,0];E.set(y,x*_*D),C.set(f,p*_*D);const M=[D,D,D,D,D,D];S.set(M,h*_*D)}const I=new An;I.setAttribute("position",new Me(E,x)),I.setAttribute("uv",new Me(C,p)),I.setAttribute("faceIndex",new Me(S,h)),t.push(I),s>Bo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(i,t,e){const n=new ws(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){const n=new Float32Array(so),s=new w(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function Tu(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function Au(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===vl||l===xl,u=l===qo||l===Zo;if(c||u){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new bu(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new bu(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(t.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let x=0;if(m!==null){const E=m.array;x=m.version;for(let C=0,S=E.length;C<S;C+=3){const I=E[C+0],D=E[C+1],L=E[C+2];f.push(I,D,D,L,L,I)}}else if(_!==void 0){const E=_.array;x=_.version;for(let C=0,S=E.length/3-1;C<S;C+=3){const I=C+0,D=C+1,L=C+2;f.push(I,D,D,L,L,I)}}else return;const p=new(gh(f)?Mh:xh)(f,1);p.version=x;const h=o.get(d);h&&t.remove(h),o.set(d,p)}function u(d){const f=o.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function rg(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,m){i.drawElements(n,m,o,f*r),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,o,f*r,_),e.update(m,n,_))}function u(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,_);let p=0;for(let h=0;h<_;h++)p+=m[h];e.update(p,n,1)}function d(f,m,_,x){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/r,m[h],x[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,x,0,_);let h=0;for(let E=0;E<_;E++)h+=m[E]*x[E];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ag(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){const n=new WeakMap,s=new In;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),p===!0&&(S=3);let I=a.attributes.position.count*S,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const L=new Float32Array(I*D*4*d),R=new _h(L,I,D,d);R.type=ls,R.needsUpdate=!0;const y=S*4;for(let F=0;F<d;F++){const k=h[F],N=E[F],H=C[F],G=I*D*4*F;for(let q=0;q<k.count;q++){const K=q*y;_===!0&&(s.fromBufferAttribute(k,q),L[G+K+0]=s.x,L[G+K+1]=s.y,L[G+K+2]=s.z,L[G+K+3]=0),x===!0&&(s.fromBufferAttribute(N,q),L[G+K+4]=s.x,L[G+K+5]=s.y,L[G+K+6]=s.z,L[G+K+7]=0),p===!0&&(s.fromBufferAttribute(H,q),L[G+K+8]=s.x,L[G+K+9]=s.y,L[G+K+10]=s.z,L[G+K+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new Se(I,D)},n.set(a,f),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function cg(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Lh=new ci,Cu=new mc(1,1),Ih=new _h,Uh=new Rf,Fh=new wh,Ru=[],Pu=[],Du=new Float32Array(16),Lu=new Float32Array(9),Iu=new Float32Array(4);function er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Ru[s];if(o===void 0&&(o=new Float32Array(s),Ru[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function ii(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function si(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sa(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;i.uniform2fv(this.addr,t),si(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ii(e,t))return;i.uniform3fv(this.addr,t),si(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;i.uniform4fv(this.addr,t),si(e,t)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ii(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ii(e,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),si(e,n)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ii(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ii(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),si(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ii(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ii(e,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),si(e,n)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;i.uniform2iv(this.addr,t),si(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ii(e,t))return;i.uniform3iv(this.addr,t),si(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;i.uniform4iv(this.addr,t),si(e,t)}}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;i.uniform2uiv(this.addr,t),si(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ii(e,t))return;i.uniform3uiv(this.addr,t),si(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;i.uniform4uiv(this.addr,t),si(e,t)}}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Cu.compareFunction=mh,o=Cu):o=Lh,e.setTexture2D(t||o,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fh,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function Rg(i){switch(i){case 5126:return ug;case 35664:return hg;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return yg;case 36295:return wg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Cg}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){const e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){const e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){const e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function Ug(i,t){const e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){const e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ng(i,t){const e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function Og(i,t){i.uniform2iv(this.addr,t)}function Bg(i,t){i.uniform3iv(this.addr,t)}function kg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function Hg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){const n=this.cache,s=t.length,o=Sa(e,s);ii(n,o)||(i.uniform1iv(this.addr,o),si(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Lh,o[r])}function Yg(i,t,e){const n=this.cache,s=t.length,o=Sa(e,s);ii(n,o)||(i.uniform1iv(this.addr,o),si(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Uh,o[r])}function qg(i,t,e){const n=this.cache,s=t.length,o=Sa(e,s);ii(n,o)||(i.uniform1iv(this.addr,o),si(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Fh,o[r])}function Zg(i,t,e){const n=this.cache,s=t.length,o=Sa(e,s);ii(n,o)||(i.uniform1iv(this.addr,o),si(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ih,o[r])}function jg(i){switch(i){case 5126:return Pg;case 35664:return Dg;case 35665:return Lg;case 35666:return Ig;case 35674:return Ug;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Gg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Zg}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rg(e.type)}}class $g{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Jg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function Uu(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){const n=i.name,s=n.length;for(sl.lastIndex=0;;){const o=sl.exec(n),r=sl.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Uu(e,c===void 0?new Kg(a,i,t):new $g(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Jg(a),Uu(e,d)),e=d}}}class ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Qg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const t_=37297;let e_=0;function n_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Nu=new We;function i_(i){cn._getMatrix(Nu,cn.workingColorSpace,i);const t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(cn.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case bn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(t),r)}else return s}function s_(i,t){const e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e;switch(t){case Gd:e="Linear";break;case Hd:e="Reinhard";break;case Wd:e="Cineon";break;case eh:e="ACESFilmic";break;case Yd:e="AgX";break;case qd:e="Neutral";break;case Xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qr=new w;function r_(){cn.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function l_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function fr(i){return i!==""}function Ou(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(u_,d_)}const h_=new Map;function d_(i,t){let e=He[t];if(e===void 0){const n=h_.get(t);if(n!==void 0)e=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}const f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(f_,p_)}function p_(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vs&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qo:case Zo:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function __(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zo:t="ENVMAP_MODE_REFRACTION";break}return t}function v_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function x_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M_(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=m_(e),c=g_(e),u=__(e),d=v_(e),f=x_(e),m=a_(e),_=l_(o),x=s.createProgram();let p,h,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(fr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(fr).join(`
`),h.length>0&&(h+=`
`)):(p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),h=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Os?"#define TONE_MAPPING":"",e.toneMapping!==Os?He.tonemapping_pars_fragment:"",e.toneMapping!==Os?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),r=Jl(r),r=Ou(r,e),r=Bu(r,e),a=Jl(a),a=Ou(a,e),a=Bu(a,e),r=ku(r),a=ku(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const C=E+p+r,S=E+h+a,I=Fu(s,s.VERTEX_SHADER,C),D=Fu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,I),s.attachShader(x,D),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(F){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(D).trim();let G=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,D);else{const K=zu(s,I,"vertex"),B=zu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+k+`
`+K+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||H==="")&&(q=!1);q&&(F.diagnostics={runnable:G,programLog:k,vertexShader:{log:N,prefix:p},fragmentShader:{log:H,prefix:h}})}s.deleteShader(I),s.deleteShader(D),R=new ha(s,x),y=c_(s,x)}let R;this.getUniforms=function(){return R===void 0&&L(this),R};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,t_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=D,this}let S_=0;class y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w_(t),e.set(t,n)),n}}class w_{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}}function b_(i,t,e,n,s,o,r){const a=new dc,l=new y_,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,F,k,N){const H=k.fog,G=N.geometry,q=y.isMeshStandardMaterial?k.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),B=K&&K.mapping===va?K.image.height:null,Q=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const O=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=O!==void 0?O.length:0;let wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let Yt,Z,at,It;if(Q){const Oe=as[Q];Yt=Oe.vertexShader,Z=Oe.fragmentShader}else Yt=y.vertexShader,Z=y.fragmentShader,l.update(y),at=l.getVertexShaderID(y),It=l.getFragmentShaderID(y);const xt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Ct=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,Rt=!!y.map,$=!!y.matcap,Ft=!!K,T=!!y.aoMap,Ut=!!y.lightMap,mt=!!y.bumpMap,pt=!!y.normalMap,J=!!y.displacementMap,Vt=!!y.emissiveMap,St=!!y.metalnessMap,A=!!y.roughnessMap,v=y.anisotropy>0,z=y.clearcoat>0,et=y.dispersion>0,nt=y.iridescence>0,lt=y.sheen>0,vt=y.transmission>0,bt=v&&!!y.anisotropyMap,Nt=z&&!!y.clearcoatMap,ee=z&&!!y.clearcoatNormalMap,gt=z&&!!y.clearcoatRoughnessMap,Y=nt&&!!y.iridescenceMap,ft=nt&&!!y.iridescenceThicknessMap,Gt=lt&&!!y.sheenColorMap,Et=lt&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,zt=!!y.specularColorMap,Ht=!!y.specularIntensityMap,U=vt&&!!y.transmissionMap,ct=vt&&!!y.thicknessMap,it=!!y.gradientMap,_t=!!y.alphaMap,qt=y.alphaTest>0,jt=!!y.alphaHash,ye=!!y.extensions;let De=Os;y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(De=i.toneMapping);const Ye={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Yt,fragmentShader:Z,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:It,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Dt,batchingColor:Dt&&N._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&N.instanceColor!==null,instancingMorph:Ct&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:$o,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:$,envMap:Ft,envMapMode:Ft&&K.mapping,envMapCubeUVHeight:B,aoMap:T,lightMap:Ut,bumpMap:mt,normalMap:pt,displacementMap:f&&J,emissiveMap:Vt,normalMapObjectSpace:pt&&y.normalMapType===ph,normalMapTangentSpace:pt&&y.normalMapType===fh,metalnessMap:St,roughnessMap:A,anisotropy:v,anisotropyMap:bt,clearcoat:z,clearcoatMap:Nt,clearcoatNormalMap:ee,clearcoatRoughnessMap:gt,dispersion:et,iridescence:nt,iridescenceMap:Y,iridescenceThicknessMap:ft,sheen:lt,sheenColorMap:Gt,sheenRoughnessMap:Et,specularMap:Zt,specularColorMap:zt,specularIntensityMap:Ht,transmission:vt,transmissionMap:U,thicknessMap:ct,gradientMap:it,opaque:y.transparent===!1&&y.blending===Vo&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:qt,alphaHash:jt,combine:y.combine,mapUv:Rt&&x(y.map.channel),aoMapUv:T&&x(y.aoMap.channel),lightMapUv:Ut&&x(y.lightMap.channel),bumpMapUv:mt&&x(y.bumpMap.channel),normalMapUv:pt&&x(y.normalMap.channel),displacementMapUv:J&&x(y.displacementMap.channel),emissiveMapUv:Vt&&x(y.emissiveMap.channel),metalnessMapUv:St&&x(y.metalnessMap.channel),roughnessMapUv:A&&x(y.roughnessMap.channel),anisotropyMapUv:bt&&x(y.anisotropyMap.channel),clearcoatMapUv:Nt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(y.sheenRoughnessMap.channel),specularMapUv:Zt&&x(y.specularMap.channel),specularColorMapUv:zt&&x(y.specularColorMap.channel),specularIntensityMapUv:Ht&&x(y.specularIntensityMap.channel),transmissionMapUv:U&&x(y.transmissionMap.channel),thicknessMapUv:ct&&x(y.thicknessMap.channel),alphaMapUv:_t&&x(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pt||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Rt||_t),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&cn.getTransfer(y.map.colorSpace)===bn,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&cn.getTransfer(y.emissiveMap.colorSpace)===bn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Zi,flipSided:y.side===yi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function h(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const F in y.defines)M.push(F),M.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(E(M,y),C(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function E(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function C(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const M=_[y.type];let F;if(M){const k=as[M];F=Gf.clone(k.uniforms)}else F=y.uniforms;return F}function I(y,M){let F;for(let k=0,N=u.length;k<N;k++){const H=u[k];if(H.cacheKey===M){F=H,++F.usedTimes;break}}return F===void 0&&(F=new M_(i,M,y,o),u.push(F)),F}function D(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function L(y){l.remove(y)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:I,releaseProgram:D,releaseShaderCache:L,programs:u,dispose:R}}function E_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,m,_,x,p){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:p},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=x,h.group=p),t++,h}function a(d,f,m,_,x,p){const h=r(d,f,m,_,x,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(d,f,m,_,x,p){const h=r(d,f,m,_,x,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,f){e.length>1&&e.sort(d||T_),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function u(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:u,sort:c}}function A_(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Hu,i.set(n,[r])):s>=o.length?(r=new Hu,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function C_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new yt};break;case"SpotLight":e={position:new w,direction:new w,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function R_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let P_=0;function D_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){const t=new C_,e=R_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const s=new w,o=new Ve,r=new Ve;function a(c){let u=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,_=0,x=0,p=0,h=0,E=0,C=0,S=0,I=0,D=0,L=0;c.sort(D_);for(let y=0,M=c.length;y<M;y++){const F=c[y],k=F.color,N=F.intensity,H=F.distance,G=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=k.r*N,d+=k.g*N,f+=k.b*N;else if(F.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(F.sh.coefficients[q],N);L++}else if(F.isDirectionalLight){const q=t.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const K=F.shadow,B=e.get(F);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=F.shadow.matrix,E++}n.directional[m]=q,m++}else if(F.isSpotLight){const q=t.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(k).multiplyScalar(N),q.distance=H,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,n.spot[x]=q;const K=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,K.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[x]=K.matrix,F.castShadow){const B=e.get(F);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=G,S++}x++}else if(F.isRectAreaLight){const q=t.get(F);q.color.copy(k).multiplyScalar(N),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),n.rectArea[p]=q,p++}else if(F.isPointLight){const q=t.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){const K=F.shadow,B=e.get(F);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=F.shadow.matrix,C++}n.point[_]=q,_++}else if(F.isHemisphereLight){const q=t.get(F);q.skyColor.copy(F.color).multiplyScalar(N),q.groundColor.copy(F.groundColor).multiplyScalar(N),n.hemi[h]=q,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==E||R.numPointShadows!==C||R.numSpotShadows!==S||R.numSpotMaps!==I||R.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=S+I-D,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=L,R.directionalLength=m,R.pointLength=_,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=E,R.numPointShadows=C,R.numSpotShadows=S,R.numSpotMaps=I,R.numLightProbes=L,n.version=P_++)}function l(c,u){let d=0,f=0,m=0,_=0,x=0;const p=u.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){const C=c[h];if(C.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(C.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(C.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(p),r.identity(),o.copy(C.matrixWorld),o.premultiply(p),r.extractRotation(o),S.halfWidth.set(C.width*.5,0,0),S.halfHeight.set(0,C.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),_++}else if(C.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(p),f++}else if(C.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(C.matrixWorld),S.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Wu(i){const t=new L_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function I_(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Wu(i),t.set(s,[a])):o>=r.length?(a=new Wu(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const U_=`void main() {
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
}`;function N_(i,t,e){let n=new Ho;const s=new Se,o=new Se,r=new In,a=new Rh({depthPacking:dh}),l=new tp,c={},u=e.maxTextureSize,d={[cs]:yi,[yi]:cs,[Zi]:Zi},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new An;_.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xe(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let h=this.type;this.render=function(D,L,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(zs),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=h!==vs&&this.type===vs,H=h===vs&&this.type!==vs;for(let G=0,q=D.length;G<q;G++){const K=D[G],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Q=B.getFrameExtents();if(s.multiply(Q),o.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/Q.x),s.x=o.x*Q.x,B.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/Q.y),s.y=o.y*Q.y,B.mapSize.y=o.y)),B.map===null||N===!0||H===!0){const rt=this.type!==vs?{minFilter:li,magFilter:li}:{};B.map!==null&&B.map.dispose(),B.map=new ws(s.x,s.y,rt),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const O=B.getViewportCount();for(let rt=0;rt<O;rt++){const wt=B.getViewport(rt);r.set(o.x*wt.x,o.y*wt.y,o.x*wt.z,o.y*wt.w),k.viewport(r),B.updateMatrices(K,rt),n=B.getFrustum(),S(L,R,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===vs&&E(B,R),B.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(y,M,F)};function E(D,L){const R=t.update(x);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ws(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(L,null,R,f,x,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(L,null,R,m,x,null)}function C(D,L,R,y){let M=null;const F=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)M=F;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const k=M.uuid,N=L.uuid;let H=c[k];H===void 0&&(H={},c[k]=H);let G=H[N];G===void 0&&(G=M.clone(),H[N]=G,L.addEventListener("dispose",I)),M=G}if(M.visible=L.visible,M.wireframe=L.wireframe,y===vs?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:d[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=R}return M}function S(D,L,R,y,M){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&M===vs)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);const N=t.update(D),H=D.material;if(Array.isArray(H)){const G=N.groups;for(let q=0,K=G.length;q<K;q++){const B=G[q],Q=H[B.materialIndex];if(Q&&Q.visible){const O=C(D,Q,y,M);D.onBeforeShadow(i,D,L,R,N,O,B),i.renderBufferDirect(R,null,N,O,D,B),D.onAfterShadow(i,D,L,R,N,O,B)}}}else if(H.visible){const G=C(D,H,y,M);D.onBeforeShadow(i,D,L,R,N,G,null),i.renderBufferDirect(R,null,N,G,D,null),D.onAfterShadow(i,D,L,R,N,G,null)}}const k=D.children;for(let N=0,H=k.length;N<H;N++)S(k[N],L,R,y,M)}function I(D){D.target.removeEventListener("dispose",I);for(const R in c){const y=c[R],M=D.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const z_={[hl]:dl,[fl]:gl,[pl]:_l,[Yo]:ml,[dl]:hl,[gl]:fl,[_l]:pl,[ml]:Yo};function O_(i,t){function e(){let U=!1;const ct=new In;let it=null;const _t=new In(0,0,0,0);return{setMask:function(qt){it!==qt&&!U&&(i.colorMask(qt,qt,qt,qt),it=qt)},setLocked:function(qt){U=qt},setClear:function(qt,jt,ye,De,Ye){Ye===!0&&(qt*=De,jt*=De,ye*=De),ct.set(qt,jt,ye,De),_t.equals(ct)===!1&&(i.clearColor(qt,jt,ye,De),_t.copy(ct))},reset:function(){U=!1,it=null,_t.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,it=null,_t=null,qt=null;return{setReversed:function(jt){if(ct!==jt){const ye=t.get("EXT_clip_control");ct?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);const De=qt;qt=null,this.setClear(De)}ct=jt},getReversed:function(){return ct},setTest:function(jt){jt?xt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(jt){it!==jt&&!U&&(i.depthMask(jt),it=jt)},setFunc:function(jt){if(ct&&(jt=z_[jt]),_t!==jt){switch(jt){case hl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Yo:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=jt}},setLocked:function(jt){U=jt},setClear:function(jt){qt!==jt&&(ct&&(jt=1-jt),i.clearDepth(jt),qt=jt)},reset:function(){U=!1,it=null,_t=null,qt=null,ct=!1}}}function s(){let U=!1,ct=null,it=null,_t=null,qt=null,jt=null,ye=null,De=null,Ye=null;return{setTest:function(Oe){U||(Oe?xt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Oe){ct!==Oe&&!U&&(i.stencilMask(Oe),ct=Oe)},setFunc:function(Oe,Tn,ln){(it!==Oe||_t!==Tn||qt!==ln)&&(i.stencilFunc(Oe,Tn,ln),it=Oe,_t=Tn,qt=ln)},setOp:function(Oe,Tn,ln){(jt!==Oe||ye!==Tn||De!==ln)&&(i.stencilOp(Oe,Tn,ln),jt=Oe,ye=Tn,De=ln)},setLocked:function(Oe){U=Oe},setClear:function(Oe){Ye!==Oe&&(i.clearStencil(Oe),Ye=Oe)},reset:function(){U=!1,ct=null,it=null,_t=null,qt=null,jt=null,ye=null,De=null,Ye=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],_=null,x=!1,p=null,h=null,E=null,C=null,S=null,I=null,D=null,L=new yt(0,0,0),R=0,y=!1,M=null,F=null,k=null,N=null,H=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,K=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),q=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),q=K>=2);let Q=null,O={};const rt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Yt=new In().fromArray(rt),Z=new In().fromArray(wt);function at(U,ct,it,_t){const qt=new Uint8Array(4),jt=i.createTexture();i.bindTexture(U,jt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<it;ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(ct+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return jt}const It={};It[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),r.setFunc(Yo),mt(!1),pt(Oc),xt(i.CULL_FACE),T(zs);function xt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function ht(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ct(U,ct){return d[U]!==ct?(i.bindFramebuffer(U,ct),d[U]=ct,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Dt(U,ct){let it=m,_t=!1;if(U){it=f.get(ct),it===void 0&&(it=[],f.set(ct,it));const qt=U.textures;if(it.length!==qt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let jt=0,ye=qt.length;jt<ye;jt++)it[jt]=i.COLOR_ATTACHMENT0+jt;it.length=qt.length,_t=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,_t=!0);_t&&i.drawBuffers(it)}function Rt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const $={[xs]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};$[Td]=i.MIN,$[Ad]=i.MAX;const Ft={[Cd]:i.ZERO,[Qu]:i.ONE,[Rd]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(U,ct,it,_t,qt,jt,ye,De,Ye,Oe){if(U===zs){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),U!==Ju){if(U!==p||Oe!==y){if((h!==xs||S!==xs)&&(i.blendEquation(i.FUNC_ADD),h=xs,S=xs),Oe)switch(U){case Vo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,C=null,I=null,D=null,L.set(0,0,0),R=0,p=U,y=Oe}return}qt=qt||ct,jt=jt||it,ye=ye||_t,(ct!==h||qt!==S)&&(i.blendEquationSeparate($[ct],$[qt]),h=ct,S=qt),(it!==E||_t!==C||jt!==I||ye!==D)&&(i.blendFuncSeparate(Ft[it],Ft[_t],Ft[jt],Ft[ye]),E=it,C=_t,I=jt,D=ye),(De.equals(L)===!1||Ye!==R)&&(i.blendColor(De.r,De.g,De.b,Ye),L.copy(De),R=Ye),p=U,y=!1}function Ut(U,ct){U.side===Zi?ht(i.CULL_FACE):xt(i.CULL_FACE);let it=U.side===yi;ct&&(it=!it),mt(it),U.blending===Vo&&U.transparent===!1?T(zs):T(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const _t=U.stencilWrite;a.setTest(_t),_t&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function pt(U){U!==yd?(xt(i.CULL_FACE),U!==F&&(U===Oc?i.cullFace(i.BACK):U===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),F=U}function J(U){U!==k&&(q&&i.lineWidth(U),k=U)}function Vt(U,ct,it){U?(xt(i.POLYGON_OFFSET_FILL),(N!==ct||H!==it)&&(i.polygonOffset(ct,it),N=ct,H=it)):ht(i.POLYGON_OFFSET_FILL)}function St(U){U?xt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+G-1),Q!==U&&(i.activeTexture(U),Q=U)}function v(U,ct,it){it===void 0&&(Q===null?it=i.TEXTURE0+G-1:it=Q);let _t=O[it];_t===void 0&&(_t={type:void 0,texture:void 0},O[it]=_t),(_t.type!==U||_t.texture!==ct)&&(Q!==it&&(i.activeTexture(it),Q=it),i.bindTexture(U,ct||It[U]),_t.type=U,_t.texture=ct)}function z(){const U=O[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(U){Yt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Yt.copy(U))}function Et(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Zt(U,ct){let it=c.get(ct);it===void 0&&(it=new WeakMap,c.set(ct,it));let _t=it.get(U);_t===void 0&&(_t=i.getUniformBlockIndex(ct,U.name),it.set(U,_t))}function zt(U,ct){const _t=c.get(ct).get(U);l.get(ct)!==_t&&(i.uniformBlockBinding(ct,_t,U.__bindingPointIndex),l.set(ct,_t))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,O={},d={},f=new WeakMap,m=[],_=null,x=!1,p=null,h=null,E=null,C=null,S=null,I=null,D=null,L=new yt(0,0,0),R=0,y=!1,M=null,F=null,k=null,N=null,H=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:xt,disable:ht,bindFramebuffer:Ct,drawBuffers:Dt,useProgram:Rt,setBlending:T,setMaterial:Ut,setFlipSided:mt,setCullFace:pt,setLineWidth:J,setPolygonOffset:Vt,setScissorTest:St,activeTexture:A,bindTexture:v,unbindTexture:z,compressedTexImage2D:et,compressedTexImage3D:nt,texImage2D:Y,texImage3D:ft,updateUBOMapping:Zt,uniformBlockBinding:zt,texStorage2D:ee,texStorage3D:gt,texSubImage2D:lt,texSubImage3D:vt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Nt,scissor:Gt,viewport:Et,reset:Ht}}function B_(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return m?new OffscreenCanvas(A,v):xr("canvas")}function x(A,v,z){let et=1;const nt=St(A);if((nt.width>z||nt.height>z)&&(et=z/Math.max(nt.width,nt.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const lt=Math.floor(et*nt.width),vt=Math.floor(et*nt.height);d===void 0&&(d=_(lt,vt));const bt=v?_(lt,vt):d;return bt.width=lt,bt.height=vt,bt.getContext("2d").drawImage(A,0,0,lt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+lt+"x"+vt+")."),bt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function p(A){return A.generateMipmaps}function h(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(A,v,z,et,nt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt=v;if(v===i.RED&&(z===i.FLOAT&&(lt=i.R32F),z===i.HALF_FLOAT&&(lt=i.R16F),z===i.UNSIGNED_BYTE&&(lt=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.R8UI),z===i.UNSIGNED_SHORT&&(lt=i.R16UI),z===i.UNSIGNED_INT&&(lt=i.R32UI),z===i.BYTE&&(lt=i.R8I),z===i.SHORT&&(lt=i.R16I),z===i.INT&&(lt=i.R32I)),v===i.RG&&(z===i.FLOAT&&(lt=i.RG32F),z===i.HALF_FLOAT&&(lt=i.RG16F),z===i.UNSIGNED_BYTE&&(lt=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.RG8UI),z===i.UNSIGNED_SHORT&&(lt=i.RG16UI),z===i.UNSIGNED_INT&&(lt=i.RG32UI),z===i.BYTE&&(lt=i.RG8I),z===i.SHORT&&(lt=i.RG16I),z===i.INT&&(lt=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),z===i.UNSIGNED_INT&&(lt=i.RGB32UI),z===i.BYTE&&(lt=i.RGB8I),z===i.SHORT&&(lt=i.RGB16I),z===i.INT&&(lt=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),z===i.UNSIGNED_INT&&(lt=i.RGBA32UI),z===i.BYTE&&(lt=i.RGBA8I),z===i.SHORT&&(lt=i.RGBA16I),z===i.INT&&(lt=i.RGBA32I)),v===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),v===i.RGBA){const vt=nt?ma:cn.getTransfer(et);z===i.FLOAT&&(lt=i.RGBA32F),z===i.HALF_FLOAT&&(lt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(lt=vt===bn?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function S(A,v){let z;return A?v===null||v===Bs||v===jo?z=i.DEPTH24_STENCIL8:v===ls?z=i.DEPTH32F_STENCIL8:v===_r&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Bs||v===jo?z=i.DEPTH_COMPONENT24:v===ls?z=i.DEPTH_COMPONENT32F:v===_r&&(z=i.DEPTH_COMPONENT16),z}function I(A,v){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==li&&A.minFilter!==Oi?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function D(A){const v=A.target;v.removeEventListener("dispose",D),R(v),v.isVideoTexture&&u.delete(v)}function L(A){const v=A.target;v.removeEventListener("dispose",L),M(v)}function R(A){const v=n.get(A);if(v.__webglInit===void 0)return;const z=A.source,et=f.get(z);if(et){const nt=et[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(A),Object.keys(et).length===0&&f.delete(z)}n.remove(A)}function y(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const z=A.source,et=f.get(z);delete et[v.__cacheKey],r.memory.textures--}function M(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let nt=0;nt<v.__webglFramebuffer[et].length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[et][nt]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=A.textures;for(let et=0,nt=z.length;et<nt;et++){const lt=n.get(z[et]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),r.memory.textures--),n.remove(z[et])}n.remove(A)}let F=0;function k(){F=0}function N(){const A=F;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),F+=1,A}function H(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function G(A,v){const z=n.get(A);if(A.isVideoTexture&&J(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const et=A.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,A,v);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function q(A,v){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function K(A,v){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function B(A,v){const z=n.get(A);if(A.version>0&&z.__version!==A.version){at(z,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}const Q={[oo]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ml]:i.MIRRORED_REPEAT},O={[li]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[Oi]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[ro]:i.LINEAR_MIPMAP_LINEAR},rt={[Kd]:i.NEVER,[nf]:i.ALWAYS,[$d]:i.LESS,[mh]:i.LEQUAL,[Jd]:i.EQUAL,[ef]:i.GEQUAL,[Qd]:i.GREATER,[tf]:i.NOTEQUAL};function wt(A,v){if(v.type===ls&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Oi||v.magFilter===Ra||v.magFilter===Ar||v.magFilter===ro||v.minFilter===Oi||v.minFilter===Ra||v.minFilter===Ar||v.minFilter===ro)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,O[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,O[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,rt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===li||v.minFilter!==Ar&&v.minFilter!==ro||v.type===ls&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Yt(A,v){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",D));const et=v.source;let nt=f.get(et);nt===void 0&&(nt={},f.set(et,nt));const lt=H(v);if(lt!==A.__cacheKey){nt[lt]===void 0&&(nt[lt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,z=!0),nt[lt].usedTimes++;const vt=nt[A.__cacheKey];vt!==void 0&&(nt[A.__cacheKey].usedTimes--,vt.usedTimes===0&&y(v)),A.__cacheKey=lt,A.__webglTexture=nt[lt].texture}return z}function Z(A,v,z){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);const nt=Yt(A,v),lt=v.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+z);const vt=n.get(lt);if(lt.version!==vt.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);const bt=cn.getPrimaries(cn.workingColorSpace),Nt=v.colorSpace===ji?null:cn.getPrimaries(v.colorSpace),ee=v.colorSpace===ji||bt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let gt=x(v.image,!1,s.maxTextureSize);gt=Vt(v,gt);const Y=o.convert(v.format,v.colorSpace),ft=o.convert(v.type);let Gt=C(v.internalFormat,Y,ft,v.colorSpace,v.isVideoTexture);wt(et,v);let Et;const Zt=v.mipmaps,zt=v.isVideoTexture!==!0,Ht=vt.__version===void 0||nt===!0,U=lt.dataReady,ct=I(v,gt);if(v.isDepthTexture)Gt=S(v.format===Ko,v.type),Ht&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Gt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,gt.width,gt.height,0,Y,ft,null));else if(v.isDataTexture)if(Zt.length>0){zt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ct,Gt,Zt[0].width,Zt[0].height);for(let it=0,_t=Zt.length;it<_t;it++)Et=Zt[it],zt?U&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Et.width,Et.height,Y,ft,Et.data):e.texImage2D(i.TEXTURE_2D,it,Gt,Et.width,Et.height,0,Y,ft,Et.data);v.generateMipmaps=!1}else zt?(Ht&&e.texStorage2D(i.TEXTURE_2D,ct,Gt,gt.width,gt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Y,ft,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,gt.width,gt.height,0,Y,ft,gt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){zt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Gt,Zt[0].width,Zt[0].height,gt.depth);for(let it=0,_t=Zt.length;it<_t;it++)if(Et=Zt[it],v.format!==Bi)if(Y!==null)if(zt){if(U)if(v.layerUpdates.size>0){const qt=Mu(Et.width,Et.height,v.format,v.type);for(const jt of v.layerUpdates){const ye=Et.data.subarray(jt*qt/Et.data.BYTES_PER_ELEMENT,(jt+1)*qt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,jt,Et.width,Et.height,1,Y,ye)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Et.width,Et.height,gt.depth,Y,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Gt,Et.width,Et.height,gt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Et.width,Et.height,gt.depth,Y,ft,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Gt,Et.width,Et.height,gt.depth,0,Y,ft,Et.data)}else{zt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ct,Gt,Zt[0].width,Zt[0].height);for(let it=0,_t=Zt.length;it<_t;it++)Et=Zt[it],v.format!==Bi?Y!==null?zt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Et.width,Et.height,Y,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Gt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?U&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Et.width,Et.height,Y,ft,Et.data):e.texImage2D(i.TEXTURE_2D,it,Gt,Et.width,Et.height,0,Y,ft,Et.data)}else if(v.isDataArrayTexture)if(zt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Gt,gt.width,gt.height,gt.depth),U)if(v.layerUpdates.size>0){const it=Mu(gt.width,gt.height,v.format,v.type);for(const _t of v.layerUpdates){const qt=gt.data.subarray(_t*it/gt.data.BYTES_PER_ELEMENT,(_t+1)*it/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,gt.width,gt.height,1,Y,ft,qt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Y,ft,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,gt.width,gt.height,gt.depth,0,Y,ft,gt.data);else if(v.isData3DTexture)zt?(Ht&&e.texStorage3D(i.TEXTURE_3D,ct,Gt,gt.width,gt.height,gt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Y,ft,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,gt.width,gt.height,gt.depth,0,Y,ft,gt.data);else if(v.isFramebufferTexture){if(Ht)if(zt)e.texStorage2D(i.TEXTURE_2D,ct,Gt,gt.width,gt.height);else{let it=gt.width,_t=gt.height;for(let qt=0;qt<ct;qt++)e.texImage2D(i.TEXTURE_2D,qt,Gt,it,_t,0,Y,ft,null),it>>=1,_t>>=1}}else if(Zt.length>0){if(zt&&Ht){const it=St(Zt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Gt,it.width,it.height)}for(let it=0,_t=Zt.length;it<_t;it++)Et=Zt[it],zt?U&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y,ft,Et):e.texImage2D(i.TEXTURE_2D,it,Gt,Y,ft,Et);v.generateMipmaps=!1}else if(zt){if(Ht){const it=St(gt);e.texStorage2D(i.TEXTURE_2D,ct,Gt,it.width,it.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,ft,gt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Y,ft,gt);p(v)&&h(et),vt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function at(A,v,z){if(v.image.length!==6)return;const et=Yt(A,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const lt=n.get(nt);if(nt.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);const vt=cn.getPrimaries(cn.workingColorSpace),bt=v.colorSpace===ji?null:cn.getPrimaries(v.colorSpace),Nt=v.colorSpace===ji||vt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const ee=v.isCompressedTexture||v.image[0].isCompressedTexture,gt=v.image[0]&&v.image[0].isDataTexture,Y=[];for(let _t=0;_t<6;_t++)!ee&&!gt?Y[_t]=x(v.image[_t],!0,s.maxCubemapSize):Y[_t]=gt?v.image[_t].image:v.image[_t],Y[_t]=Vt(v,Y[_t]);const ft=Y[0],Gt=o.convert(v.format,v.colorSpace),Et=o.convert(v.type),Zt=C(v.internalFormat,Gt,Et,v.colorSpace),zt=v.isVideoTexture!==!0,Ht=lt.__version===void 0||et===!0,U=nt.dataReady;let ct=I(v,ft);wt(i.TEXTURE_CUBE_MAP,v);let it;if(ee){zt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Zt,ft.width,ft.height);for(let _t=0;_t<6;_t++){it=Y[_t].mipmaps;for(let qt=0;qt<it.length;qt++){const jt=it[qt];v.format!==Bi?Gt!==null?zt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,jt.width,jt.height,Gt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,Zt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,jt.width,jt.height,Gt,Et,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,Zt,jt.width,jt.height,0,Gt,Et,jt.data)}}}else{if(it=v.mipmaps,zt&&Ht){it.length>0&&ct++;const _t=St(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Zt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(gt){zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Y[_t].width,Y[_t].height,Gt,Et,Y[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Zt,Y[_t].width,Y[_t].height,0,Gt,Et,Y[_t].data);for(let qt=0;qt<it.length;qt++){const ye=it[qt].image[_t].image;zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,ye.width,ye.height,Gt,Et,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,Zt,ye.width,ye.height,0,Gt,Et,ye.data)}}else{zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Gt,Et,Y[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Zt,Gt,Et,Y[_t]);for(let qt=0;qt<it.length;qt++){const jt=it[qt];zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,Gt,Et,jt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,Zt,Gt,Et,jt.image[_t])}}}p(v)&&h(i.TEXTURE_CUBE_MAP),lt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function It(A,v,z,et,nt,lt){const vt=o.convert(z.format,z.colorSpace),bt=o.convert(z.type),Nt=C(z.internalFormat,vt,bt,z.colorSpace),ee=n.get(v),gt=n.get(z);if(gt.__renderTarget=v,!ee.__hasExternalTextures){const Y=Math.max(1,v.width>>lt),ft=Math.max(1,v.height>>lt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,lt,Nt,Y,ft,v.depth,0,vt,bt,null):e.texImage2D(nt,lt,Nt,Y,ft,0,vt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,nt,gt.__webglTexture,0,mt(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,nt,gt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(A,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const et=v.depthTexture,nt=et&&et.isDepthTexture?et.type:null,lt=S(v.stencilBuffer,nt),vt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=mt(v);pt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,lt,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,A)}else{const et=v.textures;for(let nt=0;nt<et.length;nt++){const lt=et[nt],vt=o.convert(lt.format,lt.colorSpace),bt=o.convert(lt.type),Nt=C(lt.internalFormat,vt,bt,lt.colorSpace),ee=mt(v);z&&pt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Nt,v.width,v.height):pt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(v.depthTexture);et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const nt=et.__webglTexture,lt=mt(v);if(v.depthTexture.format===ao)pt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(v.depthTexture.format===Ko)pt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ct(A){const v=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const et=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){const nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",nt)};et.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=et}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ht(v.__webglFramebuffer,A)}else if(z){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),xt(v.__webglDepthbuffer[et],A,!1);else{const nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),xt(v.__webglDepthbuffer,A,!1);else{const et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(A,v,z){const et=n.get(A);v!==void 0&&It(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ct(A)}function Rt(A){const v=A.texture,z=n.get(A),et=n.get(v);A.addEventListener("dispose",L);const nt=A.textures,lt=A.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,r.memory.textures++),lt){z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[bt]=[];for(let Nt=0;Nt<v.mipmaps.length;Nt++)z.__webglFramebuffer[bt][Nt]=i.createFramebuffer()}else z.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let bt=0;bt<v.mipmaps.length;bt++)z.__webglFramebuffer[bt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(vt)for(let bt=0,Nt=nt.length;bt<Nt;bt++){const ee=n.get(nt[bt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&pt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let bt=0;bt<nt.length;bt++){const Nt=nt[bt];z.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[bt]);const ee=o.convert(Nt.format,Nt.colorSpace),gt=o.convert(Nt.type),Y=C(Nt.internalFormat,ee,gt,Nt.colorSpace,A.isXRRenderTarget===!0),ft=mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Y,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,z.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),wt(i.TEXTURE_CUBE_MAP,v);for(let bt=0;bt<6;bt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Nt=0;Nt<v.mipmaps.length;Nt++)It(z.__webglFramebuffer[bt][Nt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Nt);else It(z.__webglFramebuffer[bt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);p(v)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let bt=0,Nt=nt.length;bt<Nt;bt++){const ee=nt[bt],gt=n.get(ee);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),wt(i.TEXTURE_2D,ee),It(z.__webglFramebuffer,A,ee,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),p(ee)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(bt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,et.__webglTexture),wt(bt,v),v.mipmaps&&v.mipmaps.length>0)for(let Nt=0;Nt<v.mipmaps.length;Nt++)It(z.__webglFramebuffer[Nt],A,v,i.COLOR_ATTACHMENT0,bt,Nt);else It(z.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,bt,0);p(v)&&h(bt),e.unbindTexture()}A.depthBuffer&&Ct(A)}function $(A){const v=A.textures;for(let z=0,et=v.length;z<et;z++){const nt=v[z];if(p(nt)){const lt=E(A),vt=n.get(nt).__webglTexture;e.bindTexture(lt,vt),h(lt),e.unbindTexture()}}}const Ft=[],T=[];function Ut(A){if(A.samples>0){if(pt(A)===!1){const v=A.textures,z=A.width,et=A.height;let nt=i.COLOR_BUFFER_BIT;const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),bt=v.length>1;if(bt)for(let Nt=0;Nt<v.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Nt=0;Nt<v.length;Nt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Nt]);const ee=n.get(v[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,z,et,0,0,z,et,nt,i.NEAREST),l===!0&&(Ft.length=0,T.length=0,Ft.push(i.COLOR_ATTACHMENT0+Nt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ft.push(lt),T.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Nt=0;Nt<v.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Nt]);const ee=n.get(v[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function mt(A){return Math.min(s.maxSamples,A.samples)}function pt(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function J(A){const v=r.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Vt(A,v){const z=A.colorSpace,et=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==$o&&z!==ji&&(cn.getTransfer(z)===bn?(et!==Bi||nt!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=Dt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=It,this.useMultisampledRTT=pt}function k_(i,t){function e(n,s=ji){let o;const r=cn.getTransfer(s);if(n===$i)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Bs)return i.UNSIGNED_INT;if(n===ls)return i.FLOAT;if(n===Qo)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Bi)return i.RGBA;if(n===lh)return i.LUMINANCE;if(n===ch)return i.LUMINANCE_ALPHA;if(n===ao)return i.DEPTH_COMPONENT;if(n===Ko)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===ra||n===aa||n===la||n===ca)if(r===bn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ra)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ra)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===yl||n===wl||n===bl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Sl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Tl||n===Al)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===El||n===Tl)return r===bn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Al)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cl||n===Rl||n===Pl||n===Dl||n===Ll||n===Il||n===Ul||n===Fl||n===Nl||n===zl||n===Ol||n===Bl||n===kl||n===Vl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Cl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return r===bn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===Gl||n===Hl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ua)return r===bn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===Wl||n===Xl||n===Yl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ua)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V_=`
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

}`;class H_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ci,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ci({vertexShader:V_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends lo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,_=null;const x=new H_,p=e.getContextAttributes();let h=null,E=null;const C=[],S=[],I=new Se;let D=null;const L=new Fi;L.viewport=new In;const R=new Fi;R.viewport=new In;const y=[L,R],M=new cp;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=C[Z];return at===void 0&&(at=new ja,C[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=C[Z];return at===void 0&&(at=new ja,C[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=C[Z];return at===void 0&&(at=new ja,C[Z]=at),at.getHandSpace()};function N(Z){const at=S.indexOf(Z.inputSource);if(at===-1)return;const It=C[at];It!==void 0&&(It.update(Z.inputSource,Z.frame,c||r),It.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<C.length;Z++){const at=S[Z];at!==null&&(S[Z]=null,C[Z].disconnect(at))}F=null,k=null,x.reset(),t.setRenderTarget(h),m=null,f=null,d=null,s=null,E=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,xt=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=p.stencil?Ko:ao,xt=p.stencil?jo:Bs);const Ct={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new ws(f.textureWidth,f.textureHeight,{format:Bi,type:$i,depthTexture:new mc(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const It={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new ws(m.framebufferWidth,m.framebufferHeight,{format:Bi,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Z){for(let at=0;at<Z.removed.length;at++){const It=Z.removed[at],xt=S.indexOf(It);xt>=0&&(S[xt]=null,C[xt].disconnect(It))}for(let at=0;at<Z.added.length;at++){const It=Z.added[at];let xt=S.indexOf(It);if(xt===-1){for(let Ct=0;Ct<C.length;Ct++)if(Ct>=S.length){S.push(It),xt=Ct;break}else if(S[Ct]===null){S[Ct]=It,xt=Ct;break}if(xt===-1)break}const ht=C[xt];ht&&ht.connect(It)}}const q=new w,K=new w;function B(Z,at,It){q.setFromMatrixPosition(at.matrixWorld),K.setFromMatrixPosition(It.matrixWorld);const xt=q.distanceTo(K),ht=at.projectionMatrix.elements,Ct=It.projectionMatrix.elements,Dt=ht[14]/(ht[10]-1),Rt=ht[14]/(ht[10]+1),$=(ht[9]+1)/ht[5],Ft=(ht[9]-1)/ht[5],T=(ht[8]-1)/ht[0],Ut=(Ct[8]+1)/Ct[0],mt=Dt*T,pt=Dt*Ut,J=xt/(-T+Ut),Vt=J*-T;if(at.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Vt),Z.translateZ(J),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ht[10]===-1)Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const St=Dt+J,A=Rt+J,v=mt-Vt,z=pt+(xt-Vt),et=$*Rt/A*St,nt=Ft*Rt/A*St;Z.projectionMatrix.makePerspective(v,z,et,nt,St,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,It=Z.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(It=x.depthFar)),M.near=R.near=L.near=at,M.far=R.far=L.far=It,(F!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),F=M.near,k=M.far),L.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=L.layers.mask|R.layers.mask;const xt=Z.parent,ht=M.cameras;Q(M,xt);for(let Ct=0;Ct<ht.length;Ct++)Q(ht[Ct],xt);ht.length===2?B(M,L,R):M.projectionMatrix.copy(L.projectionMatrix),O(Z,M,xt)};function O(Z,at,It){It===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(It.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let rt=null;function wt(Z,at){if(u=at.getViewerPose(c||r),_=at,u!==null){const It=u.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let xt=!1;It.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let Dt=0;Dt<It.length;Dt++){const Rt=It[Dt];let $=null;if(m!==null)$=m.getViewport(Rt);else{const T=d.getViewSubImage(f,Rt);$=T.viewport,Dt===0&&(t.setRenderTargetTextures(E,T.colorTexture,f.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(E))}let Ft=y[Dt];Ft===void 0&&(Ft=new Fi,Ft.layers.enable(Dt),Ft.viewport=new In,y[Dt]=Ft),Ft.matrix.fromArray(Rt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Rt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set($.x,$.y,$.width,$.height),Dt===0&&(M.matrix.copy(Ft.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(Ft)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Dt=d.getDepthInformation(It[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,s.renderState)}}for(let It=0;It<C.length;It++){const xt=S[It],ht=C[It];xt!==null&&ht!==void 0&&ht.update(xt,at,c||r)}rt&&rt(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}const Yt=new Dh;Yt.setAnimationLoop(wt),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}}const Qs=new Ii,X_=new Ve;function Y_(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Sh(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,E,C,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(p,h):h.isMeshToonMaterial?(o(p,h),d(p,h)):h.isMeshPhongMaterial?(o(p,h),u(p,h)):h.isMeshStandardMaterial?(o(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(o(p,h),_(p,h)):h.isMeshDepthMaterial?o(p,h):h.isMeshDistanceMaterial?(o(p,h),x(p,h)):h.isMeshNormalMaterial?o(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,E,C):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===yi&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===yi&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const E=t.get(h),C=E.envMap,S=E.envMapRotation;C&&(p.envMap.value=C,Qs.copy(S),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),p.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Qs)),p.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,E,C){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*E,p.scale.value=C*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,E){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yi&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){const E=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q_(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,C){const S=C.program;n.uniformBlockBinding(E,S)}function c(E,C){let S=s[E.id];S===void 0&&(_(E),S=u(E),s[E.id]=S,E.addEventListener("dispose",p));const I=C.program;n.updateUBOMapping(E,I);const D=t.render.frame;o[E.id]!==D&&(f(E),o[E.id]=D)}function u(E){const C=d();E.__bindingPointIndex=C;const S=i.createBuffer(),I=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,S),S}function d(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const C=s[E.id],S=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let D=0,L=S.length;D<L;D++){const R=Array.isArray(S[D])?S[D]:[S[D]];for(let y=0,M=R.length;y<M;y++){const F=R[y];if(m(F,D,y,I)===!0){const k=F.__offset,N=Array.isArray(F.value)?F.value:[F.value];let H=0;for(let G=0;G<N.length;G++){const q=N[G],K=x(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+H,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,C,S,I){const D=E.value,L=C+"_"+S;if(I[L]===void 0)return typeof D=="number"||typeof D=="boolean"?I[L]=D:I[L]=D.clone(),!0;{const R=I[L];if(typeof D=="number"||typeof D=="boolean"){if(R!==D)return I[L]=D,!0}else if(R.equals(D)===!1)return R.copy(D),!0}return!1}function _(E){const C=E.uniforms;let S=0;const I=16;for(let L=0,R=C.length;L<R;L++){const y=Array.isArray(C[L])?C[L]:[C[L]];for(let M=0,F=y.length;M<F;M++){const k=y[M],N=Array.isArray(k.value)?k.value:[k.value];for(let H=0,G=N.length;H<G;H++){const q=N[H],K=x(q),B=S%I,Q=B%K.boundary,O=B+Q;S+=Q,O!==0&&I-O<K.storage&&(S+=I-O),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=K.storage}}}const D=S%I;return D>0&&(S+=I-D),E.__size=S,E.__cache={},this}function x(E){const C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=48,C.storage=48):E.isMatrix4?(C.boundary=64,C.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),C}function p(E){const C=E.target;C.removeEventListener("dispose",p);const S=r.indexOf(C.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function h(){for(const E in s)i.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:l,update:c,dispose:h}}class Z_{constructor(t={}){const{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),x=new Int32Array(4);let p=null,h=null;const E=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pi,this.toneMapping=Os,this.toneMappingExposure=1;const S=this;let I=!1,D=0,L=0,R=null,y=-1,M=null;const F=new In,k=new In;let N=null;const H=new yt(0);let G=0,q=e.width,K=e.height,B=1,Q=null,O=null;const rt=new In(0,0,q,K),wt=new In(0,0,q,K);let Yt=!1;const Z=new Ho;let at=!1,It=!1;this.transmissionResolutionScale=1;const xt=new Ve,ht=new Ve,Ct=new w,Dt=new In,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function Ft(){return R===null?B:1}let T=n;function Ut(b,W){return e.getContext(b,W)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ec}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",jt,!1),T===null){const W="webgl2";if(T=Ut(W,b),T===null)throw Ut(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let mt,pt,J,Vt,St,A,v,z,et,nt,lt,vt,bt,Nt,ee,gt,Y,ft,Gt,Et,Zt,zt,Ht,U;function ct(){mt=new sg(T),mt.init(),zt=new k_(T,mt),pt=new $0(T,mt,t,zt),J=new O_(T,mt),pt.reverseDepthBuffer&&f&&J.buffers.depth.setReversed(!0),Vt=new ag(T),St=new E_,A=new B_(T,mt,J,St,pt,zt,Vt),v=new Q0(S),z=new ig(S),et=new fp(T),Ht=new j0(T,et),nt=new og(T,et,Vt,Ht),lt=new cg(T,nt,et,Vt),Gt=new lg(T,pt,A),gt=new J0(St),vt=new b_(S,v,z,mt,pt,Ht,gt),bt=new Y_(S,St),Nt=new A_,ee=new I_(mt),ft=new Z0(S,v,z,J,lt,m,l),Y=new N_(S,lt,pt),U=new q_(T,Vt,pt,J),Et=new K0(T,mt,Vt),Zt=new rg(T,mt,Vt),Vt.programs=vt.programs,S.capabilities=pt,S.extensions=mt,S.properties=St,S.renderLists=Nt,S.shadowMap=Y,S.state=J,S.info=Vt}ct();const it=new W_(S,T);this.xr=it,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(q,K,!1))},this.getSize=function(b){return b.set(q,K)},this.setSize=function(b,W,j=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,K=W,e.width=Math.floor(b*B),e.height=Math.floor(W*B),j===!0&&(e.style.width=b+"px",e.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(q*B,K*B).floor()},this.setDrawingBufferSize=function(b,W,j){q=b,K=W,B=j,e.width=Math.floor(b*j),e.height=Math.floor(W*j),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(rt)},this.setViewport=function(b,W,j,tt){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,W,j,tt),J.viewport(F.copy(rt).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(wt)},this.setScissor=function(b,W,j,tt){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,W,j,tt),J.scissor(k.copy(wt).multiplyScalar(B).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(b){J.setScissorTest(Yt=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){O=b},this.getClearColor=function(b){return b.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,j=!0){let tt=0;if(b){let X=!1;if(R!==null){const Ot=R.texture.format;X=Ot===cc||Ot===lc||Ot===ac}if(X){const Ot=R.texture.type,Kt=Ot===$i||Ot===Bs||Ot===_r||Ot===jo||Ot===sc||Ot===oc,$t=ft.getClearColor(),Qt=ft.getClearAlpha(),te=$t.r,me=$t.g,se=$t.b;Kt?(_[0]=te,_[1]=me,_[2]=se,_[3]=Qt,T.clearBufferuiv(T.COLOR,0,_)):(x[0]=te,x[1]=me,x[2]=se,x[3]=Qt,T.clearBufferiv(T.COLOR,0,x))}else tt|=T.COLOR_BUFFER_BIT}W&&(tt|=T.DEPTH_BUFFER_BIT),j&&(tt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),ft.dispose(),Nt.dispose(),ee.dispose(),St.dispose(),v.dispose(),z.dispose(),lt.dispose(),Ht.dispose(),U.dispose(),vt.dispose(),it.dispose(),it.removeEventListener("sessionstart",ki),it.removeEventListener("sessionend",Jn),Be.stop()};function _t(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const b=Vt.autoReset,W=Y.enabled,j=Y.autoUpdate,tt=Y.needsUpdate,X=Y.type;ct(),Vt.autoReset=b,Y.enabled=W,Y.autoUpdate=j,Y.needsUpdate=tt,Y.type=X}function jt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ye(b){const W=b.target;W.removeEventListener("dispose",ye),De(W)}function De(b){Ye(b),St.remove(b)}function Ye(b){const W=St.get(b).programs;W!==void 0&&(W.forEach(function(j){vt.releaseProgram(j)}),b.isShaderMaterial&&vt.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,j,tt,X,Ot){W===null&&(W=Rt);const Kt=X.isMesh&&X.matrixWorld.determinant()<0,$t=hn(b,W,j,tt,X);J.setMaterial(tt,Kt);let Qt=j.index,te=1;if(tt.wireframe===!0){if(Qt=nt.getWireframeAttribute(j),Qt===void 0)return;te=2}const me=j.drawRange,se=j.attributes.position;let Le=me.start*te,Ae=(me.start+me.count)*te;Ot!==null&&(Le=Math.max(Le,Ot.start*te),Ae=Math.min(Ae,(Ot.start+Ot.count)*te)),Qt!==null?(Le=Math.max(Le,0),Ae=Math.min(Ae,Qt.count)):se!=null&&(Le=Math.max(Le,0),Ae=Math.min(Ae,se.count));const ze=Ae-Le;if(ze<0||ze===1/0)return;Ht.setup(X,tt,$t,j,Qt);let we,re=Et;if(Qt!==null&&(we=et.get(Qt),re=Zt,re.setIndex(we)),X.isMesh)tt.wireframe===!0?(J.setLineWidth(tt.wireframeLinewidth*Ft()),re.setMode(T.LINES)):re.setMode(T.TRIANGLES);else if(X.isLine){let _e=tt.linewidth;_e===void 0&&(_e=1),J.setLineWidth(_e*Ft()),X.isLineSegments?re.setMode(T.LINES):X.isLineLoop?re.setMode(T.LINE_LOOP):re.setMode(T.LINE_STRIP)}else X.isPoints?re.setMode(T.POINTS):X.isSprite&&re.setMode(T.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))re.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const _e=X._multiDrawStarts,sn=X._multiDrawCounts,Pe=X._multiDrawCount,vn=Qt?et.get(Qt).bytesPerElement:1,on=St.get(tt).currentProgram.getUniforms();for(let Ne=0;Ne<Pe;Ne++)on.setValue(T,"_gl_DrawID",Ne),re.render(_e[Ne]/vn,sn[Ne])}else if(X.isInstancedMesh)re.renderInstances(Le,ze,X.count);else if(j.isInstancedBufferGeometry){const _e=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,sn=Math.min(j.instanceCount,_e);re.renderInstances(Le,ze,sn)}else re.render(Le,ze)};function Oe(b,W,j){b.transparent===!0&&b.side===Zi&&b.forceSinglePass===!1?(b.side=yi,b.needsUpdate=!0,Vn(b,W,j),b.side=cs,b.needsUpdate=!0,Vn(b,W,j),b.side=Zi):Vn(b,W,j)}this.compile=function(b,W,j=null){j===null&&(j=b),h=ee.get(j),h.init(W),C.push(h),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),b!==j&&b.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const tt=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ot=X.material;if(Ot)if(Array.isArray(Ot))for(let Kt=0;Kt<Ot.length;Kt++){const $t=Ot[Kt];Oe($t,j,X),tt.add($t)}else Oe(Ot,j,X),tt.add(Ot)}),h=C.pop(),tt},this.compileAsync=function(b,W,j=null){const tt=this.compile(b,W,j);return new Promise(X=>{function Ot(){if(tt.forEach(function(Kt){St.get(Kt).currentProgram.isReady()&&tt.delete(Kt)}),tt.size===0){X(b);return}setTimeout(Ot,10)}mt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Tn=null;function ln(b){Tn&&Tn(b)}function ki(){Be.stop()}function Jn(){Be.start()}const Be=new Dh;Be.setAnimationLoop(ln),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(b){Tn=b,it.setAnimationLoop(b),b===null?Be.stop():Be.start()},it.addEventListener("sessionstart",ki),it.addEventListener("sessionend",Jn),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,W,R),h=ee.get(b,C.length),h.init(W),C.push(h),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(ht),It=this.localClippingEnabled,at=gt.init(this.clippingPlanes,It),p=Nt.get(b,E.length),p.init(),E.push(p),it.enabled===!0&&it.isPresenting===!0){const Ot=S.xr.getDepthSensingMesh();Ot!==null&&Te(Ot,W,-1/0,S.sortObjects)}Te(b,W,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(Q,O),$=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,$&&ft.addToRenderList(p,b),this.info.render.frame++,at===!0&&gt.beginShadows();const j=h.state.shadowsArray;Y.render(j,b,W),at===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=p.opaque,X=p.transmissive;if(h.setupLights(),W.isArrayCamera){const Ot=W.cameras;if(X.length>0)for(let Kt=0,$t=Ot.length;Kt<$t;Kt++){const Qt=Ot[Kt];je(tt,X,b,Qt)}$&&ft.render(b);for(let Kt=0,$t=Ot.length;Kt<$t;Kt++){const Qt=Ot[Kt];Qe(p,b,Qt,Qt.viewport)}}else X.length>0&&je(tt,X,b,W),$&&ft.render(b),Qe(p,b,W);R!==null&&L===0&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(S,b,W),Ht.resetDefaultState(),y=-1,M=null,C.pop(),C.length>0?(h=C[C.length-1],at===!0&&gt.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function Te(b,W,j,tt){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Z.intersectsSprite(b)){tt&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ht);const Kt=lt.update(b),$t=b.material;$t.visible&&p.push(b,Kt,$t,j,Dt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Z.intersectsObject(b))){const Kt=lt.update(b),$t=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),Dt.copy(Kt.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(ht)),Array.isArray($t)){const Qt=Kt.groups;for(let te=0,me=Qt.length;te<me;te++){const se=Qt[te],Le=$t[se.materialIndex];Le&&Le.visible&&p.push(b,Kt,Le,j,Dt.z,se)}}else $t.visible&&p.push(b,Kt,$t,j,Dt.z,null)}}const Ot=b.children;for(let Kt=0,$t=Ot.length;Kt<$t;Kt++)Te(Ot[Kt],W,j,tt)}function Qe(b,W,j,tt){const X=b.opaque,Ot=b.transmissive,Kt=b.transparent;h.setupLightsView(j),at===!0&&gt.setGlobalState(S.clippingPlanes,j),tt&&J.viewport(F.copy(tt)),X.length>0&&de(X,W,j),Ot.length>0&&de(Ot,W,j),Kt.length>0&&de(Kt,W,j),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function je(b,W,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[tt.id]===void 0&&(h.state.transmissionRenderTarget[tt.id]=new ws(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Qo:$i,minFilter:ro,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:cn.workingColorSpace}));const Ot=h.state.transmissionRenderTarget[tt.id],Kt=tt.viewport||F;Ot.setSize(Kt.z*S.transmissionResolutionScale,Kt.w*S.transmissionResolutionScale);const $t=S.getRenderTarget();S.setRenderTarget(Ot),S.getClearColor(H),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),$&&ft.render(j);const Qt=S.toneMapping;S.toneMapping=Os;const te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),h.setupLightsView(tt),at===!0&&gt.setGlobalState(S.clippingPlanes,tt),de(b,j,tt),A.updateMultisampleRenderTarget(Ot),A.updateRenderTargetMipmap(Ot),mt.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let se=0,Le=W.length;se<Le;se++){const Ae=W[se],ze=Ae.object,we=Ae.geometry,re=Ae.material,_e=Ae.group;if(re.side===Zi&&ze.layers.test(tt.layers)){const sn=re.side;re.side=yi,re.needsUpdate=!0,Nn(ze,j,tt,we,re,_e),re.side=sn,re.needsUpdate=!0,me=!0}}me===!0&&(A.updateMultisampleRenderTarget(Ot),A.updateRenderTargetMipmap(Ot))}S.setRenderTarget($t),S.setClearColor(H,G),te!==void 0&&(tt.viewport=te),S.toneMapping=Qt}function de(b,W,j){const tt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Ot=b.length;X<Ot;X++){const Kt=b[X],$t=Kt.object,Qt=Kt.geometry,te=tt===null?Kt.material:tt,me=Kt.group;$t.layers.test(j.layers)&&Nn($t,W,j,Qt,te,me)}}function Nn(b,W,j,tt,X,Ot){b.onBeforeRender(S,W,j,tt,X,Ot),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(S,W,j,tt,b,Ot),X.transparent===!0&&X.side===Zi&&X.forceSinglePass===!1?(X.side=yi,X.needsUpdate=!0,S.renderBufferDirect(j,W,tt,X,b,Ot),X.side=cs,X.needsUpdate=!0,S.renderBufferDirect(j,W,tt,X,b,Ot),X.side=Zi):S.renderBufferDirect(j,W,tt,X,b,Ot),b.onAfterRender(S,W,j,tt,X,Ot)}function Vn(b,W,j){W.isScene!==!0&&(W=Rt);const tt=St.get(b),X=h.state.lights,Ot=h.state.shadowsArray,Kt=X.state.version,$t=vt.getParameters(b,X.state,Ot,W,j),Qt=vt.getProgramCacheKey($t);let te=tt.programs;tt.environment=b.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(b.isMeshStandardMaterial?z:v).get(b.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,te===void 0&&(b.addEventListener("dispose",ye),te=new Map,tt.programs=te);let me=te.get(Qt);if(me!==void 0){if(tt.currentProgram===me&&tt.lightsStateVersion===Kt)return un(b,$t),me}else $t.uniforms=vt.getUniforms(b),b.onBeforeCompile($t,S),me=vt.acquireProgram($t,Qt),te.set(Qt,me),tt.uniforms=$t.uniforms;const se=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(se.clippingPlanes=gt.uniform),un(b,$t),tt.needsLights=Ke(b),tt.lightsStateVersion=Kt,tt.needsLights&&(se.ambientLightColor.value=X.state.ambient,se.lightProbe.value=X.state.probe,se.directionalLights.value=X.state.directional,se.directionalLightShadows.value=X.state.directionalShadow,se.spotLights.value=X.state.spot,se.spotLightShadows.value=X.state.spotShadow,se.rectAreaLights.value=X.state.rectArea,se.ltc_1.value=X.state.rectAreaLTC1,se.ltc_2.value=X.state.rectAreaLTC2,se.pointLights.value=X.state.point,se.pointLightShadows.value=X.state.pointShadow,se.hemisphereLights.value=X.state.hemi,se.directionalShadowMap.value=X.state.directionalShadowMap,se.directionalShadowMatrix.value=X.state.directionalShadowMatrix,se.spotShadowMap.value=X.state.spotShadowMap,se.spotLightMatrix.value=X.state.spotLightMatrix,se.spotLightMap.value=X.state.spotLightMap,se.pointShadowMap.value=X.state.pointShadowMap,se.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=me,tt.uniformsList=null,me}function Re(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=ha.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function un(b,W){const j=St.get(b);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function hn(b,W,j,tt,X){W.isScene!==!0&&(W=Rt),A.resetTextureUnits();const Ot=W.fog,Kt=tt.isMeshStandardMaterial?W.environment:null,$t=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$o,Qt=(tt.isMeshStandardMaterial?z:v).get(tt.envMap||Kt),te=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),se=!!j.morphAttributes.position,Le=!!j.morphAttributes.normal,Ae=!!j.morphAttributes.color;let ze=Os;tt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ze=S.toneMapping);const we=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,re=we!==void 0?we.length:0,_e=St.get(tt),sn=h.state.lights;if(at===!0&&(It===!0||b!==M)){const Sn=b===M&&tt.id===y;gt.setState(tt,b,Sn)}let Pe=!1;tt.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==sn.state.version||_e.outputColorSpace!==$t||X.isBatchedMesh&&_e.batching===!1||!X.isBatchedMesh&&_e.batching===!0||X.isBatchedMesh&&_e.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&_e.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&_e.instancing===!1||!X.isInstancedMesh&&_e.instancing===!0||X.isSkinnedMesh&&_e.skinning===!1||!X.isSkinnedMesh&&_e.skinning===!0||X.isInstancedMesh&&_e.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&_e.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&_e.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&_e.instancingMorph===!1&&X.morphTexture!==null||_e.envMap!==Qt||tt.fog===!0&&_e.fog!==Ot||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==gt.numPlanes||_e.numIntersection!==gt.numIntersection)||_e.vertexAlphas!==te||_e.vertexTangents!==me||_e.morphTargets!==se||_e.morphNormals!==Le||_e.morphColors!==Ae||_e.toneMapping!==ze||_e.morphTargetsCount!==re)&&(Pe=!0):(Pe=!0,_e.__version=tt.version);let vn=_e.currentProgram;Pe===!0&&(vn=Vn(tt,W,X));let on=!1,Ne=!1,oi=!1;const en=vn.getUniforms(),zn=_e.uniforms;if(J.useProgram(vn.program)&&(on=!0,Ne=!0,oi=!0),tt.id!==y&&(y=tt.id,Ne=!0),on||M!==b){J.buffers.depth.getReversed()?(xt.copy(b.projectionMatrix),yf(xt),wf(xt),en.setValue(T,"projectionMatrix",xt)):en.setValue(T,"projectionMatrix",b.projectionMatrix),en.setValue(T,"viewMatrix",b.matrixWorldInverse);const ke=en.map.cameraPosition;ke!==void 0&&ke.setValue(T,Ct.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&en.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&en.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ne=!0,oi=!0)}if(X.isSkinnedMesh){en.setOptional(T,X,"bindMatrix"),en.setOptional(T,X,"bindMatrixInverse");const Sn=X.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),en.setValue(T,"boneTexture",Sn.boneTexture,A))}X.isBatchedMesh&&(en.setOptional(T,X,"batchingTexture"),en.setValue(T,"batchingTexture",X._matricesTexture,A),en.setOptional(T,X,"batchingIdTexture"),en.setValue(T,"batchingIdTexture",X._indirectTexture,A),en.setOptional(T,X,"batchingColorTexture"),X._colorsTexture!==null&&en.setValue(T,"batchingColorTexture",X._colorsTexture,A));const On=j.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&Gt.update(X,j,vn),(Ne||_e.receiveShadow!==X.receiveShadow)&&(_e.receiveShadow=X.receiveShadow,en.setValue(T,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(zn.envMap.value=Qt,zn.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(zn.envMapIntensity.value=W.environmentIntensity),Ne&&(en.setValue(T,"toneMappingExposure",S.toneMappingExposure),_e.needsLights&&nn(zn,oi),Ot&&tt.fog===!0&&bt.refreshFogUniforms(zn,Ot),bt.refreshMaterialUniforms(zn,tt,B,K,h.state.transmissionRenderTarget[b.id]),ha.upload(T,Re(_e),zn,A)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ha.upload(T,Re(_e),zn,A),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&en.setValue(T,"center",X.center),en.setValue(T,"modelViewMatrix",X.modelViewMatrix),en.setValue(T,"normalMatrix",X.normalMatrix),en.setValue(T,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Sn=tt.uniformsGroups;for(let ke=0,Cn=Sn.length;ke<Cn;ke++){const rn=Sn[ke];U.update(rn,vn),U.bind(rn,vn)}}return vn}function nn(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Ke(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,W,j){St.get(b.texture).__webglTexture=W,St.get(b.depthTexture).__webglTexture=j;const tt=St.get(b);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=j===void 0,tt.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){const j=St.get(b);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};const Xe=T.createFramebuffer();this.setRenderTarget=function(b,W=0,j=0){R=b,D=W,L=j;let tt=!0,X=null,Ot=!1,Kt=!1;if(b){const Qt=St.get(b);if(Qt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(T.FRAMEBUFFER,null),tt=!1;else if(Qt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Qt.__hasExternalTextures)A.rebindTextures(b,St.get(b.texture).__webglTexture,St.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const se=b.depthTexture;if(Qt.__boundDepthTexture!==se){if(se!==null&&St.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const te=b.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Kt=!0);const me=St.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(me[W])?X=me[W][j]:X=me[W],Ot=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?X=St.get(b).__webglMultisampledFramebuffer:Array.isArray(me)?X=me[j]:X=me,F.copy(b.viewport),k.copy(b.scissor),N=b.scissorTest}else F.copy(rt).multiplyScalar(B).floor(),k.copy(wt).multiplyScalar(B).floor(),N=Yt;if(j!==0&&(X=Xe),J.bindFramebuffer(T.FRAMEBUFFER,X)&&tt&&J.drawBuffers(b,X),J.viewport(F),J.scissor(k),J.setScissorTest(N),Ot){const Qt=St.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+W,Qt.__webglTexture,j)}else if(Kt){const Qt=St.get(b.texture),te=W;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Qt.__webglTexture,j,te)}else if(b!==null&&j!==0){const Qt=St.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Qt.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(b,W,j,tt,X,Ot,Kt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Kt!==void 0&&($t=$t[Kt]),$t){J.bindFramebuffer(T.FRAMEBUFFER,$t);try{const Qt=b.texture,te=Qt.format,me=Qt.type;if(!pt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-tt&&j>=0&&j<=b.height-X&&T.readPixels(W,j,tt,X,zt.convert(te),zt.convert(me),Ot)}finally{const Qt=R!==null?St.get(R).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(b,W,j,tt,X,Ot,Kt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Kt!==void 0&&($t=$t[Kt]),$t){const Qt=b.texture,te=Qt.format,me=Qt.type;if(!pt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-tt&&j>=0&&j<=b.height-X){J.bindFramebuffer(T.FRAMEBUFFER,$t);const se=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,se),T.bufferData(T.PIXEL_PACK_BUFFER,Ot.byteLength,T.STREAM_READ),T.readPixels(W,j,tt,X,zt.convert(te),zt.convert(me),0);const Le=R!==null?St.get(R).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,Le);const Ae=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Sf(T,Ae,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,se),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ot),T.deleteBuffer(se),T.deleteSync(Ae),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,j=0){b.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);const tt=Math.pow(2,-j),X=Math.floor(b.image.width*tt),Ot=Math.floor(b.image.height*tt),Kt=W!==null?W.x:0,$t=W!==null?W.y:0;A.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,j,0,0,Kt,$t,X,Ot),J.unbindTexture()};const Mn=T.createFramebuffer(),pn=T.createFramebuffer();this.copyTextureToTexture=function(b,W,j=null,tt=null,X=0,Ot=null){b.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,b=arguments[1],W=arguments[2],Ot=arguments[3]||0,j=null),Ot===null&&(X!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ot=X,X=0):Ot=0);let Kt,$t,Qt,te,me,se,Le,Ae,ze;const we=b.isCompressedTexture?b.mipmaps[Ot]:b.image;if(j!==null)Kt=j.max.x-j.min.x,$t=j.max.y-j.min.y,Qt=j.isBox3?j.max.z-j.min.z:1,te=j.min.x,me=j.min.y,se=j.isBox3?j.min.z:0;else{const On=Math.pow(2,-X);Kt=Math.floor(we.width*On),$t=Math.floor(we.height*On),b.isDataArrayTexture?Qt=we.depth:b.isData3DTexture?Qt=Math.floor(we.depth*On):Qt=1,te=0,me=0,se=0}tt!==null?(Le=tt.x,Ae=tt.y,ze=tt.z):(Le=0,Ae=0,ze=0);const re=zt.convert(W.format),_e=zt.convert(W.type);let sn;W.isData3DTexture?(A.setTexture3D(W,0),sn=T.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(A.setTexture2DArray(W,0),sn=T.TEXTURE_2D_ARRAY):(A.setTexture2D(W,0),sn=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,W.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,W.unpackAlignment);const Pe=T.getParameter(T.UNPACK_ROW_LENGTH),vn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),on=T.getParameter(T.UNPACK_SKIP_PIXELS),Ne=T.getParameter(T.UNPACK_SKIP_ROWS),oi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,we.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,te),T.pixelStorei(T.UNPACK_SKIP_ROWS,me),T.pixelStorei(T.UNPACK_SKIP_IMAGES,se);const en=b.isDataArrayTexture||b.isData3DTexture,zn=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const On=St.get(b),Sn=St.get(W),ke=St.get(On.__renderTarget),Cn=St.get(Sn.__renderTarget);J.bindFramebuffer(T.READ_FRAMEBUFFER,ke.__webglFramebuffer),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let rn=0;rn<Qt;rn++)en&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(b).__webglTexture,X,se+rn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(W).__webglTexture,Ot,ze+rn)),T.blitFramebuffer(te,me,Kt,$t,Le,Ae,Kt,$t,T.DEPTH_BUFFER_BIT,T.NEAREST);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||St.has(b)){const On=St.get(b),Sn=St.get(W);J.bindFramebuffer(T.READ_FRAMEBUFFER,Mn),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,pn);for(let ke=0;ke<Qt;ke++)en?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,On.__webglTexture,X,se+ke):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,On.__webglTexture,X),zn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Sn.__webglTexture,Ot,ze+ke):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Sn.__webglTexture,Ot),X!==0?T.blitFramebuffer(te,me,Kt,$t,Le,Ae,Kt,$t,T.COLOR_BUFFER_BIT,T.NEAREST):zn?T.copyTexSubImage3D(sn,Ot,Le,Ae,ze+ke,te,me,Kt,$t):T.copyTexSubImage2D(sn,Ot,Le,Ae,te,me,Kt,$t);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else zn?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(sn,Ot,Le,Ae,ze,Kt,$t,Qt,re,_e,we.data):W.isCompressedArrayTexture?T.compressedTexSubImage3D(sn,Ot,Le,Ae,ze,Kt,$t,Qt,re,we.data):T.texSubImage3D(sn,Ot,Le,Ae,ze,Kt,$t,Qt,re,_e,we):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Ot,Le,Ae,Kt,$t,re,_e,we.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Ot,Le,Ae,we.width,we.height,re,we.data):T.texSubImage2D(T.TEXTURE_2D,Ot,Le,Ae,Kt,$t,re,_e,we);T.pixelStorei(T.UNPACK_ROW_LENGTH,Pe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,vn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,on),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ne),T.pixelStorei(T.UNPACK_SKIP_IMAGES,oi),Ot===0&&W.generateMipmaps&&T.generateMipmap(sn),J.unbindTexture()},this.copyTextureToTexture3D=function(b,W,j=null,tt=null,X=0){return b.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,tt=arguments[1]||null,b=arguments[2],W=arguments[3],X=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,j,tt,X)},this.initRenderTarget=function(b){St.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),J.unbindTexture()},this.resetState=function(){D=0,L=0,R=null,J.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=cn._getDrawingBufferColorSpace(t),e.unpackColorSpace=cn._getUnpackColorSpace()}}const Xu={type:"change"},xc={type:"start"},Nh={type:"end"},ta=new xa,Yu=new Fs,j_=Math.cos(70*Jt.DEG2RAD),ei=new w,Ti=2*Math.PI,En={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ol=1e-6;class K_ extends hp{constructor(t,e=null){super(t,e),this.state=En.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ko.ROTATE,MIDDLE:ko.DOLLY,RIGHT:ko.PAN},this.touches={ONE:Oo.ROTATE,TWO:Oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new $n,this._lastTargetPosition=new w,this._quat=new $n().setFromUnitVectors(t.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $l,this._sphericalDelta=new $l,this._scale=1,this._panOffset=new w,this._rotateStart=new Se,this._rotateEnd=new Se,this._rotateDelta=new Se,this._panStart=new Se,this._panEnd=new Se,this._panDelta=new Se,this._dollyStart=new Se,this._dollyEnd=new Se,this._dollyDelta=new Se,this._dollyDirection=new w,this._mouse=new Se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=Q_.bind(this),this._onContextMenu=rv.bind(this),this._onMouseWheel=nv.bind(this),this._onKeyDown=iv.bind(this),this._onTouchStart=sv.bind(this),this._onTouchMove=ov.bind(this),this._onMouseDown=tv.bind(this),this._onMouseMove=ev.bind(this),this._interceptControlDown=av.bind(this),this._interceptControlUp=lv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=En.NONE}update(t=null){const e=this.object.position;ei.copy(e).sub(this.target),ei.applyQuaternion(this._quat),this._spherical.setFromVector3(ei),this.autoRotate&&this.state===En.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ti:n>Math.PI&&(n-=Ti),s<-Math.PI?s+=Ti:s>Math.PI&&(s-=Ti),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(ei.setFromSpherical(this._spherical),ei.applyQuaternion(this._quatInverse),e.copy(this.target).add(ei),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=ei.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new w(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=ei.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<j_?this.object.lookAt(this.target):(Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(Yu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ol||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ol||this._lastTargetPosition.distanceToSquared(this.target)>ol?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ti/60*this.autoRotateSpeed*t:Ti/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ei.setFromMatrixColumn(e,0),ei.multiplyScalar(-t),this._panOffset.add(ei)}_panUp(t,e){this.screenSpacePanning===!0?ei.setFromMatrixColumn(e,1):(ei.setFromMatrixColumn(e,0),ei.crossVectors(this.object.up,ei)),ei.multiplyScalar(t),this._panOffset.add(ei)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ei.copy(s).sub(this.target);let o=ei.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Se,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function $_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function J_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Q_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nh),this.state=En.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ko.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=En.DOLLY;break;case ko.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=En.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=En.ROTATE}break;case ko.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=En.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=En.PAN}break;default:this.state=En.NONE}this.state!==En.NONE&&this.dispatchEvent(xc)}function ev(i){switch(this.state){case En.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case En.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case En.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nv(i){this.enabled===!1||this.enableZoom===!1||this.state!==En.NONE||(i.preventDefault(),this.dispatchEvent(xc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nh))}function iv(i){this.enabled!==!1&&this._handleKeyDown(i)}function sv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=En.TOUCH_ROTATE;break;case Oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=En.TOUCH_PAN;break;default:this.state=En.NONE}break;case 2:switch(this.touches.TWO){case Oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=En.TOUCH_DOLLY_PAN;break;case Oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=En.TOUCH_DOLLY_ROTATE;break;default:this.state=En.NONE}break;default:this.state=En.NONE}this.state!==En.NONE&&this.dispatchEvent(xc)}function ov(i){switch(this._trackPointer(i),this.state){case En.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case En.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case En.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case En.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=En.NONE}}function rv(i){this.enabled!==!1&&i.preventDefault()}function av(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cv(i){const t=new Mr(2200,32,24),e=new Ci({side:yi,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new yt("#2e61ad")},uHorizon:{value:new yt("#d2e2f2")},uSunGlow:{value:new yt("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new xe(t,e)}function qu(i,t,e,n,s,o={}){var u,d;i.colorSpace=ji,i.wrapS=Si,i.wrapT=Si,t.colorSpace=ji,t.wrapS=Si,t.wrapT=Si,e&&(e.colorSpace=ji,e.wrapS=Si,e.wrapT=Si),n&&(n.colorSpace=pi,n.wrapS=Si,n.wrapT=Si);const r=((u=o.sharedUniforms)==null?void 0:u.sunDirUniform)||{value:s.clone().normalize()},a=((d=o.sharedUniforms)==null?void 0:d.snowMixUniform)||{value:1},l=o.surfUvTransform||new In(1,1,0,0),c=new _n({color:16777215,normalMap:i,normalMapType:ph,normalScale:new Se(1,1),roughness:.58,metalness:.02});return c.userData.sunDirUniform=r,c.userData.snowMixUniform=a,c.customProgramCacheKey=()=>"snow_terrain_season_v2",c.onBeforeCompile=f=>{f.uniforms.uSurfaceMap={value:t},f.uniforms.uRoadMap={value:e},f.uniforms.uSummerMap={value:n},f.uniforms.uSunDir=r,f.uniforms.uSnowMix=a,f.uniforms.uSurfUvTransform={value:l},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},c}function uv(){const i={value:0},t=new _n({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function hv(){const i={value:1},t={value:1},e=new _n({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:cs});return e.userData.treeSnowUniform=i,e.userData.treeScaleUniform=t,e.customProgramCacheKey=()=>"spruce_season_v1",e.onBeforeCompile=n=>{n.uniforms.uTreeSnow=i,n.uniforms.uTreeScale=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},e}function dv(i=null){const t=i||{value:1},e=new _n({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function fv(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const u=r()*256,d=r()*256,f=1+r()*5,m=4+r()*24;r()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):r()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(u,d,f,m),s.fillRect(u,d,f,m)}const a=new jl(t);a.wrapS=oo,a.wrapT=oo,a.colorSpace=pi;const l=new jl(n);return l.wrapS=oo,l.wrapT=oo,new _n({map:a,roughnessMap:l,roughness:.72,metalness:.38})}const ni=new Ve().makeScale(0,0,0);function pv({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new Ho,o=new Ho,r=new Ho,a=new Ve,l=new Ve,c=new w,u=new Qi,d={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function f(S){S.updateMatrixWorld(),S.matrixWorldInverse.copy(S.matrixWorld).invert(),c.setFromMatrixPosition(S.matrixWorld);const I=(D,L,R)=>{const y=Math.min(L,S.fov+D),M=S.near*Math.tan(Jt.degToRad(.5*y))/S.zoom,F=2*M,k=S.aspect*F,N=-.5*k;a.makePerspective(N,N+k,M,M-F,S.near,S.far),l.multiplyMatrices(a,S.matrixWorldInverse),R.setFromProjectionMatrix(l)};I(i,135,s),I(t,145,o),I(e,162,r),d.skiersVisible=0,d.skiersCulled=0,d.skiersTrailOnly=0,d.carriersVisible=0,d.carriersCulled=0,d.wheelsVisible=0,d.wheelsCulled=0,d.treeChunksVisible=0,d.treeChunksCulled=0,d.treesVisible=0,d.treesCulled=0}function m(S,I=.6){return u.set(S,I),s.intersectsSphere(u)}function _(S,I=1.2){return u.set(S,I),o.intersectsSphere(u)}function x(S){return s.intersectsBox(S)}function p(S){return r.intersectsBox(S)||S.distanceToPoint(c)<=n}function h(S,I=1.4){return u.set(S,I),r.intersectsSphere(u)||E(S,n+I)}function E(S,I){const D=S.x-c.x,L=S.y-c.y,R=S.z-c.z;return D*D+L*L+R*R<=I*I}function C(){return{...d}}return{camPos:c,stats:d,updateFromCamera:f,isInVisualView:m,isInTrailView:_,isBoxInVisualView:x,isBoxInForestView:p,isInForestView:h,isWithinDist:E,getStats:C}}function _s(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),r=new Uint32Array(e);let a=0,l=0;for(const u of i){const d=u.attributes.position.array,f=u.attributes.normal.array,m=u.attributes.uv?u.attributes.uv.array:null,_=u.attributes.position.count;if(n.set(d,a*3),s.set(f,a*3),m&&o.set(m,a*2),u.index){const x=u.index.array;for(let p=0;p<x.length;p++)r[l+p]=x[p]+a;l+=x.length}else{for(let x=0;x<_;x++)r[l+x]=a+x;l+=_}a+=_}const c=new An;return c.setAttribute("position",new Me(n,3)),c.setAttribute("normal",new Me(s,3)),c.setAttribute("uv",new Me(o,2)),c.setIndex(new Me(r,1)),c}function gn(i,t,e,n,s,o=6){const r=new w().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new Wn(s,n,a,o),c=new w().addVectors(t,e).multiplyScalar(.5),u=new $n().setFromUnitVectors(new w(0,1,0),r.clone().normalize()),d=new Ve().compose(c,u,new w(1,1,1));l.applyMatrix4(d),i.push(l)}function Is(i,t,e,n,s,o,r,a,l=0){const c=new Ce(o,r,a);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function rl(i,t,e,n,s,o,r,a,l,c=!0){const u=t-o.x*r,d=e-o.z*r,f=t+o.x*r,m=e+o.z*r,_=t-o.x*a,x=e-o.z*a,p=t+o.x*a,h=e+o.z*a,E=l?l(_,x):n,C=l?l(p,h):n,S=new w(u,s,d),I=new w(f,s,m),D=new w(_,E-.32,x),L=new w(p,C-.32,h);if(gn(i,D,S,.056,.042,4),gn(i,L,I,.056,.042,4),gn(i,S,I,.044,.044,4),c){const R=S.clone().lerp(I,.28),y=I.clone().lerp(S,.28),M=S.clone().lerp(D,Math.min(.45,.26/Math.max(.4,S.y-D.y))),F=I.clone().lerp(L,Math.min(.45,.26/Math.max(.4,I.y-L.y)));gn(i,M,R,.02,.02,4),gn(i,F,y,.02,.02,4)}return{lTop:S,rTop:I}}function mv(i,t,e){const n=new Set([2,3,4,6]),s=.55,o=1.2,r=.3,a=new ai,l=[],c=[],u=[],d=[],f=[],m=[],_=[],x=[],p=new _n({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),h=new _n({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),E=new _n({color:2500910,roughness:.55,metalness:.65}),C=new _n({color:3356477,roughness:.65,metalness:.45}),S=new _n({color:15231511,roughness:.48,metalness:.12}),I=new _n({color:16777215,roughness:.46,metalness:.24}),D=new _n({color:6045995,roughness:.85,metalness:.04}),L=new _n({color:15857404,roughness:.62,metalness:.02}),R={value:1},y=new _n({color:13216126,roughness:.84,metalness:.02,flatShading:!0});y.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",y.onBeforeCompile=Y=>{Y.uniforms.uRampSnow=R,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)};const M=[],F=new w(0,1,0),k=new Ve,N=new Ve;for(const Y of i){const ft=Y.type==="chair_lift",Gt=Y.type==="rope_tow",Et=!ft&&!Gt&&n.has(Y.id),Zt=ft?1.85:Gt?.95:1.5,zt=ft?.27:Gt?.14:.22,Ht=ft?.085:.062,U=ft?.055:.04,ct=Y.pylons.map(Be=>({...Be,pos:[...Be.pos]}));let it=0;if(Et&&ct.length>=2){const Be=ct[1].pos[0]-ct[0].pos[0],Te=ct[1].pos[2]-ct[0].pos[2],Qe=Math.hypot(Be,Te)||1,je=Be/Qe,de=Te/Qe;ct[0].pos[0]-=je*s,ct[0].pos[2]-=de*s,e&&(ct[0].pos[1]=e(ct[0].pos[0],ct[0].pos[2])),it=s}const _t=[],qt=[],jt=[];for(let Be=0;Be<ct.length;Be++){const Te=ct[Be],Qe=ft&&!!Te.is_mid_station,je=Qe?.88:Zt,de=new w(Te.pos[0],Te.pos[1]+je,Te.pos[2]);ft&&jt.push(new w(de.x,de.y+.035,de.z));const Nn=Math.max(0,Be-1),Vn=Math.min(ct.length-1,Be+1),Re=new w(ct[Vn].pos[0]-ct[Nn].pos[0],0,ct[Vn].pos[2]-ct[Nn].pos[2]).normalize(),un=new w(-Re.z,0,Re.x),hn=de.clone().addScaledVector(un,-zt),nn=de.clone().addScaledVector(un,zt);if(ft){const Ke=Qe?Ht*.5:Ht,Xe=Qe?U*.5:U,Mn=new w(Te.pos[0],Te.pos[1]-.18,Te.pos[2]),pn=de.clone().add(new w(0,-.14,0));gn(l,Mn,pn,Ke,Xe*1.04,6);const b=de.clone().add(new w(0,.03,0));gn(c,pn,b,Xe*1.08,Xe*1.04,6),gn(c,hn,nn,Qe?.024:.03,Qe?.024:.03,5);const W=de.clone().add(new w(0,Qe?-.28:-.35,0)),j=Qe?.015:.019;gn(c,W,hn.clone().lerp(de,.25),j,j,4),gn(c,W,nn.clone().lerp(de,.25),j,j,4)}else if(!Gt&&Te.is_station){const Ke=de.y+.06,Xe=.24,Mn=zt+.13,pn=Mn+.12,b=rl(l,Te.pos[0]+Re.x*Xe,Te.pos[2]+Re.z*Xe,Te.pos[1],Ke,un,Mn,pn,e,!1),W=rl(l,Te.pos[0]-Re.x*Xe,Te.pos[2]-Re.z*Xe,Te.pos[1],Ke,un,Mn,pn,e,!1);gn(l,b.lTop,W.lTop,.04,.04,4),gn(l,b.rTop,W.rTop,.04,.04,4),k.makeBasis(un.clone().negate(),F,Re),N.makeTranslation(Te.pos[0],Ke+.03,Te.pos[2]);const j=N.clone().multiply(k),tt=.44,X=Mn*1.48,Ot=Xe*2+.3,Kt=Math.cos(tt)*X*.5,$t=Math.sin(tt)*X*.5;if(Is(u,j,-Kt,$t,0,X,.028,Ot,tt),Is(u,j,Kt,$t,0,X,.028,Ot,-tt),Is(d,j,-Kt,$t+.036,0,X*1.04,.052,Ot+.03,tt),Is(d,j,Kt,$t+.036,0,X*1.04,.052,Ot+.03,-tt),Is(d,j,0,$t*2+.044,0,.09,.048,Ot+.03,0),Y.id===3&&Be===ct.length-1){const Qt=Te.pos[0]-Re.x*o+un.x*zt,te=Te.pos[2]-Re.z*o+un.z*zt,me=Te.pos[0]-Re.x*r+un.x*zt,se=Te.pos[2]-Re.z*r+un.z*zt,Le=(e?e(Qt,te):Te.pos[1])+.018,Ae=(e?e(me,se):Te.pos[1])+.34,ze=new w(Qt,Le,te),we=new w(me,Ae,se),re=ze.distanceTo(we),_e=we.clone().sub(ze).normalize(),sn=un.clone().negate().normalize(),Pe=new w().crossVectors(_e,sn).normalize();Pe.y<0&&Pe.negate();const vn=ze.clone().add(we).multiplyScalar(.5);k.makeBasis(sn,Pe,_e),N.makeTranslation(vn.x,vn.y,vn.z);const on=N.clone().multiply(k),Ne=.44;Is(f,on,0,-.021,0,Ne,.042,re),Is(f,on,-.20400000000000001,.008,0,.032,.055,re),Is(f,on,Ne*.5-.016,.008,0,.032,.055,re);const oi=Ne*.5-.045,en=[];for(const zn of[.5,.93]){const On=Jt.lerp(ze.x,we.x,zn),Sn=Jt.lerp(ze.y,we.y,zn),ke=Jt.lerp(ze.z,we.z,zn);for(const Cn of[-1,1]){const rn=On+sn.x*(Cn*oi),mi=ke+sn.z*(Cn*oi),Vi=e?e(rn,mi):Sn-.25,Vs=new w(rn,Vi-.25,mi),Gn=new w(rn,Sn-.03,mi);gn(f,Vs,Gn,.026,.026,4),zn>.9&&en.push(new w(rn,Vi+(Sn-Vi)*.55,mi))}}en.length===2&&gn(f,en[0],en[1],.022,.022,4)}}else if(Gt){const Ke=new w(Te.pos[0],Te.pos[1]-.18,Te.pos[2]);gn(l,Ke,de,Ht,U,6),gn(l,hn,nn,.026,.026,5)}else{const Ke=zt+.12,Xe=Ke+.12;rl(l,Te.pos[0],Te.pos[2],Te.pos[1],de.y,un,Ke,Xe,e,!0)}if(Te.is_station)x.push({liftIdx:M.length,pos:new w(de.x,de.y-.07,de.z),radius:zt*.95,wasVisible:!0});else if(Qe){const Xe=de.y+.02,Mn=.05,pn=Xe+Mn,b=pn+.036,W=new $n().setFromUnitVectors(new w(1,0,0),un);for(const j of[hn,nn]){const tt=new w(j.x-Re.x*.3,b,j.z-Re.z*.3),X=new w(j.x+Re.x*.3,b,j.z+Re.z*.3),Ot=new w(j.x,de.y,j.z),Kt=new w(j.x,b,j.z);gn(c,tt,X,.017,.017,5),gn(c,Ot,Kt,.016,.016,4),gn(c,Ot,new w(j.x-Re.x*.2,b,j.z-Re.z*.2),.012,.012,4),gn(c,Ot,new w(j.x+Re.x*.2,b,j.z+Re.z*.2),.012,.012,4);for(let $t=-2;$t<=2;$t++){const Qt=$t*.15,te=new Wn(Mn,Mn,.028,10);te.rotateZ(Math.PI*.5),te.applyQuaternion(W),te.translate(j.x+Re.x*Qt,pn,j.z+Re.z*Qt),m.push(te)}}_t.push(new w(nn.x-Re.x*.3,Xe,nn.z-Re.z*.3)),_t.push(new w(nn.x+Re.x*.3,Xe,nn.z+Re.z*.3)),qt.push(new w(hn.x-Re.x*.3,Xe,hn.z-Re.z*.3)),qt.push(new w(hn.x+Re.x*.3,Xe,hn.z+Re.z*.3))}else for(const Ke of[hn,nn]){const Xe=new Wn(.055,.055,.03,10);Xe.rotateZ(Math.PI*.5);const Mn=new $n().setFromUnitVectors(new w(1,0,0),un);Xe.applyQuaternion(Mn),Xe.translate(Ke.x,ft||Gt?Ke.y:Ke.y-.04,Ke.z),m.push(Xe)}if(!Qe){const Ke=ft||Gt?.02:-.02;_t.push(nn.clone().add(new w(0,Ke,0))),qt.push(hn.clone().add(new w(0,Ke,0)))}}const ye=(Be,Te=.013)=>{const Qe=[];let je=0;const de=[0];for(let Nn=0;Nn<Be.length-1;Nn++){const Vn=Be[Nn],Re=Be[Nn+1],un=Vn.distanceTo(Re),hn=4;for(let nn=0;nn<hn;nn++){const Ke=nn/hn,Xe=(nn+1)/hn,Mn=new w().lerpVectors(Vn,Re,Ke),pn=new w().lerpVectors(Vn,Re,Xe),b=un<1.5?0:.14*Math.min(un/10,1.4),W=b*Math.sin(Math.PI*Ke),j=b*Math.sin(Math.PI*Xe);Mn.y-=W,pn.y-=j,gn(_,Mn,pn,Te,Te,4),Qe.length===0&&Qe.push(Mn.clone()),je+=Mn.distanceTo(pn),Qe.push(pn.clone()),de.push(je)}}return{samples:Qe,cumLens:de,totalLen:je}},De=ft?.013/1.5:.013,Ye=ye(_t,De),Oe=ye(qt.slice().reverse(),De);if(ft&&jt.length>=2)for(let Qe=0;Qe<jt.length-1;Qe++){const je=jt[Qe],de=jt[Qe+1],Nn=je.distanceTo(de),Vn=Nn<1.5?0:.24*Math.min(Nn/10,1.4);for(let Re=0;Re<6;Re++){const un=Re/6,hn=(Re+1)/6,nn=new w().lerpVectors(je,de,un),Ke=new w().lerpVectors(je,de,hn);nn.y-=Vn*Math.sin(Math.PI*un),Ke.y-=Vn*Math.sin(Math.PI*hn),gn(_,nn,Ke,.013,.013,4)}}const Tn=new Ji;for(const Be of Ye.samples)Tn.expandByPoint(Be);for(const Be of Oe.samples)Tn.expandByPoint(Be);Tn.expandByScalar(ft?4:1.8);const ln=ft?2.55:Gt?1.55:1.65,ki=Math.max(4,Math.floor(Ye.totalLen/ln)),Jn=ft?.62:Gt?.55:.72;M.push({id:Y.id,name:Y.name,type:Y.type,isChair:ft,active:!Gt,activeSpeedU:Jn,poleH:Zt,crossHalf:zt,upCable:Ye,downCable:Oe,bounds:Tn,nCarriers:ki,speedU:Gt?0:Jn,phase:0,carriers:[],midStation:Y.mid_station||null,botExtendU:it,rampStartOffsetU:Y.id===3?o:0})}const H=new xe(_s(l),p);if(H.castShadow=!0,H.receiveShadow=!0,a.add(H),c.length>0){const Y=new xe(_s(c),h);Y.castShadow=!0,Y.receiveShadow=!0,a.add(Y)}if(u.length>0){const Y=new xe(_s(u),D);Y.castShadow=!0,Y.receiveShadow=!0,a.add(Y)}let G=null;if(d.length>0&&(G=new xe(_s(d),L),G.castShadow=!0,G.receiveShadow=!0,a.add(G)),f.length>0){const Y=new xe(_s(f),y);Y.castShadow=!0,Y.receiveShadow=!0,a.add(Y)}const q=new xe(_s(m),C);q.castShadow=!0,a.add(q);const K=[new Wn(1,1,.045,10),new Ce(1.92,.024,.14),new Ce(.14,.024,1.92),new Wn(.24,.24,.075,8)],B=new Li(_s(K),C,Math.max(1,x.length));B.count=x.length,a.add(B);const Q=new xe(_s(_),E);a.add(Q);let O=0,rt=0;for(const Y of M)Y.isChair?rt+=Y.nCarriers*2:O+=Y.nCarriers*2;const wt=new Wn(.0085,.0085,1,4);wt.translate(0,.5,0);const Yt=new Li(wt,C,O),Z=new Wn(.0145,.0145,1,5);Z.translate(0,.5,0);const at=new Li(Z,S,O),It=new Wn(.015,.015,.3,5);It.rotateZ(Math.PI*.5);const xt=new Li(It,C,O),ht=[];gn(ht,new w(0,0,-.045),new w(0,0,.045),.015,.015,5),gn(ht,new w(0,-.025,0),new w(0,-.004,0),.022,.022,6);const Ct=[new w(0,-.008,0),new w(-.088,-.042,0),new w(-.088,-.125,0),new w(.104,-.235,0),new w(.104,-.575,0),new w(.075,-.6,0),new w(-.082,-.6,0)];for(let Y=0;Y<Ct.length-1;Y++)gn(ht,Ct[Y],Ct[Y+1],.0115,.0115,5);gn(ht,new w(-.088,-.575,.062),new w(-.088,-.495,.062),.008,.008,4),gn(ht,new w(-.088,-.495,.062),new w(-.088,-.495,-.064),.008,.008,4),gn(ht,new w(-.088,-.575,-.064),new w(-.088,-.415,-.064),.008,.008,4),gn(ht,new w(.088,-.575,-.064),new w(.088,-.415,-.064),.008,.008,4),gn(ht,new w(-.088,-.415,-.064),new w(.088,-.415,-.064),.008,.008,4);const Dt=new Ce(.165,.026,.132);Dt.translate(0,-.574,0),ht.push(Dt);for(const Y of[-.528,-.492,-.456,-.424]){const ft=new Ce(.16,.022,.018);ft.translate(0,Y,-.062),ht.push(ft)}const Rt=new Li(_s(ht),I,rt);Rt.castShadow=!0;const $=[new yt("#c9a83f"),new yt("#3c6ca2"),new yt("#b14340")];for(let Y=0;Y<rt;Y++)Rt.setColorAt(Y,$[Y%3]);Rt.instanceColor&&(Rt.instanceColor.needsUpdate=!0),a.add(Yt,at,xt,Rt);for(const Y of[B,Yt,at,xt,Rt])Y.frustumCulled=!1;let Ft=0,T=0;for(const Y of M)for(let ft=0;ft<Y.nCarriers;ft++)Y.carriers.push({baseU:ft/Y.nCarriers,side:"up",instIdx:Y.isChair?T++:Ft++,riders:[],isOccupied:!1,barPos:new w,barYaw:0,wasVisible:!0}),Y.carriers.push({baseU:ft/Y.nCarriers,side:"down",instIdx:Y.isChair?T++:Ft++,riders:[],isOccupied:!1,barPos:new w,barYaw:0,wasVisible:!0});function Ut(Y,ft,Gt,Et){const Zt=(ft%1+1)%1*Y.totalLen,zt=Y.cumLens;let Ht=0,U=zt.length-1;for(;Ht+1<U;){const _t=Ht+U>>1;zt[_t]<=Zt?Ht=_t:U=_t}const ct=Math.max(zt[U]-zt[Ht],1e-5),it=(Zt-zt[Ht])/ct;Gt.lerpVectors(Y.samples[Ht],Y.samples[U],it),Et.subVectors(Y.samples[U],Y.samples[Ht]).normalize()}const mt=new w,pt=new w,J=new w,Vt=new w,St=new w,A=new $n,v=new w(1,1,1),z=new Ve,et=new w(0,1,0);{let Y=!1,ft=!1,Gt=!1;for(let Et=0;Et<M.length;Et++){const Zt=M[Et];if(!Zt.active){for(const zt of Zt.carriers)zt.wasVisible=!1,Zt.isChair?(Rt.setMatrixAt(zt.instIdx,ni),Gt=!0):(Yt.setMatrixAt(zt.instIdx,ni),at.setMatrixAt(zt.instIdx,ni),xt.setMatrixAt(zt.instIdx,ni),ft=!0);for(let zt=0;zt<x.length;zt++){const Ht=x[zt];Ht.liftIdx===Et&&(A.setFromAxisAngle(et,0),v.set(Ht.radius,1,Ht.radius),z.compose(Ht.pos,A,v),B.setMatrixAt(zt,z),Y=!0)}}}Y&&(B.instanceMatrix.needsUpdate=!0),ft&&(Yt.instanceMatrix.needsUpdate=!0,at.instanceMatrix.needsUpdate=!0,xt.instanceMatrix.needsUpdate=!0),Gt&&(Rt.instanceMatrix.needsUpdate=!0)}function nt(Y,ft,Gt,Et){const Zt=(ft.baseU+Y.phase)%1,zt=ft.side==="up"?Y.upCable:Y.downCable;if(Ut(zt,Zt,Gt,Et),Y.isChair){const _t=Math.atan2(Et.x,Et.z);return A.setFromAxisAngle(et,_t),v.set(1,1,1),z.compose(Gt,A,v),Rt.setMatrixAt(ft.instIdx,z),"chair"}let Ht;ft.isOccupied?(J.copy(ft.barPos),Ht=ft.barYaw):(J.set(Gt.x,Gt.y-.32,Gt.z),Ht=Math.atan2(Et.x,Et.z)),St.subVectors(Gt,J);const U=Math.max(.05,St.length());St.multiplyScalar(1/U);const ct=ft.isOccupied?Math.min(.28,U*.4):Math.min(.18,U*.55),it=Math.max(.02,U-ct);return A.setFromUnitVectors(et,St),v.set(1,ct,1),z.compose(J,A,v),at.setMatrixAt(ft.instIdx,z),Vt.copy(J).addScaledVector(St,ct),v.set(1,it,1),z.compose(Vt,A,v),Yt.setMatrixAt(ft.instIdx,z),A.setFromAxisAngle(et,Ht),v.set(1,1,1),z.compose(J,A,v),xt.setMatrixAt(ft.instIdx,z),"tbar"}function lt(Y){for(const ft of M)!ft.active||ft.speedU===0||(ft.phase=(ft.phase+Y*ft.speedU/ft.upCable.totalLen)%1)}function vt(Y,ft,{hideCarriers:Gt=!0}={}){const Et=M.find(U=>U.id===Y);if(!Et)return!1;const Zt=!!ft;if(Et.active===Zt&&(Zt||!Gt))return Zt;Et.active=Zt,Et.speedU=Zt?Et.activeSpeedU:0;let zt=!1,Ht=!1;for(const U of Et.carriers)Zt?U.wasVisible=!1:(U.isOccupied=!1,U.riders.length=0,Gt?(U.wasVisible=!1,Et.isChair?(Rt.setMatrixAt(U.instIdx,ni),zt=!0):(Yt.setMatrixAt(U.instIdx,ni),at.setMatrixAt(U.instIdx,ni),xt.setMatrixAt(U.instIdx,ni),Ht=!0)):(U.wasVisible=!0,nt(Et,U,mt,pt)==="chair"?zt=!0:Ht=!0));return zt&&(Rt.instanceMatrix.needsUpdate=!0),Ht&&(Yt.instanceMatrix.needsUpdate=!0,at.instanceMatrix.needsUpdate=!0,xt.instanceMatrix.needsUpdate=!0),Zt}function bt(Y){const ft=!!Y;G&&(G.visible=ft),R.value=ft?1:0}function Nt(Y){const ft=Y==="summer";for(const Gt of M)Gt.type==="t-bar"&&(ft?vt(Gt.id,!1,{hideCarriers:!1}):vt(Gt.id,!0))}function ee(Y=null){let ft=!1,Gt=!1,Et=!1,Zt=0;const zt=(Ht,U)=>{Ht.isChair?(Rt.setMatrixAt(U.instIdx,ni),ft=!0):(Yt.setMatrixAt(U.instIdx,ni),at.setMatrixAt(U.instIdx,ni),xt.setMatrixAt(U.instIdx,ni),Gt=!0)};for(const Ht of M){if(!Ht.active){if(Ht.isChair)for(const ct of Ht.carriers)ct.wasVisible&&Zt++;continue}if(!(!Y||(Ht.isChair?Y.isBoxInForestView(Ht.bounds):Y.isBoxInVisualView(Ht.bounds)))){for(const ct of Ht.carriers)ct.wasVisible&&(zt(Ht,ct),ct.wasVisible=!1),Y&&Y.stats.carriersCulled++;continue}for(const ct of Ht.carriers){const it=(ct.baseU+Ht.phase)%1,_t=ct.side==="up"?Ht.upCable:Ht.downCable;if(Ut(_t,it,mt,pt),!(!Y||(Ht.isChair?Y.isInForestView(mt,2.5):Y.isInVisualView(mt,1.4)))){ct.wasVisible&&(zt(Ht,ct),ct.wasVisible=!1),Y&&Y.stats.carriersCulled++;continue}ct.wasVisible=!0,Ht.isChair&&Zt++,Y&&Y.stats.carriersVisible++,nt(Ht,ct,mt,pt)==="chair"?ft=!0:Gt=!0}}Rt.visible=Zt>0;for(let Ht=0;Ht<x.length;Ht++){const U=x[Ht],ct=M[U.liftIdx];if(!ct||!ct.active)continue;if(!(!Y||Y.isInVisualView(U.pos,1))){U.wasVisible&&(B.setMatrixAt(Ht,ni),Et=!0,U.wasVisible=!1),Y&&Y.stats.wheelsCulled++;continue}U.wasVisible=!0,Y&&Y.stats.wheelsVisible++;const _t=ct.phase*ct.upCable.totalLen/U.radius;A.setFromAxisAngle(et,_t),v.set(U.radius,1,U.radius),z.compose(U.pos,A,v),B.setMatrixAt(Ht,z),Et=!0}Et&&(B.instanceMatrix.needsUpdate=!0),Gt&&(Yt.instanceMatrix.needsUpdate=!0,at.instanceMatrix.needsUpdate=!0,xt.instanceMatrix.needsUpdate=!0),ft&&(Rt.instanceMatrix.needsUpdate=!0)}function gt(Y,ft,Gt,Et){const Zt=(ft.baseU+Y.phase)%1,zt=ft.side==="up"?Y.upCable:Y.downCable;return Ut(zt,Zt,Gt,Et),Zt}return{group:a,liftSimData:M,advanceLifts:lt,updateCarrierVisuals:ee,getCarrierPoseInto:gt,sampleCableInto:Ut,setLiftActive:vt,setSnowVisible:bt,setSeason:Nt}}function ea(i,t=null){let e=0,n=0;for(const m of i)e+=m.geo.attributes.position.count,n+=m.geo.index?m.geo.index.count:m.geo.attributes.position.count;const s=new Float32Array(e*3),o=new Float32Array(e*3),r=t?new Float32Array(e*3):null,a=t?new Float32Array(e*3):null,l=new Float32Array(e),c=new Uint32Array(n);let u=0,d=0;for(let m=0;m<i.length;m++){const _=i[m],x=_.geo,p=x.attributes.position.count;if(s.set(x.attributes.position.array,u*3),o.set(x.attributes.normal.array,u*3),t){const h=t[m].geo;r.set(h.attributes.position.array,u*3),a.set(h.attributes.normal.array,u*3)}if(l.fill(_.part,u,u+p),x.index){const h=x.index.array;for(let E=0;E<h.length;E++)c[d+E]=h[E]+u;d+=h.length}else{for(let h=0;h<p;h++)c[d+h]=u+h;d+=p}u+=p}const f=new An;return f.setAttribute("position",new Me(s,3)),f.setAttribute("normal",new Me(o,3)),r&&a&&(f.setAttribute("aSitPos",new Me(r,3)),f.setAttribute("aSitNormal",new Me(a,3))),f.setAttribute("aPart",new Me(l,1)),f.setIndex(new Me(c,1)),f}function da(i,t,e){const n=new Wn(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function al({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=da(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,r=t?.105:e?.135:.13,a=new Ce(o,r,o);a.rotateZ(-.14),a.rotateX(-.58),a.translate(-.07,.205,.016),n.push({geo:a,part:1});const l=new Ce(o,r,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,u=e?.04:.038,d=new Ce(c,.092,u);d.rotateX(Math.PI*.5-.06),d.translate(-.032,.146,.02),n.push({geo:d,part:0});const f=new Ce(c,.092,u);f.rotateX(Math.PI*.5-.06),f.translate(.032,.146,.02),n.push({geo:f,part:0});const m=new Ce(c,.092,u);m.rotateX(-.14),m.translate(-.032,.096,.068),n.push({geo:m,part:0});const _=new Ce(c,.092,u);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const p=t?.25:.22,h=new Wn(t?.0055:.006,.0045,p,3,1,!0);h.rotateX(1.18),h.translate(-.084,.162,.035),n.push({geo:h,part:0});const E=new Wn(t?.0055:.006,.0045,p,3,1,!0);E.rotateX(1.18),E.translate(.084,.162,.035),n.push({geo:E,part:0})}const x=new Wo(.044,0);return x.translate(0,.345,-.015),n.push({geo:x,part:2}),n}function gv(){const i=new Ce(.026,.012,.34);i.translate(-.034,.008,.02);const t=new Ce(.026,.012,.34);t.translate(.034,.008,.02);const e=ea([{geo:i,part:0},{geo:t,part:0}]),n=new Ce(.095,.014,.35);n.translate(0,.009,0);const s=[],o=da(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const r=new Ce(.03,.13,.03);r.rotateZ(-.26),r.rotateX(-.65),r.translate(-.072,.213,.039),s.push({geo:r,part:1});const a=new Ce(.03,.13,.03);a.rotateZ(.26),a.rotateX(-.65),a.translate(.072,.213,.039),s.push({geo:a,part:1});const l=new Ce(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new Ce(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const u=new Ce(.036,.076,.038);u.translate(-.032,.048,0),s.push({geo:u,part:0});const d=new Ce(.036,.076,.038);d.translate(.032,.048,0),s.push({geo:d,part:0});const f=new Wn(.006,.0045,.22,3,1,!0);f.rotateX(.22),f.translate(-.088,.115,.068),s.push({geo:f,part:0});const m=new Wn(.006,.0045,.22,3,1,!0);m.rotateX(.22),m.translate(.088,.115,.068),s.push({geo:m,part:0});const _=new Wo(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const x=[],p=da(.046,.06,.15);p.rotateX(.58),p.translate(0,.185,.03),x.push({geo:p,part:1});const h=new Ce(.028,.105,.028);h.rotateZ(-.2),h.rotateX(.6),h.translate(-.068,.212,.045),x.push({geo:h,part:1});const E=new Ce(.028,.105,.028);E.rotateZ(.2),E.rotateX(.6),E.translate(.068,.212,.045),x.push({geo:E,part:1});const C=new Ce(.036,.072,.038);C.rotateX(-.24),C.translate(-.032,.106,-.014),x.push({geo:C,part:0});const S=new Ce(.036,.072,.038);S.rotateX(-.24),S.translate(.032,.106,-.014),x.push({geo:S,part:0});const I=new Ce(.036,.072,.038);I.rotateX(-.1),I.translate(-.032,.044,-.002),x.push({geo:I,part:0});const D=new Ce(.036,.072,.038);D.rotateX(-.1),D.translate(.032,.044,-.002),x.push({geo:D,part:0});const L=new Wn(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(-.082,.195,-.09),x.push({geo:L,part:0});const R=new Wn(.0055,.0045,.25,3,1,!0);R.rotateX(Math.PI*.5+.09),R.translate(.082,.195,-.09),x.push({geo:R,part:0});const y=new Wo(.044,0);y.translate(0,.292,.095),x.push({geo:y,part:2});const M=[],F=da(.048,.062,.155);F.rotateY(1.32),F.translate(0,.2,0),M.push({geo:F,part:1});const k=new Ce(.028,.135,.028);k.rotateX(-1.12),k.translate(.024,.228,.092),M.push({geo:k,part:1});const N=new Ce(.028,.135,.028);N.rotateX(1.12),N.translate(-.024,.228,-.092),M.push({geo:N,part:1});const H=new Ce(.038,.076,.04);H.rotateX(-.24),H.translate(.006,.106,.062),M.push({geo:H,part:0});const G=new Ce(.038,.076,.04);G.rotateX(.24),G.translate(-.006,.106,-.062),M.push({geo:G,part:0});const q=new Ce(.038,.076,.04);q.rotateX(-.1),q.translate(.006,.044,.076),M.push({geo:q,part:0});const K=new Ce(.038,.076,.04);K.rotateX(.1),K.translate(-.006,.044,-.076),M.push({geo:K,part:0});const B=new Wo(.044,0);return B.translate(0,.322,.016),M.push({geo:B,part:2}),{skisGeo:e,boardGeo:n,stdBodyGeo:ea(s,al({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:ea(x,al({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:ea(M,al({hasPoles:!1,isAero:!1,isSnowboarder:!0}))}}function _v(){const i=new _n({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_v1",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function Ai(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Yi(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function Uo(i,t,e){return i+Yi(t-i)*e}function vv(i,t,e,n,s=null,o=!1,r=null){var ts,Yn,Xs;const{liftSimData:a,getCarrierPoseInto:l,sampleCableInto:c}=i,u=t.routes,d=.58,f=1.08,m=1.05,_=.75,x=.42,p=.55,h=.52,E=.085,C=10;for(const P of a)P.boardOffsetU=P.isChair?0:P.id===5?m:P.id===1?f:d+(P.botExtendU||0),P.boardU=P.isChair?0:Math.min(.08,P.boardOffsetU/Math.max(1,P.upCable.totalLen)),P.disembarkOffsetU=P.isChair?p:P.rampStartOffsetU>0?P.rampStartOffsetU+x:_,P.disembarkU=1-P.disembarkOffsetU/Math.max(1,P.upCable.totalLen),P.tbarBatch={riders:[],slots:[],soloLocked:!1};const S=new Map(a.map(P=>[P.id,P])),I=S.get(1),D=I?I.upCable.samples[0]:null,L=I?new w().set(I.upCable.samples[1].x-D.x,0,I.upCable.samples[1].z-D.z).normalize():null,R=L?new w(-L.z,0,L.x).normalize():null,y=I&&D&&R?new w().copy(D).addScaledVector(R,-I.crossHalf):null,M=S.get(5),F=M?M.upCable.samples[0]:null,k=M?new w().subVectors(M.upCable.samples[1],F).normalize():null,N=k?new w(-k.z,0,k.x).normalize():null,H=new Map;for(const P of a)H.set(P.id,[]);for(const P of u){let st=P.points.map(Pt=>new w(Pt[0],Pt[1],Pt[2])),Tt=P.points.map(Pt=>Pt[3]),Mt=P.points.map(Pt=>Pt.length>4?Pt[4]:Pt[3]);const Bt=S.get(P.from_lift);if(Bt&&!Bt.isChair&&Bt.type==="t-bar"&&st.length>=4){const Pt=new w,ae=new w;c(Bt.upCable,Bt.disembarkU,Pt,ae),Pt.y=e(Pt.x,Pt.z);const Lt=new w(ae.x,0,ae.z).normalize(),g=new w(-Lt.z,0,Lt.x).normalize(),oe=Bt.upCable.samples[Bt.upCable.samples.length-1],le=oe.x-g.x*Bt.crossHalf,Wt=oe.z-g.z*Bt.crossHalf,dn=st[2].x-le,fn=st[2].z-Wt,dt=dn*Lt.x+fn*Lt.z,ve=dn*g.x+fn*g.z;if(P.from_lift===3){let Xt=2;for(;Xt<st.length-2;){const pe=st[Xt].x-le,mn=st[Xt].z-Wt,$e=pe*Lt.x+mn*Lt.z,Ee=Math.hypot(st[Xt].x-Pt.x,st[Xt].z-Pt.z);if($e<-1.75&&Ee>.9)break;Xt++}const ce=(st[Xt].x-le)*g.x+(st[Xt].z-Wt)*g.z;if(Math.abs(ce)<.45){const pe=new w(le+Lt.x*-2.05+g.x*.62,0,Wt+Lt.z*-2.05+g.z*.62);pe.y=e(pe.x,pe.z),st=[Pt,pe,...st.slice(Xt)],Tt=[.24,.24,...Tt.slice(Xt)],Mt=[.24,.24,...Mt.slice(Xt)]}else if(ce<-.45){const pe=new w(le+Lt.x*-1.58+g.x*-.72,0,Wt+Lt.z*-1.58+g.z*-.72);pe.y=e(pe.x,pe.z),st=[Pt,pe,...st.slice(Xt)],Tt=[.24,.24,...Tt.slice(Xt)],Mt=[.24,.24,...Mt.slice(Xt)]}else st=[Pt,...st.slice(Xt)],Tt=[.24,...Tt.slice(Xt)],Mt=[.24,...Mt.slice(Xt)]}else if(P.from_lift===6&&dt>0&&ve<-.5){const Xt=new w(le+Lt.x*-.75+g.x*-.78,0,Wt+Lt.z*-.75+g.z*-.78);Xt.y=e(Xt.x,Xt.z),st=[Pt,Xt,...st.slice(2)],Tt=[.24,.24,...Tt.slice(2)],Mt=[.24,.24,...Mt.slice(2)]}else st=[Pt,...st.slice(2)],Tt=[.24,...Tt.slice(2)],Mt=[.24,...Mt.slice(2)]}if(I&&y&&P.to_lift===1&&st.length>=10){const Pt=st.length-9,ae=st[Pt],Lt=st[Pt-1],g=ae.x-Lt.x,oe=ae.z-Lt.z,le=Math.hypot(g,oe)||1,Wt=g/le,dn=oe/le,fn=y.x+L.x*I.boardOffsetU+R.x*.64,dt=y.z+L.z*I.boardOffsetU+R.z*.64,ve=-R.x,Xt=-R.z,ce=.75*Math.hypot(fn-ae.x,dt-ae.z),pe=Tt[Pt],mn=Mt[Pt];for(let $e=1;$e<=8;$e++){const Ee=$e/8,Ue=Ee*Ee,yn=Ue*Ee,Rn=2*yn-3*Ue+1,V=yn-2*Ue+Ee,ut=-2*yn+3*Ue,kt=yn-Ue,ot=Rn*ae.x+V*Wt*ce+ut*fn+kt*ve*ce,At=Rn*ae.z+V*dn*ce+ut*dt+kt*Xt*ce,ie=new w(ot,e(ot,At),At);st[Pt+$e]=ie,Tt[Pt+$e]=pe*(1-Ee)+.24*Ee,Mt[Pt+$e]=mn*(1-Ee)+.24*Ee}}if(M&&P.to_lift===5&&st.length>=6){const Pt=[-2.25,-1.65,-1.15,-.72],ae=[1.02,1.03,1.04,M.boardOffsetU];for(let Lt=0;Lt<4;Lt++){const g=new w().copy(F).addScaledVector(k,ae[Lt]).addScaledVector(N,Pt[Lt]);g.y=e(g.x,g.z),st[st.length-4+Lt]=g,Tt[Tt.length-4+Lt]=.24,Mt[Mt.length-4+Lt]=.24}}const ue=[0];let he=0;for(let Pt=1;Pt<st.length;Pt++)he+=st[Pt-1].distanceTo(st[Pt]),ue.push(he);const fe=st.length,ge=new Float32Array(fe),Ie=new Float32Array(fe);for(let Pt=0;Pt<fe;Pt++){let ae=0,Lt=0;if(Pt>0){const oe=st[Pt].x-st[Pt-1].x,le=st[Pt].z-st[Pt-1].z,Wt=Math.hypot(oe,le);Wt>1e-5&&(ae+=oe/Wt,Lt+=le/Wt)}if(Pt<fe-1){const oe=st[Pt+1].x-st[Pt].x,le=st[Pt+1].z-st[Pt].z,Wt=Math.hypot(oe,le);Wt>1e-5&&(ae+=oe/Wt,Lt+=le/Wt)}const g=Math.hypot(ae,Lt)||1;ae/=g,Lt/=g,ge[Pt]=-Lt,Ie[Pt]=ae}(ts=H.get(P.from_lift))==null||ts.push({...P,pts:st,leftWidths:Tt,rightWidths:Mt,cumLens:ue,rightX:ge,rightZ:Ie,totalLen:he})}const G=[];for(const P of a){if(P.isChair||P.type!=="t-bar"||!P.active)continue;const st=P.upCable.samples;if(!st||st.length<2)continue;const Tt=st[0],Mt=st[st.length-1],Bt=Mt.x-Tt.x,ue=Mt.z-Tt.z,he=Math.hypot(Bt,ue);if(he<2)continue;const fe=Bt/he,ge=ue/he,Ie=-ge,Pt=fe,ae=Tt.x-Ie*P.crossHalf,Lt=Tt.z-Pt*P.crossHalf,g=Mt.x-Ie*P.crossHalf,oe=Mt.z-Pt*P.crossHalf;G.push({id:P.id,ax:ae,az:Lt,bx:g,bz:oe,ux:fe,uz:ge,len:he,minX:Math.min(ae,g)-1.4,maxX:Math.max(ae,g)+1.4,minZ:Math.min(Lt,oe)-1.4,maxZ:Math.max(Lt,oe)+1.4})}const q=gv(),K=_v(),B=new _n({color:16777215,roughness:.4,metalness:.14}),Q=o?144:288,O=o?9:18,rt=o?4:6,wt=3,Yt=[],Z=[],at=[];for(let P=0;P<Q;P++){const st=P%12,Tt=P<O&&(st===3||st===11),Mt=P>=O+rt+wt&&(st===3||st===7||st===11);Tt||Mt?at.push(P):st===2||st===5||st===9?Z.push(P):Yt.push(P)}const It=Yt.length+Z.length,xt=at.length,ht=new Li(q.skisGeo,B,It),Ct=new Li(q.boardGeo,B,xt);ht.castShadow=!1,Ct.castShadow=!1;const Dt=new Li(q.stdBodyGeo,K,Yt.length),Rt=new Li(q.aeroBodyGeo,K,Z.length),$=new Li(q.snbBodyGeo,K,at.length);for(const P of[Dt,Rt,$])P.castShadow=!0;const Ft=a[0],T=[];if(Ft)for(let P=0;P<Ft.carriers.length;P+=5)T.push(Ft.carriers[P]);const Ut=Math.max(1,T.length),mt=q.snbBodyGeo.clone(),pt=new Float32Array(Ut).fill(1),J=new Float32Array(Ut*3);mt.setAttribute("aSit",new Di(pt,1)),mt.setAttribute("aHelmetColor",new Di(J,3));const Vt=new Li(mt,K,Ut);Vt.count=T.length,Vt.castShadow=!0,Vt.visible=!1;const St=[new yt("#2a8c6c"),new yt("#e05a2b"),new yt("#2c6fb8"),new yt("#d9a326"),new yt("#b83b4a"),new yt("#4a7c59"),new yt("#5a5f6b")],A=[new yt("#2b211b"),new yt("#5c402c"),new yt("#8c6745"),new yt("#d94b38"),new yt("#2e5c94")],v=[];for(let P=0;P<T.length;P++){const st=T[P],Tt=St[P%St.length],Mt=A[P*3%A.length];Vt.setColorAt(P,Tt),J[P*3]=Mt.r,J[P*3+1]=Mt.g,J[P*3+2]=Mt.b,v.push({id:P,slot:P,liftId:0,baseU:st.baseU,side:st.side,prevU:(st.baseU+((Ft==null?void 0:Ft.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new w,yaw:0,wasVisible:!0})}Vt.instanceColor&&(Vt.instanceColor.needsUpdate=!0);const z=new ai;z.add(ht,Ct,Dt,Rt,$,Vt);const et=[new yt("#e21d24"),new yt("#e21d24"),new yt("#c81922"),new yt("#f03a2f"),new yt("#ff5a1f"),new yt("#1d63dc"),new yt("#f2b705"),new yt("#239c88")],nt=[new yt("#aeb7c2"),new yt("#bac2cc"),new yt("#a3acb8"),new yt("#202630"),new yt("#d9232a")],lt=[new yt("#ff5a1f"),new yt("#1e88e5"),new yt("#fdd835"),new yt("#8e24aa"),new yt("#00acc1")],vt=new Float32Array(Yt.length*3),bt=new Float32Array(Z.length*3),Nt=new Float32Array(at.length*3),ee=new Float32Array(Yt.length),gt=new Float32Array(Z.length),Y=new Float32Array(at.length),ft=new Di(ee,1),Gt=new Di(gt,1),Et=new Di(Y,1);ft.setUsage(rs),Gt.setUsage(rs),Et.setUsage(rs),q.stdBodyGeo.setAttribute("aSit",ft),q.aeroBodyGeo.setAttribute("aSit",Gt),q.snbBodyGeo.setAttribute("aSit",Et);const Zt=a.map(()=>[]),zt=a.map(()=>[]),Ht=[];function U(P,st){if(P.isChair)return;const Tt=P.tbarBatch;if(Tt.riders.length>0){let Mt=Tt.riders.length<=st.length;for(let Bt=0;Mt&&Bt<Tt.riders.length;Bt++)st[Bt]!==Tt.riders[Bt]&&(Mt=!1);Mt||(Tt.riders.length=0,Tt.slots.length=0,Tt.soloLocked=!1)}if(Tt.riders.length===0&&st.length>0){const Mt=Math.random()<.5?-E:E,Bt=Math.floor(Math.random()*C)===0;Tt.riders.push(st[0]),Tt.slots.push(Mt),Tt.soloLocked=Bt,!Bt&&st.length>=2&&(Tt.riders.push(st[1]),Tt.slots.push(-Mt))}else Tt.riders.length===1&&!Tt.soloLocked&&st.length>=2&&(Tt.riders.push(st[1]),Tt.slots.push(-Tt.slots[0]))}const ct={std:new Int32Array(Yt.length),aero:new Int32Array(Z.length),snb:new Int32Array(at.length)},it=new Int32Array(It),_t=new Int32Array(xt),qt=(P,st=!1)=>{const Tt=H.get(P)||[];if(Tt.length===0)return H.get(5)[0];if(st){const Mt=Tt.filter(Bt=>!Bt.to_mid_station&&Bt.to_lift!==7);if(Mt.length>0)return Mt[Math.floor(Math.random()*Mt.length)]}else if(P===0){const Mt=Tt.find(Bt=>Bt.to_mid_station);if(Mt&&Math.random()<.3)return Mt}return Tt[Math.floor(Math.random()*Tt.length)]};let jt=0,ye=0,De=0,Ye=0,Oe=0;const Tn=[],ln=[1,2,3,4,5,6].map(P=>{const st=a[P];if(!st)return[];const Tt=st.carriers.filter(Bt=>Bt.side==="up"&&Bt.baseU>=st.boardU+.015);if(P===4){const Bt=o?1:2,ue=[];for(let he=0;he<Bt&&Tt.length>0;he++){const fe=Math.min(Tt.length-1,Math.floor((he+.5)*Tt.length/Bt));ue.push({lid:P,car:Tt[fe]})}return ue}const Mt=Math.max(2,Math.floor(Tt.length/(o?7:14)));return Tt.filter((Bt,ue)=>ue%Mt===0).map(Bt=>({lid:P,car:Bt}))});let ki=!0,Jn=0;for(;ki;){ki=!1;for(const P of ln)Jn<P.length&&(Tn.push(P[Jn]),ki=!0);Jn++}let Be=0;function Te(P){P.laneBias=(Math.random()*2-1)*.82,P.driftAmp=.18+Math.random()*.24,P.driftFreq=.045+Math.random()*.065,P.driftPhase=Math.random()*Math.PI*2}const Qe=o?3:6,je=o?1:2;let de=0,Nn=0,Vn=0,Re=0;for(let P=0;P<Q;P++){const st=P%12,Tt=P<O&&(st===3||st===11)||P>=O+rt+wt&&(st===3||st===7||st===11),Mt=!Tt&&(st===2||st===5||st===9),Bt=Tt?"snb":Mt?"aero":"std",ue=Tt?.45+Math.random()*.48:Mt?.05+Math.random()*.14:.1+Math.random()*.88,he=et[P%et.length],fe=nt[P%nt.length];let ge=0,Ie=0;Bt==="snb"?(ge=De++,Ie=Oe++,ct.snb[ge]=P,_t[Ie]=P,$.setColorAt(ge,he),Nt[ge*3]=fe.r,Nt[ge*3+1]=fe.g,Nt[ge*3+2]=fe.b,Ct.setColorAt(Ie,lt[P%lt.length])):(Ie=Ye++,it[Ie]=P,ht.setColorAt(Ie,Mt?new yt("#d4242b"):new yt("#1a2029")),Bt==="aero"?(ge=ye++,ct.aero[ge]=P,Rt.setColorAt(ge,he),bt[ge*3]=fe.r,bt[ge*3+1]=fe.g,bt[ge*3+2]=fe.b):(ge=jt++,ct.std[ge]=P,Dt.setColorAt(ge,he),vt[ge*3]=fe.r,vt[ge*3+1]=fe.g,vt[ge*3+2]=fe.b));let Pt,ae,Lt,g,oe,le;if(Mt)Pt=1.65+Math.random()*.42,ae=.05+Math.random()*.25,Lt=.85+Math.random()*.3,g=.55+Math.random()*.35,oe=.68+Math.random()*.2,le=.03+Math.random()*.04;else if(Tt)Pt=.92+(1-ue)*.44+Math.random()*.14,ae=.25+Math.random()*.75,Lt=.58+Math.random()*.36,g=.48+Math.random()*.34,oe=1.1+Math.random()*.16,le=.12+Math.random()*.14;else{const ve=Math.random();ve<.35?(Pt=.85+Math.random()*.5,ae=1.4+Math.random()*1.5,Lt=1.05+Math.random()*.35,g=.9+Math.random()*.45,oe=1.16+Math.random()*.12,le=.22+Math.random()*.14):ve<.7?(Pt=.88+Math.random()*.52,ae=.05+Math.random()*.35,Lt=.46+Math.random()*.26,g=.68+Math.random()*.38,oe=1.12+Math.random()*.12,le=.06+Math.random()*.08):(Pt=.64+Math.random()*.28,ae=2.6+Math.random()*1.4,Lt=.55+Math.random()*.3,g=.38+Math.random()*.24,oe=1.25+Math.random()*.1,le=.15+Math.random()*.12)}const Wt={id:P,role:Bt,isAero:Mt,isSnowboarder:Tt,swivelTrait:ue,modelSlot:ge,gearSlot:Ie,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:Pt,turnHold:ae,turnAgility:Lt,traverseFreq:g,maxTraverseRad:oe,skidFactor:le,curSpeed:Pt*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:Tt?.55+ue*.65:Mt?.1+ue*.45:.2+ue*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:Tt?.52+ue*.48:Mt?.5+ue*.4:.62+ue*.88,rollGain:Tt?.26+ue*.16:Mt?.08:.14+ue*.24,pos:new w,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,queueSnap:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new w,lastTrailWidth:Tt?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new w,lastTrailRight:new w,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};Te(Wt);const dn=O+rt+wt,fn=dn+Math.min(Tn.length,o?42:84),dt=Q-(o?16:36);if(P<O){const Xt=a[0].carriers.filter(pe=>pe.side==="up"),ce=Xt[Math.floor(P*Xt.length/O)%Xt.length];Wt.state="RIDING",Wt.liftId=0,Wt.carrier=ce,Wt.slotOffset=0,ce.riders.push(Wt)}else if(P<O+rt){const ve=(H.get(0)||[]).find(Xt=>Xt.to_mid_station)||qt(0,!1);Wt.state="SKIING",Wt.route=ve,Wt.dist=((P-O)/rt+.08)*ve.totalLen*.8}else if(P<dn&&((Yn=a[0])!=null&&Yn.midStation))Wt.state="QUEUE_MID",Wt.liftId=0,Wt.queueSnap=!0,zt[0].push(Wt);else if(P<fn){const ve=Tn[Be],Xt=Math.random()<.5?-E:E;ve.car.riders.length===0?(Wt.slotOffset=Xt,ve.car.riders.push(Wt),Math.floor(Math.random()*C)!==0&&P+1<fn||Be++):(Wt.slotOffset=-ve.car.riders[0].slotOffset,ve.car.riders.push(Wt),Be++),Wt.state="RIDING",Wt.liftId=ve.lid,Wt.carrier=ve.car}else if(P<dt){const ve=[1,2,3,4,5,6],Xt=[0,1,2,3,4,5,6];let ce=Tt?ve[P%ve.length]:Xt[P%Xt.length],pe=-1;if(ce===4)if(de<Qe)pe=de++;else{const $e=[1,2,3,5,6],Ee=[0,1,2,3,5,6];ce=Tt?$e[Vn++%$e.length]:Ee[Vn++%Ee.length]}const mn=qt(ce,Tt);Wt.state="SKIING",Wt.route=mn,Wt.dist=pe>=0?(pe+.5)/Qe*mn.totalLen*.9:P*.6180339887%1*mn.totalLen*.88}else{let ve=[1,2,3,4,5,6][P%6];if(ve===4)if(Nn<je)Nn++;else{const Xt=[1,2,3,5,6];ve=Xt[Re++%Xt.length]}Wt.state="QUEUE",Wt.liftId=ve,Wt.queueSnap=!0,Zt[ve].push(Wt)}Ht.push(Wt)}for(const P of a)U(P,Zt[P.id]);q.stdBodyGeo.setAttribute("aHelmetColor",new Di(vt,3)),q.aeroBodyGeo.setAttribute("aHelmetColor",new Di(bt,3)),q.snbBodyGeo.setAttribute("aHelmetColor",new Di(Nt,3));for(const P of[ht,Ct,Dt,Rt,$])P.instanceColor&&(P.instanceColor.needsUpdate=!0);const un=new w,hn=new w,nn=new w,Ke=new w,Xe=new w,Mn=new w,pn=new w,b=new w,W={leftW:.5,rightW:.5,segIdx:0},j={leftW:.5,rightW:.5,segIdx:0},tt={segIdx:0,dist:0,t:0},X={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function Ot(P,st,Tt,Mt,Bt=W,ue=null,he=-1){const fe=P.cumLens,ge=fe.length-1,Ie=Math.max(0,Math.min(P.totalLen,st));let Pt=0,ae=ge;if(he>=0&&he<ge&&Ie>=fe[he]){const oe=Math.min(ge-1,he+3);let le=!1;for(let Wt=he;Wt<=oe;Wt++)if(Ie<=fe[Wt+1]||Wt===ge-1){Pt=Wt,ae=Wt+1,le=!0;break}if(!le)for(;Pt+1<ae;){const Wt=Pt+ae>>1;fe[Wt]<=Ie?Pt=Wt:ae=Wt}}else for(;Pt+1<ae;){const oe=Pt+ae>>1;fe[oe]<=Ie?Pt=oe:ae=oe}const Lt=Math.max(fe[ae]-fe[Pt],1e-5),g=(Ie-fe[Pt])/Lt;if(Tt.lerpVectors(P.pts[Pt],P.pts[ae],g),Mt.subVectors(P.pts[ae],P.pts[Pt]).normalize(),Bt.leftW=P.leftWidths[Pt]*(1-g)+P.leftWidths[ae]*g,Bt.rightW=P.rightWidths[Pt]*(1-g)+P.rightWidths[ae]*g,Bt.segIdx=Pt,ue&&P.rightX){const oe=P.rightX[Pt]*(1-g)+P.rightX[ae]*g,le=P.rightZ[Pt]*(1-g)+P.rightZ[ae]*g,Wt=Math.hypot(oe,le)||1;ue.set(oe/Wt,0,le/Wt)}return .5*(Bt.leftW+Bt.rightW)}function Kt(P,st,Tt,Mt,Bt=tt){const ue=P.pts,he=P.cumLens,fe=ue.length-2,ge=Math.max(0,Math.min(fe,Mt)),Ie=Math.min(fe,ge+2);let Pt=ge,ae=1/0,Lt=0;for(let oe=ge;oe<=Ie;oe++){const le=ue[oe].x,Wt=ue[oe].z,dn=ue[oe+1].x-le,fn=ue[oe+1].z-Wt,dt=dn*dn+fn*fn,ve=dt>1e-8?Math.max(0,Math.min(1,((st-le)*dn+(Tt-Wt)*fn)/dt)):0,Xt=le+dn*ve-st,ce=Wt+fn*ve-Tt,pe=Xt*Xt+ce*ce;pe<=ae&&(ae=pe,Pt=oe,Lt=ve)}const g=he[Pt+1]-he[Pt];return Bt.segIdx=Pt,Bt.t=Lt,Bt.dist=he[Pt]+Lt*g,Bt}function $t(P,st,Tt,Mt,Bt,ue=X){const he=Math.min(1,Math.min(Tt/3.2,(st.totalLen-Tt)/3.2)),fe=Ai(.08,.35,Mt),ge=.5*(Bt.rightW-Bt.leftW),Ie=Jt.clamp(P.laneBias+P.driftAmp*Math.sin(Tt*P.driftFreq+P.driftPhase),-.82,.82),Pt=(ge+Ie*Mt*.68)*fe*he,ae=Math.max(0,Bt.leftW-.16)*he*fe,Lt=Math.max(0,Bt.rightW-.16)*he*fe;return ue.lat=Jt.clamp(Pt,-ae,Lt),ue.maxLeft=ae,ue.maxRight=Lt,ue.edgeFade=he,ue.narrowScale=fe,ue}function Qt(P,st,Tt,Mt,Bt,ue,he){const fe=P+Tt*Bt,ge=st+Mt*Bt;for(let Ie=0;Ie<G.length;Ie++){const Pt=G[Ie];if(fe<Pt.minX||fe>Pt.maxX||ge<Pt.minZ||ge>Pt.maxZ)continue;const ae=fe-Pt.ax,Lt=ge-Pt.az,g=ae*Pt.ux+Lt*Pt.uz;if(g<2.5||g>Pt.len-2.5)continue;const oe=-Pt.uz,le=Pt.ux,Wt=oe*Tt+le*Mt;if(Math.abs(Wt)<=.25)continue;const dn=ae*oe+Lt*le,fn=Math.abs(dn);if(fn>=1.15)continue;const dt=(1.15-fn)*.95;let ve;if(fn>=.15)ve=dn>=0?1:-1;else{const ce=Wt>=0?he-Bt:Bt+ue,pe=Wt>=0?Bt+ue:he-Bt;ve=ce>=pe?1:-1}const Xt=ve*(Wt>=0?1:-1)*dt;return Jt.clamp(Bt+Xt,-ue,he)}return Bt}const te=new w,me=new w,se=new w,Le=new w,Ae=new w,ze=new w,we=new w,re=new w,_e=new w,sn=new $n,Pe=new Ii(0,0,0,"YXZ"),vn=new w(1,1,1),on=new Ve,Ne={y:0,pitch:0,terrainRoll:0};function oi(P,st,Tt,Mt=Ne){const Bt=Math.sin(Tt),ue=Math.cos(Tt),he=ue,fe=-Bt,ge=e(P,st),Ie=e(P+Bt*.16,st+ue*.16),Pt=e(P-Bt*.16,st-ue*.16),ae=e(P+he*.048,st+fe*.048),Lt=e(P-he*.048,st-fe*.048);return Mt.pitch=Math.atan2(Pt-Ie,.32),Mt.terrainRoll=Math.atan2(ae-Lt,.096),Mt.y=Math.max(ge,.5*(Ie+Pt),.5*(Lt+ae))+.016,Mt}for(const P of a){if(P.midCableU=-1,P.midApproachRoute=(H.get(P.id)||[]).find(fe=>fe.to_mid_station)||null,!((Xs=P.midStation)!=null&&Xs.board_pos))continue;const[st,,Tt]=P.midStation.board_pos,Mt=P.upCable.samples,Bt=P.upCable.cumLens;let ue=1/0,he=0;for(let fe=0;fe<Mt.length;fe++){const ge=Mt[fe].x-st,Ie=Mt[fe].z-Tt,Pt=ge*ge+Ie*Ie;Pt<ue&&(ue=Pt,he=fe)}P.midCableU=Bt[he]/Math.max(P.upCable.totalLen,1e-4)}function en(P,st,Tt){if(st===0||!P.midApproachRoute){const ue=Math.max(.02,P.midCableU-4e-4);c(P.upCable,ue,se,Le);const he=Math.hypot(Le.x,Le.z)||1,fe=Le.x/he,ge=Le.z/he;return Tt.set(se.x,e(se.x,se.z),se.z),Math.atan2(fe,ge)}const Mt=P.midApproachRoute,Bt=Math.max(.5,Mt.totalLen-.35-(st-1)*.32);return Ot(Mt,Bt,un,hn),Tt.set(un.x,e(un.x,un.z),un.z),Math.atan2(hn.x,hn.z)}function zn(P,st,Tt){const Mt=P.upCable.samples[0];return Ae.subVectors(P.upCable.samples[1],Mt).normalize(),ze.set(-Ae.z,0,Ae.x).normalize(),Tt.copy(Mt).addScaledVector(Ae,P.boardOffsetU).addScaledVector(ze,st),Math.atan2(Ae.x,Ae.z)}function On(P,st,Tt,Mt,Bt=null){if(!s)return;if(!P.hasLastTrail){P.lastTrailPos.copy(P.pos),P.lastTrailWidth=st,P.lastTrailSlip=0,P.lastTrailAlpha=0,P.lastTrailBirth=Mt,P.hasLastTrail=!0,P.hasLastTrailEdge=!1;return}const ue=P.pos.x-P.lastTrailPos.x,he=P.pos.z-P.lastTrailPos.z,fe=ue*ue+he*he;if(fe>=.045){if(fe>3.5*3.5){P.lastTrailPos.copy(P.pos),P.lastTrailWidth=st,P.lastTrailSlip=0,P.lastTrailAlpha=0,P.lastTrailBirth=Mt,P.hasLastTrailEdge=!1;return}const ge=Math.atan2(ue,he),Ie=Math.min(Math.abs(Yi(P.yaw-ge)),Math.PI*.5),Pt=Math.sin(Ie),ae=Math.cos(Ie),Lt=Math.abs(P.roll),g=P.isSnowboarder?.38:.36,oe=Math.max(st,Math.min(P.isSnowboarder?.4:.38,st*ae+g*Pt+Lt*.05)),le=Math.min(1,Pt*1.35+Lt*.25),Wt=s.addTrailSegment(P.lastTrailPos.x,P.lastTrailPos.y,P.lastTrailPos.z,P.pos.x,P.pos.y,P.pos.z,P.lastTrailWidth,oe,P.lastTrailAlpha,Tt,P.lastTrailBirth,Mt,P.isSnowboarder,P.lastTrailSlip,le,P.hasLastTrailEdge?P.lastTrailLeft:null,P.hasLastTrailEdge?P.lastTrailRight:null,P.lastTrailLeft,P.lastTrailRight,Bt);P.lastTrailPos.copy(P.pos),P.lastTrailWidth=oe,P.lastTrailSlip=le,P.lastTrailAlpha=Tt,P.lastTrailBirth=Mt,P.hasLastTrailEdge=!!Wt}}const Sn=r?r.maxDist:0,ke=Sn*Sn;function Cn(P,st,Tt,Mt,Bt,ue,he=0,fe=.25){if(!r||!Mt)return;const ge=P.pos.x-Mt.x,Ie=P.pos.y-Mt.y,Pt=P.pos.z-Mt.z;if(ge*ge+Ie*Ie+Pt*Pt>ke)return;const ae=he>0?Ai(.55,1.3,Bt):Ai(.92,1.78,Bt),Lt=he>0?1:Ai(.07,.22,fe),g=Math.pow(ae,1.35)*(.12+.88*Lt),oe=ue+Math.abs(P.roll)*.65,le=he>0?Math.max(.75,Ai(.15,.65,oe)):Math.pow(Ai(.24,.78,oe),1.45),Wt=g*(.04+1.25*le+he*.75);if(Wt<.1)return;P.sprayAccum+=st*(26+84*Wt),P.sprayAccum>10&&(P.sprayAccum=10);const dn=Math.floor(P.sprayAccum);if(dn<=0)return;P.sprayAccum-=dn;const fn=Math.sin(P.yaw),dt=Math.cos(P.yaw),ve=dt,Xt=-fn,ce=Math.cos(P.skiPitch),pe=Math.sin(P.skiPitch),mn=-ce*fn,$e=pe,Ee=-ce*dt,Ue=P.isSnowboarder?.178:.155,yn=Math.min(1.6,Bt/1.35);for(let Rn=0;Rn<dn;Rn++){const V=(Rn+.5)/dn,ut=Bt*st*V,kt=Tt-st*V,ot=Ue+Math.random()*.018+ut,At=P.isSnowboarder?(Math.random()-.5)*.075:((Rn&1)===0?-.034:.034)+(Math.random()-.5)*.018,ie=P.pos.x+mn*ot+ve*At,Ge=P.pos.z+Ee*ot+Xt*At,Je=e(ie,Ge)+.008,Un=(.14+Math.random()*.14+.18*Wt)*yn,Dn=(Math.random()-.5)*.03,wn=mn*Un+ve*Dn,Fe=$e*Un,qe=Ee*Un+Xt*Dn,Qn=.03+.024*Math.min(1.2,Wt),Fn=.26+.28*Math.min(1.2,Wt),Bn=Math.min(.64,.28+.34*Wt);r.emit(ie,Je,Ge,wn,Fe,qe,Qn,Fn,Bn,kt)}}let rn="winter";function mi(P=null,st=-1){if(!Ft)return;let Tt=!1;for(let Mt=0;Mt<v.length;Mt++){const Bt=v[Mt],ue=(Bt.baseU+Ft.phase)%1;ue<Bt.prevU&&(Bt.side=Bt.side==="up"?"down":"up"),Bt.prevU=ue;const he=Bt.side==="up"?Ft.upCable:Ft.downCable;if(c(he,ue,te,me),Bt.pos.set(te.x,te.y-.688,te.z),!(Bt.id===st||!P||P.isInForestView(te,2.5))){Bt.wasVisible&&(Vt.setMatrixAt(Bt.slot,ni),Bt.wasVisible=!1,Tt=!0),P&&P.stats.skiersCulled++;continue}Bt.wasVisible=!0,P&&P.stats.skiersVisible++,Bt.yaw=Math.atan2(me.x,me.z),Pe.set(0,Bt.yaw,0,"YXZ"),sn.setFromEuler(Pe),on.compose(Bt.pos,sn,vn),Vt.setMatrixAt(Bt.slot,on),Tt=!0}Tt&&(Vt.instanceMatrix.needsUpdate=!0)}function Vi(P){rn=P==="summer"?"summer":"winter";const st=rn==="summer";if(ht.visible=!st,Ct.visible=!st,Dt.visible=!st,Rt.visible=!st,$.visible=!st,Vt.visible=st,st&&Ft)for(let Tt=0;Tt<v.length;Tt++)v[Tt].wasVisible=!1,v[Tt].prevU=(v[Tt].baseU+Ft.phase)%1;else for(let Tt=0;Tt<Ht.length;Tt++)Ht[Tt].wasVisible=!1}function Vs(P,st=0,Tt=null,Mt=null,Bt=-1){var ae;if(rn==="summer"){mi(Mt,Bt);return}let ue=!1,he=!1,fe=!1,ge=!1,Ie=!1;const Pt=Lt=>{Lt.isSnowboarder?(Ct.setMatrixAt(Lt.gearSlot,ni),he=!0):(ht.setMatrixAt(Lt.gearSlot,ni),ue=!0),Lt.role==="snb"?($.setMatrixAt(Lt.modelSlot,ni),Ie=!0):Lt.role==="aero"?(Rt.setMatrixAt(Lt.modelSlot,ni),ge=!0):(Dt.setMatrixAt(Lt.modelSlot,ni),fe=!0)};for(const Lt of a)for(const g of Lt.carriers)g.isOccupied=!1;for(const Lt of a){if(!Lt.active)continue;const g=Zt[Lt.id],oe=zt[Lt.id],le=Lt.midCableU;if(!(g.length===0&&oe.length===0))for(const Wt of Lt.carriers){if(Wt.side!=="up"||Wt.riders.length>0)continue;const dn=l(Lt,Wt,te,me),fn=Math.min(.028,(Lt.isChair?.85:.28)/Math.max(1,Lt.upCable.totalLen));if(g.length>0&&(Lt.isChair?dn<.045:dn>=Lt.boardU&&dn<=Lt.boardU+fn)){if(Lt.isChair){const dt=g.shift();dt.state="RIDING",dt.liftId=Lt.id,dt.carrier=Wt,dt.slotOffset=0,dt.posInitialized=!1,dt.hasLastTrail=!1,dt.queueSnap=!1,Wt.riders.push(dt)}else if(U(Lt,g),Lt.tbarBatch.riders.length>0){const dt=Lt.tbarBatch.riders[0];zn(Lt,Lt.tbarBatch.slots[0],we);const ve=Math.hypot(dt.pos.x-we.x,dt.pos.z-we.z);if(dt.queueSnap||ve<.4){let Xt=1;if(Lt.tbarBatch.riders.length===2&&g.length>=2){const ce=Lt.tbarBatch.riders[1];zn(Lt,Lt.tbarBatch.slots[1],we);const pe=Math.hypot(ce.pos.x-we.x,ce.pos.z-we.z);(ce.queueSnap||pe<.6)&&(Xt=2)}for(let ce=0;ce<Xt&&g.length>0;ce++){const pe=g.shift();pe.state="RIDING",pe.liftId=Lt.id,pe.carrier=Wt,pe.slotOffset=Lt.tbarBatch.slots[ce],pe.posInitialized=!1,pe.hasLastTrail=!1,pe.queueSnap=!1,Wt.riders.push(pe)}Lt.tbarBatch.riders.length=0,Lt.tbarBatch.slots.length=0,Lt.tbarBatch.soloLocked=!1,U(Lt,g)}}}else if(oe.length>0&&le>0&&dn>=le-6e-4&&dn<=le+.0011){const dt=oe[0];en(Lt,0,we);const ve=Math.hypot(dt.pos.x-we.x,dt.pos.z-we.z);if(dt.queueSnap||ve<.25){const Xt=oe.shift();Xt.state="RIDING",Xt.liftId=Lt.id,Xt.carrier=Wt,Xt.slotOffset=0,Xt.posInitialized=!1,Xt.hasLastTrail=!1,Xt.queueSnap=!1,Wt.riders.push(Xt)}}if(g.length===0&&oe.length===0)break}}for(let Lt=0;Lt<Ht.length;Lt++){const g=Ht[Lt],oe=g.id===Bt;let le=!0,Wt=0,dn=g.yaw,fn=0;if(g.state==="QUEUE"){const dt=a[g.liftId],ve=Zt[g.liftId];U(dt,ve);const Xt=Math.max(0,ve.indexOf(g)),ce=dt.upCable.samples[0];Ae.subVectors(dt.upCable.samples[1],ce).normalize(),ze.set(-Ae.z,0,Ae.x).normalize();let pe=Math.atan2(Ae.x,Ae.z);if(dt.isChair)we.copy(ce).addScaledVector(Ae,-.35-Xt*.22).addScaledVector(ze,Xt%2===0?-.07:.07);else{const Ue=dt.tbarBatch.riders.indexOf(g);if(Ue>=0)we.copy(ce).addScaledVector(Ae,dt.boardOffsetU).addScaledVector(ze,dt.tbarBatch.slots[Ue]);else{const yn=Math.max(0,Xt-dt.tbarBatch.riders.length),Rn=dt.id===5,V=Rn?-1:1,ut=Rn?.68:.52,kt=Math.floor(yn/2),ot=yn%2,At=V*(ut+kt*.24),ie=dt.boardOffsetU+(ot===0?.09:-.09)-kt*.025;we.copy(ce).addScaledVector(Ae,ie).addScaledVector(ze,At),pe=Math.atan2(Ae.x*.88-V*ze.x*.48,Ae.z*.88-V*ze.z*.48)}}const mn=we.x-g.pos.x,$e=we.z-g.pos.z,Ee=Math.hypot(mn,$e);if(g.queueSnap||Ee<.012)g.pos.copy(we),g.yaw=pe,g.queueSnap=!1;else if(dt.isChair){const Ue=Math.min(1,P*6);g.pos.lerp(we,Ue),g.yaw=Uo(g.yaw,pe,Ue)}else{const Ue=Math.min(Ee,P*1.15);g.pos.x+=mn/Ee*Ue,g.pos.z+=$e/Ee*Ue,g.yaw=Uo(g.yaw,pe,Math.min(1,P*7.5))}if(g.bodyYaw=g.yaw,g.roll=0,g.hasLastTrail=!1,le=oe||!Mt||Mt.isInVisualView(g.pos,1.2),le){oi(g.pos.x,g.pos.z,g.yaw),g.pos.y=Ne.y,g.skiPitch=Ne.pitch,g.terrainRoll=Ne.terrainRoll;const Ue=dt.midStation;if(Ue!=null&&Ue.platform_pos){const[yn,,Rn]=Ue.platform_pos,V=Ue.platform_width_u||1,ut=Ue.platform_depth_u||.72,kt=Ue.platform_yaw??.29,ot=g.pos.x-yn,At=g.pos.z-Rn,ie=Math.cos(kt),Ge=Math.sin(kt),Je=ot*ie-At*Ge,Un=ot*Ge+At*ie;if(Math.abs(Je)<=V*.5+.04&&Math.abs(Un)<=ut*.5+.04){const Dn=e(yn,Rn)+.14;Dn+.012>g.pos.y&&(g.pos.y=Dn+.012,g.skiPitch=0,g.terrainRoll=0)}}}}else if(g.state==="QUEUE_MID"){const dt=a[g.liftId],ve=Math.max(0,zt[g.liftId].indexOf(g)),Xt=en(dt,ve,we);if(g.queueSnap||g.pos.distanceToSquared(we)<1e-4)g.pos.copy(we),g.yaw=Xt,g.queueSnap=!1;else{const ce=Math.min(1,P*4.5);g.pos.lerp(we,ce),g.yaw=Uo(g.yaw,Xt,ce)}if(g.bodyYaw=g.yaw,g.roll=0,g.hasLastTrail=!1,le=oe||!Mt||Mt.isInVisualView(g.pos,1.2),le){oi(g.pos.x,g.pos.z,g.yaw),g.pos.y=Ne.y,g.skiPitch=Ne.pitch,g.terrainRoll=Ne.terrainRoll;const ce=dt.midStation;if(ce!=null&&ce.platform_pos){const[pe,,mn]=ce.platform_pos,$e=ce.platform_width_u||1,Ee=ce.platform_depth_u||.72,Ue=ce.platform_yaw??.29,yn=g.pos.x-pe,Rn=g.pos.z-mn,V=Math.cos(Ue),ut=Math.sin(Ue),kt=yn*V-Rn*ut,ot=yn*ut+Rn*V;if(Math.abs(kt)<=$e*.5+.04&&Math.abs(ot)<=Ee*.5+.04){const At=e(pe,mn)+.14;At+.012>g.pos.y&&(g.pos.y=At+.012,g.skiPitch=0,g.terrainRoll=0)}}}}else if(g.state==="RIDING"){const dt=a[g.liftId],ve=g.carrier,Xt=l(dt,ve,te,me);if(Xt>dt.disembarkU)ve.riders=ve.riders.filter(ce=>ce!==g),g.carrier=null,g.state="SKIING",g.route=qt(dt.id,g.isSnowboarder),g.dist=0,g.segIdx=0,g.slalomPhase=Math.random()*Math.PI*2,g.carvePhase=Math.random()*Math.PI*2,g.carveEffort=0,g.curSpeed=dt.isChair?g.desiredSpeed*.25:g.desiredSpeed*.55,g.pauseCooldown=10+Math.random()*20,g.hasLastTrail=!1,g.hasLastGrade=!1,Te(g),dt.isChair?(g.posInitialized=!1,g.accelStart=.15,g.accelDuration=2,g.accelTimer=2,g.resumeBlend=0):(g.moveYaw=g.yaw,g.posInitialized=!0,g.accelStart=.45,g.accelDuration=1.4,g.accelTimer=1,g.resumeBlend=.9),le=oe||!Mt||Mt.isInVisualView(g.pos,1.2);else if(le=oe||!Mt||(dt.isChair?Mt.isInForestView(te,2.5):Mt.isInVisualView(te,1.8)),!le)g.pos.copy(te),g.hasLastTrail=!1;else if(dt.isChair){fn=1;const ce=Math.atan2(me.x,me.z),pe=Math.sin(ce),mn=Math.cos(ce);g.yaw=ce,g.bodyYaw=ce,dn=g.isSnowboarder?ce+Math.PI*.47:ce,g.skiPitch=g.isSnowboarder?.05:.18,g.terrainRoll=g.isSnowboarder?.22:0,g.roll=0,g.pos.set(te.x+pe*.072,te.y-.635,te.z+mn*.072),_e.set(te.x,te.y-.688,te.z),g.hasLastTrail=!1}else{const ce=Ai(dt.boardU,dt.boardU+.035,Xt)*(1-Ai(dt.disembarkU-.015,dt.disembarkU,Xt)),pe=h*ce/dt.upCable.totalLen,mn=Math.max(0,Xt-pe);c(dt.upCable,mn,se,Le);const $e=Math.hypot(Le.x,Le.z)||1,Ee=Le.x/$e,Ue=Le.z/$e,yn=-Ue,Rn=Ee,V=se.x+yn*g.slotOffset,ut=se.z+Rn*g.slotOffset;if(g.yaw=Math.atan2(Ee,Ue),g.bodyYaw=g.yaw,oi(V,ut,g.yaw),g.pos.set(V,Ne.y,ut),g.skiPitch=Ne.pitch,g.terrainRoll=Ne.terrainRoll,g.roll=0,!ve.isOccupied){const kt=se.x-Ee*.055,ot=se.z-Ue*.055,At=e(kt,ot);ve.barPos.set(kt,At+.19,ot),ve.barYaw=g.yaw,ve.isOccupied=!0}}}else if(g.state==="BRAKING"){const dt=g.route,ve=.7;g.stateTimer-=P;const Xt=Math.max(0,Math.min(1,1-g.stateTimer/ve)),ce=Ai(0,1,Xt),pe=Math.max(.55,g.curSpeed)*.48*(1-ce);g.pos.x+=Math.sin(g.moveYaw)*pe*P,g.pos.z+=Math.cos(g.moveYaw)*pe*P,Kt(dt,g.pos.x,g.pos.z,g.segIdx,tt),g.segIdx=tt.segIdx,g.dist=Math.min(dt.totalLen-.5,Math.max(g.dist,tt.dist));const mn=g.pos.x,$e=g.pos.z;le=oe||!Mt||Mt.isInVisualView(g.pos,1.2);const Ee=le||!Mt||Mt.isInTrailView(g.pos,1.5);if(le||Ee){g.yaw=Uo(g.brakeStartYaw,g.brakeTargetYaw,ce),g.bodyYaw=g.yaw;const Ue=Math.sign(Yi(g.brakeTargetYaw-g.brakeStartYaw))||1;if(g.roll=-Ue*.34*Math.sin(Xt*Math.PI),le){oi(mn,$e,g.yaw),g.pos.y=Ne.y,g.skiPitch=Ne.pitch,g.terrainRoll=Ne.terrainRoll,On(g,g.isSnowboarder?.18:.14,.78,st,g.moveYaw),n(mn,$e,re);const yn=Math.hypot(re.x,re.z);let Rn=.85;if(yn>.04){const V=re.x/yn,ut=re.z/yn;Rn=Math.abs(Math.sin(g.yaw)*ut-Math.cos(g.yaw)*V)}Cn(g,P,st,Tt,Math.max(.55,g.curSpeed)*Math.max(.25,1-ce),Rn,.55)}else g.pos.y=e(mn,$e)+.016,On(g,g.isSnowboarder?.18:.14,.78,st,g.moveYaw),Mt&&Mt.stats.skiersTrailOnly++}else g.hasLastTrail=!1;g.stateTimer<=0&&(g.state="RESTING",g.stateTimer=3+Math.random()*2.5,g.yaw=g.brakeTargetYaw,g.bodyYaw=g.yaw,g.roll=0)}else if(g.state==="RESTING")g.stateTimer-=P,le=oe||!Mt||Mt.isInVisualView(g.pos,1.2),le&&(oi(g.pos.x,g.pos.z,g.yaw),g.pos.y=Ne.y,g.skiPitch=Ne.pitch,g.terrainRoll=Ne.terrainRoll,g.roll=0,g.bodyYaw=g.yaw+Math.sin(st*1.15+g.slalomPhase)*.18,g.isSnowboarder&&(Wt=-.045)),g.stateTimer<=0&&(g.state="SKIING",g.posInitialized=!0,g.moveYaw=g.preBrakeMoveYaw,g.resumeBlend=.9,g.accelStart=.12,g.accelDuration=2.6,g.accelTimer=2.6,g.pauseCooldown=28+Math.random()*26,g.hasLastTrail=!1,g.hasLastGrade=!1,g.curSpeed=g.desiredSpeed*.22,g.carveEffort=0);else{const dt=g.route;if(!g.posInitialized){const an=Ot(dt,g.dist,nn,Ke,j,Xe),Ei=$t(g,dt,g.dist,an,j,X).lat;g.curLat=Ei,g.pos.set(nn.x+Xe.x*Ei,nn.y,nn.z+Xe.z*Ei),g.moveYaw=Math.atan2(Ke.x,Ke.z),g.yaw=g.moveYaw,g.bodyYaw=g.moveYaw,g.segIdx=j.segIdx,g.curSpeed=g.desiredSpeed*.85,g.carveEffort=0,g.hasLastGrade=!1,g.posInitialized=!0}const ve=dt.pts.length-2;for(;g.segIdx<ve&&g.dist>=dt.cumLens[g.segIdx+1];)g.segIdx++;const Xt=Math.max(0,Math.min(ve,g.segIdx)),ce=Math.max(dt.cumLens[Xt+1]-dt.cumLens[Xt],1e-5),pe=Math.max(0,Math.min(1,(g.dist-dt.cumLens[Xt])/ce)),mn=dt.leftWidths[Xt]+(dt.leftWidths[Xt+1]-dt.leftWidths[Xt])*pe,$e=dt.rightWidths[Xt]+(dt.rightWidths[Xt+1]-dt.rightWidths[Xt])*pe,Ee=.5*(mn+$e),Ue=dt.pts[Xt].x+(dt.pts[Xt+1].x-dt.pts[Xt].x)*pe,yn=dt.pts[Xt].y+(dt.pts[Xt+1].y-dt.pts[Xt].y)*pe,Rn=dt.pts[Xt].z+(dt.pts[Xt+1].z-dt.pts[Xt].z)*pe,V=dt.rightX[Xt]+(dt.rightX[Xt+1]-dt.rightX[Xt])*pe,ut=dt.rightZ[Xt]+(dt.rightZ[Xt+1]-dt.rightZ[Xt])*pe,kt=(g.pos.x-Ue)*V+(g.pos.z-Rn)*ut,ot=Math.min(1,g.dist/3.2),At=Math.min(1,(dt.totalLen-g.dist)/5.5),ie=Ai(.26,.72,Ee)*ot*At,Ge=Ee<.28||dt.totalLen-g.dist<4.5?.85:Math.min(3.1,1.45+Ee*.38+g.turnHold*.18),Je=Math.min(dt.totalLen,g.dist+Ge),Un=Ot(dt,Je,Mn,pn,W,b,g.segIdx),Dn=Math.min(mn,W.leftW),wn=Math.min($e,W.rightW),Fe=$t(g,dt,Je,Un,W,X);let qe=Fe.lat;g.avoidLiftTrack&&Je>2.8&&dt.totalLen-Je>2.8&&Ee>.35&&(qe=Qt(Mn.x,Mn.z,b.x,b.z,qe,Fe.maxLeft,Fe.maxRight)),g.curLat=qe;const Qn=Mn.x+b.x*qe,Fn=Mn.z+b.z*qe,Bn=Math.atan2(Qn-g.pos.x,Fn-g.pos.z),ti=Math.max(0,-pn.y),gi=.45+ti*4.8,Hn=Math.max(0,(gi-g.desiredSpeed)/Math.max(.45,g.desiredSpeed)),qn=Math.max(0,(g.curSpeed-g.desiredSpeed*.88)/Math.max(.4,g.desiredSpeed)),Zn=g.isAero?.55:1,_i=Jt.clamp((.12*g.swivelTrait+Hn*.78+qn*1.15)*Zn,0,1)*ie;g.carveEffort+=(_i-g.carveEffort)*Math.min(1,P*3.2);const es=Ee<.8?1.35:1,tn=g.turnHold>1.5&&g.curSpeed<g.desiredSpeed*.56?1.65:1,Ln=(.7+g.traverseFreq*1.15)*(.72+.55*g.carveEffort)*es*tn;g.carvePhase+=P*Ln;let jn=Math.sin(g.carvePhase);const ns=-Math.max(0,Dn-.24),wi=Math.max(0,wn-.24),Pn=.58+Math.max(0,1.2-g.turnAgility)*.45,bi=Jt.clamp((wi-kt)/Pn,0,1),hi=Jt.clamp((kt-ns)/Pn,0,1);jn>.08&&bi<.35?(g.carvePhase+=P*(4.6+3.2*(1-bi)),jn=Math.sin(g.carvePhase)):jn<-.08&&hi<.35&&(g.carvePhase+=P*(4.6+3.2*(1-hi)),jn=Math.sin(g.carvePhase));const us=jn*(1+g.turnHold)/(1+g.turnHold*Math.abs(jn)),Gi=us>=0?bi:hi,co=-us*(g.maxTraverseRad*g.carveEffort)*Gi,is=Math.atan2(pn.x,pn.z),Ys=Yi(Bn-is),Es=Math.min(1.36,g.maxTraverseRad+.04),vi=Jt.clamp(Ys+co,Math.min(-Es,Ys),Math.max(Es,Ys)),Sr=Yi(is+vi),ss=Yi(Sr-g.moveYaw),ya=Math.abs(ss),Mc=Ee<.3||g.dist<2.2||dt.totalLen-g.dist<4.5||bi<.15||hi<.15,Sc=2.9*g.turnAgility,yc=Mc?Math.max(Sc,4.2):Sc,wc=ya>.8?Math.max(yc,5.6):yc,ld=Mc?7.5:2.2+4.8*g.turnAgility,wa=Jt.clamp(ss*Math.min(1,P*ld),-wc*P,wc*P);g.moveYaw=Yi(g.moveYaw+wa);const bc=Math.abs(wa)/Math.max(P,1e-4),ba=Math.sin(g.moveYaw),Ea=Math.cos(g.moveYaw);g.pos.y=yn,le=oe||!Mt||Mt.isInVisualView(g.pos,1.2);const cd=le||!Mt||Mt.isInTrailView(g.pos,1.5),ud=Math.hypot(pn.x,pn.z)||1,Ec=Jt.clamp((ba*pn.x+Ea*pn.z)/ud,-1,1),yr=g.hasLastGrade?g.lastGrade:pn.y,hd=g.hasLastGrade?yr<0?-yr:0:pn.y<0?-pn.y*Math.max(0,Ec):0,Ta=yr>0?yr:0,dd=4.4*hd,fd=6.5*Ta,Tc=1-Math.max(0,Ec),pd=((.72+g.skidFactor*1.05)*Tc+(.14+g.skidFactor*.95)*Math.min(2.6,bc))*g.curSpeed,md=(.34+.17*g.curSpeed)*g.curSpeed,Ac=Ta>.01?g.desiredSpeed*Math.max(.24,1-Ai(.01,.2,Ta)*.76):g.desiredSpeed*.62*(1-Tc*.45),gd=g.curSpeed<Ac?(Ac-g.curSpeed)*1.4:0;g.curSpeed=Jt.clamp(g.curSpeed+(dd+gd-fd-md-pd)*P,.2,2.4);const _d=Math.max(.25,1-Ai(.58,1.48,ya)*.75),Aa=dt.to_mid_station?Math.max(dt.totalLen-4.2,dt.totalLen-(zt[dt.to_lift].length>0?.35+(zt[dt.to_lift].length-1)*.32:0)):dt.totalLen,vd=.5+.5*Ai(0,2.4,Aa-g.dist);let Cc=1;if(g.accelTimer>0){g.accelTimer=Math.max(0,g.accelTimer-P);const an=1-g.accelTimer/Math.max(.01,g.accelDuration);Cc=g.accelStart+(1-g.accelStart)*Ai(0,1,an)}const wr=g.curSpeed*_d*vd*Cc;if(g.pos.x+=ba*wr*P,g.pos.z+=Ea*wr*P,Kt(dt,g.pos.x,g.pos.z,g.segIdx,tt),g.segIdx=tt.segIdx,g.dist=Math.max(g.dist+wr*P*.1,Math.min(dt.totalLen,tt.dist)),Ee<.28||kt<-mn||kt>$e){const an=g.segIdx,Ei=tt.t,os=dt.pts[an].x+(dt.pts[an+1].x-dt.pts[an].x)*Ei,hs=dt.pts[an].z+(dt.pts[an+1].z-dt.pts[an].z)*Ei,qs=dt.rightX[an]+(dt.rightX[an+1]-dt.rightX[an])*Ei,fo=dt.rightZ[an]+(dt.rightZ[an+1]-dt.rightZ[an])*Ei,Ca=dt.leftWidths[an]+(dt.leftWidths[an+1]-dt.leftWidths[an])*Ei,Er=dt.rightWidths[an]+(dt.rightWidths[an+1]-dt.rightWidths[an])*Ei,nr=g.pos.x-os,Tr=g.pos.z-hs,Ts=nr*qs+Tr*fo,po=-(Ca+.02),Nc=Er+.02;if(Ts<po||Ts>Nc){const zc=(Jt.clamp(Ts,po,Nc)-Ts)*Math.min(1,P*10);g.pos.x+=qs*zc,g.pos.z+=fo*zc}}const Rc=dt.pts.length-1,br=dt.pts[Rc],Pc=dt.pts[Rc-1],Dc=br.x-Pc.x,Lc=br.z-Pc.z,xd=Math.hypot(Dc,Lc)||1,Ic=g.pos.x-br.x,Uc=g.pos.z-br.z,Fc=Math.hypot(Ic,Uc),Md=(Ic*Dc+Uc*Lc)/xd>-.15,Sd=!dt.to_mid_station&&g.dist>Aa-1.6&&(Fc<.95||Fc<1.8&&Md);if(g.dist>=Aa||Sd){if(g.hasLastTrail=!1,g.hasLastGrade=!1,g.posInitialized=!1,!g.isSnowboarder&&dt.to_mid_station&&((ae=a[dt.to_lift])!=null&&ae.midStation)){g.state="QUEUE_MID",g.liftId=dt.to_lift,g.queueSnap=!1,zt[dt.to_lift].push(g);continue}let an=dt.to_lift;if(g.isSnowboarder&&an===7)an=[1,5,6][Lt%3];else if(g.id<O&&!g.isSnowboarder){const os=a[0].carriers.find(hs=>hs.side==="up"&&hs.riders.length===0);if(os){g.state="RIDING",g.liftId=0,g.carrier=os,g.slotOffset=0,os.riders.push(g);continue}}g.state="QUEUE",g.liftId=an,g.queueSnap=!1,Zt[an].push(g),U(a[an],Zt[an]);continue}const uo=g.pos.x,ho=g.pos.z;if(g.resumeBlend>0&&(g.resumeBlend=Math.max(0,g.resumeBlend-P)),le||cd){const an=g.isAero?.22:g.isSnowboarder?.62:.42+g.swivelTrait*.32,Ei=co*(.04+g.skidFactor*.85),os=Jt.clamp(ss*an+Ei,-.65,.65),hs=Yi(g.moveYaw+os);g.yaw=Uo(g.yaw,hs,Math.min(1,P*10)),g.bodyYaw=g.isSnowboarder?g.yaw:Uo(g.moveYaw,g.yaw,.58);const qs=wa/Math.max(P,1e-4),fo=Jt.clamp((-qs*.55-co*.65)*g.rollGain,-.5,.5);g.roll+=(fo-g.roll)*Math.min(1,P*9);const Ca=Math.abs(Yi(g.yaw-g.moveYaw)),Er=Math.min(1,Math.sin(Math.min(Ca,Math.PI*.5))*1.4+Math.abs(g.roll)*1.6);if(le){if(Ee<.1){const Ts=e(uo,ho);g.pos.y=Math.max(Ts+.014,yn);const po=(dt.pts[Xt+1].y-dt.pts[Xt].y)/ce;g.skiPitch=-Math.asin(Jt.clamp(po,-.5,.5)),g.terrainRoll=0}else oi(uo,ho,g.yaw),g.pos.y=Ne.y,g.skiPitch=Ne.pitch,g.terrainRoll=Ne.terrainRoll;On(g,g.isSnowboarder?.15:.11,.34+Er*.35,st,g.moveYaw),n(uo,ho,re),g.lastGrade=-(re.x*ba+re.z*Ea)/Math.max(.2,re.y),g.hasLastGrade=!0;const nr=Math.hypot(re.x,re.z);let Tr=Math.min(.65,bc*.25);if(nr>.04){const Ts=re.x/nr,po=re.z/nr;Tr=Math.abs(Math.sin(g.yaw)*po-Math.cos(g.yaw)*Ts)}Cn(g,P,st,Tt,wr,Tr,0,ti)}else g.hasLastGrade=!1,g.pos.y=Ee<.1?Math.max(e(uo,ho)+.014,yn):e(uo,ho)+.016,On(g,g.isSnowboarder?.15:.11,.34+Er*.35,st,g.moveYaw),Mt&&Mt.stats.skiersTrailOnly++}else g.hasLastGrade=!1,g.hasLastTrail=!1;if(g.pauseCooldown-=P,g.pauseCooldown<=0&&g.resumeBlend<=0&&Ee>.35&&g.dist>5&&g.dist<dt.totalLen-16){const an=g.isAero?.012:.032;if(Math.random()<an*P&&(n(uo,ho,re),Math.hypot(re.x,re.z)>.08)){const os=Math.atan2(re.x,re.z),hs=os+Math.PI*.5,qs=os-Math.PI*.5,fo=Math.abs(Yi(hs-g.yaw))<=Math.abs(Yi(qs-g.yaw));g.preBrakeMoveYaw=g.moveYaw,g.brakeStartYaw=g.yaw,g.brakeTargetYaw=fo?hs:qs,g.state="BRAKING",g.stateTimer=.7}}}if(!le){g.wasVisible&&(Pt(g),g.wasVisible=!1),Mt&&Mt.stats.skiersCulled++;continue}g.wasVisible=!0,Mt&&Mt.stats.skiersVisible++,Pe.set(g.skiPitch,fn?dn:g.yaw,g.terrainRoll+g.roll*.25,"YXZ"),sn.setFromEuler(Pe),on.compose(g.pos,sn,vn),g.isSnowboarder?(Ct.setMatrixAt(g.gearSlot,on),he=!0):(ht.setMatrixAt(g.gearSlot,on),ue=!0),Pe.set(0,g.bodyYaw,g.roll*.65,"YXZ"),sn.setFromEuler(Pe),fn?on.compose(_e,sn,vn):(we.set(g.pos.x,g.pos.y+Wt,g.pos.z),on.compose(we,sn,vn)),g.role==="snb"?($.setMatrixAt(g.modelSlot,on),Y[g.modelSlot]=fn,Ie=!0):g.role==="aero"?(Rt.setMatrixAt(g.modelSlot,on),gt[g.modelSlot]=fn,ge=!0):(Dt.setMatrixAt(g.modelSlot,on),ee[g.modelSlot]=fn,fe=!0)}ue&&(ht.instanceMatrix.needsUpdate=!0),he&&(Ct.instanceMatrix.needsUpdate=!0),fe&&(Dt.instanceMatrix.needsUpdate=!0,ft.needsUpdate=!0),ge&&(Rt.instanceMatrix.needsUpdate=!0,Gt.needsUpdate=!0),Ie&&($.instanceMatrix.needsUpdate=!0,Et.needsUpdate=!0)}const Gn=new Qi(new w(0,35,0),320);for(const P of[ht,Ct,Dt,Rt,$,Vt])P.boundingSphere=Gn;const bs=[Dt,Rt,$,ht,Ct,Vt];function Gs(P,st){return st==null||st<0?-1:P===Vt?rn==="summer"&&st<v.length?st:-1:rn==="summer"?-1:P===Dt?ct.std[st]??-1:P===Rt?ct.aero[st]??-1:P===$?ct.snb[st]??-1:P===ht?it[st]??-1:P===Ct?_t[st]??-1:-1}function Hs(){return rn==="summer"?v:Ht}function Ws(P){var Tt,Mt,Bt;if(rn==="summer")return v[P]?`Riding ${((Tt=a[0])==null?void 0:Tt.name)||"Lift"}`:"";const st=Ht[P];return st?st.state==="RIDING"?`Riding ${((Mt=a[st.liftId])==null?void 0:Mt.name)||"Lift"}`:st.state==="QUEUE_MID"?"Waiting at 12-та станція":st.state==="QUEUE"?`Queuing at ${((Bt=a[st.liftId])==null?void 0:Bt.name)||"Lift"}`:st.state==="BRAKING"?"Braking":st.state==="RESTING"?"Resting":st.isSnowboarder?"Snowboarding":"Skiing":""}return{group:z,updateSkiers:Vs,skiers:Ht,summerRiders:v,getActivePeople:Hs,setSeason:Vi,pickableMeshes:bs,resolveSkierId:Gs,getSkierStatus:Ws}}function Zu(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new jl(e);return o.colorSpace=pi,o}function xv(i,t,e=!1){const n=new ai,s=Zu(.24),o=new ai,r=[],a=new Eh({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let R=0;R<l;R++){const y=R/l*Math.PI*2+R%3*.19,M=165+R%5*45,F=new jf(a),k=90+R%4*35;F.scale.set(k*1.8,k*.55,1);const N=Math.cos(y)*M,H=Math.sin(y)*M,G=6+R%4*3.5;F.position.set(N,G,H),o.add(F),r.push({sp:F,x0:N,z0:H,phase:R*.7,speed:.14+R%3*.04})}n.add(o);const c=e?900:2200,u=new Float32Array(c*3),d=new Float32Array(c),f=new Float32Array(c),m=i*1.15,_=t*1.15;for(let R=0;R<c;R++)u[R*3+0]=(Math.random()-.5)*m,u[R*3+1]=2+Math.random()*88,u[R*3+2]=(Math.random()-.5)*_,d[R]=1.8+Math.random()*1.6,f[R]=Math.random()*Math.PI*2;const x=new An;x.setAttribute("position",new Me(u,3)),x.setAttribute("aVel",new Me(d,1)),x.setAttribute("aPhase",new Me(f,1));const p={value:0},h={value:new w(m,90,_)},E=new Ah({map:Zu(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});E.customProgramCacheKey=()=>"winter_snow_gpu_v1",E.onBeforeCompile=R=>{R.uniforms.uTime=p,R.uniforms.uSnowSpan=h,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const C=new Ch(x,E);C.frustumCulled=!1,n.add(C);let S=0;function I(R){S+=R;for(const y of r)y.sp.position.x=y.x0+Math.sin(S*y.speed+y.phase)*14,y.sp.position.z=y.z0+Math.cos(S*y.speed*.8+y.phase)*10;p.value=S}function D(R,y,M){R&&a.color.copy(R),typeof M=="number"&&(a.opacity=M),y&&E.color.copy(y)}function L(R){const y=Math.max(0,Math.min(1,R));E.opacity=.78*y,C.visible=y>.005}return{group:n,updateAtmosphere:I,setTimeColors:D,setSnowOpacity:L}}const Mv=`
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
`;function yv(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),r=new Float32Array(n*2),a=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n);a.fill(-1e3);const d=new Uint16Array(s);for(let N=0;N<e;N++){const H=N*4,G=N*6;d[G]=H,d[G+1]=H+1,d[G+2]=H+2,d[G+3]=H,d[G+4]=H+2,d[G+5]=H+3}const f=new An,m=new Me(o,3);m.setUsage(rs);const _=new Me(r,2);_.setUsage(rs);const x=new Me(a,1);x.setUsage(rs);const p=new Me(l,1);p.setUsage(rs);const h=new Me(c,1);h.setUsage(rs);const E=new Me(u,1);E.setUsage(rs),f.setAttribute("position",m),f.setAttribute("aUvW",_),f.setAttribute("aBirth",x),f.setAttribute("aAlpha",p),f.setAttribute("aMode",h),f.setAttribute("aSlip",E),f.setIndex(new Me(d,1)),f.boundingSphere=new Qi(new w(0,30,0),340);const C=new Ci({vertexShader:Mv,fragmentShader:Sv,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!1,blending:Ju,blendEquation:xs,blendSrc:pa,blendDst:gr,blendEquationAlpha:xs,blendSrcAlpha:Qu,blendDstAlpha:gr,depthTest:!0,depthWrite:!1,side:Zi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),S=new xe(f,C);S.name="CarvedSkiTrails",S.frustumCulled=!1,S.renderOrder=-1;let I=0,D=-1,L=0;const R=[m,_,x,p,h,E];function y(N,H,G,q){return t?t(N,H)+.014+q:G+.014}function M(N,H,G,q,K,B,Q,O,rt,wt,Yt,Z,at=!1,It=0,xt=0,ht=null,Ct=null,Dt=null,Rt=null,$=null){const Ft=q-N,T=B-G,Ut=Math.hypot(Ft,T);if(Ut<.02||Ut>3.5)return!1;const mt=1/Ut,pt=Ft*mt,J=T*mt,Vt=-J,St=pt;let A=Vt,v=St;if($!==null&&Number.isFinite($)){const De=Math.sin($),Ye=Math.cos($);De*pt+Ye*J>.85&&(A=-Ye,v=De)}const z=O*.5,et=q-A*z,nt=B-v*z,lt=q+A*z,vt=B+v*z,bt=t?t(q,B):K,Nt=t?Math.max(0,K-bt-.016):0,ee=y(et,nt,K,Nt),gt=y(lt,vt,K,Nt);let Y=!!(ht&&Ct),ft=0,Gt=0,Et=0,Zt=0,zt=0,Ht=0;if(Y){ft=ht.x,Gt=ht.y,Et=ht.z,Zt=Ct.x,zt=Ct.y,Ht=Ct.z;const De=(et-ft)*pt+(nt-Et)*J,Ye=(lt-Zt)*pt+(vt-Ht)*J;(De<=.005||Ye<=.005)&&(Y=!1)}if(!Y){const De=Q*.5;ft=N-Vt*De,Et=G-St*De,Zt=N+Vt*De,Ht=G+St*De;const Ye=t?t(N,G):H,Oe=t?Math.max(0,H-Ye-.016):0;Gt=y(ft,Et,H,Oe),zt=y(Zt,Ht,H,Oe)}const U=I*4,ct=U*3,it=U*2;o[ct]=ft,o[ct+1]=Gt,o[ct+2]=Et,o[ct+3]=Zt,o[ct+4]=zt,o[ct+5]=Ht,o[ct+6]=lt,o[ct+7]=gt,o[ct+8]=vt,o[ct+9]=et,o[ct+10]=ee,o[ct+11]=nt;const _t=Math.max(.01,Math.hypot(Zt-ft,Ht-Et)),qt=Math.max(.01,O);r[it]=0,r[it+1]=_t,r[it+2]=_t,r[it+3]=_t,r[it+4]=qt,r[it+5]=qt,r[it+6]=0,r[it+7]=qt,a[U]=Yt,a[U+1]=Yt,a[U+2]=Z,a[U+3]=Z;const jt=Y?rt:0;l[U]=jt,l[U+1]=jt,l[U+2]=wt,l[U+3]=wt;const ye=at?1:0;return c[U]=ye,c[U+1]=ye,c[U+2]=ye,c[U+3]=ye,u[U]=It,u[U+1]=It,u[U+2]=xt,u[U+3]=xt,Dt&&Dt.set(et,ee,nt),Rt&&Rt.set(lt,gt,vt),L===0&&(D=I),L=Math.min(e,L+1),I=(I+1)%e,!0}function F(N){if(C.uniforms.uTime.value=N,L>0){const H=L>=e,G=H?0:D,q=H?e:Math.min(L,e-D),K=H?0:L-q;for(let B=0;B<R.length;B++){const Q=R[B],O=4*Q.itemSize;Q.clearUpdateRanges(),Q.addUpdateRange(G*O,q*O),K>0&&Q.addUpdateRange(0,K*O),Q.needsUpdate=!0}L=0,D=-1}}function k(N,H){N&&C.uniforms.uFogColor.value.copy(N),H&&C.uniforms.uTint.value.copy(H)}return{mesh:S,addTrailSegment:M,update:F,setTimeColors:k}}const wv=`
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
`;function Ev(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);r.fill(-1e3),a.fill(.5);const u=new An,d=(F,k)=>{const N=new Me(F,k);return N.setUsage(rs),N},f=d(s,3),m=d(o,3),_=d(r,1),x=d(a,1),p=d(l,1),h=d(c,1);u.setAttribute("position",f),u.setAttribute("aVel",m),u.setAttribute("aBirth",_),u.setAttribute("aLife",x),u.setAttribute("aSize",p),u.setAttribute("aAlpha",h),u.boundingSphere=new Qi(new w(0,35,0),340);const E=new Ci({vertexShader:wv,fragmentShader:bv,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!0,depthWrite:!1}),C=new Ch(u,E);C.name="SnowSprayParticles",C.frustumCulled=!1,C.renderOrder=3;let S=0,I=-1,D=0;const L=[f,m,_,x,p,h];function R(F,k,N,H,G,q,K,B,Q,O){const rt=S,wt=rt*3;s[wt]=F,s[wt+1]=k,s[wt+2]=N,o[wt]=H,o[wt+1]=G,o[wt+2]=q,r[rt]=O,a[rt]=B,l[rt]=K,c[rt]=Q,D===0&&(I=S),D=Math.min(t,D+1),S=(S+1)%t}function y(F,k){if(E.uniforms.uTime.value=F,k>0&&(E.uniforms.uViewportH.value=k),D>0){const N=D>=t,H=N?0:I,G=N?t:Math.min(D,t-I),q=N?0:D-G;for(let K=0;K<L.length;K++){const B=L[K],Q=B.itemSize;B.clearUpdateRanges(),B.addUpdateRange(H*Q,G*Q),q>0&&B.addUpdateRange(0,q*Q),B.needsUpdate=!0}D=0,I=-1}}function M(F,k){F&&E.uniforms.uFogColor.value.copy(F),k&&E.uniforms.uTint.value.copy(k)}return{points:C,emit:R,update:y,setTimeColors:M,maxDist:e}}function Us(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let r=0,a=0;for(const c of i){const u=c.attributes.position.count;if(n.set(c.attributes.position.array,r*3),s.set(c.attributes.normal.array,r*3),c.index){const d=c.index.array;for(let f=0;f<d.length;f++)o[a+f]=d[f]+r;a+=d.length}else{for(let d=0;d<u;d++)o[a+d]=r+d;a+=u}r+=u}const l=new An;return l.setAttribute("position",new Me(n,3)),l.setAttribute("normal",new Me(s,3)),l.setIndex(new Me(o,1)),l}function ju(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Uint32Array(e);let a=0,l=0;for(const u of i){const d=u.attributes.position.count;if(n.set(u.attributes.position.array,a*3),s.set(u.attributes.normal.array,a*3),o.set(u.attributes.color.array,a*3),u.index){const f=u.index.array;for(let m=0;m<f.length;m++)r[l+m]=f[m]+a;l+=f.length}else{for(let f=0;f<d;f++)r[l+f]=a+f;l+=d}a+=d}const c=new An;return c.setAttribute("position",new Me(n,3)),c.setAttribute("normal",new Me(s,3)),c.setAttribute("color",new Me(o,3)),c.setIndex(new Me(r,1)),c}function Tv(i,t,e,n,s,o){const r=new Ce(t,e,n);r.applyMatrix4(o);const a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;r.setAttribute("color",new Me(l,3)),i.push(r)}function to(i,t,e,n,s){const o=new Ce(t,e,n);o.applyMatrix4(s),i.push(o)}function Av(i,t,e,n,s,o){const r=t*.5,a=e*.5,l=s+n,c=new Float32Array([-r,s,a,-r,l,0,-r,s,-a,r,s,-a,r,l,0,r,s,a]),u=new An;u.setAttribute("position",new Me(c,3)),u.computeVertexNormals(),u.applyMatrix4(o),i.push(u)}function eo(i,t,e,n,s,o=5){const r=new w().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new Wn(s,n,a,o),c=new w().addVectors(t,e).multiplyScalar(.5),u=new $n().setFromUnitVectors(new w(0,1,0),r.normalize());l.applyMatrix4(new Ve().compose(c,u,new w(1,1,1))),i.push(l)}const Cv=`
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
`;function Pv(i,t){const e=i.points||[];if(e.length<2)return{mesh:null,mat:null};const n=(i.width_u||.28)*.5,s=e.length,o=new Float32Array(s*2*3),r=new Float32Array(s*2*2),a=new Uint16Array((s-1)*6);let l=0;for(let f=0;f<s;f++){const m=e[f],_=e[Math.max(0,f-1)],x=e[Math.min(s-1,f+1)];f>0&&(l+=Math.hypot(m[0]-_[0],m[2]-_[2]));const p=x[0]-_[0],h=x[2]-_[2],E=Math.hypot(p,h)||1,C=-h/E,S=p/E,I=m[0]-C*n,D=m[2]-S*n,L=m[0]+C*n,R=m[2]+S*n,y=t(m[0],m[2]),M=t(m[0]-C*n*.45,m[2]-S*n*.45),F=t(m[0]+C*n*.45,m[2]+S*n*.45),k=Math.max(m[1],y+.042,Math.max(M,F)+.015),N=f*2;if(o[N*3]=I,o[N*3+1]=k,o[N*3+2]=D,o[(N+1)*3]=L,o[(N+1)*3+1]=k,o[(N+1)*3+2]=R,r[N*2]=0,r[N*2+1]=l,r[(N+1)*2]=1,r[(N+1)*2+1]=l,f<s-1){const H=f*6;a[H]=N,a[H+1]=N+1,a[H+2]=N+3,a[H+3]=N,a[H+4]=N+3,a[H+5]=N+2}}const c=new An;c.setAttribute("position",new Me(o,3)),c.setAttribute("aUv",new Me(r,2)),c.setIndex(new Me(a,1)),c.computeVertexNormals();const u=new Ci({vertexShader:Cv,fragmentShader:Rv,uniforms:{uTime:{value:0},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!0,depthWrite:!1,side:Zi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new xe(c,u);return d.name="MountainSpring",{mesh:d,mat:u}}const Dv=`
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
`;function Iv(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new tr(1,1),s=new lp;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e);let l=0;for(let d=0;d<i.length;d++){const f=i[d];for(let m=0;m<t;m++)o[l*3]=f.x,o[l*3+1]=f.y,o[l*3+2]=f.z,r[l]=(m/t+d*.173%1)%1,a[l]=(d*19+m*37)%97/97,l++}s.setAttribute("aOrigin",new Di(o,3)),s.setAttribute("aPhase",new Di(r,1)),s.setAttribute("aSeed",new Di(a,1)),s.boundingSphere=new Qi(new w(0,35,0),340);const c=new Ci({vertexShader:Dv,fragmentShader:Lv,uniforms:{uTime:{value:0},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!0,depthWrite:!1}),u=new xe(s,c);return u.name="HutChimneySmoke",u.frustumCulled=!1,u.renderOrder=3,{mesh:u,mat:c}}function Uv(i,t,e,n=null){const s=new ai;s.name="TrostianLandmarks";const o=[],r=[],a=[],l=[],c=[],u=[],d=[],f=[],m=new $n,_=new w(1,1,1),x=new Ve;new w;const p=new Ii;for(const O of i.huts||[]){const[rt,,wt]=O.pos,Yt=e(rt,wt),Z=O.length_u,at=O.width_u,It=O.height_u,xt=O.yaw||0,ht=new Ve().compose(new w(rt,Yt,wt),m.setFromAxisAngle(new w(0,1,0),xt),_),Ct=(v,z,et,nt,lt,vt,bt,Nt=0,ee=0,gt=0)=>{p.set(Nt,ee,gt,"YXZ"),x.compose(new w(z,et,nt),new $n().setFromEuler(p),_),x.premultiply(ht),to(v,lt,vt,bt,x)};Ct(r,0,-.22,0,Z*1.02,.56,at*1.02),Ct(o,0,It*.5+.03,0,Z*.96,It,at*.96);const Dt=.5,Rt=at*.62,$=Math.sin(Dt)*Rt*.5,Ft=Math.cos(Dt)*Rt*.5,T=It+.02+$;Av(o,Z*.96,at*.96,$*1.9,It+.02,ht),Ct(o,0,T,-Ft,Z*1.12,.04,Rt,-Dt,0,0),Ct(o,0,T,Ft,Z*1.12,.04,Rt,Dt,0,0),Ct(a,0,T+.038,-Ft,Z*1.14,.055,Rt*1.04,-Dt,0,0),Ct(a,0,T+.038,Ft,Z*1.14,.055,Rt*1.04,Dt,0,0),Ct(a,0,It+.05+$*2,0,Z*1.14,.055,.1);const Ut=Math.min(.18,Z*.22),mt=Math.min(.16,It*.34),pt=It*.55+.03,J=Z>1.1?2:1;for(let v=0;v<J;v++){const z=J===1?Z*.18:v===0?-Z*.24:Z*.24;Ct(l,z,pt,at*.485,Ut,mt,.02),Ct(l,z,pt,-at*.485,Ut,mt,.02)}Ct(r,-Z*.18,It*.34+.03,at*.485,Math.min(.16,Z*.18),It*.58,.025);const Vt=Z*.22,St=T+$+.1,A=-at*.14;Ct(r,Vt,St,A,.065,.28,.065),O.has_smoke!==!1&&f.push(new w(Vt,St+.16,A).applyMatrix4(ht))}const h=i.mid_station;if(h!=null&&h.platform_pos||h!=null&&h.board_pos){const[O,,rt]=h.platform_pos||h.board_pos,wt=h.platform_width_u||1,Yt=h.platform_depth_u||.72,Z=.48,at=h.platform_yaw??.29,It=e(O,rt)+.14,xt=new Ce(wt,Z,Yt),ht=dv(n),Ct=new xe(xt,ht);Ct.name="MidStationPlatform",Ct.position.set(O,It-Z*.5,rt),Ct.rotation.y=at,Ct.castShadow=!0,Ct.receiveShadow=!0,s.add(Ct)}if(i.radio_tower){const O=i.radio_tower,[rt,,wt]=O.pos,Yt=e(rt,wt),Z=O.height_u||5,at=O.base_half_u||.34,It=.09,xt=6,ht=(Ft,T,Ut)=>{const mt=Jt.lerp(at,It,Ft);return new w(rt+T*mt,Yt+Ft*Z,wt+Ut*mt)},Ct=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[Ft,T]of Ct){const Ut=new w(rt+Ft*(at+.03),Yt-.35,wt+T*(at+.03)),mt=ht(1,Ft,T);eo(c,Ut,mt,.032,.02,5)}for(let Ft=0;Ft<xt;Ft++){const T=Ft/xt,Ut=(Ft+1)/xt;for(let mt=0;mt<4;mt++){const[pt,J]=Ct[mt],[Vt,St]=Ct[(mt+1)%4],A=ht(T,pt,J),v=ht(T,Vt,St),z=ht(Ut,pt,J),et=ht(Ut,Vt,St);eo(c,z,et,.016,.016,4),eo(c,A,et,.012,.012,4),eo(c,v,z,.012,.012,4)}}for(const Ft of[.78,.94]){const T=Yt+Z*Ft,Ut=Jt.lerp(at,It,Ft)*2.55;x.makeTranslation(rt,T,wt),to(c,Ut,.03,Ut,x);const mt=Ft>.9?4:3;for(let pt=0;pt<mt;pt++){const J=pt/mt*Math.PI*2+Ft,Vt=Ut*.52;x.compose(new w(rt+Math.cos(J)*Vt,T+.14,wt+Math.sin(J)*Vt),m.setFromAxisAngle(new w(0,1,0),-J),_),to(u,.04,.24,.08,x)}}eo(c,new w(rt,Yt+Z,wt),new w(rt,Yt+Z+.68,wt),.018,.008,5),x.makeTranslation(rt+.56,Yt+.12,wt+.36),to(c,.38,.34,.32,x);const Dt=new Mr(.036,8,6),Rt=new _n({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),$=new xe(Dt,Rt);$.position.set(rt,Yt+Z+.69,wt),s.add($),s.userData.beaconMat=Rt}if(i.bridge){const O=i.bridge,rt=new w(...O.p0),wt=new w(...O.p1),Yt=new w().subVectors(wt,rt),Z=Math.hypot(Yt.x,Yt.z),at=new w(Yt.x/Z,0,Yt.z/Z),It=new w(-at.z,0,at.x),xt=Math.atan2(at.x,at.z),ht=O.width_u||.3,Ct=ht*.5,Dt=Math.max(rt.y,wt.y),Rt=new w((rt.x+wt.x)*.5,Dt,(rt.z+wt.z)*.5),$=new $n().setFromAxisAngle(new w(0,1,0),xt);x.compose(new w(Rt.x,Dt,Rt.z),$,_),to(o,ht,.055,Z,x),x.compose(new w(Rt.x,Dt+.042,Rt.z),$,_),to(a,ht*.88,.032,Z,x);const Ft=(Ut,mt=0,pt=0)=>new w(Jt.lerp(rt.x,wt.x,Ut)+It.x*mt,Dt+pt,Jt.lerp(rt.z,wt.z,Ut)+It.z*mt),T=.14;for(const Ut of[-1,1]){const mt=Ut*(Ct-.014);for(let pt=0;pt<5;pt++){const J=.06+pt/4*.88;eo(o,Ft(J,mt,-.02),Ft(J,mt,T),.013,.013,4)}eo(o,Ft(.06,mt,T),Ft(.94,mt,T),.012,.012,4)}}const E=[],C=[],S=[],I=new yt,D=i.cars||[];for(let O=0;O<D.length;O++){const rt=D[O],wt=O===1||O===2,[Yt,,Z]=rt.pos,at=rt.yaw||0,It=rt.length_u||.45,xt=rt.width_u||.19,ht=rt.height_u||.18,Ct=Math.sin(at),Dt=Math.cos(at),Rt=Dt,$=-Ct,Ft=e(Yt,Z),T=e(Yt+Ct*.18,Z+Dt*.18),Ut=e(Yt-Ct*.18,Z-Dt*.18),mt=e(Yt+Rt*.08,Z+$*.08),pt=e(Yt-Rt*.08,Z-$*.08),J=Math.atan2(Ut-T,.36),Vt=Math.atan2(mt-pt,.16),St=Math.max(Ft,.5*(T+Ut),.5*(pt+mt));p.set(J,at,Vt,"YXZ");const A=new Ve().compose(new w(Yt,St,Z),m.setFromEuler(p),_),v=(vt,bt,Nt,ee,gt,Y,ft,Gt=!1)=>{x.makeTranslation(bt,Nt,ee),x.premultiply(A),Gt?Tv(vt,gt,Y,ft,I,x):to(vt,gt,Y,ft,x)},z=wt?E:d,et=wt?C:r,nt=wt?S:l;I.set(rt.color||"#4a5d42"),v(z,0,ht*.42,0,xt,ht*.48,It,!0),v(z,0,ht*.8,-It*.07,xt*.88,ht*.38,It*.54,!0),v(et,0,ht*.78,-It*.07,xt*.9,ht*.24,It*.5);const lt=ht*.36;for(const vt of[-1,1])for(const bt of[-1,1])v(et,vt*(xt*.46),lt*.44,bt*(It*.31),xt*.14,lt,lt*1.15);v(a,0,ht*1.005,-It*.07,xt*.82,.018,It*.48);for(const vt of[-1,1])v(nt,vt*(xt*.32),ht*.44,It*.505,xt*.18,ht*.14,.015)}if(o.length>0){const O=new _n({color:7359280,roughness:.82,metalness:.04}),rt=new xe(Us(o),O);rt.castShadow=!0,rt.receiveShadow=!0,s.add(rt)}let L=null;if(r.length>0){L=new _n({color:2959654,roughness:.88,metalness:.12});const O=new xe(Us(r),L);O.castShadow=!0,O.receiveShadow=!0,s.add(O)}let R=null;if(a.length>0){const O=new _n({color:15857404,roughness:.62,metalness:.02});R=new xe(Us(a),O),R.castShadow=!0,R.receiveShadow=!0,s.add(R)}let y=null;if(l.length>0){y=new _n({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3});const O=new xe(Us(l),y);s.add(O)}if(c.length>0){const O=t||new _n({color:8423826,roughness:.62,metalness:.45}),rt=new xe(Us(c),O);rt.castShadow=!0,rt.receiveShadow=!0,s.add(rt)}if(u.length>0){const O=new _n({color:13357786,roughness:.45,metalness:.2}),rt=new xe(Us(u),O);rt.castShadow=!0,s.add(rt)}let M=null;if(d.length>0){M=new _n({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const O=new xe(ju(d),M);O.castShadow=!0,O.receiveShadow=!0,s.add(O)}const F=new ai;if(F.name="WinterOnlyCars",E.length>0&&M){const O=new xe(ju(E),M);O.castShadow=!0,O.receiveShadow=!0,F.add(O)}if(C.length>0&&L){const O=new xe(Us(C),L);O.castShadow=!0,O.receiveShadow=!0,F.add(O)}if(S.length>0&&y){const O=new xe(Us(S),y);F.add(O)}s.add(F);let k=null;if(i.stream){const O=Pv(i.stream,e);O.mesh&&(s.add(O.mesh),k=O.mat)}let N=null,H=null;if(f.length>0){const O=Iv(f);O.mesh&&(s.add(O.mesh),H=O.mesh,N=O.mat)}function G(O){if(k&&(k.uniforms.uTime.value=O),N&&(N.uniforms.uTime.value=O),s.userData.beaconMat){const rt=.7+1.3*Math.max(0,Math.sin(O*2.8));s.userData.beaconMat.emissiveIntensity=rt}}function q(O){y&&(y.emissiveIntensity=O)}function K(O,rt){k&&(O&&k.uniforms.uFogColor.value.copy(O),rt&&k.uniforms.uTint.value.copy(rt)),N&&(O&&N.uniforms.uFogColor.value.copy(O),rt&&N.uniforms.uTint.value.copy(rt))}function B(O){R&&(R.visible=!!O)}function Q(O){const rt=O==="summer";H&&(H.visible=!rt),F.visible=!rt}return{group:s,updateLandmarks:G,setNightGlow:q,setTimeColors:K,setSnowVisible:B,setSeason:Q}}function Fv(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Nv(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Ku(i,t,e){return i+Nv(t-i)*e}function na(i,t,e,n,s,o){const r=new ai;r.position.set(e,s,n);const a=o?.054:.058,l=new Ce(.028,a,o?.03:.038);l.translate(0,-a*.5,0);const c=new xe(l,i);c.castShadow=!0,c.receiveShadow=!0,r.add(c);const u=new ai;u.position.set(0,-a,o?0:-.004),r.add(u);const d=o?.048:.05,f=new Ce(.022,d,.024);f.translate(0,-d*.5,0);const m=new xe(f,t);m.castShadow=!0,m.receiveShadow=!0,u.add(m);const _=new Ce(.025,.016,.034);_.translate(0,-d-.004,.008);const x=new xe(_,t);return x.castShadow=!0,u.add(x),{hip:r,knee:u,meshes:[c,m,x]}}function zv(){const i=new ai;i.name="MountainDog";const t=new _n({color:"#b87c3c",roughness:.78,metalness:.03}),e=new _n({color:"#4b311d",roughness:.8,metalness:.03}),n=new _n({color:"#e0c294",roughness:.82,metalness:.02}),s=new _n({color:"#121114",roughness:.45,metalness:.08}),o=new _n({color:"#8c1f1f",roughness:.55,metalness:.08}),r=new fc({colorWrite:!1,depthWrite:!1}),a=.108,l=new ai;l.position.set(0,a,0),i.add(l);const c=[],u=Ft=>(Ft.castShadow=!0,Ft.receiveShadow=!0,c.push(Ft),Ft),d=new xe(new Mr(.24,8,6),r);d.position.set(0,.035,.01),l.add(d),c.push(d);const f=new Ce(.098,.086,.132),m=u(new xe(f,t));m.position.set(0,.006,.048),l.add(m);const _=new Ce(.09,.07,.052),x=u(new xe(_,n));x.position.set(0,-.005,.098),l.add(x);const p=new Ce(.084,.076,.122),h=u(new xe(p,t));h.position.set(0,.008,-.058),l.add(h);const E=new Ce(.092,.02,.142),C=u(new xe(E,e));C.position.set(0,.044,-.008),l.add(C);const S=new ai;S.position.set(0,.038,.096),l.add(S);const I=new Wn(.034,.046,.068,6);I.rotateX(.42);const D=u(new xe(I,t));D.position.set(0,.022,.015),S.add(D);const L=new Wn(.039,.042,.018,7);L.rotateX(.42);const R=u(new xe(L,o));R.position.set(0,.02,.016),S.add(R);const y=new Ce(.07,.06,.072),M=u(new xe(y,t));M.position.set(0,.06,.038),S.add(M);const F=new Ce(.042,.022,.06),k=u(new xe(F,n));k.position.set(0,.042,.088),S.add(k);const N=new Ce(.04,.022,.058),H=u(new xe(N,e));H.position.set(0,.056,.088),S.add(H);const G=u(new xe(new Ce(.021,.016,.016),s));G.position.set(0,.056,.118),S.add(G);const q=new qi(.022,.056,3);q.scale(1,1,.45),q.rotateZ(.2),q.rotateX(.14);const K=u(new xe(q,t));K.position.set(-.025,.11,.03),S.add(K);const B=new qi(.013,.026,3);B.scale(1,1,.45),B.rotateZ(.2),B.rotateX(.14);const Q=u(new xe(B,e));Q.position.set(-.029,.126,.032),S.add(Q);const O=new qi(.022,.056,3);O.scale(1,1,.45),O.rotateZ(-.2),O.rotateX(.14);const rt=u(new xe(O,t));rt.position.set(.025,.11,.03),S.add(rt);const wt=new qi(.013,.026,3);wt.scale(1,1,.45),wt.rotateZ(-.2),wt.rotateX(.14);const Yt=u(new xe(wt,e));Yt.position.set(.029,.126,.032),S.add(Yt);const Z=new ai;Z.position.set(0,.032,-.112),l.add(Z);const at=new qi(.022,.105,5);at.rotateX(-Math.PI*.5+.55),at.translate(0,.025,-.042);const It=u(new xe(at,t));Z.add(It);const xt=new qi(.015,.046,5);xt.rotateX(-Math.PI*.5+.72),xt.translate(0,.052,-.088);const ht=u(new xe(xt,e));Z.add(ht);const Ct=na(t,n,-.036,.08,-.012,!0),Dt=na(t,n,.036,.08,-.012,!0),Rt=na(t,n,-.033,-.084,-.01,!1),$=na(t,n,.033,-.084,-.01,!1);for(const Ft of[Ct,Dt,Rt,$])l.add(Ft.hip),c.push(...Ft.meshes);return{root:i,bodyPivot:l,headPivot:S,tailPivot:Z,legs:{fl:Ct,fr:Dt,bl:Rt,br:$},pickableMeshes:c,baseBodyY:a}}function Ov({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:r=null}){var Rt,$,Ft;const l=new Map,c=(T,Ut)=>T+2048<<14^Ut+2048;if(n&&n.length>=3)for(let T=0;T<n.length;T+=3){const Ut=n[T],mt=n[T+1],pt=Math.max(.24,n[T+2]*.56),J=Math.floor(Ut/2),Vt=Math.floor(mt/2),St=c(J,Vt);let A=l.get(St);A||(A=[],l.set(St,A)),A.push({x:Ut,z:mt,r:pt})}const u=[];if(e!=null&&e.huts)for(const T of e.huts){if(!T.pos)continue;const Ut=Math.hypot(T.length_u||1,T.width_u||.7)*.5+.28;u.push({x:T.pos[0],z:T.pos[2],r:Ut})}if((Rt=e==null?void 0:e.radio_tower)!=null&&Rt.pos){const T=e.radio_tower.pos;u.push({x:T[0],z:T[2],r:(e.radio_tower.base_half_u||.34)+.3})}if(($=e==null?void 0:e.mid_station)!=null&&$.board_pos){const T=e.mid_station.board_pos;u.push({x:T[0],z:T[2],r:.65})}if(t)for(const T of t)for(const Ut of T.pylons||[])Ut.pos&&u.push({x:Ut.pos[0],z:Ut.pos[2],r:Ut.is_station?.65:.34});function d(T,Ut,mt=.2){const pt=Math.floor(T/2),J=Math.floor(Ut/2);for(let Vt=-1;Vt<=1;Vt++)for(let St=-1;St<=1;St++){const A=l.get(c(pt+Vt,J+St));if(A)for(let v=0;v<A.length;v++){const z=A[v];if(Math.hypot(T-z.x,Ut-z.z)<z.r+mt)return!1}}for(let Vt=0;Vt<u.length;Vt++){const St=u[Vt];if(Math.hypot(T-St.x,Ut-St.z)<St.r+mt)return!1}return!0}const f=[];for(const T of t||[])if(T.type!=="chair_lift"&&T.type!=="rope_tow"&&T.bot_3&&f.push(new w(T.bot_3[0],T.bot_3[1],T.bot_3[2])),(Ft=T.mid_station)!=null&&Ft.board_pos){const Ut=T.mid_station.board_pos;f.push(new w(Ut[0],Ut[1],Ut[2]))}const m=[];for(const T of(i==null?void 0:i.routes)||[]){if(T.from_lift!==1&&T.to_lift!==1)continue;const Ut=T.points||[];for(let mt=0;mt<Ut.length;mt+=2){const pt=Ut[mt];if(pt[1]>=55.5&&pt[0]>=-80.5&&pt[0]<=-60&&pt[2]>=50&&pt[2]<=63){const J=mt>0?Ut[mt-1]:Ut[Math.min(Ut.length-1,mt+1)],Vt=mt+1<Ut.length?Ut[mt+1]:pt,St=Vt[0]-J[0],A=Vt[2]-J[2],v=Math.hypot(St,A)||1,z=-A/v,et=St/v,nt=pt[3]??.24,lt=pt[4]??nt,vt=[0];(nt>.6||lt>.6)&&vt.push(-Math.min(nt*.55,1.4),Math.min(lt*.55,1));for(const bt of vt){const Nt=pt[0]+z*bt,ee=pt[2]+et*bt,gt=s(Nt,ee);gt>=55.5&&d(Nt,ee,.25)&&m.push(new w(Nt,gt,ee))}}}}if(m.length===0){const T=s(-69,56.8);m.push(new w(-69,T,56.8))}let _=m[0],x=1/0;for(const T of m){const Ut=(T.x+71.5)*(T.x+71.5)+(T.z-57.5)*(T.z-57.5);Ut<x&&(x=Ut,_=T)}const p=zv(),h=_.clone();h.y=s(h.x,h.z),p.root.position.copy(h);const E=1.22,C=E*.25,S=E*.5,I=4,D=6,L=7.5;let R="PATROLLING",y=C,M=1.2,F=0,k=0,N=0,H=0,G=0,q=m[Math.floor(Math.random()*m.length)].clone(),K=0,B=0,Q=null;const O=new w;function rt(T,Ut,mt=null){let pt=null,J=Ut*Ut;for(let Vt=0;Vt<T.length;Vt++){const St=T[Vt];if(St===mt||St.state!=="SKIING")continue;const A=St.pos.x-h.x,v=St.pos.z-h.z,z=A*A+v*v;z<J&&(J=z,pt=St)}return pt}function wt(){let T=m[Math.floor(Math.random()*m.length)];for(let Ut=0;Ut<6;Ut++){const mt=m[Math.floor(Math.random()*m.length)];if(mt.distanceToSquared(h)>4){T=mt;break}}q.copy(T),B=0}function Yt(){if(h.y<25.5)return!0;for(let T=0;T<f.length;T++){const Ut=f[T],mt=h.x-Ut.x,pt=h.z-Ut.z;if(mt*mt+pt*pt<L*L)return!0}return!1}function Z(T,Ut){let mt=T-h.x,pt=Ut-h.z;const J=Math.hypot(mt,pt)||1;let Vt=mt/J,St=pt/J,A=0,v=0;const z=(vt,bt,Nt)=>{const ee=h.x-vt,gt=h.z-bt,Y=Math.hypot(ee,gt)||.001,ft=Nt+.16,Gt=ft+.85;if(Y<Gt){const Et=ee/Y,Zt=gt/Y,zt=Math.pow((Gt-Y)/(Gt-ft+.25),1.6)*2.2,Ht=-Zt,U=Et,ct=Ht*Vt+U*St>=0?1:-1;A+=Et*zt+Ht*ct*zt*1.15,v+=Zt*zt+U*ct*zt*1.15}},et=Math.floor(h.x/2),nt=Math.floor(h.z/2);for(let vt=-1;vt<=1;vt++)for(let bt=-1;bt<=1;bt++){const Nt=l.get(c(et+vt,nt+bt));if(Nt)for(let ee=0;ee<Nt.length;ee++)z(Nt[ee].x,Nt[ee].z,Nt[ee].r)}for(let vt=0;vt<u.length;vt++)z(u[vt].x,u[vt].z,u[vt].r);Vt+=A,St+=v;const lt=Math.hypot(Vt,St)||1;return[Vt/lt,St/lt]}function at(){const T=(pt,J,Vt)=>{const St=h.x-pt,A=h.z-J,v=Math.hypot(St,A),z=Vt+.12;if(v<z){const et=v>1e-4?St/v:1,nt=v>1e-4?A/v:0;h.x=pt+et*z,h.z=J+nt*z}},Ut=Math.floor(h.x/2),mt=Math.floor(h.z/2);for(let pt=-1;pt<=1;pt++)for(let J=-1;J<=1;J++){const Vt=l.get(c(Ut+pt,mt+J));if(Vt)for(let St=0;St<Vt.length;St++)T(Vt[St].x,Vt[St].z,Vt[St].r)}for(let pt=0;pt<u.length;pt++)T(u[pt].x,u[pt].z,u[pt].r)}function It(T,Ut,mt){if(!r||!mt)return;const pt=h.x-mt.x,J=h.y-mt.y,Vt=h.z-mt.z,St=r.maxDist;if(pt*pt+J*J+Vt*Vt>St*St)return;const A=.72+.72*Math.max(0,Math.sin(k)),v=Math.min(1.45,y/E*1.25*A);G+=T*(42+110*v),G>14&&(G=14);const z=Math.floor(G);if(z<=0)return;G-=z;const et=Math.sin(M),nt=Math.cos(M),lt=nt,vt=-et,bt=Math.cos(F),Nt=Math.sin(F),ee=-bt*et,gt=Nt,Y=-bt*nt;for(let ft=0;ft<z;ft++){const Gt=(ft+.5)/z,Et=y*T*Gt,Zt=Ut-T*Gt,zt=.065+(Math.random()-.5)*.03,U=((ft&1)===0?-.045:.045)+(Math.random()-.5)*.045,ct=h.x+et*zt+ee*Et+lt*U,it=h.z+nt*zt+Y*Et+vt*U,_t=s(ct,it)+.012+Math.random()*.016,qt=.24+Math.random()*.22+.24*v,jt=(Math.random()-.5)*.1,ye=ee*qt+lt*jt,De=gt*qt+.06+Math.random()*.05,Ye=Y*qt+vt*jt,Oe=.058+.048*Math.min(1.2,v),Tn=.36+.36*Math.min(1.2,v),ln=Math.min(.56,.26+.26*v);r.emit(ct,_t,it,ye,De,Ye,Oe,Tn,ln,Zt)}}function xt(T,Ut,mt){const pt=Math.min(1,mt/E),Vt=R==="CHASING"&&pt>.35?1:0,St=R==="FORCE_RETURN"?1:0;N+=(Vt-N)*Math.min(1,T*7),H+=(St-H)*Math.min(1,T*6);const A=Jt.lerp(7.5,16.5,N+H*.35);mt>.02&&(k+=T*A*(.45+.75*pt));const v=Fv(.02,.12,mt),z=(1-N)*Math.min(1,mt/Math.max(.05,C))*v,et=N*v,nt=Math.max(0,Math.sin(k))*.088*et,lt=Math.abs(Math.sin(k*2))*.012*z*(1-H*.3),vt=Math.abs(Math.sin(k))*.024*H*(1-et);p.bodyPivot.position.y=p.baseBodyY+nt+lt+vt;const bt=-Math.cos(k)*.25*et;p.bodyPivot.rotation.x=bt;const Nt=R==="PATROLLING"?.16+Math.sin(Ut*2.1)*.06:0;p.headPivot.rotation.x=-bt*.62+Nt,p.headPivot.rotation.y=R==="PATROLLING"?Math.sin(Ut*1.4)*.14:0;const ee=R==="CHASING"?13:4.5,gt=R==="CHASING"?.42:.2;p.tailPivot.rotation.y=Math.sin(Ut*ee)*gt,p.tailPivot.rotation.x=Jt.lerp(.15,-.28,et)+Math.sin(k)*.18*et;const Y={fl:k,br:k+.35,fr:k+Math.PI,bl:k+Math.PI+.35},ft={fl:k,fr:k+.48,bl:k+Math.PI+.15,br:k+Math.PI+.62},Gt=(Et,Zt,zt)=>{const Ht=Y[Zt],U=ft[Zt],ct=Math.sin(Ht)*(H>.3?.52:.36)*z,it=Math.sin(U)*.88*et;Et.hip.rotation.x=-(ct+it);const _t=Math.max(0,Math.cos(Ht))*.45*z,qt=Math.max(0,Math.cos(U))*(zt?.85:.72)*et;Et.knee.rotation.x=zt?_t+qt:-(_t*.7+qt*.6)};Gt(p.legs.fl,"fl",!0),Gt(p.legs.fr,"fr",!0),Gt(p.legs.bl,"bl",!1),Gt(p.legs.br,"br",!1)}function ht(T,Ut,mt,pt=null){let J=C,Vt=q.x,St=q.z,A=2;if(R==="PATROLLING"){const vt=rt(mt,I);if(vt)Q=vt,R="CHASING",K=0;else{J=C,B+=T;const bt=Math.hypot(q.x-h.x,q.z-h.z),Nt=Math.max(18,bt/C+10);K>0?(K-=T,J=0):(bt<.5||B>Nt)&&(K=.4+Math.random()*.9,wt(),J=0)}}if(R==="CHASING")if(A=2.8,Yt())Q=null,R="FORCE_RETURN",wt();else if(!Q||Q.state==="RIDING"||Q.state==="QUEUE"||Q.state==="QUEUE_MID")Q=null,R="PATROLLING",wt();else{const vt=Math.hypot(Q.pos.x-h.x,Q.pos.z-h.z);if(vt>D)Q=null,R="PATROLLING",wt();else if(Q.state==="RESTING"||Q.state==="BRAKING"){const bt=rt(mt,I,Q);bt?(Q=bt,J=E,Vt=bt.pos.x+Math.sin(bt.yaw)*.35,St=bt.pos.z+Math.cos(bt.yaw)*.35):vt<=.72?(J=0,Vt=Q.pos.x,St=Q.pos.z):(J=vt>1.2?E*.65:C*1.4,Vt=Q.pos.x,St=Q.pos.z)}else J=vt<.55?E*.55:E,Vt=Q.pos.x+Math.sin(Q.yaw)*.35,St=Q.pos.z+Math.cos(Q.yaw)*.35}if(R==="FORCE_RETURN"){J=S,A=2.2;const vt=Math.hypot(q.x-h.x,q.z-h.z);B+=T,(vt<1.2||B>95)&&(R="PATROLLING",wt()),Vt=q.x,St=q.z}if(y<J?y=Math.min(J,y+T*A):y=Math.max(J,y-T*Math.max(A,3)),y>.015){const[vt,bt]=Z(Vt,St),Nt=Math.atan2(vt,bt);M=Ku(M,Nt,Math.min(1,T*(R==="CHASING"?9.5:6))),h.x+=Math.sin(M)*y*T,h.z+=Math.cos(M)*y*T,at()}else if(R==="CHASING"&&Q){const vt=Math.atan2(Q.pos.x-h.x,Q.pos.z-h.z);M=Ku(M,vt,Math.min(1,T*6))}h.y=s(h.x,h.z);const v=Math.sin(M),z=Math.cos(M),et=s(h.x+v*.16,h.z+z*.16),nt=s(h.x-v*.16,h.z-z*.16),lt=Math.atan2(nt-et,.32);F+=(lt-F)*Math.min(1,T*10),o(h.x,h.z,O),p.root.position.copy(h),p.root.rotation.order="YXZ",p.root.rotation.set(F,M,0),xt(T,Ut,y),R==="CHASING"&&y>E*.45&&It(T,Ut,pt)}function Ct(){return R==="CHASING"&&Q?Q.state!=="SKIING"&&y<.08?`Waiting by Skier #${Q.id+1}`:`Chasing Skier #${Q.id+1}`:R==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function Dt(){return{state:R,speed:y,speedPct:Math.round(y/E*100),pos:h.toArray(),preyId:Q?Q.id:null,preyDist:Q?Math.hypot(Q.pos.x-h.x,Q.pos.z-h.z):null}}return{group:p.root,pos:h,get yaw(){return M},pickableMeshes:p.pickableMeshes,update:ht,getStatusText:Ct,getStateSummary:Dt}}function Bv(i){const t=i?4:5,e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(r*2.3+.7)));e.push(Math.sin(a)*c,-.18,Math.cos(a)*c)}for(let r=0;r<t;r++){const a=r/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(r*2.7+1.1)));e.push(Math.sin(a)*c,.5,Math.cos(a)*c)}const s=t*2;e.push(0,1,0);for(let r=0;r<t;r++){const a=(r+1)%t,l=r,c=a,u=t+r,d=t+a;n.push(l,c,d),n.push(l,d,u),n.push(u,d,s)}const o=new An;return o.setAttribute("position",new ui(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function kv(){const i={value:0},t=new _n({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function ll(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function Fo(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Vv(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-8){const _=i-e,x=t-n;return _*_+x*x}const c=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l)),u=e+r*c,d=n+a*c,f=i-u,m=t-d;return f*f+m*m}function Gv({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,widthU:s,heightU:o,sampleTerrainY:r,sampleTerrainNormal:a=null,isMobile:l=!1}){var It,xt;const c=i.naturalWidth||i.width||1180,u=i.naturalHeight||i.height||1025,d=ll(i,c,u),f=ll(t,c,u),m=ll(e,c,u),_=((n==null?void 0:n.huts)||[]).map(ht=>({x:ht.pos[0],z:ht.pos[2],r2:Math.pow(Math.hypot(ht.length_u||1,ht.width_u||.7)*.56+.18,2)})),x=((It=n==null?void 0:n.stream)==null?void 0:It.points)||[],p=Math.pow((((xt=n==null?void 0:n.stream)==null?void 0:xt.width_u)||.28)*.5+.18,2),h=(ht,Ct)=>{for(let Dt=0;Dt<_.length;Dt++){const Rt=_[Dt],$=ht-Rt.x,Ft=Ct-Rt.z;if($*$+Ft*Ft<Rt.r2)return!0}for(let Dt=0;Dt<x.length-1;Dt++){const Rt=x[Dt],$=x[Dt+1];if(Vv(ht,Ct,Rt[0],Rt[2],$[0],$[2])<p)return!0}return!1},E=8,C=8,S=s*.5,I=o*.5,D=s/E,L=o/C,R=Array.from({length:E*C},(ht,Ct)=>({id:`shrub_chunk_${Ct%E}_${Math.floor(Ct/E)}`,items:[],bounds:new Ji})),y=l?1.8:1.25,M=Math.floor((s-2)/y),F=Math.floor((o-2)/y);for(let ht=0;ht<F;ht++)for(let Ct=0;Ct<M;Ct++){const Dt=(Fo(Ct,ht)-.5)*y*.9,Rt=(Fo(Ct+97,ht+53)-.5)*y*.9,$=-S+1+(Ct+.5)*y+Dt,Ft=-I+1+(ht+.5)*y+Rt,T=Math.max(0,Math.min(c-1,Math.round(($/s+.5)*(c-1)))),mt=(Math.max(0,Math.min(u-1,Math.round((Ft/o+.5)*(u-1))))*c+T)*4;if(f[mt+1]>71||f[mt+2]>199||m[mt]>20)continue;const pt=d[mt],J=d[mt+1],Vt=d[mt+2];if((2*J-pt-Vt)/(pt+J+Vt+.001)<=.12||J<=pt+14)continue;const A=.5+.25*Math.sin($*.23+Ft*.17)+.25*Math.cos($*.37-Ft*.29+1.4),v=Math.max(-.08,Math.min(.12,(.45-(pt+J+Vt)/765)*.4));if(A+v<=.46||h($,Ft))continue;const z=Math.max(0,Math.min(E-1,Math.floor(($+S)/D))),et=Math.max(0,Math.min(C-1,Math.floor((Ft+I)/L))),nt=r($,Ft),lt=Fo(Ct*3+11,ht*5+17),vt=Fo(Ct*7+29,ht*2+41),bt=Fo(Ct*5+61,ht*11+73),Nt=Fo(Ct*13+3,ht*17+9)*Math.PI*2,ee=.165+vt*.12,gt=.082+lt*.06,Y=R[et*E+z];Y.items.push({x:$,y:nt,z:Ft,rad:ee,ht:gt,yaw:Nt,r:pt,g:J,b:Vt,cRand:bt}),Y.bounds.expandByPoint(new w($-ee,nt-.05,Ft-ee)),Y.bounds.expandByPoint(new w($+ee,nt+gt+.05,Ft+ee))}const k=Bv(l),N=kv(),H=new ai;H.name="BilberryShrubs",H.visible=!1;const G=new Xn,q=new w(0,1,0),K=new w(0,1,0),B=new $n,Q=new $n,O=new yt,rt=new yt("#234729"),wt=[];let Yt=0;for(const ht of R){const Ct=ht.items.length;if(Ct===0)continue;Yt+=Ct;const Dt=new Li(k,N,Ct);Dt.name=ht.id,Dt.castShadow=!1,Dt.receiveShadow=!0,Dt.frustumCulled=!1;for(let Rt=0;Rt<Ct;Rt++){const $=ht.items[Rt];G.position.set($.x,$.y-.008,$.z),a?(a($.x,$.z,K),B.setFromUnitVectors(q,K),Q.setFromAxisAngle(q,$.yaw),G.quaternion.copy(B).multiply(Q)):G.rotation.set(0,$.yaw,0),G.scale.set($.rad,$.ht,$.rad*(.86+$.cRand*.28)),G.updateMatrix(),Dt.setMatrixAt(Rt,G.matrix),O.setRGB($.r/255,$.g/255,$.b/255,pi),O.lerp(rt,.1+$.cRand*.08),O.multiplyScalar(.84+$.cRand*.14),Dt.setColorAt(Rt,O)}Dt.instanceMatrix.needsUpdate=!0,Dt.instanceColor&&(Dt.instanceColor.needsUpdate=!0),H.add(Dt),wt.push({id:ht.id,mesh:Dt,count:Ct,bounds:ht.bounds.clone().expandByScalar(.25)})}function Z(ht){const Ct=Math.max(0,Math.min(1,ht));N.userData.shrubScaleUniform.value=Ct,H.visible=Ct>.001}function at(ht){if(H.visible)for(let Ct=0;Ct<wt.length;Ct++){const Dt=wt[Ct];Dt.mesh.visible=ht.isBoxInVisualView(Dt.bounds)}}return{group:H,shrubMat:N,chunks:wt,totalShrubs:Yt,setGrowth:Z,updateVisibility:at}}function Hv(i){if(i){const _=new qi(1,1,5,1,!0);return _.translate(0,.5,0),_}const t=new qi(1,.72,5,1,!0);t.translate(0,.36,0);const e=new qi(.68,.56,5,1,!0);e.translate(0,.72,0);const n=t.attributes.position.array,s=t.attributes.normal.array,o=t.index.array,r=e.attributes.position.array,a=e.attributes.normal.array,l=e.index.array,c=t.attributes.position.count,u=new Float32Array(n.length+r.length),d=new Float32Array(s.length+a.length),f=new Uint32Array(o.length+l.length);u.set(n,0),u.set(r,n.length),d.set(s,0),d.set(a,s.length),f.set(o,0);for(let _=0;_<l.length;_++)f[o.length+_]=l[_]+c;const m=new An;return m.setAttribute("position",new Me(u,3)),m.setAttribute("normal",new Me(d,3)),m.setIndex(new Me(f,1)),m}const ia=i=>i-Math.floor(i);function Wv({chunksMeta:i,treesU16:t,isMobile:e}){const n=new ai;n.name="ChunkedForest";const s=Hv(e),o=hv(),r=i.ranges,a=(_,x)=>r[x][0]+_/65535*(r[x][1]-r[x][0]),l=new Float32Array(i.totalTrees*3),c=new Xn,u=new yt,d=new Ji,f=[];for(const _ of i.chunks){const x=new Li(s,o,_.count);x.name=_.id,x.castShadow=!1,x.receiveShadow=!0,x.frustumCulled=!1;for(let E=0;E<_.count;E++){const C=_.offset+E,S=C*6,I=a(t[S+0],0),D=a(t[S+1],1),L=a(t[S+2],2),R=a(t[S+3],3),y=a(t[S+4],4),M=a(t[S+5],5),F=ia(Math.sin(I*12.9898+L*78.233+M*37.719)*43758.5453),k=ia(Math.sin(I*39.3467+L*11.135+M*83.155)*24634.6345),N=ia(Math.sin(I*73.156+L*52.235+M*19.417)*61293.1234),H=ia(Math.sin(I*27.482+L*91.714+M*61.903)*19283.7465),G=R*(.7+F*.62)+.08,q=y*(.72+k*.58),K=q*(.94+H*.12),B=q*(1.06-H*.12);l[C*3+0]=I,l[C*3+1]=L,l[C*3+2]=q,c.position.set(I,D-.16,L),c.rotation.set(0,M*Math.PI*2,0),c.scale.set(K,G,B),c.updateMatrix(),x.setMatrixAt(E,c.matrix);const Q=.33+N*.11,O=.3+H*.28,rt=.075+(.55*M+.45*(1-N))*.125;u.setHSL(Q,O,rt),x.setColorAt(E,u)}x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),n.add(x);const p=new Ji(new w(_.boundsMin[0],_.boundsMin[1]-.1,_.boundsMin[2]),new w(_.boundsMax[0],_.boundsMax[1],_.boundsMax[2]));d.union(p);const h=p.clone().expandByScalar(4);f.push({id:_.id,mesh:x,count:_.count,baseCount:_.baseCount,extraCount:_.extraCount,bounds:p,cullBounds:h})}function m(_){for(let x=0;x<f.length;x++){const p=f[x],h=_.isBoxInForestView(p.cullBounds);p.mesh.visible=h,h?(_.stats.treeChunksVisible+=1,_.stats.treesVisible+=p.count):(_.stats.treeChunksCulled+=1,_.stats.treesCulled+=p.count)}}return{group:n,treeMat:o,chunks:f,forestBounds:d,treeObstacles:l,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:m}}const Xv=new Ve().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Yv="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",qv="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",Zv=new w(0,1,0),jv=new w(0,0,1);function Kv({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?2048:4096,r=s?2048:4096,a=n.clone().normalize(),l=new w;function c(G){if(l.copy(G).normalize(),l.y<.22){const q=Math.hypot(l.x,l.z)||1e-5,K=Math.sqrt(1-.22*.22);l.x=l.x/q*K,l.z=l.z/q*K,l.y=.22}}c(a);const u=new ws(o,o,{format:Bi,type:$i,minFilter:li,magFilter:li,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});u.texture.name="StaticTreeShadowMap";const d=new Rh({depthPacking:dh,side:cs}),f=new Ma(-200,200,200,-200,10,500),m={uStaticTreeShadowMap:{value:u.texture},uStaticTreeShadowMatrix:{value:new Ve},uStaticTreeShadowMapSize:{value:new Se(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,x=new w,p=new w,h=new w,E=new w(0,26,0),C=new w,S=new w,I=new yt,D={staticRes:o,dynamicRes:r,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:215,dynamicTexelU:0,dynamicNear:20,dynamicFar:600,sunDir:a.toArray()};function L(G,{normalBias:q=.02,depthBias:K=-25e-5}={}){if(!G||!G.isMeshStandardMaterial||_.has(G))return;_.add(G);const B=G.onBeforeCompile,O=typeof G.customProgramCacheKey=="function"&&G.customProgramCacheKey!==ks.prototype.customProgramCacheKey?G.customProgramCacheKey:null,rt=B?B.toString():"std";G.customProgramCacheKey=function(){return`${O?O.call(this):rt}|static_tree_shadow_v1`},G.onBeforeCompile=function(wt,Yt){B&&B.call(this,wt,Yt),wt.uniforms.uStaticTreeShadowMap=m.uStaticTreeShadowMap,wt.uniforms.uStaticTreeShadowMatrix=m.uStaticTreeShadowMatrix,wt.uniforms.uStaticTreeShadowMapSize=m.uStaticTreeShadowMapSize,wt.uniforms.uStaticTreeShadowStrength=m.uStaticTreeShadowStrength,wt.uniforms.uStaticTreeNormalBias={value:q},wt.uniforms.uStaticTreeShadowBias={value:K},wt.vertexShader=wt.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const Z=He.lights_fragment_begin.replace(Yv,qv);wt.fragmentShader=wt.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
          }`).replace("#include <lights_fragment_begin>",Z)},G.needsUpdate=!0}function R(G,{skipObjects:q=[],spruceMat:K=null}={}){const B=new Set(q.filter(Boolean)),Q=O=>{if(!B.has(O)){if(O.material){const rt=Array.isArray(O.material)?O.material:[O.material];for(let wt=0;wt<rt.length;wt++){const Yt=rt[wt];if(!Yt)continue;L(Yt,Yt===K?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let rt=0;rt<O.children.length;rt++)Q(O.children[rt])}};Q(G)}function y(G){if(!G||!G.forestBounds)return;const q=performance.now(),K=G.forestBounds;K.getCenter(x),f.position.copy(x).addScaledVector(l,320),f.up.set(0,1,0),f.lookAt(x),f.updateMatrixWorld(),f.matrixWorldInverse.copy(f.matrixWorld).invert();let B=1/0,Q=-1/0,O=1/0,rt=-1/0,wt=1/0,Yt=-1/0;for(let Rt=0;Rt<2;Rt++)for(let $=0;$<2;$++)for(let Ft=0;Ft<2;Ft++)p.set(Rt?K.max.x:K.min.x,$?K.max.y:K.min.y,Ft?K.max.z:K.min.z),p.applyMatrix4(f.matrixWorldInverse),p.x<B&&(B=p.x),p.x>Q&&(Q=p.x),p.y<O&&(O=p.y),p.y>rt&&(rt=p.y),p.z<wt&&(wt=p.z),p.z>Yt&&(Yt=p.z);f.left=B-4,f.right=Q+4,f.bottom=O-4,f.top=rt+4,f.near=Math.max(5,-Yt-6),f.far=-wt+6,f.updateProjectionMatrix(),m.uStaticTreeShadowMatrix.value.copy(Xv).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),D.staticNear=Number(f.near.toFixed(2)),D.staticFar=Number(f.far.toFixed(2)),D.staticSpan=Number(Math.max(f.right-f.left,f.top-f.bottom).toFixed(2));const Z=i.getRenderTarget();i.getClearColor(I);const at=i.getClearAlpha(),It=i.shadowMap.enabled,xt=i.autoClear,ht=t.overrideMaterial,Ct=new Array(t.children.length);for(let Rt=0;Rt<t.children.length;Rt++)Ct[Rt]=t.children[Rt].visible,t.children[Rt].visible=t.children[Rt]===G.group;const Dt=new Array(G.chunks.length);for(let Rt=0;Rt<G.chunks.length;Rt++)Dt[Rt]=G.chunks[Rt].mesh.visible,G.chunks[Rt].mesh.visible=!0;try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=d,i.setRenderTarget(u),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,f)}finally{t.overrideMaterial=ht;for(let Rt=0;Rt<t.children.length;Rt++)t.children[Rt].visible=Ct[Rt];for(let Rt=0;Rt<G.chunks.length;Rt++)G.chunks[Rt].mesh.visible=Dt[Rt];i.setRenderTarget(Z),i.setClearColor(I,at),i.shadowMap.enabled=It,i.autoClear=xt}D.bakeCount+=1,D.lastBakeMs=Number((performance.now()-q).toFixed(2))}function M(G,q){const K=G.position.distanceTo(q),B=Jt.clamp(K*.9,26,215),Q=2*B/r,O=Jt.smoothstep(B,130,195);h.lerpVectors(q,E,O);const rt=Math.abs(l.y)>.98?jv:Zv;C.crossVectors(rt,l).normalize(),S.crossVectors(l,C).normalize();const wt=h.dot(C),Yt=h.dot(S),Z=Math.round(wt/Q)*Q-wt,at=Math.round(Yt/Q)*Q-Yt;h.addScaledVector(C,Z).addScaledVector(S,at),e.target.position.copy(h),e.position.copy(h).addScaledVector(l,300),e.target.updateMatrixWorld();const It=Math.min(260,B*1.15+95),xt=e.shadow.camera;xt.left=-B,xt.right=B,xt.top=B,xt.bottom=-B,xt.near=Math.max(15,300-It),xt.far=300+It,xt.updateProjectionMatrix(),e.shadow.bias=-8e-5,e.shadow.normalBias=Math.max(.012,Q*.45),D.dynamicHalfSize=Number(B.toFixed(2)),D.dynamicTexelU=Number(Q.toFixed(4)),D.dynamicNear=Number(xt.near.toFixed(2)),D.dynamicFar=Number(xt.far.toFixed(2))}const F=new w;function k(G,{forestCtrl:q=null,skyDome:K=null,terrainMat:B=null}={}){var Q,O,rt;a.copy(G).normalize(),c(a),D.sunDir=a.toArray(),(O=(Q=K==null?void 0:K.material)==null?void 0:Q.uniforms)!=null&&O.uSunDir&&K.material.uniforms.uSunDir.value.copy(a),(rt=B==null?void 0:B.userData)!=null&&rt.sunDirUniform&&B.userData.sunDirUniform.value.copy(a),q&&(D.bakeCount===0||F.angleTo(l)>=.003)&&(y(q),F.copy(l))}function N(G){m.uStaticTreeShadowStrength.value=Jt.clamp(G,0,1)}function H(){return{...D,staticTreeShadowStrength:m.uStaticTreeShadowStrength.value}}return{attachToMaterial:L,attachToScene:R,bakeForestShadows:y,updateDynamicShadow:M,setSunDirection:k,setStaticShadowStrength:N,getStats:H}}const $v=2.39996323,Jv=`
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
  `}function tx({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?Qo:$i,s=!t&&e?4:0,o=new Se;i.getDrawingBufferSize(o);let r=Math.max(1,o.x),a=Math.max(1,o.y),l=null,c=null,u=null,d=null,f=null;function m(){if(c)return;l=new mc(r,a,Bs),l.format=ao,l.minFilter=li,l.magFilter=li,c=new ws(r,a,{type:n,minFilter:Oi,magFilter:Oi,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const I=new An;I.setAttribute("position",new Me(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),I.setAttribute("uv",new Me(new Float32Array([0,0,2,0,0,2]),2)),u=new Ma(-1,1,1,-1,0,1);const D=t?14:24;d=new Ci({vertexShader:Jv,fragmentShader:Qv(D),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new Se(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),f=new bh,f.add(new xe(I,d))}let _=0,x=12,p=!1,h=0;function E(I,D){const L=i.getPixelRatio();r=Math.max(1,Math.round(I*L)),a=Math.max(1,Math.round(D*L)),c&&c.setSize(r,a)}function C(I,D,{active:L=!1,focusDist:R=12,isDog:y=!1,dt:M=.016}={}){p=!!L;const F=p?1:0,k=_;if(_+=(F-_)*Math.min(1,M*4.2),!p&&_<.002&&(_=0),p&&(k<=.001?x=R:x+=(R-x)*Math.min(1,M*14)),_<=.001){h=0,i.render(I,D);return}m();const N=y?.64:.78,H=a/800*(t?4.8:6.2)*_;h=H,d.uniforms.uCameraNear.value=D.near,d.uniforms.uCameraFar.value=D.far,d.uniforms.uFocusDist.value=Math.max(.5,x),d.uniforms.uFocusRange.value=N,d.uniforms.uMaxBlurUv.value.set(H/r,H/a),d.uniforms.uStrength.value=_;const G=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(I,D),i.setRenderTarget(G),i.render(f,u)}finally{i.getRenderTarget()!==G&&i.setRenderTarget(G)}}function S(){return{active:p,strength:Number(_.toFixed(3)),focusDist:Number(x.toFixed(2)),maxBlurPx:Number(h.toFixed(2))}}return{setSize:E,render:C,getState:S}}const zi=6,Xo=21,fa=14.5,sa=Jt.degToRad(48.857),ex=23.39,nx=30,cl=Jt.degToRad(-12.7),ix=-14.2,Ql=new w(.38,.62,.68).normalize(),zh=new yt,Oh=new yt,Bh=new yt,kh=new yt,Vh=new yt,Gh=new yt,Hh=new yt,Wh=new yt,Xh=new yt,Yh=new yt,qh=new yt,Zh=new yt,jh=new yt,Kh=new yt,$h=new yt,Jh=new yt,Qh=new yt,td=new yt,ed=new yt,nd=new yt,id=new yt,sd=new yt,Ns=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.22,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#53688f",hemiInt:.62,fillCol:"#6179a8",fillInt:.2,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8644",sunInt:1.12,hemiSky:"#5e6ba8",hemiGnd:"#947e9e",hemiInt:.69,fillCol:"#9c8cb0",fillInt:.24,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffdcc9",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffae66",sunInt:1.75,hemiSky:"#95a8d4",hemiGnd:"#a8b2cc",hemiInt:.8,fillCol:"#b5c0de",fillInt:.28,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff3ea",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.72,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe2ba",sunInt:2.6,hemiSky:"#80b0e6",hemiGnd:"#adc4dc",hemiInt:.94,fillCol:"#b2d0ef",fillInt:.33,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.82,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff8ec",sunInt:3,hemiSky:"#7db2ea",hemiGnd:"#b8cfe5",hemiInt:1.02,fillCol:"#b4d1f0",fillInt:.36,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.84,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#ffefd6",sunInt:2.8,hemiSky:"#7caee5",hemiGnd:"#b0c7de",hemiInt:.96,fillCol:"#b0cce9",fillInt:.34,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffaf4",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.82,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb668",sunInt:2.15,hemiSky:"#7890c9",hemiGnd:"#b69eb2",hemiInt:.84,fillCol:"#c4b1cc",fillInt:.3,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffebd9",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.74,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff7e3d",sunInt:1.05,hemiSky:"#5966a3",hemiGnd:"#8f7999",hemiInt:.68,fillCol:"#9988ad",fillInt:.24,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffd8cc",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#4f658c",hemiInt:.62,fillCol:"#5d76a6",fillInt:.2,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.22,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],oa=new w,No=new w,be={hours:fa,formatted:"14:30",sunDir:new w,lightDir:new w,sunAltitudeDeg:23.9,sunColor:new yt,sunIntensity:2.8,hemiSkyColor:new yt,hemiGroundColor:new yt,hemiIntensity:.96,fillColor:new yt,fillIntensity:.34,zenithColor:new yt,horizonColor:new yt,sunGlowColor:new yt,fogColor:new yt,mistColor:new yt,snowColor:new yt,trailTint:new yt,mistOpacity:.34,staticShadowStrength:.82,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function od(i){const t=Jt.clamp(i,zi,Xo);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function rd(i,t=new w){const e=i*60+ix+4*(ex-nx),n=Jt.degToRad(e/4-180),s=Math.sin(sa)*Math.sin(cl)+Math.cos(sa)*Math.cos(cl)*Math.cos(n),o=Math.asin(Jt.clamp(s,-1,1)),r=Math.max(1e-5,Math.cos(o)),a=(Math.sin(cl)-Math.sin(o)*Math.sin(sa))/(r*Math.cos(sa));let l=Math.acos(Jt.clamp(a,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(r*Math.sin(l),Math.sin(o),-r*Math.cos(l)).normalize(),t}const ad=new yt("#5a6b44");function kn(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function tc(i,t=0){const e=Jt.clamp(i,zi,Xo);let n=0;for(let u=0;u<Ns.length-1;u++)e>=Ns[u].h&&(n=u);const s=Math.min(Ns.length-1,n+1),o=Ns[n],r=Ns[s],a=n===s?0:(e-o.h)/Math.max(1e-4,r.h-o.h),l=a*a*(3-2*a);rd(e,oa),be.hours=e,be.formatted=od(e),be.sunDir.copy(oa),be.sunAltitudeDeg=Jt.radToDeg(Math.asin(Jt.clamp(oa.y,-1,1)));const c=Jt.lerp(o.moonMix,r.moonMix,l);return No.copy(oa),No.y<.05&&(No.y=.05,No.normalize()),No.lerp(Ql,c).normalize(),be.lightDir.copy(No),kn(be.sunColor,zh,Oh,o.sunCol,r.sunCol,l),kn(be.hemiSkyColor,Bh,kh,o.hemiSky,r.hemiSky,l),kn(be.hemiGroundColor,Vh,Gh,o.hemiGnd,r.hemiGnd,l),t>0&&be.hemiGroundColor.lerp(ad,Math.min(1,t)*.65),kn(be.fillColor,Hh,Wh,o.fillCol,r.fillCol,l),kn(be.zenithColor,Xh,Yh,o.zenCol,r.zenCol,l),kn(be.horizonColor,qh,Zh,o.horCol,r.horCol,l),kn(be.sunGlowColor,jh,Kh,o.glowCol,r.glowCol,l),kn(be.fogColor,$h,Jh,o.fogCol,r.fogCol,l),kn(be.mistColor,Qh,td,o.mistCol,r.mistCol,l),kn(be.snowColor,ed,nd,o.snowCol,r.snowCol,l),kn(be.trailTint,id,sd,o.trailTint,r.trailTint,l),be.sunIntensity=Jt.lerp(o.sunInt,r.sunInt,l),be.hemiIntensity=Jt.lerp(o.hemiInt,r.hemiInt,l),be.fillIntensity=Jt.lerp(o.fillInt,r.fillInt,l),be.mistOpacity=Jt.lerp(o.mistOpacity,r.mistOpacity,l),be.staticShadowStrength=Jt.lerp(o.staticShadow,r.staticShadow,l),be.dynamicShadowRadius=Jt.lerp(o.dynRadius,r.dynRadius,l),be.starAlpha=Jt.lerp(o.starAlpha,r.starAlpha,l),be.windowEmissive=Jt.lerp(o.winEmissive,r.winEmissive,l),be.exposure=Jt.lerp(o.exposure,r.exposure,l),be}const ul=new w,zo=new w;function sx(i,t=0){const e=(i%1+1)%1;if(e<=.75)return tc(zi+e/.75*(Xo-zi),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=Ns[Ns.length-1],r=Ns[0];return rd(zi,ul),zo.copy(ul),zo.y<.05&&(zo.y=.05,zo.normalize()),zo.lerp(Ql,r.moonMix).normalize(),be.hours=zi,be.formatted=od(zi),be.sunDir.copy(ul),be.lightDir.copy(Ql).lerp(zo,s).normalize(),be.sunAltitudeDeg=Jt.radToDeg(Math.asin(Jt.clamp(be.sunDir.y,-1,1))),kn(be.sunColor,zh,Oh,o.sunCol,r.sunCol,s),kn(be.hemiSkyColor,Bh,kh,o.hemiSky,r.hemiSky,s),kn(be.hemiGroundColor,Vh,Gh,o.hemiGnd,r.hemiGnd,s),t>0&&be.hemiGroundColor.lerp(ad,Math.min(1,t)*.65),kn(be.fillColor,Hh,Wh,o.fillCol,r.fillCol,s),kn(be.zenithColor,Xh,Yh,o.zenCol,r.zenCol,s),kn(be.horizonColor,qh,Zh,o.horCol,r.horCol,s),kn(be.sunGlowColor,jh,Kh,o.glowCol,r.glowCol,s),kn(be.fogColor,$h,Jh,o.fogCol,r.fogCol,s),kn(be.mistColor,Qh,td,o.mistCol,r.mistCol,s),kn(be.snowColor,ed,nd,o.snowCol,r.snowCol,s),kn(be.trailTint,id,sd,o.trailTint,r.trailTint,s),be.sunIntensity=Jt.lerp(o.sunInt,r.sunInt,s),be.hemiIntensity=Jt.lerp(o.hemiInt,r.hemiInt,s),be.fillIntensity=Jt.lerp(o.fillInt,r.fillInt,s),be.mistOpacity=Jt.lerp(o.mistOpacity,r.mistOpacity,s),be.staticShadowStrength=Jt.lerp(o.staticShadow,r.staticShadow,s),be.dynamicShadowRadius=Jt.lerp(o.dynRadius,r.dynRadius,s),be.starAlpha=Jt.lerp(o.starAlpha,r.starAlpha,s),be.windowEmissive=Jt.lerp(o.winEmissive,r.winEmissive,s),be.exposure=Jt.lerp(o.exposure,r.exposure,s),be}async function dr(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function ox(){const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=document.getElementById("app"),n=new Z_({antialias:!t,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=eh,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=t?nc:$u,e.appendChild(n.domElement);const s=tx({renderer:n,isMobile:t}),o=new bh;o.fog=new pc("#d2e2f2",68e-5);const r=new Fi(42,window.innerWidth/window.innerHeight,.5,4e3);let a=fa;const l=tc(a),c=l.lightDir.clone(),u=cv(l.sunDir);o.add(u);const d=new _u("#ffefd6",l.sunIntensity);d.position.copy(c).multiplyScalar(300),d.castShadow=!0;const f=t?2048:4096;d.shadow.mapSize.set(f,f),d.shadow.camera.near=25,d.shadow.camera.far=560,d.shadow.camera.left=-215,d.shadow.camera.right=215,d.shadow.camera.top=215,d.shadow.camera.bottom=-215,d.shadow.bias=-8e-5,d.shadow.normalBias=.03,d.shadow.radius=l.dynamicShadowRadius,o.add(d),o.add(d.target);const m=new op("#7caee5","#b0c7de",l.hemiIntensity);o.add(m);const _=new _u("#b0cce9",l.fillIntensity);_.position.set(220,120,-210),o.add(_);const x=Kv({renderer:n,scene:o,sun:d,sunDir:c,isMobile:t}),p=new sp,h=V=>`./assets/${V}`,[E,C,S,I,D,L,R,y,M,F,k,N,H,G,q]=await Promise.all([fetch(h("sim_meta.json")).then(V=>V.json()),dr(h("terrain_hi_u16.bin"),Uint16Array),dr(h("horizon_lo.bin"),Float32Array),dr(h("horizon_lo_idx.bin"),Uint32Array),fetch(h("trees_chunks.json")).then(V=>V.json()),dr(h("trees_chunks_u16.bin"),Uint16Array),fetch(h("lifts_sim.json")).then(V=>V.json()),fetch(h("ski_graph.json")).then(V=>V.json()),fetch(h("landmarks.json")).then(V=>V.json()),p.loadAsync(h("terrain_normal_3m.png")),p.loadAsync(h("terrain_surface_3m.png")),p.loadAsync(h("terrain_road_3m.png")),p.loadAsync(h("terrain_summer_3m.jpg")),dr(h("valley_hi_u16.bin"),Uint16Array).catch(()=>null),p.loadAsync(h("valley_normal_1m.png")).catch(()=>null)]),{width_u:K,height_u:B,rows:Q,cols:O,z_min_u:rt,z_max_u:wt}=E.terrain,Yt=new Float32Array(Q*O),Z=wt-rt;for(let V=0;V<Yt.length;V++)Yt[V]=rt+C[V]/65535*Z;const at=new w(E.summit_top_3[0],0,E.summit_top_3[2]),It=Jt.degToRad(26),xt=Jt.degToRad(60),ht=Jt.degToRad(40),Ct=Jt.degToRad(60),Dt=at.clone(),Rt=at.clone().add(new w(120,194,-144));r.position.copy(Rt);const $=new K_(r,n.domElement);$.target.copy(Dt),$.enableDamping=!0,$.dampingFactor=.06,$.enablePan=!1,$.screenSpacePanning=!1,$.zoomToCursor=!1,$.minDistance=85,$.maxDistance=460,$.minPolarAngle=It,$.maxPolarAngle=xt,$.update();const Ft=new Ii(0,0,0,"YXZ");function T(V,ut){const kt=V.x-at.x,ot=V.y-at.y,At=V.z-at.z,ie=Math.max(1e-4,Math.hypot(kt,ot,At)),Ge=Math.acos(Jt.clamp(ot/ie,-1,1)),Je=Jt.clamp((Ge-It)/(xt-It),0,1),Un=Jt.lerp(ht,Ct,Je),Dn=Math.atan2(kt,At),wn=-(Math.PI*.5-Un);return Ft.set(wn,Dn,0,"YXZ"),ut.setFromEuler(Ft)}T(r.position,r.quaternion);const Ut=t?2:1,mt=Math.floor((Q-1)/Ut)+1,pt=Math.floor((O-1)/Ut)+1,J=E.valley||null,Vt=!!(J&&G&&q);let St=null,A=0,v=0,z=0,et=0,nt=6,lt=0,vt=0,bt=null;const Nt=(V,ut)=>!St||V<0||V>=mt-1||ut<0||ut>=pt-1?!1:St[V*(pt-1)+ut]===1,ee=(V,ut)=>{const kt=Math.min(Q-1,V*Ut),ot=Math.min(O-1,ut*Ut);return Yt[kt*O+ot]},gt=(V,ut)=>{const kt=Math.max(0,Math.min(1,V/K+.5))*(pt-1),ot=Math.max(0,Math.min(1,ut/B+.5))*(mt-1),At=Math.min(pt-2,Math.floor(kt)),ie=Math.min(mt-2,Math.floor(ot));if(bt&&Nt(ie,At)){const ti=Math.max(0,Math.min(vt-1.0001,(kt-z)*nt)),gi=Math.max(0,Math.min(lt-1.0001,(ot-A)*nt)),Hn=Math.min(vt-2,Math.floor(ti)),qn=Math.min(lt-2,Math.floor(gi)),Zn=ti-Hn,_i=gi-qn,es=bt[qn*vt+Hn],tn=bt[(qn+1)*vt+Hn],Ln=bt[(qn+1)*vt+Hn+1],jn=bt[qn*vt+Hn+1];return Zn+_i<=1?es+Zn*(jn-es)+_i*(tn-es):Ln+(1-Zn)*(tn-Ln)+(1-_i)*(jn-Ln)}const Ge=kt-At,Je=ot-ie,Un=Math.min(O-1,At*Ut),Dn=Math.min(O-1,(At+1)*Ut),wn=Math.min(Q-1,ie*Ut),Fe=Math.min(Q-1,(ie+1)*Ut),qe=Yt[wn*O+Un],Qn=Yt[Fe*O+Un],Fn=Yt[Fe*O+Dn],Bn=Yt[wn*O+Dn];return Ge+Je<=1?qe+Ge*(Bn-qe)+Je*(Qn-qe):Fn+(1-Ge)*(Qn-Fn)+(1-Je)*(Bn-Fn)},Y=(V,ut,kt)=>{const ot=t?.9:.6,At=gt(V-ot,ut),ie=gt(V+ot,ut),Ge=gt(V,ut-ot),Je=gt(V,ut+ot);return kt.set(At-ie,2*ot,Ge-Je).normalize()},ft=new tr(K,B,pt-1,mt-1);ft.rotateX(-Math.PI/2);const Gt=ft.attributes.position.array;for(let V=0;V<mt;V++){const ut=Math.min(Q-1,V*Ut);for(let kt=0;kt<pt;kt++){const ot=Math.min(O-1,kt*Ut);Gt[(V*pt+kt)*3+1]=Yt[ut*O+ot]}}ft.computeVertexNormals();const Et=qu(F,k,N,H,c),Zt=new xe(ft,Et);Zt.receiveShadow=!0,Zt.renderOrder=-2,o.add(Zt);let zt=null;if(Vt){const V=J.rows,ut=J.cols,kt=new Float32Array(V*ut),ot=J.z_max_y-J.z_min_y;for(let Fe=0;Fe<kt.length;Fe++)kt[Fe]=J.z_min_y+G[Fe]/65535*ot;const At=atob(J.cell_mask_b64);J.r1-J.r0;const ie=J.c1-J.c0,Ge=new Uint8Array(At.length);for(let Fe=0;Fe<At.length;Fe++)Ge[Fe]=At.charCodeAt(Fe);const Je=J.x_max_u-J.x_min_u,Un=J.z_max_u-J.z_min_u,Dn=(Fe,qe)=>{const Qn=Math.max(0,Math.min(1,(Fe-J.x_min_u)/Je))*(ut-1),Fn=Math.max(0,Math.min(1,(qe-J.z_min_u)/Un))*(V-1),Bn=Math.min(ut-2,Math.floor(Qn)),ti=Math.min(V-2,Math.floor(Fn)),gi=Qn-Bn,Hn=Fn-ti,qn=kt[ti*ut+Bn],Zn=kt[(ti+1)*ut+Bn],_i=kt[(ti+1)*ut+Bn+1],es=kt[ti*ut+Bn+1];return gi+Hn<=1?qn+gi*(es-qn)+Hn*(Zn-qn):_i+(1-gi)*(Zn-_i)+(1-Hn)*(es-_i)};St=new Uint8Array((mt-1)*(pt-1)),A=mt,v=0,z=pt,et=0;let wn=0;for(let Fe=0;Fe<mt-1;Fe++)for(let qe=0;qe<pt-1;qe++){let Qn=!1;if(Ut===1)Fe>=J.r0&&Fe<J.r1&&qe>=J.c0&&qe<J.c1&&(Qn=Ge[(Fe-J.r0)*ie+(qe-J.c0)]===1);else{const Fn=(qe/(pt-1)-.5)*K,Bn=((qe+1)/(pt-1)-.5)*K,ti=(Fe/(mt-1)-.5)*B,gi=((Fe+1)/(mt-1)-.5)*B;if(Fn>=J.x_min_u&&Bn<=J.x_max_u&&ti>=J.z_min_u&&gi<=J.z_max_u){const Hn=.5*(Fn+Bn),qn=.5*(ti+gi),Zn=Math.floor((Hn/K+.5)*(O-1)),_i=Math.floor((qn/B+.5)*(Q-1));_i>=J.r0&&_i<J.r1&&Zn>=J.c0&&Zn<J.c1&&(Qn=Ge[(_i-J.r0)*ie+(Zn-J.c0)]===1)}}Qn&&(St[Fe*(pt-1)+qe]=1,wn++,Fe<A&&(A=Fe),Fe+1>v&&(v=Fe+1),qe<z&&(z=qe),qe+1>et&&(et=qe+1))}if(wn>0){const Fe=new Uint32Array(((mt-1)*(pt-1)-wn)*6);let qe=0;for(let tn=0;tn<mt-1;tn++)for(let Ln=0;Ln<pt-1;Ln++){if(St[tn*(pt-1)+Ln]===1)continue;const jn=tn*pt+Ln,ns=(tn+1)*pt+Ln,wi=(tn+1)*pt+(Ln+1),Pn=tn*pt+(Ln+1);Fe[qe++]=jn,Fe[qe++]=ns,Fe[qe++]=Pn,Fe[qe++]=ns,Fe[qe++]=wi,Fe[qe++]=Pn}ft.setIndex(new Me(Fe,1)),lt=(v-A)*nt+1,vt=(et-z)*nt+1,bt=new Float32Array(lt*vt);const Qn=new Uint8Array(lt*vt);for(let tn=A;tn<v;tn++)for(let Ln=z;Ln<et;Ln++){if(!Nt(tn,Ln))continue;const jn=(tn-A)*nt,ns=(Ln-z)*nt;for(let wi=0;wi<=nt;wi++){const Pn=(jn+wi)*vt+ns;for(let bi=0;bi<=nt;bi++)Qn[Pn+bi]=1}}const Fn=new Int32Array(lt*vt).fill(-1);let Bn=0;for(let tn=0;tn<Qn.length;tn++)Qn[tn]&&(Fn[tn]=Bn++);const ti=new Float32Array(Bn*3),gi=new Float32Array(Bn*2);for(let tn=0;tn<lt;tn++){const jn=((A+tn/nt)/(mt-1)-.5)*B,ns=1-(jn-J.z_min_u)/Un,wi=tn%nt===0,Pn=A+Math.floor(tn/nt),bi=tn%nt/nt;for(let hi=0;hi<vt;hi++){const us=tn*vt+hi,Gi=Fn[us];if(Gi<0)continue;const is=((z+hi/nt)/(pt-1)-.5)*K,Ys=(is-J.x_min_u)/Je,Es=hi%nt===0,vi=z+Math.floor(hi/nt),Sr=hi%nt/nt;let ss;wi&&Es?ss=Nt(Pn-1,vi-1)&&Nt(Pn-1,vi)&&Nt(Pn,vi-1)&&Nt(Pn,vi)?Dn(is,jn):ee(Pn,vi):wi&&Nt(Pn-1,vi)!==Nt(Pn,vi)?ss=ee(Pn,vi)*(1-Sr)+ee(Pn,vi+1)*Sr:Es&&Nt(Pn,vi-1)!==Nt(Pn,vi)?ss=ee(Pn,vi)*(1-bi)+ee(Pn+1,vi)*bi:ss=Dn(is,jn),bt[us]=ss,ti[Gi*3+0]=is,ti[Gi*3+1]=ss,ti[Gi*3+2]=jn,gi[Gi*2+0]=Ys,gi[Gi*2+1]=ns}}const Hn=new Uint32Array(wn*nt*nt*6);let qn=0;for(let tn=A;tn<v;tn++)for(let Ln=z;Ln<et;Ln++){if(!Nt(tn,Ln))continue;const jn=(tn-A)*nt,ns=(Ln-z)*nt;for(let wi=0;wi<nt;wi++){const Pn=jn+wi,bi=Pn+1;for(let hi=0;hi<nt;hi++){const us=ns+hi,Gi=us+1,co=Fn[Pn*vt+us],is=Fn[bi*vt+us],Ys=Fn[bi*vt+Gi],Es=Fn[Pn*vt+Gi];Hn[qn++]=co,Hn[qn++]=is,Hn[qn++]=Es,Hn[qn++]=is,Hn[qn++]=Ys,Hn[qn++]=Es}}}const Zn=new An;Zn.setAttribute("position",new Me(ti,3)),Zn.setAttribute("uv",new Me(gi,2)),Zn.setIndex(new Me(Hn,1)),Zn.computeVertexNormals(),Zn.computeBoundingBox(),Zn.computeBoundingSphere();const _i=new In(Je/K,Un/B,J.x_min_u/K+.5,.5-J.z_max_u/B),es=qu(q,k,N,H,c,{sharedUniforms:Et.userData,surfUvTransform:_i});zt=new xe(Zn,es),zt.name="RiverValleyLOD3",zt.receiveShadow=!0,zt.renderOrder=-2,o.add(zt)}}const Ht=E.horizon.n_verts,U=new Float32Array(Ht*3),ct=new Float32Array(Ht*3),it=new Float32Array(Ht*3),_t=new yt("#eef4fb"),qt=new yt("#395047"),jt=new yt("#4f7039"),ye=new yt("#28402d"),De=new yt;for(let V=0;V<Ht;V++){const ut=V*4;U[V*3+0]=S[ut+0],U[V*3+1]=S[ut+1],U[V*3+2]=S[ut+2];const kt=S[ut+3],ot=Math.min(1,Math.max(0,(S[ut+1]-10)/48));De.copy(_t).lerp(qt,kt*(.78-.28*ot)),ct[V*3+0]=De.r,ct[V*3+1]=De.g,ct[V*3+2]=De.b,De.copy(jt).lerp(ye,Math.min(1,kt*1.15)),it[V*3+0]=De.r,it[V*3+1]=De.g,it[V*3+2]=De.b}const Ye=new An;Ye.setAttribute("position",new Me(U,3)),Ye.setAttribute("color",new Me(ct,3)),Ye.setAttribute("aSummerColor",new Me(it,3)),Ye.setIndex(new Me(I,1)),Ye.computeVertexNormals();const Oe=uv(),Tn=new xe(Ye,Oe);Tn.receiveShadow=!0,o.add(Tn);const ln=Wv({chunksMeta:D,treesU16:L,isMobile:t});o.add(ln.group);const ki=fv(),Jn=mv(R,ki,gt);o.add(Jn.group);const Be=Uv(M,ki,gt,Et.userData.snowMixUniform);o.add(Be.group);const Te=yv(t,gt);o.add(Te.mesh);const Qe=Ev(t);o.add(Qe.points);const je=vv(Jn,y,gt,Y,Te,t,Qe);o.add(je.group);const de=Ov({skiGraph:y,liftsData:R,landmarksData:M,treeObstacles:ln.treeObstacles,sampleTerrainY:gt,sampleTerrainNormal:Y,sprayController:Qe});o.add(de.group);const Nn=xv(K,B,t);o.add(Nn.group),x.attachToScene(o,{skipObjects:[u,Tn,Te.mesh,Qe.points,Nn.group],spruceMat:ln.treeMat});const Vn=document.getElementById("mode-slider"),Re=document.getElementById("mode-thumb"),un=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),hn=document.getElementById("dof-toggle-btn"),nn=document.getElementById("menu-wrap"),Ke=document.getElementById("menu-toggle-btn"),Xe=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),Mn=document.querySelector('#menu-dropdown [data-action="switch-season"]'),pn=document.getElementById("season-menu-label"),b=document.getElementById("time-slider-wrap"),W=document.getElementById("time-knob"),j=document.getElementById("time-label"),tt=document.getElementById("follow-pill"),X=document.getElementById("follow-status"),Ot=new w,Kt=new yt;let $t=0,Qt="winter",te="winter",me=!1,se=0;const Le=2.2,Ae=9;let ze=0,we=fa,re=null;function _e(){return re||(re=Gv({summerImg:H.image,surfaceImg:k.image,roadImg:N.image,landmarksData:M,widthU:K,heightU:B,sampleTerrainY:gt,sampleTerrainNormal:Y,isMobile:t}),x.attachToMaterial(re.shrubMat,{normalBias:.02,depthBias:-15e-5}),o.add(re.group),re)}function sn(V){const ut=Jt.clamp(V,0,1),kt=1-ut;Et.userData.snowMixUniform.value=kt,ln.treeMat.userData.treeSnowUniform.value=kt,ln.treeMat.userData.treeScaleUniform.value=1+.1*ut,Oe.userData.summerTUniform.value=ut;const ot=Jt.smoothstep(ut,0,.55);Nn.setSnowOpacity(1-ot);const At=kt>.35;if(Be.setSnowVisible(At),Jn.setSnowVisible(At),re||ut>.74){const ie=_e(),Ge=Jt.smoothstep(ut,.74,1);ie.setGrowth(Ge)}}function Pe(V,{immediateBake:ut=!1,skipForestBake:kt=!1,todOverride:ot=null}={}){a=Jt.clamp(V,zi,Xo);const At=ot||tc(a,ze);d.color.copy(At.sunColor),d.intensity=At.sunIntensity,d.shadow.radius=At.dynamicShadowRadius,m.color.copy(At.hemiSkyColor),m.groundColor.copy(At.hemiGroundColor),m.intensity=At.hemiIntensity,_.color.copy(At.fillColor),_.intensity=At.fillIntensity,n.toneMappingExposure=At.exposure,o.fog.color.copy(At.fogColor),document.body.style.background=`#${At.fogColor.getHexString()}`;const ie=u.material.uniforms;ie.uZenith.value.copy(At.zenithColor),ie.uHorizon.value.copy(At.horizonColor),ie.uSunGlow.value.copy(At.sunGlowColor),ie.uStarAlpha.value=At.starAlpha,ie.uSunDir.value.copy(At.sunDir);const Ge=Jt.clamp((At.sunIntensity*.24+At.hemiIntensity*.55)/1.28,.36,1);Kt.copy(At.snowColor).multiplyScalar(Ge),Nn.setTimeColors(At.mistColor,At.snowColor,At.mistOpacity),Te.setTimeColors(At.fogColor,At.trailTint),Qe.setTimeColors(At.fogColor,Kt),Be.setTimeColors(At.fogColor,Kt),Be.setNightGlow(At.windowEmissive),x.setStaticShadowStrength(At.staticShadowStrength);const Je=(a-zi)/(Xo-zi);W&&(W.style.left=`${Je*100}%`),j&&(j.textContent=At.formatted),b&&(b.setAttribute("aria-valuenow",a.toFixed(2)),b.setAttribute("aria-valuetext",At.formatted)),x.setSunDirection(At.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Et}),!kt&&(ut?($t&&(cancelAnimationFrame($t),$t=0),x.setSunDirection(At.lightDir,{forestCtrl:ln,skyDome:null,terrainMat:Et})):(Ot.copy(At.lightDir),$t||($t=requestAnimationFrame(()=>{$t=0,x.setSunDirection(Ot,{forestCtrl:ln,skyDome:null,terrainMat:Et})}))))}if(Pe(fa,{immediateBake:!0}),b){let V=!1;const ut=ot=>{const At=b.getBoundingClientRect();if(At.width<=1)return;const ie=Jt.clamp((ot-At.left)/At.width,0,1);Pe(zi+ie*(Xo-zi))};b.addEventListener("pointerdown",ot=>{ot.stopPropagation(),ot.preventDefault(),V=!0,b.setPointerCapture(ot.pointerId),b.classList.add("is-dragging"),ut(ot.clientX)}),b.addEventListener("pointermove",ot=>{V&&(ot.stopPropagation(),ut(ot.clientX))});const kt=ot=>{V&&(ot.stopPropagation(),V=!1,b.classList.remove("is-dragging"),b.hasPointerCapture(ot.pointerId)&&b.releasePointerCapture(ot.pointerId))};b.addEventListener("pointerup",kt),b.addEventListener("pointercancel",kt),b.addEventListener("keydown",ot=>{const At=ot.shiftKey?1:.25;ot.key==="ArrowLeft"||ot.key==="ArrowDown"?(ot.preventDefault(),Pe(a-At,{immediateBake:!0})):(ot.key==="ArrowRight"||ot.key==="ArrowUp")&&(ot.preventDefault(),Pe(a+At,{immediateBake:!0}))})}let vn=!1,on=null;const Ne=document.getElementById("focus-ping"),oi=new w,en=new w;function zn(V,ut){Ne&&(Ne.style.left=`${V}px`,Ne.style.top=`${ut}px`,Ne.classList.remove("is-pinging"),Ne.offsetWidth,Ne.classList.add("is-pinging"))}function On(V){vn=!!V,vn||(on=null),hn&&(hn.classList.toggle("is-active",vn),hn.setAttribute("aria-pressed",vn?"true":"false"))}hn&&(hn.addEventListener("pointerdown",V=>V.stopPropagation()),hn.addEventListener("pointerup",V=>V.stopPropagation()),hn.addEventListener("click",V=>{V.stopPropagation(),On(!vn)}));let Sn="mount",ke=null,Cn=!1,rn=null;const mi=new w,Vi=Rt.clone(),Vs=Dt.clone();let Gn="none",bs=0,Gs=.7;const Hs=new w,Ws=new w,ts=new w,Yn=new w,Xs=new $n,P=new $n;let st=0;function Tt(V){tt&&(tt.style.display=V?"inline-flex":"none")}let Mt=!1;function Bt(V){Mt=!!V,nn&&nn.classList.toggle("is-open",Mt),Ke&&(Ke.classList.toggle("is-active",Mt),Ke.setAttribute("aria-expanded",Mt?"true":"false"))}function ue(){Xe&&Xe.classList.toggle("is-active",Cn)}function he(V,ut=!0){ue(),Sn=V;let kt=null;for(const ot of un){const At=ot.dataset.mode===V;ot.classList.toggle("is-active",At),ot.setAttribute("aria-pressed",At?"true":"false"),At&&(kt=ot)}Re&&kt&&(ut||(Re.style.transition="none"),Re.style.width=`${kt.offsetWidth}px`,Re.style.transform=`translateX(${kt.offsetLeft}px)`,ut||(Re.offsetWidth,Re.style.transition=""))}requestAnimationFrame(()=>he(Sn,!1)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>he(Sn,!1));function fe(V){const ut=je.getActivePeople();if(ut.length===0)return-1;const kt=[],ot=[];for(let ie=0;ie<ut.length;ie++)ut[ie].id!==V&&(ot.push(ut[ie].id),(ut[ie].state==="SKIING"||ut[ie].state==="RIDING")&&kt.push(ut[ie].id));const At=kt.length>0?kt:ot;return At.length===0?ut[0].id:At[Math.floor(Math.random()*At.length)]}function ge(V){const ut=je.getActivePeople()[V];if(!ut)return;ke===null&&!Cn&&rn===null&&Gn!=="to_mount"&&(Vi.copy(r.position),Vs.copy(at)),rn=null,Cn=!1,on=null,ke=V,mi.copy(ut.pos),$.enablePan=!1,$.zoomToCursor=!1,$.minDistance=2.6,$.maxDistance=48,$.minPolarAngle=Jt.degToRad(15),$.maxPolarAngle=Jt.degToRad(82),Gn="to_follow",bs=0,Gs=.72,Hs.copy(r.position),Ws.copy($.target),Xs.copy(r.quaternion),Yn.set(ut.pos.x,ut.pos.y+.25,ut.pos.z);const kt=-Math.sin(ut.yaw),ot=-Math.cos(ut.yaw),At=9.5,ie=Jt.degToRad(62),Ge=At*Math.sin(ie),Je=At*Math.cos(ie);ts.set(Yn.x+(kt*.85-ot*.52)*Ge,Math.max(gt(Yn.x,Yn.z)+2.5,Yn.y+Je),Yn.z+(ot*.85+kt*.52)*Ge),X&&(X.textContent=`Following #${V+1} - ${je.getSkierStatus(V)}`),Tt(!0),he("follow")}function Ie(){if(Qt==="summer")return;ke===null&&!Cn&&rn===null&&Gn!=="to_mount"&&(Vi.copy(r.position),Vs.copy(at)),rn=null,ke=null,on=null,Cn=!0,mi.copy(de.pos),$.enablePan=!1,$.zoomToCursor=!1,$.minDistance=1.6,$.maxDistance=42,$.minPolarAngle=Jt.degToRad(15),$.maxPolarAngle=Jt.degToRad(82),Gn="to_follow_dog",bs=0,Gs=.72,Hs.copy(r.position),Ws.copy($.target),Xs.copy(r.quaternion),Yn.set(de.pos.x,de.pos.y+.16,de.pos.z);const V=-Math.sin(de.yaw),ut=-Math.cos(de.yaw),kt=6.2,ot=Jt.degToRad(62),At=kt*Math.sin(ot),ie=kt*Math.cos(ot);ts.set(Yn.x+(V*.85-ut*.52)*At,Math.max(gt(Yn.x,Yn.z)+1.8,Yn.y+ie),Yn.z+(ut*.85+V*.52)*At),X&&(X.textContent=`Following Dog - ${de.getStatusText()}`),Tt(!0),he("follow")}function Pt(V,ut,kt,ot,At,ie,Ge,Je){ke===null&&!Cn&&rn===null&&Gn!=="to_mount"&&(Vi.copy(r.position),Vs.copy(at)),ke=null,Cn=!1,on=null,rn=new w(kt,ot,At),$.enablePan=!1,$.zoomToCursor=!1,$.minDistance=4.5,$.maxDistance=120,$.minPolarAngle=Jt.degToRad(18),$.maxPolarAngle=Jt.degToRad(82),Gn="to_inspect",bs=0,Gs=.72,Hs.copy(r.position),Ws.copy($.target),Yn.copy(rn),ts.set(kt+ie,Math.max(gt(kt+ie,At+Je)+2,ot+Ge),At+Je),Tt(!1),he(V)}function ae(){Tt(!1),he("mount"),!(ke===null&&!Cn&&rn===null&&Gn==="none")&&(ke=null,Cn=!1,rn=null,on=null,$.enablePan=!1,$.zoomToCursor=!1,$.minDistance=85,$.maxDistance=460,$.minPolarAngle=It,$.maxPolarAngle=xt,Gn="to_mount",bs=0,Gs=.65,Hs.copy(r.position),Ws.copy($.target),Xs.copy(r.quaternion),ts.copy(Vi),Yn.copy(at),T(Vi,P))}function Lt(V){var ut,kt;if(Bt(!1),V==="mount")ae();else if(V==="top"){const ot=gt(-82,56);Pt("top","Summit Huts & 50m Radio Tower",-82,ot+1.2,56,14,10,-14)}else if(V==="seat"){const ot=((ut=M.mid_station)==null?void 0:ut.platform_pos)||((kt=M.bridge)==null?void 0:kt.p1)||[51,13.1,96.3],At=gt(ot[0]+1.5,ot[2]+1);Pt("seat","Chairlift Spring, Bridge & 12-та станція",ot[0]+1,At+.5,ot[2]+1,9,7,-10)}else if(V==="center"){const ot=gt(30.5,35.5);Pt("center","Center Бугель Base Huts",30.5,ot+.5,35.5,11,7.5,-11)}else if(V==="north"){const ot=gt(-24.5,-47.5);Pt("north","North Бугель Base Huts",-24.5,ot+.5,-47.5,10,7,-11)}else if(V==="west"){const ot=gt(-122,-49.5);Pt("west","West Бугель Base Huts",-122,ot+.5,-49.5,11,8,-12)}else if(V==="follow"){const ot=fe(ke);ot>=0&&ge(ot)}}Vn&&(Vn.addEventListener("pointerdown",V=>V.stopPropagation()),Vn.addEventListener("pointerup",V=>V.stopPropagation()));for(const V of un)V.addEventListener("click",ut=>{ut.stopPropagation(),Lt(V.dataset.mode)});nn&&(nn.addEventListener("pointerdown",V=>V.stopPropagation()),nn.addEventListener("pointerup",V=>V.stopPropagation())),Ke&&Ke.addEventListener("click",V=>{V.stopPropagation(),Bt(!Mt)});function g(){me||(te=Qt==="winter"?"summer":"winter",we=a,me=!0,se=0,te==="summer"?(_e(),Qt="summer",Jn.setSeason("summer"),je.setSeason("summer"),Be.setSeason("summer"),de.group.visible=!1,Te.mesh.visible=!1,Xe&&(Xe.style.display="none"),(Cn||ke!==null)&&ae()):ke!==null&&ae(),pn&&(pn.textContent=te==="summer"?"Switch to Winter":"Switch to Summer"))}Xe&&Xe.addEventListener("click",V=>{V.stopPropagation(),Bt(!1),Ie()}),Mn&&Mn.addEventListener("click",V=>{V.stopPropagation(),Bt(!1),g()}),window.addEventListener("pointerdown",V=>{Mt&&nn&&!nn.contains(V.target)&&Bt(!1)}),window.addEventListener("keydown",V=>{if(V.key==="Escape"&&Mt){Bt(!1);return}V.key==="Escape"||V.key==="1"?Lt("mount"):V.key==="2"?Lt("top"):V.key==="3"?Lt("seat"):V.key==="4"?Lt("center"):V.key==="5"?Lt("north"):V.key==="6"?Lt("west"):V.key==="7"&&Lt("follow")}),$.addEventListener("start",()=>{Gn!=="none"&&(Gn="none")});const oe=new up,le=new Se,Wt=new w,dn=je.pickableMeshes,fn=de.pickableMeshes;function dt(V,ut,kt=28){const ot=n.domElement.getBoundingClientRect(),At=V-ot.left,ie=ut-ot.top;if(le.set(At/ot.width*2-1,-(ie/ot.height)*2+1),oe.setFromCamera(le,r),Qt==="winter"&&!me&&oe.intersectObjects(fn,!1).length>0)return{type:"dog"};const Ge=oe.intersectObjects(dn,!1);if(Ge.length>0&&Ge[0].instanceId!==void 0){const wn=je.resolveSkierId(Ge[0].object,Ge[0].instanceId);if(wn>=0)return{type:"skier",id:wn}}let Je=null,Un=1/0;if(Qt==="winter"&&!me&&(Wt.set(de.pos.x,de.pos.y+.14,de.pos.z).project(r),Wt.z>=-1&&Wt.z<=1)){const wn=(Wt.x*.5+.5)*ot.width,Fe=(-Wt.y*.5+.5)*ot.height,qe=Math.hypot(wn-At,Fe-ie);qe<=kt&&(Un=qe+Wt.z*2,Je={type:"dog"})}const Dn=je.getActivePeople();for(let wn=0;wn<Dn.length;wn++){const Fe=Dn[wn].pos;if(Wt.set(Fe.x,Fe.y+.22,Fe.z).project(r),Wt.z<-1||Wt.z>1)continue;const qe=(Wt.x*.5+.5)*ot.width,Qn=(-Wt.y*.5+.5)*ot.height,Fn=Math.hypot(qe-At,Qn-ie);if(Fn<=kt){const Bn=Fn+Wt.z*2;Bn<Un&&(Un=Bn,Je={type:"skier",id:wn})}}return Je}function ve(V,ut){const kt=n.domElement.getBoundingClientRect(),ot=V-kt.left,At=ut-kt.top;le.set(ot/kt.width*2-1,-(At/kt.height)*2+1),oe.setFromCamera(le,r);const ie=[Zt,Be.group,Jn.group];zt&&ie.push(zt);for(let Dn=0;Dn<ln.chunks.length;Dn++){const wn=ln.chunks[Dn];wn.mesh.visible&&oe.ray.intersectsBox(wn.bounds)&&ie.push(wn.mesh)}const Je=oe.intersectObjects(ie,!0).find(Dn=>!Dn.object.isPoints);if(Je)return Je.point.clone();const Un=oe.intersectObject(Tn,!1);return Un.length>0?Un[0].point.clone():null}let Xt=0,ce=0,pe=!1;n.domElement.addEventListener("pointerdown",V=>{Xt=V.clientX,ce=V.clientY,pe=!0}),n.domElement.addEventListener("pointermove",V=>{if(t||pe)return;const ut=dt(V.clientX,V.clientY,20);n.domElement.style.cursor=ut?"pointer":"grab"}),n.domElement.addEventListener("pointerup",V=>{if(pe=!1,Math.hypot(V.clientX-Xt,V.clientY-ce)>6||V.button===2)return;const kt=dt(V.clientX,V.clientY,28);if((kt==null?void 0:kt.type)==="dog")Ie();else if((kt==null?void 0:kt.type)==="skier")ge(kt.id);else if(vn&&ke===null&&!Cn){const ot=ve(V.clientX,V.clientY);ot&&(on=ot,zn(V.clientX,V.clientY))}}),window.addEventListener("resize",()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),s.setSize(window.innerWidth,window.innerHeight),he(Sn,!1)});function mn(V,ut,kt,ot,At,ie){Gn="none",ke=null,Cn=!1,on=null,Tt(!1),$.target.set(V,ut,kt);const Ge=new $l(ot,Jt.degToRad(At),Jt.degToRad(ie)),Je=new w().setFromSpherical(Ge);r.position.copy($.target).add(Je),$.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:r,controls:$,nTrees:ln.totalTrees,forestInfo:{totalTrees:ln.totalTrees,baseTrees:ln.baseTrees,extraTrees:ln.extraTrees,chunkCount:ln.chunks.length},nRoutes:y.routes.length,nLifts:R.length,setLiftActive:Jn.setLiftActive,switchSeason:g,getSeason:()=>Qt,getShrubCount:()=>(re==null?void 0:re.totalShrubs)??0,nSkiers:je.skiers.length,landmarks:M,enterFollowMode:ge,enterFollowDogMode:Ie,getCullingStats:()=>$e.getStats(),getShadowStats:()=>x.getStats(),getMacroDofState:()=>s.getState(),setDofEnabled:On,isDofEnabled:()=>vn,getCustomFocusPoint:()=>on?on.toArray():null,setTimeOfDay:V=>Pe(V,{immediateBake:!0}),getTimeOfDay:()=>a,setSunDirection:(V,ut,kt)=>x.setSunDirection(new w(V,ut,kt),{forestCtrl:ln,skyDome:u,terrainMat:Et}),getDogState:()=>de.getStateSummary(),getDogScreenPos:()=>{const V=new w(de.pos.x,de.pos.y+.14,de.pos.z).project(r),ut=n.domElement.getBoundingClientRect();return{x:ut.left+(V.x*.5+.5)*ut.width,y:ut.top+(-V.y*.5+.5)*ut.height,ndcZ:V.z}},enterInspectLandmark:Pt,returnToMountView:ae,selectViewMode:Lt,getActiveMode:()=>Sn,focusPoint:mn,getSkierSummary:V=>{const ut=je.getActivePeople()[V];return ut?{id:ut.id,isAero:ut.isAero,state:ut.state,yaw:ut.yaw,skiPitch:ut.skiPitch}:null},findSkierByFilter:V=>{var ut;return((ut=je.getActivePeople().find(V))==null?void 0:ut.id)??-1},getMountAngles:()=>{const V=r.position.x-at.x,ut=r.position.y-at.y,kt=r.position.z-at.z,ot=Math.hypot(V,ut,kt)||1,At=Jt.radToDeg(Math.acos(Jt.clamp(ut/ot,-1,1))),ie=new w(0,0,-1).applyQuaternion(r.quaternion),Ge=Jt.radToDeg(Math.acos(Jt.clamp(-ie.y,-1,1)));return{target:$.target.toArray(),camPos:r.position.toArray(),orbitPolarDeg:At,lookFromVertDeg:Ge}},getFollowedSkierId:()=>ke,getSkierScreenPos:V=>{const ut=je.getActivePeople()[V];if(!ut)return null;const kt=new w(ut.pos.x,ut.pos.y+.22,ut.pos.z).project(r),ot=n.domElement.getBoundingClientRect();return{x:ot.left+(kt.x*.5+.5)*ot.width,y:ot.top+(-kt.y*.5+.5)*ot.height,ndcZ:kt.z}},getVisibleSkiers:()=>{const V=n.domElement.getBoundingClientRect(),ut=[],kt=je.getActivePeople();for(let ot=0;ot<kt.length;ot++){const At=kt[ot],ie=new w(At.pos.x,At.pos.y+.22,At.pos.z).project(r);ie.z>=-1&&ie.z<=1&&Math.abs(ie.x)<=.85&&Math.abs(ie.y)<=.85&&ut.push({id:ot,x:V.left+(ie.x*.5+.5)*V.width,y:V.top+(-ie.y*.5+.5)*V.height,dist:r.position.distanceTo(At.pos)})}return ut.sort((ot,At)=>ot.dist-At.dist),ut}};const $e=pv({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Ee=new w,Ue=new w;let yn=performance.now();function Rn(V){requestAnimationFrame(Rn);const ut=Math.min(.05,(V-yn)/1e3);if(yn=V,$e.updateFromCamera(r),ln.updateVisibility($e),re&&re.group.visible&&re.updateVisibility($e),me){se+=ut;const ot=Math.min(1,se/Le),At=ot*ot*(3-2*ot);ze=te==="summer"?At:1-At,sn(ze);const ie=ot*Ae%1,Ge=sx(ie,ze);Pe(Ge.hours,{skipForestBake:!0,todOverride:Ge}),ot>=1&&(me=!1,ze=te==="summer"?1:0,sn(ze),te==="winter"&&(Qt="winter",Jn.setSeason("winter"),je.setSeason("winter"),Be.setSeason("winter"),de.group.visible=!0,Te.mesh.visible=!0,Xe&&(Xe.style.display="")),Pe(we,{immediateBake:!0}))}if(Jn.advanceLifts(ut),je.updateSkiers(ut,V*.001,r.position,$e,ke),Qt==="winter"&&(de.update(ut,V*.001,je.skiers,r.position),Te.update(V*.001),Qe.update(V*.001,n.domElement.height)),Be.updateLandmarks(V*.001),Jn.updateCarrierVisuals($e),Nn.updateAtmosphere(ut),Gn!=="none"){bs+=ut;const ot=Math.min(1,bs/Gs),At=1-Math.pow(1-ot,3);if(Gn==="to_follow"&&ke!==null){const ie=je.getActivePeople()[ke];ie&&(Ee.subVectors(ie.pos,mi),Yn.add(Ee),ts.add(Ee),mi.copy(ie.pos))}else Gn==="to_follow_dog"&&Cn&&(Ee.subVectors(de.pos,mi),Yn.add(Ee),ts.add(Ee),mi.copy(de.pos));$.target.lerpVectors(Ws,Yn,At),r.position.lerpVectors(Hs,ts,At),Gn==="to_mount"?r.quaternion.slerpQuaternions(Xs,P,At):$.update(),ot>=1&&(Gn==="to_mount"&&($.target.copy(at),$.update(),T(r.position,r.quaternion)),Gn="none")}else if(ke!==null){const ot=je.getActivePeople()[ke];if(!ot)ae();else{Ue.set(ot.pos.x,ot.pos.y+.25,ot.pos.z),Ee.subVectors(Ue,$.target),$.target.addScaledVector(Ee,Math.min(1,ut*12)),r.position.addScaledVector(Ee,Math.min(1,ut*12)),mi.copy(ot.pos),$.update();const At=gt(r.position.x,r.position.z);r.position.y<At+1.1&&(r.position.y=At+1.1,r.lookAt($.target)),V-st>180&&X&&(st=V,X.textContent=`Following #${ke+1} - ${je.getSkierStatus(ke)}`)}}else if(Cn){Ue.set(de.pos.x,de.pos.y+.16,de.pos.z),Ee.subVectors(Ue,$.target),$.target.addScaledVector(Ee,Math.min(1,ut*12)),r.position.addScaledVector(Ee,Math.min(1,ut*12)),mi.copy(de.pos),$.update();const ot=gt(r.position.x,r.position.z);r.position.y<ot+1&&(r.position.y=ot+1,r.lookAt($.target)),V-st>180&&X&&(st=V,X.textContent=`Following Dog - ${de.getStatusText()}`)}else if(rn!==null){$.target.copy(rn),$.update();const ot=gt(r.position.x,r.position.z);r.position.y<ot+1.5&&(r.position.y=ot+1.5,r.lookAt($.target))}else{$.target.copy(at),$.update();const ot=gt(r.position.x,r.position.z);r.position.y<ot+2.5&&(r.position.y=ot+2.5),T(r.position,r.quaternion)}if(x.updateDynamicShadow(r,$.target),ke!==null){const ot=je.getActivePeople()[ke];ot?Ue.set(ot.pos.x,ot.pos.y+.25,ot.pos.z):Ue.copy($.target)}else Cn?Ue.set(de.pos.x,de.pos.y+.16,de.pos.z):on!==null?Ue.copy(on):rn!==null?Ue.copy($.target):Ue.set(at.x,38,at.z);oi.set(0,0,-1).applyQuaternion(r.quaternion);const kt=Math.max(r.near+.1,en.subVectors(Ue,r.position).dot(oi));s.render(o,r,{active:vn,focusDist:kt,isDog:Cn,dt:ut})}requestAnimationFrame(Rn)}ox().catch(i=>{console.error("Trostian 3D init failed:",i)});

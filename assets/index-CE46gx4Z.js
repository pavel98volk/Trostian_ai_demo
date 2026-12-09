(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gf="174",Va={ROTATE:0,DOLLY:1,PAN:2},Oa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rg=0,yd=1,lg=2,Zp=1,cg=2,Zo=3,Ro=0,Zs=1,io=2,Ga=0,dr=1,hr=2,wd=3,Sd=4,jp=5,la=100,hg=101,ug=102,fg=103,dg=104,pg=200,Kp=201,mg=202,gg=203,$c=204,kl=205,xg=206,_g=207,vg=208,Mg=209,yg=210,wg=211,Sg=212,bg=213,Eg=214,yu=0,wu=1,Su=2,al=3,bu=4,Eu=5,Tu=6,Au=7,$p=0,Tg=1,Ag=2,Ha=0,Cg=1,Pg=2,Rg=3,Qp=4,Lg=5,Ig=6,Dg=7,Jp=300,rl=301,ll=302,Cu=303,Pu=304,sh=306,ha=1e3,Ps=1001,Ru=1002,Ls=1003,Ug=1004,ac=1005,fs=1006,Ch=1007,ka=1008,Wo=1009,t0=1010,e0=1011,Vl=1012,xf=1013,Wa=1014,$o=1015,fl=1016,_f=1017,vf=1018,cl=1020,n0=35902,i0=1021,s0=1022,xo=1023,o0=1024,a0=1025,pr=1026,hl=1027,oh=1028,Mf=1029,r0=1030,yf=1031,wf=1033,Wc=33776,Xc=33777,qc=33778,Yc=33779,Lu=35840,Iu=35841,Du=35842,Uu=35843,zu=36196,Nu=37492,Fu=37496,Bu=37808,Ou=37809,ku=37810,Vu=37811,Gu=37812,Hu=37813,Wu=37814,Xu=37815,qu=37816,Yu=37817,Zu=37818,ju=37819,Ku=37820,$u=37821,Zc=36492,Qu=36494,Ju=36495,l0=36283,tf=36284,ef=36285,nf=36286,zg=3200,c0=3201,h0=0,u0=1,go="",Rs="srgb",Xa="srgb-linear",Qc="linear",Ri="srgb",Dr=7680,bd=519,Ng=512,Fg=513,Bg=514,f0=515,Og=516,kg=517,Vg=518,Gg=519,sf=35044,po=35048,Ed="300 es",ua=2e3,Jc=2001;class mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const Os=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Td=1234567;const Bl=Math.PI/180,Gl=180/Math.PI;function fa(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Os[i&255]+Os[i>>8&255]+Os[i>>16&255]+Os[i>>24&255]+"-"+Os[t&255]+Os[t>>8&255]+"-"+Os[t>>16&15|64]+Os[t>>24&255]+"-"+Os[e&63|128]+Os[e>>8&255]+"-"+Os[e>>16&255]+Os[e>>24&255]+Os[n&255]+Os[n>>8&255]+Os[n>>16&255]+Os[n>>24&255]).toLowerCase()}function Qn(i,t,e){return Math.max(t,Math.min(e,i))}function Sf(i,t){return(i%t+t)%t}function Hg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ol(i,t,e){return(1-e)*i+e*t}function Xg(i,t,e,n){return Ol(i,t,1-Math.exp(-e*n))}function qg(i,t=1){return t-Math.abs(Sf(i,t*2)-t)}function Yg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kg(i,t){return i+Math.random()*(t-i)}function $g(i){return i*(.5-Math.random())}function Qg(i){i!==void 0&&(Td=i);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(i){return i*Bl}function tx(i){return i*Gl}function ex(i){return(i&i-1)===0&&i!==0}function nx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ix(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sx(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),c=o((t+n)/2),u=a((t+n)/2),f=o((t-n)/2),g=a((t-n)/2),x=o((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(r*u,l*f,l*g,r*c);break;case"YZY":i.set(l*g,r*u,l*f,r*c);break;case"ZXZ":i.set(l*f,l*g,r*u,r*c);break;case"XZX":i.set(r*u,l*_,l*x,r*c);break;case"YXY":i.set(l*x,r*u,l*_,r*c);break;case"ZYZ":i.set(l*_,l*x,r*u,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ho(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ue={DEG2RAD:Bl,RAD2DEG:Gl,generateUUID:fa,clamp:Qn,euclideanModulo:Sf,mapLinear:Hg,inverseLerp:Wg,lerp:Ol,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Zg,randInt:jg,randFloat:Kg,randFloatSpread:$g,seededRandom:Qg,degToRad:Jg,radToDeg:tx,isPowerOfTwo:ex,ceilPowerOfTwo:nx,floorPowerOfTwo:ix,setQuaternionFromProperEuler:sx,normalize:Ti,denormalize:Ho};class ln{constructor(t=0,e=0){ln.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qn(this.x,t.x,e.x),this.y=Qn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qn(this.x,t,e),this.y=Qn(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yn{constructor(t,e,n,s,o,a,r,l,c){Yn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c)}set(t,e,n,s,o,a,r,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=r,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],u=n[4],f=n[7],g=n[2],x=n[5],_=n[8],v=s[0],d=s[3],m=s[6],A=s[1],C=s[4],w=s[7],P=s[2],R=s[5],z=s[8];return o[0]=a*v+r*A+l*P,o[3]=a*d+r*C+l*R,o[6]=a*m+r*w+l*z,o[1]=c*v+u*A+f*P,o[4]=c*d+u*C+f*R,o[7]=c*m+u*w+f*z,o[2]=g*v+x*A+_*P,o[5]=g*d+x*C+_*R,o[8]=g*m+x*w+_*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*r*c-n*o*u+n*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],f=u*a-r*c,g=r*l-u*o,x=c*o-a*l,_=e*f+n*g+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(r*n-s*a)*v,t[3]=g*v,t[4]=(u*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=x*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ph=new Yn;function d0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ox(){const i=Hl("canvas");return i.style.display="block",i}const Ad={};function lr(i){i in Ad||(Ad[i]=!0,console.warn(i))}function ax(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function rx(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lx(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Cd=new Yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){const i={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ri&&(s.r=da(s.r),s.g=da(s.g),s.b=da(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ri&&(s.r=sl(s.r),s.g=sl(s.g),s.b=sl(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===go?Qc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xa]:{primaries:t,whitePoint:n,transfer:Qc,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rs},outputColorSpaceConfig:{drawingBufferColorSpace:Rs}},[Rs]:{primaries:t,whitePoint:n,transfer:Ri,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rs}}}),i}const xi=cx();function da(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ur;class hx{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ur===void 0&&(Ur=Hl("canvas")),Ur.width=t.width,Ur.height=t.height;const n=Ur.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ur}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=da(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(da(e[n]/255)*255):e[n]=da(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ux=0;class bf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=fa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Rh(s[a].image)):o.push(Rh(s[a]))}else o=Rh(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fx=0;class Is extends mr{constructor(t=Is.DEFAULT_IMAGE,e=Is.DEFAULT_MAPPING,n=Ps,s=Ps,o=fs,a=ka,r=xo,l=Wo,c=Is.DEFAULT_ANISOTROPY,u=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=fa(),this.name="",this.source=new bf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ln(0,0),this.repeat=new ln(1,1),this.center=new ln(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Ru:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Ru:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Is.DEFAULT_IMAGE=null;Is.DEFAULT_MAPPING=Jp;Is.DEFAULT_ANISOTROPY=1;class Ci{constructor(t=0,e=0,n=0,s=1){Ci.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],f=l[8],g=l[1],x=l[5],_=l[9],v=l[2],d=l[6],m=l[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,w=(x+1)/2,P=(m+1)/2,R=(u+g)/4,z=(f+v)/4,L=(_+d)/4;return C>w&&C>P?C<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(C),s=R/n,o=z/n):w>P?w<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),n=R/s,o=L/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=z/o,s=L/o),this.set(n,s,o,e),this}let A=Math.sqrt((d-_)*(d-_)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(d-_)/A,this.y=(f-v)/A,this.z=(g-u)/A,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qn(this.x,t.x,e.x),this.y=Qn(this.y,t.y,e.y),this.z=Qn(this.z,t.z,e.z),this.w=Qn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qn(this.x,t,e),this.y=Qn(this.y,t,e),this.z=Qn(this.z,t,e),this.w=Qn(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dx extends mr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ci(0,0,t,e),this.scissorTest=!1,this.viewport=new Ci(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Is(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pa extends dx{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class p0 extends Is{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ls,this.minFilter=Ls,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class px extends Is{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ls,this.minFilter=Ls,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3];const g=o[a+0],x=o[a+1],_=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(r===1){t[e+0]=g,t[e+1]=x,t[e+2]=_,t[e+3]=v;return}if(f!==v||l!==g||c!==x||u!==_){let d=1-r;const m=l*g+c*x+u*_+f*v,A=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const P=Math.sqrt(C),R=Math.atan2(P,m*A);d=Math.sin(d*R)/P,r=Math.sin(r*R)/P}const w=r*A;if(l=l*d+g*w,c=c*d+x*w,u=u*d+_*w,f=f*d+v*w,d===1-r){const P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=o[a],g=o[a+1],x=o[a+2],_=o[a+3];return t[e]=r*_+u*f+l*x-c*g,t[e+1]=l*_+u*g+c*f-r*x,t[e+2]=c*_+u*x+r*g-l*f,t[e+3]=u*_-r*f-l*g-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(s/2),f=r(o/2),g=l(n/2),x=l(s/2),_=l(o/2);switch(a){case"XYZ":this._x=g*u*f+c*x*_,this._y=c*x*f-g*u*_,this._z=c*u*_+g*x*f,this._w=c*u*f-g*x*_;break;case"YXZ":this._x=g*u*f+c*x*_,this._y=c*x*f-g*u*_,this._z=c*u*_-g*x*f,this._w=c*u*f+g*x*_;break;case"ZXY":this._x=g*u*f-c*x*_,this._y=c*x*f+g*u*_,this._z=c*u*_+g*x*f,this._w=c*u*f-g*x*_;break;case"ZYX":this._x=g*u*f-c*x*_,this._y=c*x*f+g*u*_,this._z=c*u*_-g*x*f,this._w=c*u*f+g*x*_;break;case"YZX":this._x=g*u*f+c*x*_,this._y=c*x*f+g*u*_,this._z=c*u*_-g*x*f,this._w=c*u*f-g*x*_;break;case"XZY":this._x=g*u*f-c*x*_,this._y=c*x*f-g*u*_,this._z=c*u*_+g*x*f,this._w=c*u*f+g*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],u=e[6],f=e[10],g=n+r+f;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(u-l)*x,this._y=(o-c)*x,this._z=(a-s)*x}else if(n>r&&n>f){const x=2*Math.sqrt(1+n-r-f);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+c)/x}else if(r>f){const x=2*Math.sqrt(1+r-n-f);this._w=(o-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{const x=2*Math.sqrt(1+f-n-r);this._w=(a-s)/x,this._x=(o+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*r+s*c-o*l,this._y=s*u+a*l+o*r-n*c,this._z=o*u+a*c+n*l-s*r,this._w=a*u-n*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const x=1-e;return this._w=x*a+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),f=Math.sin((1-e)*u)/c,g=Math.sin(e*u)/c;return this._w=a*f+this._w*g,this._x=n*f+this._x*g,this._y=s*f+this._y*g,this._z=o*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*n),u=2*(r*e-o*s),f=2*(o*n-a*e);return this.x=e+l*c+a*f-r*u,this.y=n+l*u+r*c-o*f,this.z=s+l*f+o*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qn(this.x,t.x,e.x),this.y=Qn(this.y,t.y,e.y),this.z=Qn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qn(this.x,t,e),this.y=Qn(this.y,t,e),this.z=Qn(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lh=new y,Rd=new Oi;class Lo{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ko.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ko.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ko.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,ko):ko.fromBufferAttribute(o,a),ko.applyMatrix4(t.matrixWorld),this.expandByPoint(ko);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ko),ko.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(El),lc.subVectors(this.max,El),zr.subVectors(t.a,El),Nr.subVectors(t.b,El),Fr.subVectors(t.c,El),Pa.subVectors(Nr,zr),Ra.subVectors(Fr,Nr),$a.subVectors(zr,Fr);let e=[0,-Pa.z,Pa.y,0,-Ra.z,Ra.y,0,-$a.z,$a.y,Pa.z,0,-Pa.x,Ra.z,0,-Ra.x,$a.z,0,-$a.x,-Pa.y,Pa.x,0,-Ra.y,Ra.x,0,-$a.y,$a.x,0];return!Ih(e,zr,Nr,Fr,lc)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,zr,Nr,Fr,lc))?!1:(cc.crossVectors(Pa,Ra),e=[cc.x,cc.y,cc.z],Ih(e,zr,Nr,Fr,lc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ko).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ko).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(na),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const na=[new y,new y,new y,new y,new y,new y,new y,new y],ko=new y,rc=new Lo,zr=new y,Nr=new y,Fr=new y,Pa=new y,Ra=new y,$a=new y,El=new y,lc=new y,cc=new y,Qa=new y;function Ih(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Qa.fromArray(i,o);const r=s.x*Math.abs(Qa.x)+s.y*Math.abs(Qa.y)+s.z*Math.abs(Qa.z),l=t.dot(Qa),c=e.dot(Qa),u=n.dot(Qa);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const mx=new Lo,Tl=new y,Dh=new y;class Xo{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mx.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tl.subVectors(t,this.center);const e=Tl.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tl.copy(t.center).add(Dh)),this.expandByPoint(Tl.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ia=new y,Uh=new y,hc=new y,La=new y,zh=new y,uc=new y,Nh=new y;class ah{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ia)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ia.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ia.copy(this.origin).addScaledVector(this.direction,e),ia.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uh.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),La.copy(this.origin).sub(Uh);const o=t.distanceTo(e)*.5,a=-this.direction.dot(hc),r=La.dot(this.direction),l=-La.dot(hc),c=La.lengthSq(),u=Math.abs(1-a*a);let f,g,x,_;if(u>0)if(f=a*l-r,g=a*r-l,_=o*u,f>=0)if(g>=-_)if(g<=_){const v=1/u;f*=v,g*=v,x=f*(f+a*g+2*r)+g*(a*f+g+2*l)+c}else g=o,f=Math.max(0,-(a*g+r)),x=-f*f+g*(g+2*l)+c;else g=-o,f=Math.max(0,-(a*g+r)),x=-f*f+g*(g+2*l)+c;else g<=-_?(f=Math.max(0,-(-a*o+r)),g=f>0?-o:Math.min(Math.max(-o,-l),o),x=-f*f+g*(g+2*l)+c):g<=_?(f=0,g=Math.min(Math.max(-o,-l),o),x=g*(g+2*l)+c):(f=Math.max(0,-(a*o+r)),g=f>0?o:Math.min(Math.max(-o,-l),o),x=-f*f+g*(g+2*l)+c);else g=a>0?-o:o,f=Math.max(0,-(a*g+r)),x=-f*f+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uh).addScaledVector(hc,g),x}intersectSphere(t,e){ia.subVectors(t.center,this.origin);const n=ia.dot(this.direction),s=ia.dot(ia)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),u>=0?(o=(t.min.y-g.y)*u,a=(t.max.y-g.y)*u):(o=(t.max.y-g.y)*u,a=(t.min.y-g.y)*u),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),f>=0?(r=(t.min.z-g.z)*f,l=(t.max.z-g.z)*f):(r=(t.max.z-g.z)*f,l=(t.min.z-g.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ia)!==null}intersectTriangle(t,e,n,s,o){zh.subVectors(e,t),uc.subVectors(n,t),Nh.crossVectors(zh,uc);let a=this.direction.dot(Nh),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;La.subVectors(this.origin,t);const l=r*this.direction.dot(uc.crossVectors(La,uc));if(l<0)return null;const c=r*this.direction.dot(zh.cross(La));if(c<0||l+c>a)return null;const u=-r*La.dot(Nh);return u<0?null:this.at(u/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pn{constructor(t,e,n,s,o,a,r,l,c,u,f,g,x,_,v,d){Pn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c,u,f,g,x,_,v,d)}set(t,e,n,s,o,a,r,l,c,u,f,g,x,_,v,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=g,m[3]=x,m[7]=_,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pn().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),o=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const g=a*u,x=a*f,_=r*u,v=r*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=x+_*c,e[5]=g-v*c,e[9]=-r*l,e[2]=v-g*c,e[6]=_+x*c,e[10]=a*l}else if(t.order==="YXZ"){const g=l*u,x=l*f,_=c*u,v=c*f;e[0]=g+v*r,e[4]=_*r-x,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-r,e[2]=x*r-_,e[6]=v+g*r,e[10]=a*l}else if(t.order==="ZXY"){const g=l*u,x=l*f,_=c*u,v=c*f;e[0]=g-v*r,e[4]=-a*f,e[8]=_+x*r,e[1]=x+_*r,e[5]=a*u,e[9]=v-g*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const g=a*u,x=a*f,_=r*u,v=r*f;e[0]=l*u,e[4]=_*c-x,e[8]=g*c+v,e[1]=l*f,e[5]=v*c+g,e[9]=x*c-_,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const g=a*l,x=a*c,_=r*l,v=r*c;e[0]=l*u,e[4]=v-g*f,e[8]=_*f+x,e[1]=f,e[5]=a*u,e[9]=-r*u,e[2]=-c*u,e[6]=x*f+_,e[10]=g-v*f}else if(t.order==="XZY"){const g=a*l,x=a*c,_=r*l,v=r*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=g*f+v,e[5]=a*u,e[9]=x*f-_,e[2]=_*f-x,e[6]=r*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gx,t,xx)}lookAt(t,e,n){const s=this.elements;return uo.subVectors(t,e),uo.lengthSq()===0&&(uo.z=1),uo.normalize(),Ia.crossVectors(n,uo),Ia.lengthSq()===0&&(Math.abs(n.z)===1?uo.x+=1e-4:uo.z+=1e-4,uo.normalize(),Ia.crossVectors(n,uo)),Ia.normalize(),fc.crossVectors(uo,Ia),s[0]=Ia.x,s[4]=fc.x,s[8]=uo.x,s[1]=Ia.y,s[5]=fc.y,s[9]=uo.y,s[2]=Ia.z,s[6]=fc.z,s[10]=uo.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],u=n[1],f=n[5],g=n[9],x=n[13],_=n[2],v=n[6],d=n[10],m=n[14],A=n[3],C=n[7],w=n[11],P=n[15],R=s[0],z=s[4],L=s[8],b=s[12],S=s[1],U=s[5],Y=s[9],Z=s[13],Q=s[2],nt=s[6],j=s[10],lt=s[14],X=s[3],N=s[7],B=s[11],G=s[15];return o[0]=a*R+r*S+l*Q+c*X,o[4]=a*z+r*U+l*nt+c*N,o[8]=a*L+r*Y+l*j+c*B,o[12]=a*b+r*Z+l*lt+c*G,o[1]=u*R+f*S+g*Q+x*X,o[5]=u*z+f*U+g*nt+x*N,o[9]=u*L+f*Y+g*j+x*B,o[13]=u*b+f*Z+g*lt+x*G,o[2]=_*R+v*S+d*Q+m*X,o[6]=_*z+v*U+d*nt+m*N,o[10]=_*L+v*Y+d*j+m*B,o[14]=_*b+v*Z+d*lt+m*G,o[3]=A*R+C*S+w*Q+P*X,o[7]=A*z+C*U+w*nt+P*N,o[11]=A*L+C*Y+w*j+P*B,o[15]=A*b+C*Z+w*lt+P*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],u=t[2],f=t[6],g=t[10],x=t[14],_=t[3],v=t[7],d=t[11],m=t[15];return _*(+o*l*f-s*c*f-o*r*g+n*c*g+s*r*x-n*l*x)+v*(+e*l*x-e*c*g+o*a*g-s*a*x+s*c*u-o*l*u)+d*(+e*c*f-e*r*x-o*a*f+n*a*x+o*r*u-n*c*u)+m*(-s*r*u-e*l*f+e*r*g+s*a*f-n*a*g+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],f=t[9],g=t[10],x=t[11],_=t[12],v=t[13],d=t[14],m=t[15],A=f*d*c-v*g*c+v*l*x-r*d*x-f*l*m+r*g*m,C=_*g*c-u*d*c-_*l*x+a*d*x+u*l*m-a*g*m,w=u*v*c-_*f*c+_*r*x-a*v*x-u*r*m+a*f*m,P=_*f*l-u*v*l-_*r*g+a*v*g+u*r*d-a*f*d,R=e*A+n*C+s*w+o*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/R;return t[0]=A*z,t[1]=(v*g*o-f*d*o-v*s*x+n*d*x+f*s*m-n*g*m)*z,t[2]=(r*d*o-v*l*o+v*s*c-n*d*c-r*s*m+n*l*m)*z,t[3]=(f*l*o-r*g*o-f*s*c+n*g*c+r*s*x-n*l*x)*z,t[4]=C*z,t[5]=(u*d*o-_*g*o+_*s*x-e*d*x-u*s*m+e*g*m)*z,t[6]=(_*l*o-a*d*o-_*s*c+e*d*c+a*s*m-e*l*m)*z,t[7]=(a*g*o-u*l*o+u*s*c-e*g*c-a*s*x+e*l*x)*z,t[8]=w*z,t[9]=(_*f*o-u*v*o-_*n*x+e*v*x+u*n*m-e*f*m)*z,t[10]=(a*v*o-_*r*o+_*n*c-e*v*c-a*n*m+e*r*m)*z,t[11]=(u*r*o-a*f*o-u*n*c+e*f*c+a*n*x-e*r*x)*z,t[12]=P*z,t[13]=(u*v*s-_*f*s+_*n*g-e*v*g-u*n*d+e*f*d)*z,t[14]=(_*r*s-a*v*s-_*n*l+e*v*l+a*n*d-e*r*d)*z,t[15]=(a*f*s-u*r*s+u*n*l-e*f*l-a*n*g+e*r*g)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,u=o*r;return this.set(c*a+n,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+n,u*l-s*a,0,c*l-s*r,u*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,u=a+a,f=r+r,g=o*c,x=o*u,_=o*f,v=a*u,d=a*f,m=r*f,A=l*c,C=l*u,w=l*f,P=n.x,R=n.y,z=n.z;return s[0]=(1-(v+m))*P,s[1]=(x+w)*P,s[2]=(_-C)*P,s[3]=0,s[4]=(x-w)*R,s[5]=(1-(g+m))*R,s[6]=(d+A)*R,s[7]=0,s[8]=(_+C)*z,s[9]=(d-A)*z,s[10]=(1-(g+v))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Br.set(s[0],s[1],s[2]).length();const a=Br.set(s[4],s[5],s[6]).length(),r=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Vo.copy(this);const c=1/o,u=1/a,f=1/r;return Vo.elements[0]*=c,Vo.elements[1]*=c,Vo.elements[2]*=c,Vo.elements[4]*=u,Vo.elements[5]*=u,Vo.elements[6]*=u,Vo.elements[8]*=f,Vo.elements[9]*=f,Vo.elements[10]*=f,e.setFromRotationMatrix(Vo),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=ua){const l=this.elements,c=2*o/(e-t),u=2*o/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s);let x,_;if(r===ua)x=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(r===Jc)x=-a/(a-o),_=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=ua){const l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-o),g=(e+t)*c,x=(n+s)*u;let _,v;if(r===ua)_=(a+o)*f,v=-2*f;else if(r===Jc)_=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-g,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Br=new y,Vo=new Pn,gx=new y(0,0,0),xx=new y(1,1,1),Ia=new y,fc=new y,uo=new y,Ld=new Pn,Id=new Oi;class Gs{constructor(t=0,e=0,n=0,s=Gs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],u=s[9],f=s[2],g=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Qn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Qn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(r,x));break;case"XZY":this._z=Math.asin(-Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gs.DEFAULT_ORDER="XYZ";class Ef{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _x=0;const Dd=new y,Or=new Oi,sa=new Pn,dc=new y,Al=new y,vx=new y,Mx=new Oi,Ud=new y(1,0,0),zd=new y(0,1,0),Nd=new y(0,0,1),Fd={type:"added"},yx={type:"removed"},kr={type:"childadded",child:null},Fh={type:"childremoved",child:null};class ns extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ns.DEFAULT_UP.clone();const t=new y,e=new Gs,n=new Oi,s=new y(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pn},normalMatrix:{value:new Yn}}),this.matrix=new Pn,this.matrixWorld=new Pn,this.matrixAutoUpdate=ns.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dc.copy(t):dc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(Al,dc,this.up):sa.lookAt(dc,Al,this.up),this.quaternion.setFromRotationMatrix(sa),s&&(sa.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(sa),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),kr.child=t,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yx),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sa.multiply(t.parent.matrixWorld)),t.applyMatrix4(sa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),g=a(t.skeletons),x=a(t.animations),_=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ns.DEFAULT_UP=new y(0,1,0);ns.DEFAULT_MATRIX_AUTO_UPDATE=!0;ns.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Go=new y,oa=new y,Bh=new y,aa=new y,Vr=new y,Gr=new y,Bd=new y,Oh=new y,kh=new y,Vh=new y,Gh=new Ci,Hh=new Ci,Wh=new Ci;class Co{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Go.subVectors(t,e),s.cross(Go);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Go.subVectors(s,e),oa.subVectors(n,e),Bh.subVectors(t,e);const a=Go.dot(Go),r=Go.dot(oa),l=Go.dot(Bh),c=oa.dot(oa),u=oa.dot(Bh),f=a*c-r*r;if(f===0)return o.set(0,0,0),null;const g=1/f,x=(c*l-r*u)*g,_=(a*u-r*l)*g;return o.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,aa)===null?!1:aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,aa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,aa.x),l.addScaledVector(a,aa.y),l.addScaledVector(r,aa.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return Gh.setScalar(0),Hh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,n),Wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gh,o.x),a.addScaledVector(Hh,o.y),a.addScaledVector(Wh,o.z),a}static isFrontFacing(t,e,n,s){return Go.subVectors(n,e),oa.subVectors(t,e),Go.cross(oa).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Go.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),Go.cross(oa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Co.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Co.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Co.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Co.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Co.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Vr.subVectors(s,n),Gr.subVectors(o,n),Oh.subVectors(t,n);const l=Vr.dot(Oh),c=Gr.dot(Oh);if(l<=0&&c<=0)return e.copy(n);kh.subVectors(t,s);const u=Vr.dot(kh),f=Gr.dot(kh);if(u>=0&&f<=u)return e.copy(s);const g=l*f-u*c;if(g<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Vr,a);Vh.subVectors(t,o);const x=Vr.dot(Vh),_=Gr.dot(Vh);if(_>=0&&x<=_)return e.copy(o);const v=x*c-l*_;if(v<=0&&c>=0&&_<=0)return r=c/(c-_),e.copy(n).addScaledVector(Gr,r);const d=u*_-x*f;if(d<=0&&f-u>=0&&x-_>=0)return Bd.subVectors(o,s),r=(f-u)/(f-u+(x-_)),e.copy(s).addScaledVector(Bd,r);const m=1/(d+v+g);return a=v*m,r=g*m,e.copy(n).addScaledVector(Vr,a).addScaledVector(Gr,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Da={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rs){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xi.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xi.workingColorSpace){return this.r=t,this.g=e,this.b=n,xi.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xi.workingColorSpace){if(t=Sf(t,1),e=Qn(e,0,1),n=Qn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Xh(a,o,t+1/3),this.g=Xh(a,o,t),this.b=Xh(a,o,t-1/3)}return xi.toWorkingColorSpace(this,s),this}setStyle(t,e=Rs){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rs){const n=m0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}copyLinearToSRGB(t){return this.r=sl(t.r),this.g=sl(t.g),this.b=sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rs){return xi.fromWorkingColorSpace(ks.copy(this),t),Math.round(Qn(ks.r*255,0,255))*65536+Math.round(Qn(ks.g*255,0,255))*256+Math.round(Qn(ks.b*255,0,255))}getHexString(t=Rs){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xi.workingColorSpace){xi.fromWorkingColorSpace(ks.copy(this),e);const n=ks.r,s=ks.g,o=ks.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,c;const u=(r+a)/2;if(r===a)l=0,c=0;else{const f=a-r;switch(c=u<=.5?f/(a+r):f/(2-a-r),a){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xi.workingColorSpace){return xi.fromWorkingColorSpace(ks.copy(this),e),t.r=ks.r,t.g=ks.g,t.b=ks.b,t}getStyle(t=Rs){xi.fromWorkingColorSpace(ks.copy(this),t);const e=ks.r,n=ks.g,s=ks.b;return t!==Rs?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Da),this.setHSL(Da.h+t,Da.s+e,Da.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Da),t.getHSL(pc);const n=Ol(Da.h,pc.h,e),s=Ol(Da.s,pc.s,e),o=Ol(Da.l,pc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ks=new Ut;Ut.NAMES=m0;let wx=0;class qa extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=dr,this.side=Ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=kl,this.blendEquation=la,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==Ro&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==la&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==al&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ko extends qa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=$p,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const as=new y,mc=new ln;let Sx=0;class Ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=$o,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix3(t),this.setXYZ(e,as.x,as.y,as.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix4(t),this.setXYZ(e,as.x,as.y,as.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyNormalMatrix(t),this.setXYZ(e,as.x,as.y,as.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.transformDirection(t),this.setXYZ(e,as.x,as.y,as.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ho(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ti(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ho(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ti(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ho(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ti(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ho(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ti(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ho(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ti(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ti(e,this.array),n=Ti(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ti(e,this.array),n=Ti(n,this.array),s=Ti(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ti(e,this.array),n=Ti(n,this.array),s=Ti(s,this.array),o=Ti(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sf&&(t.usage=this.usage),t}}class g0 extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class x0 extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class li extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bx=0;const Eo=new Pn,qh=new ns,Hr=new y,fo=new Lo,Cl=new Lo,Ss=new y;class ai extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d0(t)?x0:g0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Yn().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Eo.makeRotationFromQuaternion(t),this.applyMatrix4(Eo),this}rotateX(t){return Eo.makeRotationX(t),this.applyMatrix4(Eo),this}rotateY(t){return Eo.makeRotationY(t),this.applyMatrix4(Eo),this}rotateZ(t){return Eo.makeRotationZ(t),this.applyMatrix4(Eo),this}translate(t,e,n){return Eo.makeTranslation(t,e,n),this.applyMatrix4(Eo),this}scale(t,e,n){return Eo.makeScale(t,e,n),this.applyMatrix4(Eo),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ss.addVectors(this.boundingBox.min,fo.min),this.boundingBox.expandByPoint(Ss),Ss.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(Ss)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(fo.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Cl.setFromBufferAttribute(r),this.morphTargetsRelative?(Ss.addVectors(fo.min,Cl.min),fo.expandByPoint(Ss),Ss.addVectors(fo.max,Cl.max),fo.expandByPoint(Ss)):(fo.expandByPoint(Cl.min),fo.expandByPoint(Cl.max))}fo.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)Ss.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ss));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)Ss.fromBufferAttribute(r,c),l&&(Hr.fromBufferAttribute(t,c),Ss.add(Hr)),s=Math.max(s,n.distanceToSquared(Ss))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let L=0;L<n.count;L++)r[L]=new y,l[L]=new y;const c=new y,u=new y,f=new y,g=new ln,x=new ln,_=new ln,v=new y,d=new y;function m(L,b,S){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),g.fromBufferAttribute(o,L),x.fromBufferAttribute(o,b),_.fromBufferAttribute(o,S),u.sub(c),f.sub(c),x.sub(g),_.sub(g);const U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(U),d.copy(f).multiplyScalar(x.x).addScaledVector(u,-_.x).multiplyScalar(U),r[L].add(v),r[b].add(v),r[S].add(v),l[L].add(d),l[b].add(d),l[S].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,b=A.length;L<b;++L){const S=A[L],U=S.start,Y=S.count;for(let Z=U,Q=U+Y;Z<Q;Z+=3)m(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const C=new y,w=new y,P=new y,R=new y;function z(L){P.fromBufferAttribute(s,L),R.copy(P);const b=r[L];C.copy(b),C.sub(P.multiplyScalar(P.dot(b))).normalize(),w.crossVectors(R,b);const U=w.dot(l[L])<0?-1:1;a.setXYZW(L,C.x,C.y,C.z,U)}for(let L=0,b=A.length;L<b;++L){const S=A[L],U=S.start,Y=S.count;for(let Z=U,Q=U+Y;Z<Q;Z+=3)z(t.getX(Z+0)),z(t.getX(Z+1)),z(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);const s=new y,o=new y,a=new y,r=new y,l=new y,c=new y,u=new y,f=new y;if(t)for(let g=0,x=t.count;g<x;g+=3){const _=t.getX(g+0),v=t.getX(g+1),d=t.getX(g+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),r.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),r.add(u),l.add(u),c.add(u),n.setXYZ(_,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let g=0,x=e.count;g<x;g+=3)s.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),u.subVectors(a,o),f.subVectors(s,o),u.cross(f),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ss.fromBufferAttribute(t,e),Ss.normalize(),t.setXYZ(e,Ss.x,Ss.y,Ss.z)}toNonIndexed(){function t(r,l){const c=r.array,u=r.itemSize,f=r.normalized,g=new c.constructor(l.length*u);let x=0,_=0;for(let v=0,d=l.length;v<d;v++){r.isInterleavedBufferAttribute?x=l[v]*r.data.stride+r.offset:x=l[v]*u;for(let m=0;m<u;m++)g[_++]=c[x++]}return new Ze(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ai,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let u=0,f=c.length;u<f;u++){const g=c[u],x=t(g,n);l.push(x)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,g=c.length;f<g;f++){const x=c[f];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],f=o[c];for(let g=0,x=f.length;g<x;g++)u.push(f[g].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Od=new Pn,Ja=new ah,gc=new Xo,kd=new y,xc=new y,_c=new y,vc=new y,Yh=new y,Mc=new y,Vd=new y,yc=new y;class sn extends ns{constructor(t=new ai,e=new Ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Mc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=r[l],f=o[l];u!==0&&(Yh.fromBufferAttribute(f,t),a?Mc.addScaledVector(Yh,u):Mc.addScaledVector(Yh.sub(e),u))}e.add(Mc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(o),Ja.copy(t.ray).recast(t.near),!(gc.containsPoint(Ja.origin)===!1&&(Ja.intersectSphere(gc,kd)===null||Ja.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(Od.copy(o).invert(),Ja.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&Ja.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ja)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,g=o.groups,x=o.drawRange;if(r!==null)if(Array.isArray(a))for(let _=0,v=g.length;_<v;_++){const d=g[_],m=a[d.materialIndex],A=Math.max(d.start,x.start),C=Math.min(r.count,Math.min(d.start+d.count,x.start+x.count));for(let w=A,P=C;w<P;w+=3){const R=r.getX(w),z=r.getX(w+1),L=r.getX(w+2);s=wc(this,m,t,n,c,u,f,R,z,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,x.start),v=Math.min(r.count,x.start+x.count);for(let d=_,m=v;d<m;d+=3){const A=r.getX(d),C=r.getX(d+1),w=r.getX(d+2);s=wc(this,a,t,n,c,u,f,A,C,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=g.length;_<v;_++){const d=g[_],m=a[d.materialIndex],A=Math.max(d.start,x.start),C=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let w=A,P=C;w<P;w+=3){const R=w,z=w+1,L=w+2;s=wc(this,m,t,n,c,u,f,R,z,L),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let d=_,m=v;d<m;d+=3){const A=d,C=d+1,w=d+2;s=wc(this,a,t,n,c,u,f,A,C,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Ex(i,t,e,n,s,o,a,r){let l;if(t.side===Zs?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Ro,r),l===null)return null;yc.copy(r),yc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(yc);return c<e.near||c>e.far?null:{distance:c,point:yc.clone(),object:i}}function wc(i,t,e,n,s,o,a,r,l,c){i.getVertexPosition(r,xc),i.getVertexPosition(l,_c),i.getVertexPosition(c,vc);const u=Ex(i,t,e,n,xc,_c,vc,Vd);if(u){const f=new y;Co.getBarycoord(Vd,xc,_c,vc,f),s&&(u.uv=Co.getInterpolatedAttribute(s,r,l,c,f,new ln)),o&&(u.uv1=Co.getInterpolatedAttribute(o,r,l,c,f,new ln)),a&&(u.normal=Co.getInterpolatedAttribute(a,r,l,c,f,new y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const g={a:r,b:l,c,normal:new y,materialIndex:0};Co.getNormal(xc,_c,vc,g.normal),u.face=g,u.barycoord=f}return u}class We extends ai{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],u=[],f=[];let g=0,x=0;_("z","y","x",-1,-1,n,e,t,a,o,0),_("z","y","x",1,-1,n,e,-t,a,o,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(f,2));function _(v,d,m,A,C,w,P,R,z,L,b){const S=w/z,U=P/L,Y=w/2,Z=P/2,Q=R/2,nt=z+1,j=L+1;let lt=0,X=0;const N=new y;for(let B=0;B<j;B++){const G=B*U-Z;for(let ot=0;ot<nt;ot++){const st=ot*S-Y;N[v]=st*A,N[d]=G*C,N[m]=Q,c.push(N.x,N.y,N.z),N[v]=0,N[d]=0,N[m]=R>0?1:-1,u.push(N.x,N.y,N.z),f.push(ot/z),f.push(1-B/L),lt+=1}}for(let B=0;B<L;B++)for(let G=0;G<z;G++){const ot=g+G+nt*B,st=g+G+nt*(B+1),K=g+(G+1)+nt*(B+1),W=g+(G+1)+nt*B;l.push(ot,st,W),l.push(st,K,W),X+=6}r.addGroup(x,X,b),x+=X,g+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ul(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ys(i){const t={};for(let e=0;e<i.length;e++){const n=ul(i[e]);for(const s in n)t[s]=n[s]}return t}function Tx(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xi.workingColorSpace}const v0={clone:ul,merge:Ys};var Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends qa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ul(t.uniforms),this.uniformsGroups=Tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class M0 extends ns{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pn,this.projectionMatrix=new Pn,this.projectionMatrixInverse=new Pn,this.coordinateSystem=ua}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ua=new y,Gd=new ln,Hd=new ln;class mo extends M0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ua.x,Ua.y).multiplyScalar(-t/Ua.z),Ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ua.x,Ua.y).multiplyScalar(-t/Ua.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Hd),e.subVectors(Hd,Gd)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wr=-90,Xr=1;class Px extends ns{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mo(Wr,Xr,t,e);s.layers=this.layers,this.add(s);const o=new mo(Wr,Xr,t,e);o.layers=this.layers,this.add(o);const a=new mo(Wr,Xr,t,e);a.layers=this.layers,this.add(a);const r=new mo(Wr,Xr,t,e);r.layers=this.layers,this.add(r);const l=new mo(Wr,Xr,t,e);l.layers=this.layers,this.add(l);const c=new mo(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===ua)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,g,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class y0 extends Is{constructor(t,e,n,s,o,a,r,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:rl,super(t,e,n,s,o,a,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rx extends pa{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new y0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),o=new ds({name:"CubemapFromEquirect",uniforms:ul(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zs,blending:Ga});o.uniforms.tEquirect.value=e;const a=new sn(s,o),r=e.minFilter;return e.minFilter===ka&&(e.minFilter=fs),new Px(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class ls extends ns{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lx={type:"move"};class Zh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,n),m=this._getHandJoint(c,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],g=u.position.distanceTo(f.position),x=.02,_=.005;c.inputState.pinching&&g>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ls;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Tf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Tf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class w0 extends ns{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ix{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sf,this.updateRanges=[],this.version=0,this.uuid=fa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qs=new y;class th{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix4(t),this.setXYZ(e,qs.x,qs.y,qs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyNormalMatrix(t),this.setXYZ(e,qs.x,qs.y,qs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.transformDirection(t),this.setXYZ(e,qs.x,qs.y,qs.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ho(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ti(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ti(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ti(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ti(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ti(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ho(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ho(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ho(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ho(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ti(e,this.array),n=Ti(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ti(e,this.array),n=Ti(n,this.array),s=Ti(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ti(e,this.array),n=Ti(n,this.array),s=Ti(s,this.array),o=Ti(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new th(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class S0 extends qa{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qr;const Pl=new y,Yr=new y,Zr=new y,jr=new ln,Rl=new ln,b0=new Pn,Sc=new y,Ll=new y,bc=new y,Wd=new ln,jh=new ln,Xd=new ln;class Dx extends ns{constructor(t=new S0){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new ai;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ix(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new th(n,3,0,!1)),qr.setAttribute("uv",new th(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new ln(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),b0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const a=this.center;Ec(Sc.set(-.5,-.5,0),Zr,a,Yr,s,o),Ec(Ll.set(.5,-.5,0),Zr,a,Yr,s,o),Ec(bc.set(.5,.5,0),Zr,a,Yr,s,o),Wd.set(0,0),jh.set(1,0),Xd.set(1,1);let r=t.ray.intersectTriangle(Sc,Ll,bc,!1,Pl);if(r===null&&(Ec(Ll.set(-.5,.5,0),Zr,a,Yr,s,o),jh.set(0,1),r=t.ray.intersectTriangle(Sc,bc,Ll,!1,Pl),r===null))return;const l=t.ray.origin.distanceTo(Pl);l<t.near||l>t.far||e.push({distance:l,point:Pl.clone(),uv:Co.getInterpolation(Pl,Sc,Ll,bc,Wd,jh,Xd,new ln),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ec(i,t,e,n,s,o){jr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Rl.x=o*jr.x-s*jr.y,Rl.y=s*jr.x+o*jr.y):Rl.copy(jr),i.copy(t),i.x+=Rl.x,i.y+=Rl.y,i.applyMatrix4(b0)}class of extends Is{constructor(t=null,e=1,n=1,s,o,a,r,l,c=Ls,u=Ls,f,g){super(null,a,r,l,c,u,s,o,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Kr=new Pn,qd=new Pn,Tc=[],Yd=new Lo,Ux=new Pn,Il=new sn,Dl=new Xo;class ci extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ux)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Lo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Yd.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Yd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Dl.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Dl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Il.geometry=this.geometry,Il.material=this.material,Il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(n),t.ray.intersectsSphere(Dl)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Kr),qd.multiplyMatrices(n,Kr),Il.matrixWorld=qd,Il.raycast(t,Tc);for(let a=0,r=Tc.length;a<r;a++){const l=Tc[a];l.instanceId=o,l.object=this,e.push(l)}Tc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new of(new Float32Array(s*this.count),s,this.count,oh,$o));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kh=new y,zx=new y,Nx=new Yn;class Fa{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Kh.subVectors(n,e).cross(zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nx.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const tr=new Xo,Ac=new y;class ol{constructor(t=new Fa,e=new Fa,n=new Fa,s=new Fa,o=new Fa,a=new Fa){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ua){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],u=s[5],f=s[6],g=s[7],x=s[8],_=s[9],v=s[10],d=s[11],m=s[12],A=s[13],C=s[14],w=s[15];if(n[0].setComponents(l-o,g-c,d-x,w-m).normalize(),n[1].setComponents(l+o,g+c,d+x,w+m).normalize(),n[2].setComponents(l+a,g+u,d+_,w+A).normalize(),n[3].setComponents(l-a,g-u,d-_,w-A).normalize(),n[4].setComponents(l-r,g-f,d-v,w-C).normalize(),e===ua)n[5].setComponents(l+r,g+f,d+v,w+C).normalize();else if(e===Jc)n[5].setComponents(r,f,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){return tr.center.set(0,0,0),tr.radius=.7071067811865476,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ac.x=s.normal.x>0?t.max.x:t.min.x,Ac.y=s.normal.y>0?t.max.y:t.min.y,Ac.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class E0 extends qa{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zd=new Pn,af=new ah,Cc=new Xo,Pc=new y;class T0 extends ns{constructor(t=new ai,e=new E0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=o,t.ray.intersectsSphere(Cc)===!1)return;Zd.copy(s).invert(),af.copy(t.ray).applyMatrix4(Zd);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,f=n.attributes.position;if(c!==null){const g=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let _=g,v=x;_<v;_++){const d=c.getX(_);Pc.fromBufferAttribute(f,d),jd(Pc,d,l,s,t,e,this)}}else{const g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=g,v=x;_<v;_++)Pc.fromBufferAttribute(f,_),jd(Pc,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function jd(i,t,e,n,s,o,a){const r=af.distanceSqToPoint(i);if(r<e){const l=new y;af.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class eh extends Is{constructor(t,e,n,s,o,a,r,l,c){super(t,e,n,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Af extends Is{constructor(t,e,n,s,o,a,r,l,c,u=pr){if(u!==pr&&u!==hl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===pr&&(n=Wa),n===void 0&&u===hl&&(n=cl),super(null,s,o,a,r,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Ls,this.minFilter=l!==void 0?l:Ls,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fx{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const u=n[s],g=n[s+1]-u,x=(a-u)/g;return(s+x)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new ln:new y);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new y,s=[],o=[],a=[],r=new y,l=new Pn;for(let x=0;x<=t;x++){const _=x/t;s[x]=this.getTangentAt(_,new y)}o[0]=new y,a[0]=new y;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),g<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),a[x]=a[x-1].clone(),r.crossVectors(s[x-1],s[x]),r.length()>Number.EPSILON){r.normalize();const _=Math.acos(Qn(s[x-1].dot(s[x]),-1,1));o[x].applyMatrix4(l.makeRotationAxis(r,_))}a[x].crossVectors(s[x],o[x])}if(e===!0){let x=Math.acos(Qn(o[0].dot(o[t]),-1,1));x/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(x=-x);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(s[_],x*_)),a[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Cf(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,u,f){let g=(a-o)/c-(r-o)/(c+u)+(r-a)/u,x=(r-a)/u-(l-a)/(u+f)+(l-r)/f;g*=u,x*=u,s(a,r,g,x)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Rc=new y,$h=new Cf,Qh=new Cf,Jh=new Cf;class Bx extends Fx{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new y){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,u;this.closed||r>0?c=s[(r-1)%o]:(Rc.subVectors(s[0],s[1]).add(s[0]),c=Rc);const f=s[r%o],g=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(Rc.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),x),v=Math.pow(f.distanceToSquared(g),x),d=Math.pow(g.distanceToSquared(u),x);v<1e-4&&(v=1),_<1e-4&&(_=v),d<1e-4&&(d=v),$h.initNonuniformCatmullRom(c.x,f.x,g.x,u.x,_,v,d),Qh.initNonuniformCatmullRom(c.y,f.y,g.y,u.y,_,v,d),Jh.initNonuniformCatmullRom(c.z,f.z,g.z,u.z,_,v,d)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,f.x,g.x,u.x,this.tension),Qh.initCatmullRom(c.y,f.y,g.y,u.y,this.tension),Jh.initCatmullRom(c.z,f.z,g.z,u.z,this.tension));return n.set($h.calc(l),Qh.calc(l),Jh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Pf extends ai{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],c=new y,u=new ln;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){const x=n+f/e*s;c.x=t*Math.cos(x),c.y=t*Math.sin(x),a.push(c.x,c.y,c.z),r.push(0,0,1),u.x=(a[g]/t+1)/2,u.y=(a[g+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new li(a,3)),this.setAttribute("normal",new li(r,3)),this.setAttribute("uv",new li(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ai extends ai{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],g=[],x=[];let _=0;const v=[],d=n/2;let m=0;A(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new li(f,3)),this.setAttribute("normal",new li(g,3)),this.setAttribute("uv",new li(x,2));function A(){const w=new y,P=new y;let R=0;const z=(e-t)/n;for(let L=0;L<=o;L++){const b=[],S=L/o,U=S*(e-t)+t;for(let Y=0;Y<=s;Y++){const Z=Y/s,Q=Z*l+r,nt=Math.sin(Q),j=Math.cos(Q);P.x=U*nt,P.y=-S*n+d,P.z=U*j,f.push(P.x,P.y,P.z),w.set(nt,z,j).normalize(),g.push(w.x,w.y,w.z),x.push(Z,1-S),b.push(_++)}v.push(b)}for(let L=0;L<s;L++)for(let b=0;b<o;b++){const S=v[b][L],U=v[b+1][L],Y=v[b+1][L+1],Z=v[b][L+1];(t>0||b!==0)&&(u.push(S,U,Z),R+=3),(e>0||b!==o-1)&&(u.push(U,Y,Z),R+=3)}c.addGroup(m,R,0),m+=R}function C(w){const P=_,R=new ln,z=new y;let L=0;const b=w===!0?t:e,S=w===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,d*S,0),g.push(0,S,0),x.push(.5,.5),_++;const U=_;for(let Y=0;Y<=s;Y++){const Q=Y/s*l+r,nt=Math.cos(Q),j=Math.sin(Q);z.x=b*j,z.y=d*S,z.z=b*nt,f.push(z.x,z.y,z.z),g.push(0,S,0),R.x=nt*.5+.5,R.y=j*.5*S+.5,x.push(R.x,R.y),_++}for(let Y=0;Y<s;Y++){const Z=P+Y,Q=U+Y;w===!0?u.push(Q,Q+1,Z):u.push(Q+1,Q,Z),L+=3}c.addGroup(m,L,w===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends Ai{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Ao(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rh extends ai{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),c(n),u(),this.setAttribute("position",new li(o,3)),this.setAttribute("normal",new li(o.slice(),3)),this.setAttribute("uv",new li(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(A){const C=new y,w=new y,P=new y;for(let R=0;R<e.length;R+=3)x(e[R+0],C),x(e[R+1],w),x(e[R+2],P),l(C,w,P,A)}function l(A,C,w,P){const R=P+1,z=[];for(let L=0;L<=R;L++){z[L]=[];const b=A.clone().lerp(w,L/R),S=C.clone().lerp(w,L/R),U=R-L;for(let Y=0;Y<=U;Y++)Y===0&&L===R?z[L][Y]=b:z[L][Y]=b.clone().lerp(S,Y/U)}for(let L=0;L<R;L++)for(let b=0;b<2*(R-L)-1;b++){const S=Math.floor(b/2);b%2===0?(g(z[L][S+1]),g(z[L+1][S]),g(z[L][S])):(g(z[L][S+1]),g(z[L+1][S+1]),g(z[L+1][S]))}}function c(A){const C=new y;for(let w=0;w<o.length;w+=3)C.x=o[w+0],C.y=o[w+1],C.z=o[w+2],C.normalize().multiplyScalar(A),o[w+0]=C.x,o[w+1]=C.y,o[w+2]=C.z}function u(){const A=new y;for(let C=0;C<o.length;C+=3){A.x=o[C+0],A.y=o[C+1],A.z=o[C+2];const w=d(A)/2/Math.PI+.5,P=m(A)/Math.PI+.5;a.push(w,1-P)}_(),f()}function f(){for(let A=0;A<a.length;A+=6){const C=a[A+0],w=a[A+2],P=a[A+4],R=Math.max(C,w,P),z=Math.min(C,w,P);R>.9&&z<.1&&(C<.2&&(a[A+0]+=1),w<.2&&(a[A+2]+=1),P<.2&&(a[A+4]+=1))}}function g(A){o.push(A.x,A.y,A.z)}function x(A,C){const w=A*3;C.x=t[w+0],C.y=t[w+1],C.z=t[w+2]}function _(){const A=new y,C=new y,w=new y,P=new y,R=new ln,z=new ln,L=new ln;for(let b=0,S=0;b<o.length;b+=9,S+=6){A.set(o[b+0],o[b+1],o[b+2]),C.set(o[b+3],o[b+4],o[b+5]),w.set(o[b+6],o[b+7],o[b+8]),R.set(a[S+0],a[S+1]),z.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),P.copy(A).add(C).add(w).divideScalar(3);const U=d(P);v(R,S+0,A,U),v(z,S+2,C,U),v(L,S+4,w,U)}}function v(A,C,w,P){P<0&&A.x===1&&(a[C]=A.x-1),w.x===0&&w.z===0&&(a[C]=P/2/Math.PI+.5)}function d(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.vertices,t.indices,t.radius,t.details)}}class Po extends rh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Po(t.radius,t.detail)}}class Rf extends rh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rf(t.radius,t.detail)}}class Xl extends ai{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,u=l+1,f=t/r,g=e/l,x=[],_=[],v=[],d=[];for(let m=0;m<u;m++){const A=m*g-a;for(let C=0;C<c;C++){const w=C*f-o;_.push(w,-A,0),v.push(0,0,1),d.push(C/r),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<r;A++){const C=A+c*m,w=A+c*(m+1),P=A+1+c*(m+1),R=A+1+c*m;x.push(C,w,R),x.push(w,P,R)}this.setIndex(x),this.setAttribute("position",new li(_,3)),this.setAttribute("normal",new li(v,3)),this.setAttribute("uv",new li(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.width,t.height,t.widthSegments,t.heightSegments)}}class ql extends ai{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const u=[],f=new y,g=new y,x=[],_=[],v=[],d=[];for(let m=0;m<=n;m++){const A=[],C=m/n;let w=0;m===0&&a===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let P=0;P<=e;P++){const R=P/e;f.x=-t*Math.cos(s+R*o)*Math.sin(a+C*r),f.y=t*Math.cos(a+C*r),f.z=t*Math.sin(s+R*o)*Math.sin(a+C*r),_.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),d.push(R+w,1-C),A.push(c++)}u.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){const C=u[m][A+1],w=u[m][A],P=u[m+1][A],R=u[m+1][A+1];(m!==0||a>0)&&x.push(C,w,R),(m!==n-1||l<Math.PI)&&x.push(w,P,R)}this.setIndex(x),this.setAttribute("position",new li(_,3)),this.setAttribute("normal",new li(v,3)),this.setAttribute("uv",new li(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Lf extends ai{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],c=[],u=new y,f=new y,g=new y;for(let x=0;x<=n;x++)for(let _=0;_<=s;_++){const v=_/s*o,d=x/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),r.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),l.push(g.x,g.y,g.z),c.push(_/s),c.push(x/n)}for(let x=1;x<=n;x++)for(let _=1;_<=s;_++){const v=(s+1)*x+_-1,d=(s+1)*(x-1)+_-1,m=(s+1)*(x-1)+_,A=(s+1)*x+_;a.push(v,d,A),a.push(d,m,A)}this.setIndex(a),this.setAttribute("position",new li(r,3)),this.setAttribute("normal",new li(l,3)),this.setAttribute("uv",new li(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $n extends qa{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=h0,this.normalScale=new ln(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class A0 extends qa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ox extends qa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Kd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class kx{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){r++,o===!1&&s.onStart!==void 0&&s.onStart(u,a,r),o=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=c.length;f<g;f+=2){const x=c[f],_=c[f+1];if(x.global&&(x.lastIndex=0),x.test(u))return _}return null}}}const Vx=new kx;class If{constructor(t){this.manager=t!==void 0?t:Vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}If.DEFAULT_MATERIAL_NAME="__DEFAULT";class Gx extends If{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=Kd.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Hl("img");function l(){u(),Kd.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(f){u(),s&&s(f),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Hx extends If{constructor(t){super(t)}load(t,e,n,s){const o=new Is,a=new Gx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Df extends ns{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wx extends Df{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ns.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tu=new Pn,$d=new y,Qd=new y;class C0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ln(512,512),this.map=null,this.mapPass=null,this.matrix=new Pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new ln(1,1),this._viewportCount=1,this._viewports=[new Ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jd=new Pn,Ul=new y,eu=new y;class Xx extends C0{constructor(){super(new mo(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ln(4,2),this._viewportCount=6,this._viewports=[new Ci(2,1,1,1),new Ci(0,1,1,1),new Ci(3,1,1,1),new Ci(1,1,1,1),new Ci(3,0,1,1),new Ci(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ul.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ul),eu.copy(n.position),eu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(eu),n.updateMatrixWorld(),s.makeTranslation(-Ul.x,-Ul.y,-Ul.z),Jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd)}}class qx extends Df{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lh extends M0{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yx extends C0{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tp extends Df{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ns.DEFAULT_UP),this.updateMatrix(),this.target=new ns,this.shadow=new Yx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zx extends ai{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class jx extends mo{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const ep=new Pn;class Uf{constructor(t,e,n=0,s=1/0){this.ray=new ah(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ef,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ep.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(t,e=!0,n=[]){return rf(t,this,n,e),n.sort(np),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)rf(t[s],this,n,e);return n.sort(np),n}}function np(i,t){return i.distance-t.distance}function rf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let a=0,r=o.length;a<r;a++)rf(o[a],t,e,!0)}}class nh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kx extends mr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ip(i,t,e,n){const s=$x(n);switch(e){case i0:return i*t;case o0:return i*t;case a0:return i*t*2;case oh:return i*t/s.components*s.byteLength;case Mf:return i*t/s.components*s.byteLength;case r0:return i*t*2/s.components*s.byteLength;case yf:return i*t*2/s.components*s.byteLength;case s0:return i*t*3/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case wf:return i*t*4/s.components*s.byteLength;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Iu:case Uu:return Math.max(i,16)*Math.max(t,8)/4;case Lu:case Du:return Math.max(i,8)*Math.max(t,8)/2;case zu:case Nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ou:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ku:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ju:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $u:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Qu:case Ju:return Math.ceil(i/4)*Math.ceil(t/4)*16;case l0:case tf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ef:case nf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $x(i){switch(i){case Wo:case t0:return{byteLength:1,components:1};case Vl:case e0:case fl:return{byteLength:2,components:1};case _f:case vf:return{byteLength:2,components:4};case Wa:case xf:case $o:return{byteLength:4,components:1};case n0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function P0(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Qx(i){const t=new WeakMap;function e(r,l){const c=r.array,u=r.usage,f=c.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,c,u),r.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,r),f.length===0)i.bufferSubData(c,0,u);else{f.sort((x,_)=>x.start-_.start);let g=0;for(let x=1;x<f.length;x++){const _=f[g],v=f[x];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++g,f[g]=v)}f.length=g+1;for(let x=0,_=f.length;x<_;x++){const v=f[x];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}var Jx=`#ifdef USE_ALPHAHASH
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
}`,qn={alphahash_fragment:Jx,alphahash_pars_fragment:t_,alphamap_fragment:e_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:o_,aomap_pars_fragment:a_,batching_pars_vertex:r_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:f_,bumpmap_pars_fragment:d_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:x_,color_fragment:__,color_pars_fragment:v_,color_pars_vertex:M_,color_vertex:y_,common:w_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:b_,displacementmap_pars_vertex:E_,displacementmap_vertex:T_,emissivemap_fragment:A_,emissivemap_pars_fragment:C_,colorspace_fragment:P_,colorspace_pars_fragment:R_,envmap_fragment:L_,envmap_common_pars_fragment:I_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:X_,envmap_vertex:z_,fog_vertex:N_,fog_pars_vertex:F_,fog_fragment:B_,fog_pars_fragment:O_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:V_,lights_lambert_fragment:G_,lights_lambert_pars_fragment:H_,lights_pars_begin:W_,lights_toon_fragment:q_,lights_toon_pars_fragment:Y_,lights_phong_fragment:Z_,lights_phong_pars_fragment:j_,lights_physical_fragment:K_,lights_physical_pars_fragment:$_,lights_fragment_begin:Q_,lights_fragment_maps:J_,lights_fragment_end:tv,logdepthbuf_fragment:ev,logdepthbuf_pars_fragment:nv,logdepthbuf_pars_vertex:iv,logdepthbuf_vertex:sv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:rv,map_particle_pars_fragment:lv,metalnessmap_fragment:cv,metalnessmap_pars_fragment:hv,morphinstance_vertex:uv,morphcolor_vertex:fv,morphnormal_vertex:dv,morphtarget_pars_vertex:pv,morphtarget_vertex:mv,normal_fragment_begin:gv,normal_fragment_maps:xv,normal_pars_fragment:_v,normal_pars_vertex:vv,normal_vertex:Mv,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Ev,opaque_fragment:Tv,packing:Av,premultiplied_alpha_fragment:Cv,project_vertex:Pv,dithering_fragment:Rv,dithering_pars_fragment:Lv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:zv,shadowmap_vertex:Nv,shadowmask_pars_fragment:Fv,skinbase_vertex:Bv,skinning_pars_vertex:Ov,skinning_vertex:kv,skinnormal_vertex:Vv,specularmap_fragment:Gv,specularmap_pars_fragment:Hv,tonemapping_fragment:Wv,tonemapping_pars_fragment:Xv,transmission_fragment:qv,transmission_pars_fragment:Yv,uv_pars_fragment:Zv,uv_pars_vertex:jv,uv_vertex:Kv,worldpos_vertex:$v,background_vert:Qv,background_frag:Jv,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:o1,distanceRGBA_vert:a1,distanceRGBA_frag:r1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:x1,meshnormal_vert:_1,meshnormal_frag:v1,meshphong_vert:M1,meshphong_frag:y1,meshphysical_vert:w1,meshphysical_frag:S1,meshtoon_vert:b1,meshtoon_frag:E1,points_vert:T1,points_frag:A1,shadow_vert:C1,shadow_frag:P1,sprite_vert:R1,sprite_frag:L1},Ye={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yn},alphaMap:{value:null},alphaMapTransform:{value:new Yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yn}},envmap:{envMap:{value:null},envMapRotation:{value:new Yn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yn},normalScale:{value:new ln(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yn},alphaTest:{value:0},uvTransform:{value:new Yn}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ln(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yn},alphaMap:{value:null},alphaMapTransform:{value:new Yn},alphaTest:{value:0}}},jo={basic:{uniforms:Ys([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:qn.meshbasic_vert,fragmentShader:qn.meshbasic_frag},lambert:{uniforms:Ys([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ut(0)}}]),vertexShader:qn.meshlambert_vert,fragmentShader:qn.meshlambert_frag},phong:{uniforms:Ys([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:qn.meshphong_vert,fragmentShader:qn.meshphong_frag},standard:{uniforms:Ys([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qn.meshphysical_vert,fragmentShader:qn.meshphysical_frag},toon:{uniforms:Ys([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Ut(0)}}]),vertexShader:qn.meshtoon_vert,fragmentShader:qn.meshtoon_frag},matcap:{uniforms:Ys([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:qn.meshmatcap_vert,fragmentShader:qn.meshmatcap_frag},points:{uniforms:Ys([Ye.points,Ye.fog]),vertexShader:qn.points_vert,fragmentShader:qn.points_frag},dashed:{uniforms:Ys([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qn.linedashed_vert,fragmentShader:qn.linedashed_frag},depth:{uniforms:Ys([Ye.common,Ye.displacementmap]),vertexShader:qn.depth_vert,fragmentShader:qn.depth_frag},normal:{uniforms:Ys([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:qn.meshnormal_vert,fragmentShader:qn.meshnormal_frag},sprite:{uniforms:Ys([Ye.sprite,Ye.fog]),vertexShader:qn.sprite_vert,fragmentShader:qn.sprite_frag},background:{uniforms:{uvTransform:{value:new Yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qn.background_vert,fragmentShader:qn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yn}},vertexShader:qn.backgroundCube_vert,fragmentShader:qn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qn.cube_vert,fragmentShader:qn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qn.equirect_vert,fragmentShader:qn.equirect_frag},distanceRGBA:{uniforms:Ys([Ye.common,Ye.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qn.distanceRGBA_vert,fragmentShader:qn.distanceRGBA_frag},shadow:{uniforms:Ys([Ye.lights,Ye.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:qn.shadow_vert,fragmentShader:qn.shadow_frag}};jo.physical={uniforms:Ys([jo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yn},clearcoatNormalScale:{value:new ln(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yn},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yn},transmissionSamplerSize:{value:new ln},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yn},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yn},anisotropyVector:{value:new ln},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yn}}]),vertexShader:qn.meshphysical_vert,fragmentShader:qn.meshphysical_frag};const Lc={r:0,b:0,g:0},er=new Gs,I1=new Pn;function D1(i,t,e,n,s,o,a){const r=new Ut(0);let l=o===!0?0:1,c,u,f=null,g=0,x=null;function _(C){let w=C.isScene===!0?C.background:null;return w&&w.isTexture&&(w=(C.backgroundBlurriness>0?e:t).get(w)),w}function v(C){let w=!1;const P=_(C);P===null?m(r,l):P&&P.isColor&&(m(P,1),w=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(C,w){const P=_(w);P&&(P.isCubeTexture||P.mapping===sh)?(u===void 0&&(u=new sn(new We(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:ul(jo.backgroundCube.uniforms),vertexShader:jo.backgroundCube.vertexShader,fragmentShader:jo.backgroundCube.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,z,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),er.copy(w.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(er)),u.material.toneMapped=xi.getTransfer(P.colorSpace)!==Ri,(f!==P||g!==P.version||x!==i.toneMapping)&&(u.material.needsUpdate=!0,f=P,g=P.version,x=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new sn(new Xl(2,2),new ds({name:"BackgroundMaterial",uniforms:ul(jo.background.uniforms),vertexShader:jo.background.vertexShader,fragmentShader:jo.background.fragmentShader,side:Ro,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=xi.getTransfer(P.colorSpace)!==Ri,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||g!==P.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,f=P,g=P.version,x=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function m(C,w){C.getRGB(Lc,_0(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,w,a)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(C,w=1){r.set(C),l=w,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,m(r,l)},render:v,addToRenderList:d,dispose:A}}function U1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null);let o=s,a=!1;function r(S,U,Y,Z,Q){let nt=!1;const j=f(Z,Y,U);o!==j&&(o=j,c(o.object)),nt=x(S,Z,Y,Q),nt&&_(S,Z,Y,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,w(S,U,Y,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,U,Y){const Z=Y.wireframe===!0;let Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let nt=Q[U.id];nt===void 0&&(nt={},Q[U.id]=nt);let j=nt[Z];return j===void 0&&(j=g(l()),nt[Z]=j),j}function g(S){const U=[],Y=[],Z=[];for(let Q=0;Q<e;Q++)U[Q]=0,Y[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:Z,object:S,attributes:{},index:null}}function x(S,U,Y,Z){const Q=o.attributes,nt=U.attributes;let j=0;const lt=Y.getAttributes();for(const X in lt)if(lt[X].location>=0){const B=Q[X];let G=nt[X];if(G===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;j++}return o.attributesNum!==j||o.index!==Z}function _(S,U,Y,Z){const Q={},nt=U.attributes;let j=0;const lt=Y.getAttributes();for(const X in lt)if(lt[X].location>=0){let B=nt[X];B===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(B=S.instanceColor));const G={};G.attribute=B,B&&B.data&&(G.data=B.data),Q[X]=G,j++}o.attributes=Q,o.attributesNum=j,o.index=Z}function v(){const S=o.newAttributes;for(let U=0,Y=S.length;U<Y;U++)S[U]=0}function d(S){m(S,0)}function m(S,U){const Y=o.newAttributes,Z=o.enabledAttributes,Q=o.attributeDivisors;Y[S]=1,Z[S]===0&&(i.enableVertexAttribArray(S),Z[S]=1),Q[S]!==U&&(i.vertexAttribDivisor(S,U),Q[S]=U)}function A(){const S=o.newAttributes,U=o.enabledAttributes;for(let Y=0,Z=U.length;Y<Z;Y++)U[Y]!==S[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function C(S,U,Y,Z,Q,nt,j){j===!0?i.vertexAttribIPointer(S,U,Y,Q,nt):i.vertexAttribPointer(S,U,Y,Z,Q,nt)}function w(S,U,Y,Z){v();const Q=Z.attributes,nt=Y.getAttributes(),j=U.defaultAttributeValues;for(const lt in nt){const X=nt[lt];if(X.location>=0){let N=Q[lt];if(N===void 0&&(lt==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),lt==="instanceColor"&&S.instanceColor&&(N=S.instanceColor)),N!==void 0){const B=N.normalized,G=N.itemSize,ot=t.get(N);if(ot===void 0)continue;const st=ot.buffer,K=ot.type,W=ot.bytesPerElement,rt=K===i.INT||K===i.UNSIGNED_INT||N.gpuType===xf;if(N.isInterleavedBufferAttribute){const _t=N.data,dt=_t.stride,bt=N.offset;if(_t.isInstancedInterleavedBuffer){for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht,_t.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ht=0;ht<X.locationSize;ht++)d(X.location+ht);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ht=0;ht<X.locationSize;ht++)C(X.location+ht,G/X.locationSize,K,B,dt*W,(bt+G/X.locationSize*ht)*W,rt)}else{if(N.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t,N.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let _t=0;_t<X.locationSize;_t++)d(X.location+_t);i.bindBuffer(i.ARRAY_BUFFER,st);for(let _t=0;_t<X.locationSize;_t++)C(X.location+_t,G/X.locationSize,K,B,G*W,G/X.locationSize*_t*W,rt)}}else if(j!==void 0){const B=j[lt];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(X.location,B);break;case 3:i.vertexAttrib3fv(X.location,B);break;case 4:i.vertexAttrib4fv(X.location,B);break;default:i.vertexAttrib1fv(X.location,B)}}}}A()}function P(){L();for(const S in n){const U=n[S];for(const Y in U){const Z=U[Y];for(const Q in Z)u(Z[Q].object),delete Z[Q];delete U[Y]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;const U=n[S.id];for(const Y in U){const Z=U[Y];for(const Q in Z)u(Z[Q].object),delete Z[Q];delete U[Y]}delete n[S.id]}function z(S){for(const U in n){const Y=n[U];if(Y[S.id]===void 0)continue;const Z=Y[S.id];for(const Q in Z)u(Z[Q].object),delete Z[Q];delete Y[S.id]}}function L(){b(),a=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:z,initAttributes:v,enableAttribute:d,disableUnusedAttributes:A}}function z1(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function r(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_];e.update(x,n,1)}function l(c,u,f,g){if(f===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<c.length;_++)a(c[_],u[_],g[_]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,u,0,g,0,f);let _=0;for(let v=0;v<f;v++)_+=u[v]*g[v];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function N1(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==xo&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(z){const L=z===fl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Wo&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==$o&&!L)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:w,vertexTextures:P,maxSamples:R}}function F1(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new Fa,r=new Yn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){const x=f.length!==0||g||n!==0||s;return s=g,n=f.length,x},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,x){const _=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||o&&!d)o?u(null):c();else{const A=o?0:n,C=A*4;let w=m.clippingState||null;l.value=w,w=u(_,g,C,x);for(let P=0;P!==C;++P)w[P]=e[P];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,g,x,_){const v=f!==null?f.length:0;let d=null;if(v!==0){if(d=l.value,_!==!0||d===null){const m=x+v*4,A=g.matrixWorldInverse;r.getNormalMatrix(A),(d===null||d.length<m)&&(d=new Float32Array(m));for(let C=0,w=x;C!==v;++C,w+=4)a.copy(f[C]).applyMatrix4(A,r),a.normal.toArray(d,w),d[w+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function B1(i){let t=new WeakMap;function e(a,r){return r===Cu?a.mapping=rl:r===Pu&&(a.mapping=ll),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Cu||r===Pu)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rx(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const il=4,sp=[.125,.215,.35,.446,.526,.582],ur=20,nu=new lh,op=new Ut;let iu=null,su=0,ou=0,au=!1;const cr=(1+Math.sqrt(5))/2,$r=1/cr,ap=[new y(-cr,$r,0),new y(cr,$r,0),new y(-$r,0,cr),new y($r,0,cr),new y(0,cr,-$r),new y(0,cr,$r),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)],O1=new y;class rp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=O1}=o;iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(iu,su,ou),this._renderer.xr.enabled=au,t.scissorTest=!1,Ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rl||t.mapping===ll?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fs,minFilter:fs,generateMipmaps:!1,type:fl,format:xo,colorSpace:Xa,depthBuffer:!1},s=lp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k1(o)),this._blurMaterial=V1(o,t,e)}return s}_compileMaterial(t){const e=new sn(this._lodPlanes[0],t);this._renderer.compile(e,nu)}_sceneToCubeUV(t,e,n,s,o){const l=new mo(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,x=f.toneMapping;f.getClearColor(op),f.toneMapping=Ha,f.autoClear=!1;const _=new Ko({name:"PMREM.Background",side:Zs,depthWrite:!1,depthTest:!1}),v=new sn(new We,_);let d=!1;const m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,d=!0):(_.color.copy(op),d=!0);for(let A=0;A<6;A++){const C=A%3;C===0?(l.up.set(0,c[A],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[A],o.y,o.z)):C===1?(l.up.set(0,0,c[A]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[A],o.z)):(l.up.set(0,c[A],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[A]));const w=this._cubeSize;Ic(s,C*w,A>2?w:0,w,w),f.setRenderTarget(s),d&&f.render(v,l),f.render(t,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=x,f.autoClear=g,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===rl||t.mapping===ll;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new sn(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;Ic(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,nu)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=ap[(s-o-1)%ap.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new sn(this._lodPlanes[s],c),g=c.uniforms,x=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*ur-1),v=o/_,d=isFinite(o)?1+Math.floor(u*v):ur;d>ur&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ur}`);const m=[];let A=0;for(let z=0;z<ur;++z){const L=z/v,b=Math.exp(-L*L/2);m.push(b),z===0?A+=b:z<d&&(A+=2*b)}for(let z=0;z<m.length;z++)m[z]=m[z]/A;g.envMap.value=t.texture,g.samples.value=d,g.weights.value=m,g.latitudinal.value=a==="latitudinal",r&&(g.poleAxis.value=r);const{_lodMax:C}=this;g.dTheta.value=_,g.mipInt.value=C-n;const w=this._sizeLods[s],P=3*w*(s>C-il?s-C+il:0),R=4*(this._cubeSize-w);Ic(e,P,R,3*w,2*w),l.setRenderTarget(e),l.render(f,nu)}}function k1(i){const t=[],e=[],n=[];let s=i;const o=i-il+1+sp.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-il?l=sp[a-i+il-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),u=-c,f=1+c,g=[u,u,f,u,f,f,u,u,f,f,u,f],x=6,_=6,v=3,d=2,m=1,A=new Float32Array(v*_*x),C=new Float32Array(d*_*x),w=new Float32Array(m*_*x);for(let R=0;R<x;R++){const z=R%3*2/3-1,L=R>2?0:-1,b=[z,L,0,z+2/3,L,0,z+2/3,L+1,0,z,L,0,z+2/3,L+1,0,z,L+1,0];A.set(b,v*_*R),C.set(g,d*_*R);const S=[R,R,R,R,R,R];w.set(S,m*_*R)}const P=new ai;P.setAttribute("position",new Ze(A,v)),P.setAttribute("uv",new Ze(C,d)),P.setAttribute("faceIndex",new Ze(w,m)),t.push(P),s>il&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lp(i,t,e){const n=new pa(i,t,e);return n.texture.mapping=sh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ic(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function V1(i,t,e){const n=new Float32Array(ur),s=new y(0,1,0);return new ds({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zf(),fragmentShader:`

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
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function cp(){return new ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zf(),fragmentShader:`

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
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function hp(){return new ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ga,depthTest:!1,depthWrite:!1})}function zf(){return`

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
	`}function G1(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Cu||l===Pu,u=l===rl||l===ll;if(c||u){let f=t.get(r);const g=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==g)return e===null&&(e=new rp(i)),f=c?e.fromEquirectangular(r,f):e.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const x=r.image;return c&&x&&x.height>0||u&&x&&s(x)?(e===null&&(e=new rp(i)),f=c?e.fromEquirectangular(r):e.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",o),f.texture):null}}}return r}function s(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function H1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W1(i,t,e,n){const s={},o=new WeakMap;function a(f){const g=f.target;g.index!==null&&t.remove(g.index);for(const _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete s[g.id];const x=o.get(g);x&&(t.remove(x),o.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function r(f,g){return s[g.id]===!0||(g.addEventListener("dispose",a),s[g.id]=!0,e.memory.geometries++),g}function l(f){const g=f.attributes;for(const x in g)t.update(g[x],i.ARRAY_BUFFER)}function c(f){const g=[],x=f.index,_=f.attributes.position;let v=0;if(x!==null){const A=x.array;v=x.version;for(let C=0,w=A.length;C<w;C+=3){const P=A[C+0],R=A[C+1],z=A[C+2];g.push(P,R,R,z,z,P)}}else if(_!==void 0){const A=_.array;v=_.version;for(let C=0,w=A.length/3-1;C<w;C+=3){const P=C+0,R=C+1,z=C+2;g.push(P,R,R,z,z,P)}}else return;const d=new(d0(g)?x0:g0)(g,1);d.version=v;const m=o.get(f);m&&t.remove(m),o.set(f,d)}function u(f){const g=o.get(f);if(g){const x=f.index;x!==null&&g.version<x.version&&c(f)}else c(f);return o.get(f)}return{get:r,update:l,getWireframeAttribute:u}}function X1(i,t,e){let n;function s(g){n=g}let o,a;function r(g){o=g.type,a=g.bytesPerElement}function l(g,x){i.drawElements(n,x,o,g*a),e.update(x,n,1)}function c(g,x,_){_!==0&&(i.drawElementsInstanced(n,x,o,g*a,_),e.update(x,n,_))}function u(g,x,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,g,0,_);let d=0;for(let m=0;m<_;m++)d+=x[m];e.update(d,n,1)}function f(g,x,_,v){if(_===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<g.length;m++)c(g[m]/a,x[m],v[m]);else{d.multiDrawElementsInstancedWEBGL(n,x,0,o,g,0,v,0,_);let m=0;for(let A=0;A<_;A++)m+=x[A]*v[A];e.update(m,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function q1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y1(i,t,e){const n=new WeakMap,s=new Ci;function o(a,r,l){const c=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let g=n.get(r);if(g===void 0||g.count!==f){let S=function(){L.dispose(),n.delete(r),r.removeEventListener("dispose",S)};var x=S;g!==void 0&&g.texture.dispose();const _=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,d=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],A=r.morphAttributes.normal||[],C=r.morphAttributes.color||[];let w=0;_===!0&&(w=1),v===!0&&(w=2),d===!0&&(w=3);let P=r.attributes.position.count*w,R=1;P>t.maxTextureSize&&(R=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const z=new Float32Array(P*R*4*f),L=new p0(z,P,R,f);L.type=$o,L.needsUpdate=!0;const b=w*4;for(let U=0;U<f;U++){const Y=m[U],Z=A[U],Q=C[U],nt=P*R*4*U;for(let j=0;j<Y.count;j++){const lt=j*b;_===!0&&(s.fromBufferAttribute(Y,j),z[nt+lt+0]=s.x,z[nt+lt+1]=s.y,z[nt+lt+2]=s.z,z[nt+lt+3]=0),v===!0&&(s.fromBufferAttribute(Z,j),z[nt+lt+4]=s.x,z[nt+lt+5]=s.y,z[nt+lt+6]=s.z,z[nt+lt+7]=0),d===!0&&(s.fromBufferAttribute(Q,j),z[nt+lt+8]=s.x,z[nt+lt+9]=s.y,z[nt+lt+10]=s.z,z[nt+lt+11]=Q.itemSize===4?s.w:1)}}g={count:f,texture:L,size:new ln(P,R)},n.set(r,g),r.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const v=r.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function Z1(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==c&&(g.update(),s.set(g,c))}return f}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}const R0=new Is,up=new Af(1,1),L0=new p0,I0=new px,D0=new y0,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function dl(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=fp[s];if(o===void 0&&(o=new Float32Array(s),fp[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function ps(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ms(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ch(i,t){let e=dp[t];e===void 0&&(e=new Int32Array(t),dp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ps(e,t))return;i.uniform2fv(this.addr,t),ms(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ps(e,t))return;i.uniform3fv(this.addr,t),ms(e,t)}}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ps(e,t))return;i.uniform4fv(this.addr,t),ms(e,t)}}function J1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ps(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ms(e,t)}else{if(ps(e,n))return;gp.set(n),i.uniformMatrix2fv(this.addr,!1,gp),ms(e,n)}}function tM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ps(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ms(e,t)}else{if(ps(e,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),ms(e,n)}}function eM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ps(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ms(e,t)}else{if(ps(e,n))return;pp.set(n),i.uniformMatrix4fv(this.addr,!1,pp),ms(e,n)}}function nM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ps(e,t))return;i.uniform2iv(this.addr,t),ms(e,t)}}function sM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ps(e,t))return;i.uniform3iv(this.addr,t),ms(e,t)}}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ps(e,t))return;i.uniform4iv(this.addr,t),ms(e,t)}}function aM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ps(e,t))return;i.uniform2uiv(this.addr,t),ms(e,t)}}function lM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ps(e,t))return;i.uniform3uiv(this.addr,t),ms(e,t)}}function cM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ps(e,t))return;i.uniform4uiv(this.addr,t),ms(e,t)}}function hM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(up.compareFunction=f0,o=up):o=R0,e.setTexture2D(t||o,s)}function uM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||I0,s)}function fM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||D0,s)}function dM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||L0,s)}function pM(i){switch(i){case 5126:return j1;case 35664:return K1;case 35665:return $1;case 35666:return Q1;case 35674:return J1;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return rM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}function mM(i,t){i.uniform1fv(this.addr,t)}function gM(i,t){const e=dl(t,this.size,2);i.uniform2fv(this.addr,e)}function xM(i,t){const e=dl(t,this.size,3);i.uniform3fv(this.addr,e)}function _M(i,t){const e=dl(t,this.size,4);i.uniform4fv(this.addr,e)}function vM(i,t){const e=dl(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function MM(i,t){const e=dl(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yM(i,t){const e=dl(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wM(i,t){i.uniform1iv(this.addr,t)}function SM(i,t){i.uniform2iv(this.addr,t)}function bM(i,t){i.uniform3iv(this.addr,t)}function EM(i,t){i.uniform4iv(this.addr,t)}function TM(i,t){i.uniform1uiv(this.addr,t)}function AM(i,t){i.uniform2uiv(this.addr,t)}function CM(i,t){i.uniform3uiv(this.addr,t)}function PM(i,t){i.uniform4uiv(this.addr,t)}function RM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ps(n,o)||(i.uniform1iv(this.addr,o),ms(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||R0,o[a])}function LM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ps(n,o)||(i.uniform1iv(this.addr,o),ms(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||I0,o[a])}function IM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ps(n,o)||(i.uniform1iv(this.addr,o),ms(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||D0,o[a])}function DM(i,t,e){const n=this.cache,s=t.length,o=ch(e,s);ps(n,o)||(i.uniform1iv(this.addr,o),ms(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||L0,o[a])}function UM(i){switch(i){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return _M;case 35674:return vM;case 35675:return MM;case 35676:return yM;case 5124:case 35670:return wM;case 35667:case 35671:return SM;case 35668:case 35672:return bM;case 35669:case 35673:return EM;case 5125:return TM;case 36294:return AM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return DM}}class zM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pM(e.type)}}class NM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=UM(e.type)}}class FM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const ru=/(\w+)(\])?(\[|\.)?/g;function xp(i,t){i.seq.push(t),i.map[t.id]=t}function BM(i,t,e){const n=i.name,s=n.length;for(ru.lastIndex=0;;){const o=ru.exec(n),a=ru.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){xp(e,c===void 0?new zM(r,i,t):new NM(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new FM(r),xp(e,f)),e=f}}}class jc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);BM(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function _p(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const OM=37297;let kM=0;function VM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const vp=new Yn;function GM(i){xi._getMatrix(vp,xi.workingColorSpace,i);const t=`mat3( ${vp.elements.map(e=>e.toFixed(4))} )`;switch(xi.getTransfer(i)){case Qc:return[t,"LinearTransferOETF"];case Ri:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mp(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+VM(i.getShaderSource(t),a)}else return s}function HM(i,t){const e=GM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function WM(i,t){let e;switch(t){case Cg:e="Linear";break;case Pg:e="Reinhard";break;case Rg:e="Cineon";break;case Qp:e="ACESFilmic";break;case Ig:e="AgX";break;case Dg:e="Neutral";break;case Lg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Dc=new y;function XM(){xi.getLuminanceCoefficients(Dc);const i=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function YM(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ZM(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function Fl(i){return i!==""}function yp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(i){return i.replace(jM,$M)}const KM=new Map;function $M(i,t){let e=qn[t];if(e===void 0){const n=KM.get(t);if(n!==void 0)e=qn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lf(e)}const QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(i){return i.replace(QM,JM)}function JM(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ty(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zo&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rl:case ll:t="ENVMAP_TYPE_CUBE";break;case sh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ny(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ll:t="ENVMAP_MODE_REFRACTION";break}return t}function iy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $p:t="ENVMAP_BLENDING_MULTIPLY";break;case Tg:t="ENVMAP_BLENDING_MIX";break;case Ag:t="ENVMAP_BLENDING_ADD";break}return t}function sy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function oy(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=ty(e),c=ey(e),u=ny(e),f=iy(e),g=sy(e),x=qM(e),_=YM(o),v=s.createProgram();let d,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Fl).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Fl).join(`
`),m.length>0&&(m+=`
`)):(d=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),m=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ha?"#define TONE_MAPPING":"",e.toneMapping!==Ha?qn.tonemapping_pars_fragment:"",e.toneMapping!==Ha?WM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qn.colorspace_pars_fragment,HM("linearToOutputTexel",e.outputColorSpace),XM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fl).join(`
`)),a=lf(a),a=yp(a,e),a=wp(a,e),r=lf(r),r=yp(r,e),r=wp(r,e),a=Sp(a),r=Sp(r),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,d=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=A+d+a,w=A+m+r,P=_p(s,s.VERTEX_SHADER,C),R=_p(s,s.FRAGMENT_SHADER,w);s.attachShader(v,P),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function z(U){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(v).trim(),Z=s.getShaderInfoLog(P).trim(),Q=s.getShaderInfoLog(R).trim();let nt=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,R);else{const lt=Mp(s,P,"vertex"),X=Mp(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+lt+`
`+X)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Z===""||Q==="")&&(j=!1);j&&(U.diagnostics={runnable:nt,programLog:Y,vertexShader:{log:Z,prefix:d},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(P),s.deleteShader(R),L=new jc(s,v),b=ZM(s,v)}let L;this.getUniforms=function(){return L===void 0&&z(this),L};let b;this.getAttributes=function(){return b===void 0&&z(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,OM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}let ay=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ly(t),e.set(t,n)),n}}class ly{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}}function cy(i,t,e,n,s,o,a){const r=new Ef,l=new ry,c=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures;let x=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,S,U,Y,Z){const Q=Y.fog,nt=Z.geometry,j=b.isMeshStandardMaterial?Y.environment:null,lt=(b.isMeshStandardMaterial?e:t).get(b.envMap||j),X=lt&&lt.mapping===sh?lt.image.height:null,N=_[b.type];b.precision!==null&&(x=s.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));const B=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,G=B!==void 0?B.length:0;let ot=0;nt.morphAttributes.position!==void 0&&(ot=1),nt.morphAttributes.normal!==void 0&&(ot=2),nt.morphAttributes.color!==void 0&&(ot=3);let st,K,W,rt;if(N){const Xe=jo[N];st=Xe.vertexShader,K=Xe.fragmentShader}else st=b.vertexShader,K=b.fragmentShader,l.update(b),W=l.getVertexShaderID(b),rt=l.getFragmentShaderID(b);const _t=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),bt=Z.isInstancedMesh===!0,ht=Z.isBatchedMesh===!0,tt=!!b.map,ee=!!b.matcap,V=!!lt,E=!!b.aoMap,Mt=!!b.lightMap,yt=!!b.bumpMap,Et=!!b.normalMap,Nt=!!b.displacementMap,qt=!!b.emissiveMap,Gt=!!b.metalnessMap,I=!!b.roughnessMap,T=b.anisotropy>0,H=b.clearcoat>0,O=b.dispersion>0,at=b.iridescence>0,D=b.sheen>0,it=b.transmission>0,mt=T&&!!b.anisotropyMap,pt=H&&!!b.clearcoatMap,Ht=H&&!!b.clearcoatNormalMap,wt=H&&!!b.clearcoatRoughnessMap,oe=at&&!!b.iridescenceMap,ye=at&&!!b.iridescenceThicknessMap,Le=D&&!!b.sheenColorMap,ce=D&&!!b.sheenRoughnessMap,se=!!b.specularMap,fe=!!b.specularColorMap,Ee=!!b.specularIntensityMap,q=it&&!!b.transmissionMap,Zt=it&&!!b.thicknessMap,vt=!!b.gradientMap,Xt=!!b.alphaMap,ae=b.alphaTest>0,te=!!b.alphaHash,De=!!b.extensions;let on=Ha;b.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(on=i.toneMapping);const mn={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:K,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:ht,batchingColor:ht&&Z._colorsTexture!==null,instancing:bt,instancingColor:bt&&Z.instanceColor!==null,instancingMorph:bt&&Z.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Xa,alphaToCoverage:!!b.alphaToCoverage,map:tt,matcap:ee,envMap:V,envMapMode:V&&lt.mapping,envMapCubeUVHeight:X,aoMap:E,lightMap:Mt,bumpMap:yt,normalMap:Et,displacementMap:g&&Nt,emissiveMap:qt,normalMapObjectSpace:Et&&b.normalMapType===u0,normalMapTangentSpace:Et&&b.normalMapType===h0,metalnessMap:Gt,roughnessMap:I,anisotropy:T,anisotropyMap:mt,clearcoat:H,clearcoatMap:pt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:wt,dispersion:O,iridescence:at,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:D,sheenColorMap:Le,sheenRoughnessMap:ce,specularMap:se,specularColorMap:fe,specularIntensityMap:Ee,transmission:it,transmissionMap:q,thicknessMap:Zt,gradientMap:vt,opaque:b.transparent===!1&&b.blending===dr&&b.alphaToCoverage===!1,alphaMap:Xt,alphaTest:ae,alphaHash:te,combine:b.combine,mapUv:tt&&v(b.map.channel),aoMapUv:E&&v(b.aoMap.channel),lightMapUv:Mt&&v(b.lightMap.channel),bumpMapUv:yt&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:Nt&&v(b.displacementMap.channel),emissiveMapUv:qt&&v(b.emissiveMap.channel),metalnessMapUv:Gt&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:mt&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(b.sheenRoughnessMap.channel),specularMapUv:se&&v(b.specularMap.channel),specularColorMapUv:fe&&v(b.specularColorMap.channel),specularIntensityMapUv:Ee&&v(b.specularIntensityMap.channel),transmissionMapUv:q&&v(b.transmissionMap.channel),thicknessMapUv:Zt&&v(b.thicknessMap.channel),alphaMapUv:Xt&&v(b.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Et||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!nt.attributes.uv&&(tt||Xt),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:dt,skinning:Z.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:on,decodeVideoTexture:tt&&b.map.isVideoTexture===!0&&xi.getTransfer(b.map.colorSpace)===Ri,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&xi.getTransfer(b.emissiveMap.colorSpace)===Ri,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===io,flipSided:b.side===Zs,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const U in b.defines)S.push(U),S.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(A(S,b),C(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function A(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function C(b,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),b.push(r.mask)}function w(b){const S=_[b.type];let U;if(S){const Y=jo[S];U=v0.clone(Y.uniforms)}else U=b.uniforms;return U}function P(b,S){let U;for(let Y=0,Z=u.length;Y<Z;Y++){const Q=u[Y];if(Q.cacheKey===S){U=Q,++U.usedTimes;break}}return U===void 0&&(U=new oy(i,S,b,o),u.push(U)),U}function R(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function z(b){l.remove(b)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:w,acquireProgram:P,releaseProgram:R,releaseShaderCache:z,programs:u,dispose:L}}function hy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tp(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(f,g,x,_,v,d){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:g,material:x,groupOrder:_,renderOrder:f.renderOrder,z:v,group:d},i[t]=m):(m.id=f.id,m.object=f,m.geometry=g,m.material=x,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=v,m.group=d),t++,m}function r(f,g,x,_,v,d){const m=a(f,g,x,_,v,d);x.transmission>0?n.push(m):x.transparent===!0?s.push(m):e.push(m)}function l(f,g,x,_,v,d){const m=a(f,g,x,_,v,d);x.transmission>0?n.unshift(m):x.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,g){e.length>1&&e.sort(f||uy),n.length>1&&n.sort(g||Ep),s.length>1&&s.sort(g||Ep)}function u(){for(let f=t,g=i.length;f<g;f++){const x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:u,sort:c}}function fy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Tp,i.set(n,[a])):s>=o.length?(a=new Tp,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new Ut};break;case"SpotLight":e={position:new y,direction:new y,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function py(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ln,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){const t=new dy,e=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const s=new y,o=new Pn,a=new Pn;function r(c){let u=0,f=0,g=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let x=0,_=0,v=0,d=0,m=0,A=0,C=0,w=0,P=0,R=0,z=0;c.sort(gy);for(let b=0,S=c.length;b<S;b++){const U=c[b],Y=U.color,Z=U.intensity,Q=U.distance,nt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=Y.r*Z,f+=Y.g*Z,g+=Y.b*Z;else if(U.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(U.sh.coefficients[j],Z);z++}else if(U.isDirectionalLight){const j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const lt=U.shadow,X=e.get(U);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=nt,n.directionalShadowMatrix[x]=U.shadow.matrix,A++}n.directional[x]=j,x++}else if(U.isSpotLight){const j=t.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(Y).multiplyScalar(Z),j.distance=Q,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[v]=j;const lt=U.shadow;if(U.map&&(n.spotLightMap[P]=U.map,P++,lt.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[v]=lt.matrix,U.castShadow){const X=e.get(U);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=nt,w++}v++}else if(U.isRectAreaLight){const j=t.get(U);j.color.copy(Y).multiplyScalar(Z),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[d]=j,d++}else if(U.isPointLight){const j=t.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){const lt=U.shadow,X=e.get(U);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,X.shadowCameraNear=lt.camera.near,X.shadowCameraFar=lt.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=nt,n.pointShadowMatrix[_]=U.shadow.matrix,C++}n.point[_]=j,_++}else if(U.isHemisphereLight){const j=t.get(U);j.skyColor.copy(U.color).multiplyScalar(Z),j.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[m]=j,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=g;const L=n.hash;(L.directionalLength!==x||L.pointLength!==_||L.spotLength!==v||L.rectAreaLength!==d||L.hemiLength!==m||L.numDirectionalShadows!==A||L.numPointShadows!==C||L.numSpotShadows!==w||L.numSpotMaps!==P||L.numLightProbes!==z)&&(n.directional.length=x,n.spot.length=v,n.rectArea.length=d,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=w+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=z,L.directionalLength=x,L.pointLength=_,L.spotLength=v,L.rectAreaLength=d,L.hemiLength=m,L.numDirectionalShadows=A,L.numPointShadows=C,L.numSpotShadows=w,L.numSpotMaps=P,L.numLightProbes=z,n.version=my++)}function l(c,u){let f=0,g=0,x=0,_=0,v=0;const d=u.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){const C=c[m];if(C.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),f++}else if(C.isSpotLight){const w=n.spot[x];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(C.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(d),a.identity(),o.copy(C.matrixWorld),o.premultiply(d),a.extractRotation(o),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){const w=n.point[g];w.position.setFromMatrixPosition(C.matrixWorld),w.position.applyMatrix4(d),g++}else if(C.isHemisphereLight){const w=n.hemi[v];w.direction.setFromMatrixPosition(C.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:r,setupView:l,state:n}}function Ap(i){const t=new xy(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function r(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function _y(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Ap(i),t.set(s,[r])):o>=a.length?(r=new Ap(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const vy=`void main() {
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
}`;function yy(i,t,e){let n=new ol;const s=new ln,o=new ln,a=new Ci,r=new A0({depthPacking:c0}),l=new Ox,c={},u=e.maxTextureSize,f={[Ro]:Zs,[Zs]:Ro,[io]:io},g=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ln},radius:{value:4}},vertexShader:vy,fragmentShader:My}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const _=new ai;_.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new sn(_,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zp;let m=this.type;this.render=function(R,z,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ga),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const Z=m!==Zo&&this.type===Zo,Q=m===Zo&&this.type!==Zo;for(let nt=0,j=R.length;nt<j;nt++){const lt=R[nt],X=lt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const N=X.getFrameExtents();if(s.multiply(N),o.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/N.x),s.x=o.x*N.x,X.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/N.y),s.y=o.y*N.y,X.mapSize.y=o.y)),X.map===null||Z===!0||Q===!0){const G=this.type!==Zo?{minFilter:Ls,magFilter:Ls}:{};X.map!==null&&X.map.dispose(),X.map=new pa(s.x,s.y,G),X.map.texture.name=lt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const B=X.getViewportCount();for(let G=0;G<B;G++){const ot=X.getViewport(G);a.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),Y.viewport(a),X.updateMatrices(lt,G),n=X.getFrustum(),w(z,L,X.camera,lt,this.type)}X.isPointLightShadow!==!0&&this.type===Zo&&A(X,L),X.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(b,S,U)};function A(R,z){const L=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new pa(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(z,null,L,g,v,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value=R.mapSize,x.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(z,null,L,x,v,null)}function C(R,z,L,b){let S=null;const U=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)S=U;else if(S=L.isPointLight===!0?l:r,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const Y=S.uuid,Z=z.uuid;let Q=c[Y];Q===void 0&&(Q={},c[Y]=Q);let nt=Q[Z];nt===void 0&&(nt=S.clone(),Q[Z]=nt,z.addEventListener("dispose",P)),S=nt}if(S.visible=z.visible,S.wireframe=z.wireframe,b===Zo?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:f[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Y=i.properties.get(S);Y.light=L}return S}function w(R,z,L,b,S){if(R.visible===!1)return;if(R.layers.test(z.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Zo)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const Z=t.update(R),Q=R.material;if(Array.isArray(Q)){const nt=Z.groups;for(let j=0,lt=nt.length;j<lt;j++){const X=nt[j],N=Q[X.materialIndex];if(N&&N.visible){const B=C(R,N,b,S);R.onBeforeShadow(i,R,z,L,Z,B,X),i.renderBufferDirect(L,null,Z,B,R,X),R.onAfterShadow(i,R,z,L,Z,B,X)}}}else if(Q.visible){const nt=C(R,Q,b,S);R.onBeforeShadow(i,R,z,L,Z,nt,null),i.renderBufferDirect(L,null,Z,nt,R,null),R.onAfterShadow(i,R,z,L,Z,nt,null)}}const Y=R.children;for(let Z=0,Q=Y.length;Z<Q;Z++)w(Y[Z],z,L,b,S)}function P(R){R.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],S=R.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const wy={[yu]:wu,[Su]:Tu,[bu]:Au,[al]:Eu,[wu]:yu,[Tu]:Su,[Au]:bu,[Eu]:al};function Sy(i,t){function e(){let q=!1;const Zt=new Ci;let vt=null;const Xt=new Ci(0,0,0,0);return{setMask:function(ae){vt!==ae&&!q&&(i.colorMask(ae,ae,ae,ae),vt=ae)},setLocked:function(ae){q=ae},setClear:function(ae,te,De,on,mn){mn===!0&&(ae*=on,te*=on,De*=on),Zt.set(ae,te,De,on),Xt.equals(Zt)===!1&&(i.clearColor(ae,te,De,on),Xt.copy(Zt))},reset:function(){q=!1,vt=null,Xt.set(-1,0,0,0)}}}function n(){let q=!1,Zt=!1,vt=null,Xt=null,ae=null;return{setReversed:function(te){if(Zt!==te){const De=t.get("EXT_clip_control");Zt?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const on=ae;ae=null,this.setClear(on)}Zt=te},getReversed:function(){return Zt},setTest:function(te){te?_t(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(te){vt!==te&&!q&&(i.depthMask(te),vt=te)},setFunc:function(te){if(Zt&&(te=wy[te]),Xt!==te){switch(te){case yu:i.depthFunc(i.NEVER);break;case wu:i.depthFunc(i.ALWAYS);break;case Su:i.depthFunc(i.LESS);break;case al:i.depthFunc(i.LEQUAL);break;case bu:i.depthFunc(i.EQUAL);break;case Eu:i.depthFunc(i.GEQUAL);break;case Tu:i.depthFunc(i.GREATER);break;case Au:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=te}},setLocked:function(te){q=te},setClear:function(te){ae!==te&&(Zt&&(te=1-te),i.clearDepth(te),ae=te)},reset:function(){q=!1,vt=null,Xt=null,ae=null,Zt=!1}}}function s(){let q=!1,Zt=null,vt=null,Xt=null,ae=null,te=null,De=null,on=null,mn=null;return{setTest:function(Xe){q||(Xe?_t(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Xe){Zt!==Xe&&!q&&(i.stencilMask(Xe),Zt=Xe)},setFunc:function(Xe,Ge,Se){(vt!==Xe||Xt!==Ge||ae!==Se)&&(i.stencilFunc(Xe,Ge,Se),vt=Xe,Xt=Ge,ae=Se)},setOp:function(Xe,Ge,Se){(te!==Xe||De!==Ge||on!==Se)&&(i.stencilOp(Xe,Ge,Se),te=Xe,De=Ge,on=Se)},setLocked:function(Xe){q=Xe},setClear:function(Xe){mn!==Xe&&(i.clearStencil(Xe),mn=Xe)},reset:function(){q=!1,Zt=null,vt=null,Xt=null,ae=null,te=null,De=null,on=null,mn=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,c=new WeakMap;let u={},f={},g=new WeakMap,x=[],_=null,v=!1,d=null,m=null,A=null,C=null,w=null,P=null,R=null,z=new Ut(0,0,0),L=0,b=!1,S=null,U=null,Y=null,Z=null,Q=null;const nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,lt=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=lt>=1):X.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=lt>=2);let N=null,B={};const G=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),st=new Ci().fromArray(G),K=new Ci().fromArray(ot);function W(q,Zt,vt,Xt){const ae=new Uint8Array(4),te=i.createTexture();i.bindTexture(q,te),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<vt;De++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Zt,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(Zt+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return te}const rt={};rt[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),_t(i.DEPTH_TEST),a.setFunc(al),yt(!1),Et(yd),_t(i.CULL_FACE),E(Ga);function _t(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function dt(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function bt(q,Zt){return f[q]!==Zt?(i.bindFramebuffer(q,Zt),f[q]=Zt,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Zt),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Zt),!0):!1}function ht(q,Zt){let vt=x,Xt=!1;if(q){vt=g.get(Zt),vt===void 0&&(vt=[],g.set(Zt,vt));const ae=q.textures;if(vt.length!==ae.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let te=0,De=ae.length;te<De;te++)vt[te]=i.COLOR_ATTACHMENT0+te;vt.length=ae.length,Xt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(vt)}function tt(q){return _!==q?(i.useProgram(q),_=q,!0):!1}const ee={[la]:i.FUNC_ADD,[hg]:i.FUNC_SUBTRACT,[ug]:i.FUNC_REVERSE_SUBTRACT};ee[fg]=i.MIN,ee[dg]=i.MAX;const V={[pg]:i.ZERO,[Kp]:i.ONE,[mg]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[yg]:i.SRC_ALPHA_SATURATE,[vg]:i.DST_COLOR,[xg]:i.DST_ALPHA,[gg]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Mg]:i.ONE_MINUS_DST_COLOR,[_g]:i.ONE_MINUS_DST_ALPHA,[wg]:i.CONSTANT_COLOR,[Sg]:i.ONE_MINUS_CONSTANT_COLOR,[bg]:i.CONSTANT_ALPHA,[Eg]:i.ONE_MINUS_CONSTANT_ALPHA};function E(q,Zt,vt,Xt,ae,te,De,on,mn,Xe){if(q===Ga){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(_t(i.BLEND),v=!0),q!==jp){if(q!==d||Xe!==b){if((m!==la||w!==la)&&(i.blendEquation(i.FUNC_ADD),m=la,w=la),Xe)switch(q){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}A=null,C=null,P=null,R=null,z.set(0,0,0),L=0,d=q,b=Xe}return}ae=ae||Zt,te=te||vt,De=De||Xt,(Zt!==m||ae!==w)&&(i.blendEquationSeparate(ee[Zt],ee[ae]),m=Zt,w=ae),(vt!==A||Xt!==C||te!==P||De!==R)&&(i.blendFuncSeparate(V[vt],V[Xt],V[te],V[De]),A=vt,C=Xt,P=te,R=De),(on.equals(z)===!1||mn!==L)&&(i.blendColor(on.r,on.g,on.b,mn),z.copy(on),L=mn),d=q,b=!1}function Mt(q,Zt){q.side===io?dt(i.CULL_FACE):_t(i.CULL_FACE);let vt=q.side===Zs;Zt&&(vt=!vt),yt(vt),q.blending===dr&&q.transparent===!1?E(Ga):E(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),o.setMask(q.colorWrite);const Xt=q.stencilWrite;r.setTest(Xt),Xt&&(r.setMask(q.stencilWriteMask),r.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),r.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),qt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(q){S!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),S=q)}function Et(q){q!==rg?(_t(i.CULL_FACE),q!==U&&(q===yd?i.cullFace(i.BACK):q===lg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),U=q}function Nt(q){q!==Y&&(j&&i.lineWidth(q),Y=q)}function qt(q,Zt,vt){q?(_t(i.POLYGON_OFFSET_FILL),(Z!==Zt||Q!==vt)&&(i.polygonOffset(Zt,vt),Z=Zt,Q=vt)):dt(i.POLYGON_OFFSET_FILL)}function Gt(q){q?_t(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function I(q){q===void 0&&(q=i.TEXTURE0+nt-1),N!==q&&(i.activeTexture(q),N=q)}function T(q,Zt,vt){vt===void 0&&(N===null?vt=i.TEXTURE0+nt-1:vt=N);let Xt=B[vt];Xt===void 0&&(Xt={type:void 0,texture:void 0},B[vt]=Xt),(Xt.type!==q||Xt.texture!==Zt)&&(N!==vt&&(i.activeTexture(vt),N=vt),i.bindTexture(q,Zt||rt[q]),Xt.type=q,Xt.texture=Zt)}function H(){const q=B[N];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function O(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function D(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Le(q){st.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),st.copy(q))}function ce(q){K.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function se(q,Zt){let vt=c.get(Zt);vt===void 0&&(vt=new WeakMap,c.set(Zt,vt));let Xt=vt.get(q);Xt===void 0&&(Xt=i.getUniformBlockIndex(Zt,q.name),vt.set(q,Xt))}function fe(q,Zt){const Xt=c.get(Zt).get(q);l.get(Zt)!==Xt&&(i.uniformBlockBinding(Zt,Xt,q.__bindingPointIndex),l.set(Zt,Xt))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},N=null,B={},f={},g=new WeakMap,x=[],_=null,v=!1,d=null,m=null,A=null,C=null,w=null,P=null,R=null,z=new Ut(0,0,0),L=0,b=!1,S=null,U=null,Y=null,Z=null,Q=null,st.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:_t,disable:dt,bindFramebuffer:bt,drawBuffers:ht,useProgram:tt,setBlending:E,setMaterial:Mt,setFlipSided:yt,setCullFace:Et,setLineWidth:Nt,setPolygonOffset:qt,setScissorTest:Gt,activeTexture:I,bindTexture:T,unbindTexture:H,compressedTexImage2D:O,compressedTexImage3D:at,texImage2D:oe,texImage3D:ye,updateUBOMapping:se,uniformBlockBinding:fe,texStorage2D:Ht,texStorage3D:wt,texSubImage2D:D,texSubImage3D:it,compressedTexSubImage2D:mt,compressedTexSubImage3D:pt,scissor:Le,viewport:ce,reset:Ee}}function by(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ln,u=new WeakMap;let f;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,T){return x?new OffscreenCanvas(I,T):Hl("canvas")}function v(I,T,H){let O=1;const at=Gt(I);if((at.width>H||at.height>H)&&(O=H/Math.max(at.width,at.height)),O<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const D=Math.floor(O*at.width),it=Math.floor(O*at.height);f===void 0&&(f=_(D,it));const mt=T?_(D,it):f;return mt.width=D,mt.height=it,mt.getContext("2d").drawImage(I,0,0,D,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+D+"x"+it+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function d(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,T,H,O,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let D=T;if(T===i.RED&&(H===i.FLOAT&&(D=i.R32F),H===i.HALF_FLOAT&&(D=i.R16F),H===i.UNSIGNED_BYTE&&(D=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.R8UI),H===i.UNSIGNED_SHORT&&(D=i.R16UI),H===i.UNSIGNED_INT&&(D=i.R32UI),H===i.BYTE&&(D=i.R8I),H===i.SHORT&&(D=i.R16I),H===i.INT&&(D=i.R32I)),T===i.RG&&(H===i.FLOAT&&(D=i.RG32F),H===i.HALF_FLOAT&&(D=i.RG16F),H===i.UNSIGNED_BYTE&&(D=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.RG8UI),H===i.UNSIGNED_SHORT&&(D=i.RG16UI),H===i.UNSIGNED_INT&&(D=i.RG32UI),H===i.BYTE&&(D=i.RG8I),H===i.SHORT&&(D=i.RG16I),H===i.INT&&(D=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.RGB8UI),H===i.UNSIGNED_SHORT&&(D=i.RGB16UI),H===i.UNSIGNED_INT&&(D=i.RGB32UI),H===i.BYTE&&(D=i.RGB8I),H===i.SHORT&&(D=i.RGB16I),H===i.INT&&(D=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),H===i.UNSIGNED_INT&&(D=i.RGBA32UI),H===i.BYTE&&(D=i.RGBA8I),H===i.SHORT&&(D=i.RGBA16I),H===i.INT&&(D=i.RGBA32I)),T===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),T===i.RGBA){const it=at?Qc:xi.getTransfer(O);H===i.FLOAT&&(D=i.RGBA32F),H===i.HALF_FLOAT&&(D=i.RGBA16F),H===i.UNSIGNED_BYTE&&(D=it===Ri?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function w(I,T){let H;return I?T===null||T===Wa||T===cl?H=i.DEPTH24_STENCIL8:T===$o?H=i.DEPTH32F_STENCIL8:T===Vl&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wa||T===cl?H=i.DEPTH_COMPONENT24:T===$o?H=i.DEPTH_COMPONENT32F:T===Vl&&(H=i.DEPTH_COMPONENT16),H}function P(I,T){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ls&&I.minFilter!==fs?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){const T=I.target;T.removeEventListener("dispose",R),L(T),T.isVideoTexture&&u.delete(T)}function z(I){const T=I.target;T.removeEventListener("dispose",z),S(T)}function L(I){const T=n.get(I);if(T.__webglInit===void 0)return;const H=I.source,O=g.get(H);if(O){const at=O[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(I),Object.keys(O).length===0&&g.delete(H)}n.remove(I)}function b(I){const T=n.get(I);i.deleteTexture(T.__webglTexture);const H=I.source,O=g.get(H);delete O[T.__cacheKey],a.memory.textures--}function S(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(T.__webglFramebuffer[O]))for(let at=0;at<T.__webglFramebuffer[O].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[O][at]);else i.deleteFramebuffer(T.__webglFramebuffer[O]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[O])}else{if(Array.isArray(T.__webglFramebuffer))for(let O=0;O<T.__webglFramebuffer.length;O++)i.deleteFramebuffer(T.__webglFramebuffer[O]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let O=0;O<T.__webglColorRenderbuffer.length;O++)T.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[O]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=I.textures;for(let O=0,at=H.length;O<at;O++){const D=n.get(H[O]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(H[O])}n.remove(I)}let U=0;function Y(){U=0}function Z(){const I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function Q(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function nt(I,T){const H=n.get(I);if(I.isVideoTexture&&Nt(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){const O=I.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,I,T);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function j(I,T){const H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function lt(I,T){const H=n.get(I);if(I.version>0&&H.__version!==I.version){K(H,I,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function X(I,T){const H=n.get(I);if(I.version>0&&H.__version!==I.version){W(H,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}const N={[ha]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Ru]:i.MIRRORED_REPEAT},B={[Ls]:i.NEAREST,[Ug]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[fs]:i.LINEAR,[Ch]:i.LINEAR_MIPMAP_NEAREST,[ka]:i.LINEAR_MIPMAP_LINEAR},G={[Ng]:i.NEVER,[Gg]:i.ALWAYS,[Fg]:i.LESS,[f0]:i.LEQUAL,[Bg]:i.EQUAL,[Vg]:i.GEQUAL,[Og]:i.GREATER,[kg]:i.NOTEQUAL};function ot(I,T){if(T.type===$o&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===fs||T.magFilter===Ch||T.magFilter===ac||T.magFilter===ka||T.minFilter===fs||T.minFilter===Ch||T.minFilter===ac||T.minFilter===ka)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,N[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,B[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ls||T.minFilter!==ac&&T.minFilter!==ka||T.type===$o&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function st(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));const O=T.source;let at=g.get(O);at===void 0&&(at={},g.set(O,at));const D=Q(T);if(D!==I.__cacheKey){at[D]===void 0&&(at[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),at[D].usedTimes++;const it=at[I.__cacheKey];it!==void 0&&(at[I.__cacheKey].usedTimes--,it.usedTimes===0&&b(T)),I.__cacheKey=D,I.__webglTexture=at[D].texture}return H}function K(I,T,H){let O=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=i.TEXTURE_3D);const at=st(I,T),D=T.source;e.bindTexture(O,I.__webglTexture,i.TEXTURE0+H);const it=n.get(D);if(D.version!==it.__version||at===!0){e.activeTexture(i.TEXTURE0+H);const mt=xi.getPrimaries(xi.workingColorSpace),pt=T.colorSpace===go?null:xi.getPrimaries(T.colorSpace),Ht=T.colorSpace===go||mt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let wt=v(T.image,!1,s.maxTextureSize);wt=qt(T,wt);const oe=o.convert(T.format,T.colorSpace),ye=o.convert(T.type);let Le=C(T.internalFormat,oe,ye,T.colorSpace,T.isVideoTexture);ot(O,T);let ce;const se=T.mipmaps,fe=T.isVideoTexture!==!0,Ee=it.__version===void 0||at===!0,q=D.dataReady,Zt=P(T,wt);if(T.isDepthTexture)Le=w(T.format===hl,T.type),Ee&&(fe?e.texStorage2D(i.TEXTURE_2D,1,Le,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Le,wt.width,wt.height,0,oe,ye,null));else if(T.isDataTexture)if(se.length>0){fe&&Ee&&e.texStorage2D(i.TEXTURE_2D,Zt,Le,se[0].width,se[0].height);for(let vt=0,Xt=se.length;vt<Xt;vt++)ce=se[vt],fe?q&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ce.width,ce.height,oe,ye,ce.data):e.texImage2D(i.TEXTURE_2D,vt,Le,ce.width,ce.height,0,oe,ye,ce.data);T.generateMipmaps=!1}else fe?(Ee&&e.texStorage2D(i.TEXTURE_2D,Zt,Le,wt.width,wt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,oe,ye,wt.data)):e.texImage2D(i.TEXTURE_2D,0,Le,wt.width,wt.height,0,oe,ye,wt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Le,se[0].width,se[0].height,wt.depth);for(let vt=0,Xt=se.length;vt<Xt;vt++)if(ce=se[vt],T.format!==xo)if(oe!==null)if(fe){if(q)if(T.layerUpdates.size>0){const ae=ip(ce.width,ce.height,T.format,T.type);for(const te of T.layerUpdates){const De=ce.data.subarray(te*ae/ce.data.BYTES_PER_ELEMENT,(te+1)*ae/ce.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,te,ce.width,ce.height,1,oe,De)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ce.width,ce.height,wt.depth,oe,ce.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Le,ce.width,ce.height,wt.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ce.width,ce.height,wt.depth,oe,ye,ce.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Le,ce.width,ce.height,wt.depth,0,oe,ye,ce.data)}else{fe&&Ee&&e.texStorage2D(i.TEXTURE_2D,Zt,Le,se[0].width,se[0].height);for(let vt=0,Xt=se.length;vt<Xt;vt++)ce=se[vt],T.format!==xo?oe!==null?fe?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,ce.width,ce.height,oe,ce.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Le,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?q&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ce.width,ce.height,oe,ye,ce.data):e.texImage2D(i.TEXTURE_2D,vt,Le,ce.width,ce.height,0,oe,ye,ce.data)}else if(T.isDataArrayTexture)if(fe){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Le,wt.width,wt.height,wt.depth),q)if(T.layerUpdates.size>0){const vt=ip(wt.width,wt.height,T.format,T.type);for(const Xt of T.layerUpdates){const ae=wt.data.subarray(Xt*vt/wt.data.BYTES_PER_ELEMENT,(Xt+1)*vt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,wt.width,wt.height,1,oe,ye,ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,oe,ye,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,wt.width,wt.height,wt.depth,0,oe,ye,wt.data);else if(T.isData3DTexture)fe?(Ee&&e.texStorage3D(i.TEXTURE_3D,Zt,Le,wt.width,wt.height,wt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,oe,ye,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Le,wt.width,wt.height,wt.depth,0,oe,ye,wt.data);else if(T.isFramebufferTexture){if(Ee)if(fe)e.texStorage2D(i.TEXTURE_2D,Zt,Le,wt.width,wt.height);else{let vt=wt.width,Xt=wt.height;for(let ae=0;ae<Zt;ae++)e.texImage2D(i.TEXTURE_2D,ae,Le,vt,Xt,0,oe,ye,null),vt>>=1,Xt>>=1}}else if(se.length>0){if(fe&&Ee){const vt=Gt(se[0]);e.texStorage2D(i.TEXTURE_2D,Zt,Le,vt.width,vt.height)}for(let vt=0,Xt=se.length;vt<Xt;vt++)ce=se[vt],fe?q&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,oe,ye,ce):e.texImage2D(i.TEXTURE_2D,vt,Le,oe,ye,ce);T.generateMipmaps=!1}else if(fe){if(Ee){const vt=Gt(wt);e.texStorage2D(i.TEXTURE_2D,Zt,Le,vt.width,vt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ye,wt)}else e.texImage2D(i.TEXTURE_2D,0,Le,oe,ye,wt);d(T)&&m(O),it.__version=D.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function W(I,T,H){if(T.image.length!==6)return;const O=st(I,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);const D=n.get(at);if(at.version!==D.__version||O===!0){e.activeTexture(i.TEXTURE0+H);const it=xi.getPrimaries(xi.workingColorSpace),mt=T.colorSpace===go?null:xi.getPrimaries(T.colorSpace),pt=T.colorSpace===go||it===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Ht=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let Xt=0;Xt<6;Xt++)!Ht&&!wt?oe[Xt]=v(T.image[Xt],!0,s.maxCubemapSize):oe[Xt]=wt?T.image[Xt].image:T.image[Xt],oe[Xt]=qt(T,oe[Xt]);const ye=oe[0],Le=o.convert(T.format,T.colorSpace),ce=o.convert(T.type),se=C(T.internalFormat,Le,ce,T.colorSpace),fe=T.isVideoTexture!==!0,Ee=D.__version===void 0||O===!0,q=at.dataReady;let Zt=P(T,ye);ot(i.TEXTURE_CUBE_MAP,T);let vt;if(Ht){fe&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,se,ye.width,ye.height);for(let Xt=0;Xt<6;Xt++){vt=oe[Xt].mipmaps;for(let ae=0;ae<vt.length;ae++){const te=vt[ae];T.format!==xo?Le!==null?fe?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,0,0,te.width,te.height,Le,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,se,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,0,0,te.width,te.height,Le,ce,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae,se,te.width,te.height,0,Le,ce,te.data)}}}else{if(vt=T.mipmaps,fe&&Ee){vt.length>0&&Zt++;const Xt=Gt(oe[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,se,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(wt){fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,oe[Xt].width,oe[Xt].height,Le,ce,oe[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,se,oe[Xt].width,oe[Xt].height,0,Le,ce,oe[Xt].data);for(let ae=0;ae<vt.length;ae++){const De=vt[ae].image[Xt].image;fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,0,0,De.width,De.height,Le,ce,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,se,De.width,De.height,0,Le,ce,De.data)}}else{fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Le,ce,oe[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,se,Le,ce,oe[Xt]);for(let ae=0;ae<vt.length;ae++){const te=vt[ae];fe?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,0,0,Le,ce,te.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ae+1,se,Le,ce,te.image[Xt])}}}d(T)&&m(i.TEXTURE_CUBE_MAP),D.__version=at.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function rt(I,T,H,O,at,D){const it=o.convert(H.format,H.colorSpace),mt=o.convert(H.type),pt=C(H.internalFormat,it,mt,H.colorSpace),Ht=n.get(T),wt=n.get(H);if(wt.__renderTarget=T,!Ht.__hasExternalTextures){const oe=Math.max(1,T.width>>D),ye=Math.max(1,T.height>>D);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,D,pt,oe,ye,T.depth,0,it,mt,null):e.texImage2D(at,D,pt,oe,ye,0,it,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,at,wt.__webglTexture,0,yt(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,at,wt.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){const O=T.depthTexture,at=O&&O.isDepthTexture?O.type:null,D=w(T.stencilBuffer,at),it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=yt(T);Et(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,D,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,D,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,D,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,I)}else{const O=T.textures;for(let at=0;at<O.length;at++){const D=O[at],it=o.convert(D.format,D.colorSpace),mt=o.convert(D.type),pt=C(D.internalFormat,it,mt,D.colorSpace),Ht=yt(T);H&&Et(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,pt,T.width,T.height):Et(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(T.depthTexture);O.__renderTarget=T,(!O.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),nt(T.depthTexture,0);const at=O.__webglTexture,D=yt(T);if(T.depthTexture.format===pr)Et(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(T.depthTexture.format===hl)Et(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function bt(I){const T=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const O=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){const at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",at)};O.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=O}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");dt(T.__webglFramebuffer,I)}else if(H){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=i.createRenderbuffer(),_t(T.__webglDepthbuffer[O],I,!1);else{const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=T.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,D)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),_t(T.__webglDepthbuffer,I,!1);else{const O=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,T,H){const O=n.get(I);T!==void 0&&rt(O.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&bt(I)}function tt(I){const T=I.texture,H=n.get(I),O=n.get(T);I.addEventListener("dispose",z);const at=I.textures,D=I.isWebGLCubeRenderTarget===!0,it=at.length>1;if(it||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=T.version,a.memory.textures++),D){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)H.__webglFramebuffer[mt][pt]=i.createFramebuffer()}else H.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)H.__webglFramebuffer[mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(it)for(let mt=0,pt=at.length;mt<pt;mt++){const Ht=n.get(at[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Et(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<at.length;mt++){const pt=at[mt];H.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const Ht=o.convert(pt.format,pt.colorSpace),wt=o.convert(pt.type),oe=C(pt.internalFormat,Ht,wt,pt.colorSpace,I.isXRRenderTarget===!0),ye=yt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,oe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)rt(H.__webglFramebuffer[mt][pt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,pt);else rt(H.__webglFramebuffer[mt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);d(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let mt=0,pt=at.length;mt<pt;mt++){const Ht=at[mt],wt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),ot(i.TEXTURE_2D,Ht),rt(H.__webglFramebuffer,I,Ht,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),d(Ht)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,O.__webglTexture),ot(mt,T),T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)rt(H.__webglFramebuffer[pt],I,T,i.COLOR_ATTACHMENT0,mt,pt);else rt(H.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,mt,0);d(T)&&m(mt),e.unbindTexture()}I.depthBuffer&&bt(I)}function ee(I){const T=I.textures;for(let H=0,O=T.length;H<O;H++){const at=T[H];if(d(at)){const D=A(I),it=n.get(at).__webglTexture;e.bindTexture(D,it),m(D),e.unbindTexture()}}}const V=[],E=[];function Mt(I){if(I.samples>0){if(Et(I)===!1){const T=I.textures,H=I.width,O=I.height;let at=i.COLOR_BUFFER_BIT;const D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(I),mt=T.length>1;if(mt)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);const Ht=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,H,O,0,0,H,O,at,i.NEAREST),l===!0&&(V.length=0,E.length=0,V.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(V.push(D),E.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);const Ht=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function yt(I){return Math.min(s.maxSamples,I.samples)}function Et(I){const T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(I){const T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function qt(I,T){const H=I.colorSpace,O=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Xa&&H!==go&&(xi.getTransfer(H)===Ri?(O!==xo||at!==Wo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.setTexture2D=nt,this.setTexture2DArray=j,this.setTexture3D=lt,this.setTextureCube=X,this.rebindTextures=ht,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Et}function Ey(i,t){function e(n,s=go){let o;const a=xi.getTransfer(s);if(n===Wo)return i.UNSIGNED_BYTE;if(n===_f)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===n0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===t0)return i.BYTE;if(n===e0)return i.SHORT;if(n===Vl)return i.UNSIGNED_SHORT;if(n===xf)return i.INT;if(n===Wa)return i.UNSIGNED_INT;if(n===$o)return i.FLOAT;if(n===fl)return i.HALF_FLOAT;if(n===i0)return i.ALPHA;if(n===s0)return i.RGB;if(n===xo)return i.RGBA;if(n===o0)return i.LUMINANCE;if(n===a0)return i.LUMINANCE_ALPHA;if(n===pr)return i.DEPTH_COMPONENT;if(n===hl)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===Mf)return i.RED_INTEGER;if(n===r0)return i.RG;if(n===yf)return i.RG_INTEGER;if(n===wf)return i.RGBA_INTEGER;if(n===Wc||n===Xc||n===qc||n===Yc)if(a===Ri)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Wc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Wc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lu||n===Iu||n===Du||n===Uu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Lu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Iu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Du)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zu||n===Nu||n===Fu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===zu||n===Nu)return a===Ri?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Fu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bu||n===Ou||n===ku||n===Vu||n===Gu||n===Hu||n===Wu||n===Xu||n===qu||n===Yu||n===Zu||n===ju||n===Ku||n===$u)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Bu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ou)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ku)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zu)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ju)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ku)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$u)return a===Ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Qu||n===Ju)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Zc)return a===Ri?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ju)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===l0||n===tf||n===ef||n===nf)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Zc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===tf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ef)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ty=`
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

}`;class Cy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Is,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ds({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new Xl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Py extends mr{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,u=null,f=null,g=null,x=null,_=null;const v=new Cy,d=e.getContextAttributes();let m=null,A=null;const C=[],w=[],P=new ln;let R=null;const z=new mo;z.viewport=new Ci;const L=new mo;L.viewport=new Ci;const b=[z,L],S=new jx;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let W=C[K];return W===void 0&&(W=new Zh,C[K]=W),W.getTargetRaySpace()},this.getControllerGrip=function(K){let W=C[K];return W===void 0&&(W=new Zh,C[K]=W),W.getGripSpace()},this.getHand=function(K){let W=C[K];return W===void 0&&(W=new Zh,C[K]=W),W.getHandSpace()};function Z(K){const W=w.indexOf(K.inputSource);if(W===-1)return;const rt=C[W];rt!==void 0&&(rt.update(K.inputSource,K.frame,c||a),rt.dispatchEvent({type:K.type,data:K.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",nt);for(let K=0;K<C.length;K++){const W=w[K];W!==null&&(w[K]=null,C[K].disconnect(W))}U=null,Y=null,v.reset(),t.setRenderTarget(m),x=null,g=null,f=null,s=null,A=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",nt),d.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,_t=null,dt=null;d.depth&&(dt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=d.stencil?hl:pr,_t=d.stencil?cl:Wa);const bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(bt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new pa(g.textureWidth,g.textureHeight,{format:xo,type:Wo,depthTexture:new Af(g.textureWidth,g.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const rt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new pa(x.framebufferWidth,x.framebufferHeight,{format:xo,type:Wo,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function nt(K){for(let W=0;W<K.removed.length;W++){const rt=K.removed[W],_t=w.indexOf(rt);_t>=0&&(w[_t]=null,C[_t].disconnect(rt))}for(let W=0;W<K.added.length;W++){const rt=K.added[W];let _t=w.indexOf(rt);if(_t===-1){for(let bt=0;bt<C.length;bt++)if(bt>=w.length){w.push(rt),_t=bt;break}else if(w[bt]===null){w[bt]=rt,_t=bt;break}if(_t===-1)break}const dt=C[_t];dt&&dt.connect(rt)}}const j=new y,lt=new y;function X(K,W,rt){j.setFromMatrixPosition(W.matrixWorld),lt.setFromMatrixPosition(rt.matrixWorld);const _t=j.distanceTo(lt),dt=W.projectionMatrix.elements,bt=rt.projectionMatrix.elements,ht=dt[14]/(dt[10]-1),tt=dt[14]/(dt[10]+1),ee=(dt[9]+1)/dt[5],V=(dt[9]-1)/dt[5],E=(dt[8]-1)/dt[0],Mt=(bt[8]+1)/bt[0],yt=ht*E,Et=ht*Mt,Nt=_t/(-E+Mt),qt=Nt*-E;if(W.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qt),K.translateZ(Nt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),dt[10]===-1)K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Gt=ht+Nt,I=tt+Nt,T=yt-qt,H=Et+(_t-qt),O=ee*tt/I*Gt,at=V*tt/I*Gt;K.projectionMatrix.makePerspective(T,H,O,at,Gt,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function N(K,W){W===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(W.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let W=K.near,rt=K.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(rt=v.depthFar)),S.near=L.near=z.near=W,S.far=L.far=z.far=rt,(U!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,Y=S.far),z.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,S.layers.mask=z.layers.mask|L.layers.mask;const _t=K.parent,dt=S.cameras;N(S,_t);for(let bt=0;bt<dt.length;bt++)N(dt[bt],_t);dt.length===2?X(S,z,L):S.projectionMatrix.copy(z.projectionMatrix),B(K,S,_t)};function B(K,W,rt){rt===null?K.matrix.copy(W.matrixWorld):(K.matrix.copy(rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(W.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(g===null&&x===null))return l},this.setFoveation=function(K){l=K,g!==null&&(g.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let G=null;function ot(K,W){if(u=W.getViewerPose(c||a),_=W,u!==null){const rt=u.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let _t=!1;rt.length!==S.cameras.length&&(S.cameras.length=0,_t=!0);for(let ht=0;ht<rt.length;ht++){const tt=rt[ht];let ee=null;if(x!==null)ee=x.getViewport(tt);else{const E=f.getViewSubImage(g,tt);ee=E.viewport,ht===0&&(t.setRenderTargetTextures(A,E.colorTexture,g.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(A))}let V=b[ht];V===void 0&&(V=new mo,V.layers.enable(ht),V.viewport=new Ci,b[ht]=V),V.matrix.fromArray(tt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(tt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ee.x,ee.y,ee.width,ee.height),ht===0&&(S.matrix.copy(V.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),_t===!0&&S.cameras.push(V)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const ht=f.getDepthInformation(rt[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let rt=0;rt<C.length;rt++){const _t=w[rt],dt=C[rt];_t!==null&&dt!==void 0&&dt.update(_t,W,c||a)}G&&G(K,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),_=null}const st=new P0;st.setAnimationLoop(ot),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}}const nr=new Gs,Ry=new Pn;function Ly(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,_0(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,A,C,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(d,m):m.isMeshToonMaterial?(o(d,m),f(d,m)):m.isMeshPhongMaterial?(o(d,m),u(d,m)):m.isMeshStandardMaterial?(o(d,m),g(d,m),m.isMeshPhysicalMaterial&&x(d,m,w)):m.isMeshMatcapMaterial?(o(d,m),_(d,m)):m.isMeshDepthMaterial?o(d,m):m.isMeshDistanceMaterial?(o(d,m),v(d,m)):m.isMeshNormalMaterial?o(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&r(d,m)):m.isPointsMaterial?l(d,m,A,C):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Zs&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Zs&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const A=t.get(m),C=A.envMap,w=A.envMapRotation;C&&(d.envMap.value=C,nr.copy(w),nr.x*=-1,nr.y*=-1,nr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),d.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(nr)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function r(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,A,C){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*A,d.scale.value=C*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function g(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function x(d,m,A){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zs&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){const A=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,C){const w=C.program;n.uniformBlockBinding(A,w)}function c(A,C){let w=s[A.id];w===void 0&&(_(A),w=u(A),s[A.id]=w,A.addEventListener("dispose",d));const P=C.program;n.updateUBOMapping(A,P);const R=t.render.frame;o[A.id]!==R&&(g(A),o[A.id]=R)}function u(A){const C=f();A.__bindingPointIndex=C;const w=i.createBuffer(),P=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,w),w}function f(){for(let A=0;A<r;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const C=s[A.id],w=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let R=0,z=w.length;R<z;R++){const L=Array.isArray(w[R])?w[R]:[w[R]];for(let b=0,S=L.length;b<S;b++){const U=L[b];if(x(U,R,b,P)===!0){const Y=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value];let Q=0;for(let nt=0;nt<Z.length;nt++){const j=Z[nt],lt=v(j);typeof j=="number"||typeof j=="boolean"?(U.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,Y+Q,U.__data)):j.isMatrix3?(U.__data[0]=j.elements[0],U.__data[1]=j.elements[1],U.__data[2]=j.elements[2],U.__data[3]=0,U.__data[4]=j.elements[3],U.__data[5]=j.elements[4],U.__data[6]=j.elements[5],U.__data[7]=0,U.__data[8]=j.elements[6],U.__data[9]=j.elements[7],U.__data[10]=j.elements[8],U.__data[11]=0):(j.toArray(U.__data,Q),Q+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(A,C,w,P){const R=A.value,z=C+"_"+w;if(P[z]===void 0)return typeof R=="number"||typeof R=="boolean"?P[z]=R:P[z]=R.clone(),!0;{const L=P[z];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return P[z]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function _(A){const C=A.uniforms;let w=0;const P=16;for(let z=0,L=C.length;z<L;z++){const b=Array.isArray(C[z])?C[z]:[C[z]];for(let S=0,U=b.length;S<U;S++){const Y=b[S],Z=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,nt=Z.length;Q<nt;Q++){const j=Z[Q],lt=v(j),X=w%P,N=X%lt.boundary,B=X+N;w+=N,B!==0&&P-B<lt.storage&&(w+=P-B),Y.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=lt.storage}}}const R=w%P;return R>0&&(w+=P-R),A.__size=w,A.__cache={},this}function v(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function d(A){const C=A.target;C.removeEventListener("dispose",d);const w=a.indexOf(C.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function m(){for(const A in s)i.deleteBuffer(s[A]);a=[],s={},o={}}return{bind:l,update:c,dispose:m}}class Dy{constructor(t={}){const{canvas:e=ox(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const _=new Uint32Array(4),v=new Int32Array(4);let d=null,m=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rs,this.toneMapping=Ha,this.toneMappingExposure=1;const w=this;let P=!1,R=0,z=0,L=null,b=-1,S=null;const U=new Ci,Y=new Ci;let Z=null;const Q=new Ut(0);let nt=0,j=e.width,lt=e.height,X=1,N=null,B=null;const G=new Ci(0,0,j,lt),ot=new Ci(0,0,j,lt);let st=!1;const K=new ol;let W=!1,rt=!1;this.transmissionResolutionScale=1;const _t=new Pn,dt=new Pn,bt=new y,ht=new Ci,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function V(){return L===null?X:1}let E=n;function Mt(F,ft){return e.getContext(F,ft)}try{const F={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gf}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",te,!1),E===null){const ft="webgl2";if(E=Mt(ft,F),E===null)throw Mt(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let yt,Et,Nt,qt,Gt,I,T,H,O,at,D,it,mt,pt,Ht,wt,oe,ye,Le,ce,se,fe,Ee,q;function Zt(){yt=new H1(E),yt.init(),fe=new Ey(E,yt),Et=new N1(E,yt,t,fe),Nt=new Sy(E,yt),Et.reverseDepthBuffer&&g&&Nt.buffers.depth.setReversed(!0),qt=new q1(E),Gt=new hy,I=new by(E,yt,Nt,Gt,Et,fe,qt),T=new B1(w),H=new G1(w),O=new Qx(E),Ee=new U1(E,O),at=new W1(E,O,qt,Ee),D=new Z1(E,at,O,qt),Le=new Y1(E,Et,I),wt=new F1(Gt),it=new cy(w,T,H,yt,Et,Ee,wt),mt=new Ly(w,Gt),pt=new fy,Ht=new _y(yt),ye=new D1(w,T,H,Nt,D,x,l),oe=new yy(w,D,Et),q=new Iy(E,qt,Et,Nt),ce=new z1(E,yt,qt),se=new X1(E,yt,qt),qt.programs=it.programs,w.capabilities=Et,w.extensions=yt,w.properties=Gt,w.renderLists=pt,w.shadowMap=oe,w.state=Nt,w.info=qt}Zt();const vt=new Py(w,E);this.xr=vt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const F=yt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=yt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(F){F!==void 0&&(X=F,this.setSize(j,lt,!1))},this.getSize=function(F){return F.set(j,lt)},this.setSize=function(F,ft,Lt=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=F,lt=ft,e.width=Math.floor(F*X),e.height=Math.floor(ft*X),Lt===!0&&(e.style.width=F+"px",e.style.height=ft+"px"),this.setViewport(0,0,F,ft)},this.getDrawingBufferSize=function(F){return F.set(j*X,lt*X).floor()},this.setDrawingBufferSize=function(F,ft,Lt){j=F,lt=ft,X=Lt,e.width=Math.floor(F*Lt),e.height=Math.floor(ft*Lt),this.setViewport(0,0,F,ft)},this.getCurrentViewport=function(F){return F.copy(U)},this.getViewport=function(F){return F.copy(G)},this.setViewport=function(F,ft,Lt,kt){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,ft,Lt,kt),Nt.viewport(U.copy(G).multiplyScalar(X).round())},this.getScissor=function(F){return F.copy(ot)},this.setScissor=function(F,ft,Lt,kt){F.isVector4?ot.set(F.x,F.y,F.z,F.w):ot.set(F,ft,Lt,kt),Nt.scissor(Y.copy(ot).multiplyScalar(X).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(F){Nt.setScissorTest(st=F)},this.setOpaqueSort=function(F){N=F},this.setTransparentSort=function(F){B=F},this.getClearColor=function(F){return F.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(F=!0,ft=!0,Lt=!0){let kt=0;if(F){let ut=!1;if(L!==null){const Me=L.texture.format;ut=Me===wf||Me===yf||Me===Mf}if(ut){const Me=L.texture.type,we=Me===Wo||Me===Wa||Me===Vl||Me===cl||Me===_f||Me===vf,re=ye.getClearColor(),Ie=ye.getClearAlpha(),Qe=re.r,cn=re.g,dn=re.b;we?(_[0]=Qe,_[1]=cn,_[2]=dn,_[3]=Ie,E.clearBufferuiv(E.COLOR,0,_)):(v[0]=Qe,v[1]=cn,v[2]=dn,v[3]=Ie,E.clearBufferiv(E.COLOR,0,v))}else kt|=E.COLOR_BUFFER_BIT}ft&&(kt|=E.DEPTH_BUFFER_BIT),Lt&&(kt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(kt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",te,!1),ye.dispose(),pt.dispose(),Ht.dispose(),Gt.dispose(),T.dispose(),H.dispose(),D.dispose(),Ee.dispose(),q.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Rn),vt.removeEventListener("sessionend",Wn),un.stop()};function Xt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const F=qt.autoReset,ft=oe.enabled,Lt=oe.autoUpdate,kt=oe.needsUpdate,ut=oe.type;Zt(),qt.autoReset=F,oe.enabled=ft,oe.autoUpdate=Lt,oe.needsUpdate=kt,oe.type=ut}function te(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function De(F){const ft=F.target;ft.removeEventListener("dispose",De),on(ft)}function on(F){mn(F),Gt.remove(F)}function mn(F){const ft=Gt.get(F).programs;ft!==void 0&&(ft.forEach(function(Lt){it.releaseProgram(Lt)}),F.isShaderMaterial&&it.releaseShaderCache(F))}this.renderBufferDirect=function(F,ft,Lt,kt,ut,Me){ft===null&&(ft=tt);const we=ut.isMesh&&ut.matrixWorld.determinant()<0,re=Ii(F,ft,Lt,kt,ut);Nt.setMaterial(kt,we);let Ie=Lt.index,Qe=1;if(kt.wireframe===!0){if(Ie=at.getWireframeAttribute(Lt),Ie===void 0)return;Qe=2}const cn=Lt.drawRange,dn=Lt.attributes.position;let Bn=cn.start*Qe,Xn=(cn.start+cn.count)*Qe;Me!==null&&(Bn=Math.max(Bn,Me.start*Qe),Xn=Math.min(Xn,(Me.start+Me.count)*Qe)),Ie!==null?(Bn=Math.max(Bn,0),Xn=Math.min(Xn,Ie.count)):dn!=null&&(Bn=Math.max(Bn,0),Xn=Math.min(Xn,dn.count));const yn=Xn-Bn;if(yn<0||yn===1/0)return;Ee.setup(ut,kt,re,Lt,Ie);let pi,En=ce;if(Ie!==null&&(pi=O.get(Ie),En=se,En.setIndex(pi)),ut.isMesh)kt.wireframe===!0?(Nt.setLineWidth(kt.wireframeLinewidth*V()),En.setMode(E.LINES)):En.setMode(E.TRIANGLES);else if(ut.isLine){let Je=kt.linewidth;Je===void 0&&(Je=1),Nt.setLineWidth(Je*V()),ut.isLineSegments?En.setMode(E.LINES):ut.isLineLoop?En.setMode(E.LINE_LOOP):En.setMode(E.LINE_STRIP)}else ut.isPoints?En.setMode(E.POINTS):ut.isSprite&&En.setMode(E.TRIANGLES);if(ut.isBatchedMesh)if(ut._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),En.renderMultiDrawInstances(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount,ut._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))En.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const Je=ut._multiDrawStarts,ni=ut._multiDrawCounts,On=ut._multiDrawCount,mi=Ie?O.get(Ie).bytesPerElement:1,hi=Gt.get(kt).currentProgram.getUniforms();for(let $=0;$<On;$++)hi.setValue(E,"_gl_DrawID",$),En.render(Je[$]/mi,ni[$])}else if(ut.isInstancedMesh)En.renderInstances(Bn,yn,ut.count);else if(Lt.isInstancedBufferGeometry){const Je=Lt._maxInstanceCount!==void 0?Lt._maxInstanceCount:1/0,ni=Math.min(Lt.instanceCount,Je);En.renderInstances(Bn,yn,ni)}else En.render(Bn,yn)};function Xe(F,ft,Lt){F.transparent===!0&&F.side===io&&F.forceSinglePass===!1?(F.side=Zs,F.needsUpdate=!0,wi(F,ft,Lt),F.side=Ro,F.needsUpdate=!0,wi(F,ft,Lt),F.side=io):wi(F,ft,Lt)}this.compile=function(F,ft,Lt=null){Lt===null&&(Lt=F),m=Ht.get(Lt),m.init(ft),C.push(m),Lt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ft.layers)&&(m.pushLight(ut),ut.castShadow&&m.pushShadow(ut))}),F!==Lt&&F.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ft.layers)&&(m.pushLight(ut),ut.castShadow&&m.pushShadow(ut))}),m.setupLights();const kt=new Set;return F.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Me=ut.material;if(Me)if(Array.isArray(Me))for(let we=0;we<Me.length;we++){const re=Me[we];Xe(re,Lt,ut),kt.add(re)}else Xe(Me,Lt,ut),kt.add(Me)}),m=C.pop(),kt},this.compileAsync=function(F,ft,Lt=null){const kt=this.compile(F,ft,Lt);return new Promise(ut=>{function Me(){if(kt.forEach(function(we){Gt.get(we).currentProgram.isReady()&&kt.delete(we)}),kt.size===0){ut(F);return}setTimeout(Me,10)}yt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ge=null;function Se(F){Ge&&Ge(F)}function Rn(){un.stop()}function Wn(){un.start()}const un=new P0;un.setAnimationLoop(Se),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(F){Ge=F,vt.setAnimationLoop(F),F===null?un.stop():un.start()},vt.addEventListener("sessionstart",Rn),vt.addEventListener("sessionend",Wn),this.render=function(F,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(ft),ft=vt.getCamera()),F.isScene===!0&&F.onBeforeRender(w,F,ft,L),m=Ht.get(F,C.length),m.init(ft),C.push(m),dt.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),K.setFromProjectionMatrix(dt),rt=this.localClippingEnabled,W=wt.init(this.clippingPlanes,rt),d=pt.get(F,A.length),d.init(),A.push(d),vt.enabled===!0&&vt.isPresenting===!0){const Me=w.xr.getDepthSensingMesh();Me!==null&&Ni(Me,ft,-1/0,w.sortObjects)}Ni(F,ft,0,w.sortObjects),d.finish(),w.sortObjects===!0&&d.sort(N,B),ee=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ee&&ye.addToRenderList(d,F),this.info.render.frame++,W===!0&&wt.beginShadows();const Lt=m.state.shadowsArray;oe.render(Lt,F,ft),W===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const kt=d.opaque,ut=d.transmissive;if(m.setupLights(),ft.isArrayCamera){const Me=ft.cameras;if(ut.length>0)for(let we=0,re=Me.length;we<re;we++){const Ie=Me[we];Ln(kt,ut,F,Ie)}ee&&ye.render(F);for(let we=0,re=Me.length;we<re;we++){const Ie=Me[we];ti(d,F,Ie,Ie.viewport)}}else ut.length>0&&Ln(kt,ut,F,ft),ee&&ye.render(F),ti(d,F,ft);L!==null&&z===0&&(I.updateMultisampleRenderTarget(L),I.updateRenderTargetMipmap(L)),F.isScene===!0&&F.onAfterRender(w,F,ft),Ee.resetDefaultState(),b=-1,S=null,C.pop(),C.length>0?(m=C[C.length-1],W===!0&&wt.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?d=A[A.length-1]:d=null};function Ni(F,ft,Lt,kt){if(F.visible===!1)return;if(F.layers.test(ft.layers)){if(F.isGroup)Lt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ft);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||K.intersectsSprite(F)){kt&&ht.setFromMatrixPosition(F.matrixWorld).applyMatrix4(dt);const we=D.update(F),re=F.material;re.visible&&d.push(F,we,re,Lt,ht.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||K.intersectsObject(F))){const we=D.update(F),re=F.material;if(kt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ht.copy(F.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ht.copy(we.boundingSphere.center)),ht.applyMatrix4(F.matrixWorld).applyMatrix4(dt)),Array.isArray(re)){const Ie=we.groups;for(let Qe=0,cn=Ie.length;Qe<cn;Qe++){const dn=Ie[Qe],Bn=re[dn.materialIndex];Bn&&Bn.visible&&d.push(F,we,Bn,Lt,ht.z,dn)}}else re.visible&&d.push(F,we,re,Lt,ht.z,null)}}const Me=F.children;for(let we=0,re=Me.length;we<re;we++)Ni(Me[we],ft,Lt,kt)}function ti(F,ft,Lt,kt){const ut=F.opaque,Me=F.transmissive,we=F.transparent;m.setupLightsView(Lt),W===!0&&wt.setGlobalState(w.clippingPlanes,Lt),kt&&Nt.viewport(U.copy(kt)),ut.length>0&&ei(ut,ft,Lt),Me.length>0&&ei(Me,ft,Lt),we.length>0&&ei(we,ft,Lt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Ln(F,ft,Lt,kt){if((Lt.isScene===!0?Lt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[kt.id]===void 0&&(m.state.transmissionRenderTarget[kt.id]=new pa(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?fl:Wo,minFilter:ka,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xi.workingColorSpace}));const Me=m.state.transmissionRenderTarget[kt.id],we=kt.viewport||U;Me.setSize(we.z*w.transmissionResolutionScale,we.w*w.transmissionResolutionScale);const re=w.getRenderTarget();w.setRenderTarget(Me),w.getClearColor(Q),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),ee&&ye.render(Lt);const Ie=w.toneMapping;w.toneMapping=Ha;const Qe=kt.viewport;if(kt.viewport!==void 0&&(kt.viewport=void 0),m.setupLightsView(kt),W===!0&&wt.setGlobalState(w.clippingPlanes,kt),ei(F,Lt,kt),I.updateMultisampleRenderTarget(Me),I.updateRenderTargetMipmap(Me),yt.has("WEBGL_multisampled_render_to_texture")===!1){let cn=!1;for(let dn=0,Bn=ft.length;dn<Bn;dn++){const Xn=ft[dn],yn=Xn.object,pi=Xn.geometry,En=Xn.material,Je=Xn.group;if(En.side===io&&yn.layers.test(kt.layers)){const ni=En.side;En.side=Zs,En.needsUpdate=!0,_i(yn,Lt,kt,pi,En,Je),En.side=ni,En.needsUpdate=!0,cn=!0}}cn===!0&&(I.updateMultisampleRenderTarget(Me),I.updateRenderTargetMipmap(Me))}w.setRenderTarget(re),w.setClearColor(Q,nt),Qe!==void 0&&(kt.viewport=Qe),w.toneMapping=Ie}function ei(F,ft,Lt){const kt=ft.isScene===!0?ft.overrideMaterial:null;for(let ut=0,Me=F.length;ut<Me;ut++){const we=F[ut],re=we.object,Ie=we.geometry,Qe=kt===null?we.material:kt,cn=we.group;re.layers.test(Lt.layers)&&_i(re,ft,Lt,Ie,Qe,cn)}}function _i(F,ft,Lt,kt,ut,Me){F.onBeforeRender(w,ft,Lt,kt,ut,Me),F.modelViewMatrix.multiplyMatrices(Lt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ut.onBeforeRender(w,ft,Lt,kt,F,Me),ut.transparent===!0&&ut.side===io&&ut.forceSinglePass===!1?(ut.side=Zs,ut.needsUpdate=!0,w.renderBufferDirect(Lt,ft,kt,ut,F,Me),ut.side=Ro,ut.needsUpdate=!0,w.renderBufferDirect(Lt,ft,kt,ut,F,Me),ut.side=io):w.renderBufferDirect(Lt,ft,kt,ut,F,Me),F.onAfterRender(w,ft,Lt,kt,ut,Me)}function wi(F,ft,Lt){ft.isScene!==!0&&(ft=tt);const kt=Gt.get(F),ut=m.state.lights,Me=m.state.shadowsArray,we=ut.state.version,re=it.getParameters(F,ut.state,Me,ft,Lt),Ie=it.getProgramCacheKey(re);let Qe=kt.programs;kt.environment=F.isMeshStandardMaterial?ft.environment:null,kt.fog=ft.fog,kt.envMap=(F.isMeshStandardMaterial?H:T).get(F.envMap||kt.environment),kt.envMapRotation=kt.environment!==null&&F.envMap===null?ft.environmentRotation:F.envMapRotation,Qe===void 0&&(F.addEventListener("dispose",De),Qe=new Map,kt.programs=Qe);let cn=Qe.get(Ie);if(cn!==void 0){if(kt.currentProgram===cn&&kt.lightsStateVersion===we)return ts(F,re),cn}else re.uniforms=it.getUniforms(F),F.onBeforeCompile(re,w),cn=it.acquireProgram(re,Ie),Qe.set(Ie,cn),kt.uniforms=re.uniforms;const dn=kt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(dn.clippingPlanes=wt.uniform),ts(F,re),kt.needsLights=vn(F),kt.lightsStateVersion=we,kt.needsLights&&(dn.ambientLightColor.value=ut.state.ambient,dn.lightProbe.value=ut.state.probe,dn.directionalLights.value=ut.state.directional,dn.directionalLightShadows.value=ut.state.directionalShadow,dn.spotLights.value=ut.state.spot,dn.spotLightShadows.value=ut.state.spotShadow,dn.rectAreaLights.value=ut.state.rectArea,dn.ltc_1.value=ut.state.rectAreaLTC1,dn.ltc_2.value=ut.state.rectAreaLTC2,dn.pointLights.value=ut.state.point,dn.pointLightShadows.value=ut.state.pointShadow,dn.hemisphereLights.value=ut.state.hemi,dn.directionalShadowMap.value=ut.state.directionalShadowMap,dn.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,dn.spotShadowMap.value=ut.state.spotShadowMap,dn.spotLightMatrix.value=ut.state.spotLightMatrix,dn.spotLightMap.value=ut.state.spotLightMap,dn.pointShadowMap.value=ut.state.pointShadowMap,dn.pointShadowMatrix.value=ut.state.pointShadowMatrix),kt.currentProgram=cn,kt.uniformsList=null,cn}function Fi(F){if(F.uniformsList===null){const ft=F.currentProgram.getUniforms();F.uniformsList=jc.seqWithValue(ft.seq,F.uniforms)}return F.uniformsList}function ts(F,ft){const Lt=Gt.get(F);Lt.outputColorSpace=ft.outputColorSpace,Lt.batching=ft.batching,Lt.batchingColor=ft.batchingColor,Lt.instancing=ft.instancing,Lt.instancingColor=ft.instancingColor,Lt.instancingMorph=ft.instancingMorph,Lt.skinning=ft.skinning,Lt.morphTargets=ft.morphTargets,Lt.morphNormals=ft.morphNormals,Lt.morphColors=ft.morphColors,Lt.morphTargetsCount=ft.morphTargetsCount,Lt.numClippingPlanes=ft.numClippingPlanes,Lt.numIntersection=ft.numClipIntersection,Lt.vertexAlphas=ft.vertexAlphas,Lt.vertexTangents=ft.vertexTangents,Lt.toneMapping=ft.toneMapping}function Ii(F,ft,Lt,kt,ut){ft.isScene!==!0&&(ft=tt),I.resetTextureUnits();const Me=ft.fog,we=kt.isMeshStandardMaterial?ft.environment:null,re=L===null?w.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Xa,Ie=(kt.isMeshStandardMaterial?H:T).get(kt.envMap||we),Qe=kt.vertexColors===!0&&!!Lt.attributes.color&&Lt.attributes.color.itemSize===4,cn=!!Lt.attributes.tangent&&(!!kt.normalMap||kt.anisotropy>0),dn=!!Lt.morphAttributes.position,Bn=!!Lt.morphAttributes.normal,Xn=!!Lt.morphAttributes.color;let yn=Ha;kt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(yn=w.toneMapping);const pi=Lt.morphAttributes.position||Lt.morphAttributes.normal||Lt.morphAttributes.color,En=pi!==void 0?pi.length:0,Je=Gt.get(kt),ni=m.state.lights;if(W===!0&&(rt===!0||F!==S)){const me=F===S&&kt.id===b;wt.setState(kt,F,me)}let On=!1;kt.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==ni.state.version||Je.outputColorSpace!==re||ut.isBatchedMesh&&Je.batching===!1||!ut.isBatchedMesh&&Je.batching===!0||ut.isBatchedMesh&&Je.batchingColor===!0&&ut.colorTexture===null||ut.isBatchedMesh&&Je.batchingColor===!1&&ut.colorTexture!==null||ut.isInstancedMesh&&Je.instancing===!1||!ut.isInstancedMesh&&Je.instancing===!0||ut.isSkinnedMesh&&Je.skinning===!1||!ut.isSkinnedMesh&&Je.skinning===!0||ut.isInstancedMesh&&Je.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Je.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Je.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Je.instancingMorph===!1&&ut.morphTexture!==null||Je.envMap!==Ie||kt.fog===!0&&Je.fog!==Me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==wt.numPlanes||Je.numIntersection!==wt.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==cn||Je.morphTargets!==dn||Je.morphNormals!==Bn||Je.morphColors!==Xn||Je.toneMapping!==yn||Je.morphTargetsCount!==En)&&(On=!0):(On=!0,Je.__version=kt.version);let mi=Je.currentProgram;On===!0&&(mi=wi(kt,ft,ut));let hi=!1,$=!1,gt=!1;const It=mi.getUniforms(),ve=Je.uniforms;if(Nt.useProgram(mi.program)&&(hi=!0,$=!0,gt=!0),kt.id!==b&&(b=kt.id,$=!0),hi||S!==F){Nt.buffers.depth.getReversed()?(_t.copy(F.projectionMatrix),rx(_t),lx(_t),It.setValue(E,"projectionMatrix",_t)):It.setValue(E,"projectionMatrix",F.projectionMatrix),It.setValue(E,"viewMatrix",F.matrixWorldInverse);const Ke=It.map.cameraPosition;Ke!==void 0&&Ke.setValue(E,bt.setFromMatrixPosition(F.matrixWorld)),Et.logarithmicDepthBuffer&&It.setValue(E,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(kt.isMeshPhongMaterial||kt.isMeshToonMaterial||kt.isMeshLambertMaterial||kt.isMeshBasicMaterial||kt.isMeshStandardMaterial||kt.isShaderMaterial)&&It.setValue(E,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,$=!0,gt=!0)}if(ut.isSkinnedMesh){It.setOptional(E,ut,"bindMatrix"),It.setOptional(E,ut,"bindMatrixInverse");const me=ut.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),It.setValue(E,"boneTexture",me.boneTexture,I))}ut.isBatchedMesh&&(It.setOptional(E,ut,"batchingTexture"),It.setValue(E,"batchingTexture",ut._matricesTexture,I),It.setOptional(E,ut,"batchingIdTexture"),It.setValue(E,"batchingIdTexture",ut._indirectTexture,I),It.setOptional(E,ut,"batchingColorTexture"),ut._colorsTexture!==null&&It.setValue(E,"batchingColorTexture",ut._colorsTexture,I));const Te=Lt.morphAttributes;if((Te.position!==void 0||Te.normal!==void 0||Te.color!==void 0)&&Le.update(ut,Lt,mi),($||Je.receiveShadow!==ut.receiveShadow)&&(Je.receiveShadow=ut.receiveShadow,It.setValue(E,"receiveShadow",ut.receiveShadow)),kt.isMeshGouraudMaterial&&kt.envMap!==null&&(ve.envMap.value=Ie,ve.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),kt.isMeshStandardMaterial&&kt.envMap===null&&ft.environment!==null&&(ve.envMapIntensity.value=ft.environmentIntensity),$&&(It.setValue(E,"toneMappingExposure",w.toneMappingExposure),Je.needsLights&&Si(ve,gt),Me&&kt.fog===!0&&mt.refreshFogUniforms(ve,Me),mt.refreshMaterialUniforms(ve,kt,X,lt,m.state.transmissionRenderTarget[F.id]),jc.upload(E,Fi(Je),ve,I)),kt.isShaderMaterial&&kt.uniformsNeedUpdate===!0&&(jc.upload(E,Fi(Je),ve,I),kt.uniformsNeedUpdate=!1),kt.isSpriteMaterial&&It.setValue(E,"center",ut.center),It.setValue(E,"modelViewMatrix",ut.modelViewMatrix),It.setValue(E,"normalMatrix",ut.normalMatrix),It.setValue(E,"modelMatrix",ut.matrixWorld),kt.isShaderMaterial||kt.isRawShaderMaterial){const me=kt.uniformsGroups;for(let Ke=0,je=me.length;Ke<je;Ke++){const hn=me[Ke];q.update(hn,mi),q.bind(hn,mi)}}return mi}function Si(F,ft){F.ambientLightColor.needsUpdate=ft,F.lightProbe.needsUpdate=ft,F.directionalLights.needsUpdate=ft,F.directionalLightShadows.needsUpdate=ft,F.pointLights.needsUpdate=ft,F.pointLightShadows.needsUpdate=ft,F.spotLights.needsUpdate=ft,F.spotLightShadows.needsUpdate=ft,F.rectAreaLights.needsUpdate=ft,F.hemisphereLights.needsUpdate=ft}function vn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(F,ft,Lt){Gt.get(F.texture).__webglTexture=ft,Gt.get(F.depthTexture).__webglTexture=Lt;const kt=Gt.get(F);kt.__hasExternalTextures=!0,kt.__autoAllocateDepthBuffer=Lt===void 0,kt.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),kt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,ft){const Lt=Gt.get(F);Lt.__webglFramebuffer=ft,Lt.__useDefaultFramebuffer=ft===void 0};const fn=E.createFramebuffer();this.setRenderTarget=function(F,ft=0,Lt=0){L=F,R=ft,z=Lt;let kt=!0,ut=null,Me=!1,we=!1;if(F){const Ie=Gt.get(F);if(Ie.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(E.FRAMEBUFFER,null),kt=!1;else if(Ie.__webglFramebuffer===void 0)I.setupRenderTarget(F);else if(Ie.__hasExternalTextures)I.rebindTextures(F,Gt.get(F.texture).__webglTexture,Gt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const dn=F.depthTexture;if(Ie.__boundDepthTexture!==dn){if(dn!==null&&Gt.has(dn)&&(F.width!==dn.image.width||F.height!==dn.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(F)}}const Qe=F.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(we=!0);const cn=Gt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(cn[ft])?ut=cn[ft][Lt]:ut=cn[ft],Me=!0):F.samples>0&&I.useMultisampledRTT(F)===!1?ut=Gt.get(F).__webglMultisampledFramebuffer:Array.isArray(cn)?ut=cn[Lt]:ut=cn,U.copy(F.viewport),Y.copy(F.scissor),Z=F.scissorTest}else U.copy(G).multiplyScalar(X).floor(),Y.copy(ot).multiplyScalar(X).floor(),Z=st;if(Lt!==0&&(ut=fn),Nt.bindFramebuffer(E.FRAMEBUFFER,ut)&&kt&&Nt.drawBuffers(F,ut),Nt.viewport(U),Nt.scissor(Y),Nt.setScissorTest(Z),Me){const Ie=Gt.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ie.__webglTexture,Lt)}else if(we){const Ie=Gt.get(F.texture),Qe=ft;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ie.__webglTexture,Lt,Qe)}else if(F!==null&&Lt!==0){const Ie=Gt.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ie.__webglTexture,Lt)}b=-1},this.readRenderTargetPixels=function(F,ft,Lt,kt,ut,Me,we){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Gt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(re=re[we]),re){Nt.bindFramebuffer(E.FRAMEBUFFER,re);try{const Ie=F.texture,Qe=Ie.format,cn=Ie.type;if(!Et.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(cn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=F.width-kt&&Lt>=0&&Lt<=F.height-ut&&E.readPixels(ft,Lt,kt,ut,fe.convert(Qe),fe.convert(cn),Me)}finally{const Ie=L!==null?Gt.get(L).__webglFramebuffer:null;Nt.bindFramebuffer(E.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(F,ft,Lt,kt,ut,Me,we){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Gt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(re=re[we]),re){const Ie=F.texture,Qe=Ie.format,cn=Ie.type;if(!Et.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(cn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ft>=0&&ft<=F.width-kt&&Lt>=0&&Lt<=F.height-ut){Nt.bindFramebuffer(E.FRAMEBUFFER,re);const dn=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,dn),E.bufferData(E.PIXEL_PACK_BUFFER,Me.byteLength,E.STREAM_READ),E.readPixels(ft,Lt,kt,ut,fe.convert(Qe),fe.convert(cn),0);const Bn=L!==null?Gt.get(L).__webglFramebuffer:null;Nt.bindFramebuffer(E.FRAMEBUFFER,Bn);const Xn=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await ax(E,Xn,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,dn),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Me),E.deleteBuffer(dn),E.deleteSync(Xn),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,ft=null,Lt=0){F.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ft=arguments[0]||null,F=arguments[1]);const kt=Math.pow(2,-Lt),ut=Math.floor(F.image.width*kt),Me=Math.floor(F.image.height*kt),we=ft!==null?ft.x:0,re=ft!==null?ft.y:0;I.setTexture2D(F,0),E.copyTexSubImage2D(E.TEXTURE_2D,Lt,0,0,we,re,ut,Me),Nt.unbindTexture()};const ri=E.createFramebuffer(),Mi=E.createFramebuffer();this.copyTextureToTexture=function(F,ft,Lt=null,kt=null,ut=0,Me=null){F.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),kt=arguments[0]||null,F=arguments[1],ft=arguments[2],Me=arguments[3]||0,Lt=null),Me===null&&(ut!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=ut,ut=0):Me=0);let we,re,Ie,Qe,cn,dn,Bn,Xn,yn;const pi=F.isCompressedTexture?F.mipmaps[Me]:F.image;if(Lt!==null)we=Lt.max.x-Lt.min.x,re=Lt.max.y-Lt.min.y,Ie=Lt.isBox3?Lt.max.z-Lt.min.z:1,Qe=Lt.min.x,cn=Lt.min.y,dn=Lt.isBox3?Lt.min.z:0;else{const Te=Math.pow(2,-ut);we=Math.floor(pi.width*Te),re=Math.floor(pi.height*Te),F.isDataArrayTexture?Ie=pi.depth:F.isData3DTexture?Ie=Math.floor(pi.depth*Te):Ie=1,Qe=0,cn=0,dn=0}kt!==null?(Bn=kt.x,Xn=kt.y,yn=kt.z):(Bn=0,Xn=0,yn=0);const En=fe.convert(ft.format),Je=fe.convert(ft.type);let ni;ft.isData3DTexture?(I.setTexture3D(ft,0),ni=E.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(I.setTexture2DArray(ft,0),ni=E.TEXTURE_2D_ARRAY):(I.setTexture2D(ft,0),ni=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,ft.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,ft.unpackAlignment);const On=E.getParameter(E.UNPACK_ROW_LENGTH),mi=E.getParameter(E.UNPACK_IMAGE_HEIGHT),hi=E.getParameter(E.UNPACK_SKIP_PIXELS),$=E.getParameter(E.UNPACK_SKIP_ROWS),gt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,pi.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pi.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Qe),E.pixelStorei(E.UNPACK_SKIP_ROWS,cn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,dn);const It=F.isDataArrayTexture||F.isData3DTexture,ve=ft.isDataArrayTexture||ft.isData3DTexture;if(F.isDepthTexture){const Te=Gt.get(F),me=Gt.get(ft),Ke=Gt.get(Te.__renderTarget),je=Gt.get(me.__renderTarget);Nt.bindFramebuffer(E.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let hn=0;hn<Ie;hn++)It&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,ut,dn+hn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Gt.get(ft).__webglTexture,Me,yn+hn)),E.blitFramebuffer(Qe,cn,we,re,Bn,Xn,we,re,E.DEPTH_BUFFER_BIT,E.NEAREST);Nt.bindFramebuffer(E.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ut!==0||F.isRenderTargetTexture||Gt.has(F)){const Te=Gt.get(F),me=Gt.get(ft);Nt.bindFramebuffer(E.READ_FRAMEBUFFER,ri),Nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Mi);for(let Ke=0;Ke<Ie;Ke++)It?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Te.__webglTexture,ut,dn+Ke):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Te.__webglTexture,ut),ve?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,me.__webglTexture,Me,yn+Ke):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,me.__webglTexture,Me),ut!==0?E.blitFramebuffer(Qe,cn,we,re,Bn,Xn,we,re,E.COLOR_BUFFER_BIT,E.NEAREST):ve?E.copyTexSubImage3D(ni,Me,Bn,Xn,yn+Ke,Qe,cn,we,re):E.copyTexSubImage2D(ni,Me,Bn,Xn,Qe,cn,we,re);Nt.bindFramebuffer(E.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ve?F.isDataTexture||F.isData3DTexture?E.texSubImage3D(ni,Me,Bn,Xn,yn,we,re,Ie,En,Je,pi.data):ft.isCompressedArrayTexture?E.compressedTexSubImage3D(ni,Me,Bn,Xn,yn,we,re,Ie,En,pi.data):E.texSubImage3D(ni,Me,Bn,Xn,yn,we,re,Ie,En,Je,pi):F.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Me,Bn,Xn,we,re,En,Je,pi.data):F.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Me,Bn,Xn,pi.width,pi.height,En,pi.data):E.texSubImage2D(E.TEXTURE_2D,Me,Bn,Xn,we,re,En,Je,pi);E.pixelStorei(E.UNPACK_ROW_LENGTH,On),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,mi),E.pixelStorei(E.UNPACK_SKIP_PIXELS,hi),E.pixelStorei(E.UNPACK_SKIP_ROWS,$),E.pixelStorei(E.UNPACK_SKIP_IMAGES,gt),Me===0&&ft.generateMipmaps&&E.generateMipmap(ni),Nt.unbindTexture()},this.copyTextureToTexture3D=function(F,ft,Lt=null,kt=null,ut=0){return F.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Lt=arguments[0]||null,kt=arguments[1]||null,F=arguments[2],ft=arguments[3],ut=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,ft,Lt,kt,ut)},this.initRenderTarget=function(F){Gt.get(F).__webglFramebuffer===void 0&&I.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?I.setTextureCube(F,0):F.isData3DTexture?I.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?I.setTexture2DArray(F,0):I.setTexture2D(F,0),Nt.unbindTexture()},this.resetState=function(){R=0,z=0,L=null,Nt.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xi._getDrawingBufferColorSpace(t),e.unpackColorSpace=xi._getUnpackColorSpace()}}const Cp={type:"change"},Nf={type:"start"},U0={type:"end"},Uc=new ah,Pp=new Fa,Uy=Math.cos(70*ue.DEG2RAD),hs=new y,no=2*Math.PI,Li={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lu=1e-6;class zy extends Kx{constructor(t,e=null){super(t,e),this.state=Li.NONE,this.enabled=!0,this.target=new y,this.cursor=new y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Va.ROTATE,MIDDLE:Va.DOLLY,RIGHT:Va.PAN},this.touches={ONE:Oa.ROTATE,TWO:Oa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new y,this._lastQuaternion=new Oi,this._lastTargetPosition=new y,this._quat=new Oi().setFromUnitVectors(t.up,new y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nh,this._sphericalDelta=new nh,this._scale=1,this._panOffset=new y,this._rotateStart=new ln,this._rotateEnd=new ln,this._rotateDelta=new ln,this._panStart=new ln,this._panEnd=new ln,this._panDelta=new ln,this._dollyStart=new ln,this._dollyEnd=new ln,this._dollyDelta=new ln,this._dollyDirection=new y,this._mouse=new ln,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fy.bind(this),this._onPointerDown=Ny.bind(this),this._onPointerUp=By.bind(this),this._onContextMenu=Xy.bind(this),this._onMouseWheel=Vy.bind(this),this._onKeyDown=Gy.bind(this),this._onTouchStart=Hy.bind(this),this._onTouchMove=Wy.bind(this),this._onMouseDown=Oy.bind(this),this._onMouseMove=ky.bind(this),this._interceptControlDown=qy.bind(this),this._interceptControlUp=Yy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cp),this.update(),this.state=Li.NONE}update(t=null){const e=this.object.position;hs.copy(e).sub(this.target),hs.applyQuaternion(this._quat),this._spherical.setFromVector3(hs),this.autoRotate&&this.state===Li.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=no:n>Math.PI&&(n-=no),s<-Math.PI?s+=no:s>Math.PI&&(s-=no),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(hs.setFromSpherical(this._spherical),hs.applyQuaternion(this._quatInverse),e.copy(this.target).add(hs),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=hs.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new y(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=hs.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<Uy?this.object.lookAt(this.target):(Pp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(Pp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>lu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lu||this._lastTargetPosition.distanceToSquared(this.target)>lu?(this.dispatchEvent(Cp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?no/60*this.autoRotateSpeed*t:no/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hs.setFromMatrixColumn(e,0),hs.multiplyScalar(-t),this._panOffset.add(hs)}_panUp(t,e){this.screenSpacePanning===!0?hs.setFromMatrixColumn(e,1):(hs.setFromMatrixColumn(e,0),hs.crossVectors(this.object.up,hs)),hs.multiplyScalar(t),this._panOffset.add(hs)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;hs.copy(s).sub(this.target);let o=hs.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,a=n.width,r=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(no*this._rotateDelta.x/e.clientHeight),this._rotateUp(no*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-no*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(no*this._rotateDelta.x/e.clientHeight),this._rotateUp(no*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ln,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ny(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Fy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function By(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(U0),this.state=Li.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Oy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Va.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Li.DOLLY;break;case Va.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Li.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Li.ROTATE}break;case Va.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Li.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Li.PAN}break;default:this.state=Li.NONE}this.state!==Li.NONE&&this.dispatchEvent(Nf)}function ky(i){switch(this.state){case Li.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Li.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Li.NONE||(i.preventDefault(),this.dispatchEvent(Nf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(U0))}function Gy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oa.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Li.TOUCH_ROTATE;break;case Oa.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Li.TOUCH_PAN;break;default:this.state=Li.NONE}break;case 2:switch(this.touches.TWO){case Oa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Li.TOUCH_DOLLY_PAN;break;case Oa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Li.TOUCH_DOLLY_ROTATE;break;default:this.state=Li.NONE}break;default:this.state=Li.NONE}this.state!==Li.NONE&&this.dispatchEvent(Nf)}function Wy(i){switch(this._trackPointer(i),this.state){case Li.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Li.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Li.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Li.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Li.NONE}}function Xy(i){this.enabled!==!1&&i.preventDefault()}function qy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const cu={top:"Summit",seat:"Chairlift",center:"Center",north:"North","west-high":"High West","west-mid":"Mid West","west-low":"Low West"};function Zy({timeMinH:i,timeMaxH:t,getCurrentTimeH:e,getFollowingDog:n,getFollowedSkierId:s,onSelectViewMode:o,onTimeChange:a,onToggleDof:r,onFollowDog:l,onSwitchSeason:c,onToggleLowGraphics:u,onResetMapView:f,onRotateMap:g}){const x=document.getElementById("top-bar"),_=document.getElementById("mode-slider"),v=document.getElementById("mode-thumb"),d=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),m=document.getElementById("locations-mode-btn"),A=document.getElementById("locations-btn-label"),C=document.getElementById("locations-dropdown"),w=Array.from(document.querySelectorAll("#locations-dropdown [data-location]")),P=document.getElementById("dof-toggle-btn"),R=document.getElementById("map-compass-btn"),z=document.getElementById("map-compass-needle"),L=document.getElementById("menu-wrap"),b=document.getElementById("menu-toggle-btn"),S=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),U=document.querySelector('#menu-dropdown [data-action="switch-season"]'),Y=document.querySelector('#menu-dropdown [data-action="low-graphics"]'),Z=document.getElementById("menu-fps"),Q=document.getElementById("season-menu-label"),nt=document.getElementById("time-slider-wrap"),j=document.getElementById("time-knob"),lt=document.getElementById("time-label"),X=document.getElementById("follow-pill"),N=document.getElementById("follow-status"),B=document.getElementById("focus-ping");let G="mount",ot="high",st=!1,K=!1,W=NaN;function rt(O=G,at=ot){return O==="west"?`west-${at}`:Object.prototype.hasOwnProperty.call(cu,O)?O:null}function _t(O){if(st=!!O,st&&dt(!1),C&&m&&x&&st){const at=x.getBoundingClientRect(),D=m.getBoundingClientRect(),it=C.offsetWidth||148,mt=D.left-at.left+(D.width-it)*.5,pt=8-at.left,Ht=Math.max(pt,window.innerWidth-8-at.left-it);C.style.left=`${ue.clamp(mt,pt,Ht)}px`}C&&C.classList.toggle("is-open",st),m&&m.setAttribute("aria-expanded",st?"true":"false")}function dt(O){K=!!O,K&&st&&_t(!1),L&&L.classList.toggle("is-open",K),b&&(b.classList.toggle("is-active",K),b.setAttribute("aria-expanded",K?"true":"false"))}function bt(){dt(!1),_t(!1)}function ht({followingDog:O=n(),mode:at=G,activeWest:D=ot}={}){S&&S.classList.toggle("is-active",O);const it=rt(at,D);for(const mt of w)mt.classList.toggle("is-active",mt.dataset.location===it)}function tt(O,at=ot,D=!0){G=O,ot=at,ht({mode:O,activeWest:at});const it=rt(O,at),mt=it?"locations":O;A&&(A.textContent=it?cu[it]:""),m&&(m.classList.toggle("has-location",!!it),m.setAttribute("aria-label",it?`Locations: ${cu[it]}`:"Locations"));let pt=null;for(const Ht of d){const wt=Ht.dataset.mode===mt;Ht.classList.toggle("is-active",wt),Ht.setAttribute("aria-pressed",wt?"true":"false"),wt&&(pt=Ht)}v&&pt&&(D||(v.style.transition="none"),v.style.width=`${pt.offsetWidth}px`,v.style.transform=`translateX(${pt.offsetLeft}px)`,D||(v.offsetWidth,v.style.transition=""))}function ee(){tt(G,ot,!1)}function V(O,at){const D=(O-i)/(t-i);j&&(j.style.left=`${D*100}%`),lt&&(lt.textContent=at),nt&&(nt.setAttribute("aria-valuenow",O.toFixed(2)),nt.setAttribute("aria-valuetext",at))}function E(O){P&&(P.classList.toggle("is-active",!!O),P.setAttribute("aria-pressed",O?"true":"false"))}function Mt(O,at){B&&(B.style.left=`${O}px`,B.style.top=`${at}px`,B.classList.remove("is-pinging"),B.offsetWidth,B.classList.add("is-pinging"))}function yt(O){X&&(X.style.display=O?"inline-flex":"none")}function Et(O){N&&(N.textContent=O)}function Nt(O){S&&(S.style.display=O?"":"none")}function qt(O){Q&&(Q.textContent=O)}function Gt(O){Y&&(Y.classList.toggle("is-active",!!O),Y.setAttribute("aria-checked",O?"true":"false"))}function I(O){Z&&(Z.textContent=O)}function T(O){document.body.classList.toggle("is-map-mode",!!O)}function H(O){z&&(Math.abs(O-W)<=.15||(W=O,z.style.transform=`rotate(${O.toFixed(1)}deg)`))}if(nt){let O=!1;const at=it=>{const mt=nt.getBoundingClientRect();if(mt.width<=1)return;const pt=ue.clamp((it-mt.left)/mt.width,0,1);a(i+pt*(t-i),!1)};nt.addEventListener("pointerdown",it=>{it.stopPropagation(),it.preventDefault(),O=!0,nt.setPointerCapture(it.pointerId),nt.classList.add("is-dragging"),at(it.clientX)}),nt.addEventListener("pointermove",it=>{O&&(it.stopPropagation(),at(it.clientX))});const D=it=>{O&&(it.stopPropagation(),O=!1,nt.classList.remove("is-dragging"),nt.hasPointerCapture(it.pointerId)&&nt.releasePointerCapture(it.pointerId))};nt.addEventListener("pointerup",D),nt.addEventListener("pointercancel",D),nt.addEventListener("keydown",it=>{const mt=it.shiftKey?1:.25;it.key==="ArrowLeft"||it.key==="ArrowDown"?(it.preventDefault(),a(e()-mt,!0)):(it.key==="ArrowRight"||it.key==="ArrowUp")&&(it.preventDefault(),a(e()+mt,!0))})}if(P&&(P.addEventListener("pointerdown",O=>O.stopPropagation()),P.addEventListener("pointerup",O=>O.stopPropagation()),P.addEventListener("click",O=>{O.stopPropagation(),r()})),R){let O=null,at=0,D=0,it=0,mt=!1;R.addEventListener("pointerdown",Ht=>{Ht.stopPropagation(),O=Ht.pointerId,at=Ht.clientX,D=Ht.clientY,it=Ht.clientX,mt=!1;try{R.setPointerCapture(Ht.pointerId)}catch{}}),R.addEventListener("pointermove",Ht=>{if(Ht.pointerId===O&&(Ht.stopPropagation(),!mt&&Math.hypot(Ht.clientX-at,Ht.clientY-D)>4&&(mt=!0,R.classList.add("is-dragging")),mt)){const wt=Ht.clientX-it;it=Ht.clientX,g==null||g(wt*.012)}});const pt=Ht=>{var wt;if(Ht.pointerId===O){Ht.stopPropagation(),O=null,R.classList.remove("is-dragging");try{(wt=R.hasPointerCapture)!=null&&wt.call(R,Ht.pointerId)&&R.releasePointerCapture(Ht.pointerId)}catch{}Ht.type==="pointerup"&&!mt&&(f==null||f())}};R.addEventListener("pointerup",pt),R.addEventListener("pointercancel",pt),R.addEventListener("click",Ht=>{Ht.stopPropagation()})}_&&(_.addEventListener("pointerdown",O=>O.stopPropagation()),_.addEventListener("pointerup",O=>O.stopPropagation()));for(const O of d)O.addEventListener("click",at=>{if(at.stopPropagation(),O.dataset.mode==="locations"){_t(!st);return}o(O.dataset.mode)});C&&(C.addEventListener("pointerdown",O=>O.stopPropagation()),C.addEventListener("pointerup",O=>O.stopPropagation()));for(const O of w)O.addEventListener("click",at=>{at.stopPropagation();const D=O.dataset.location;D.startsWith("west-")?o("west",D.slice(5)):o(D)});return L&&(L.addEventListener("pointerdown",O=>O.stopPropagation()),L.addEventListener("pointerup",O=>O.stopPropagation())),b&&b.addEventListener("click",O=>{O.stopPropagation(),dt(!K)}),S&&S.addEventListener("click",O=>{O.stopPropagation(),dt(!1),l()}),U&&U.addEventListener("click",O=>{O.stopPropagation(),dt(!1),c()}),Y&&Y.addEventListener("click",O=>{O.stopPropagation(),dt(!1),u()}),window.addEventListener("pointerdown",O=>{K&&L&&!L.contains(O.target)&&dt(!1),st&&C&&!C.contains(O.target)&&!(m!=null&&m.contains(O.target))&&_t(!1)}),window.addEventListener("keydown",O=>{var at,D;if(O.key==="Escape"&&(K||st)){bt();return}O.key==="Escape"||O.key==="1"||O.key==="Enter"&&s()!==null&&!((at=document.activeElement)!=null&&at.closest("#mode-slider, #menu-dropdown, #locations-dropdown"))?o("mount"):O.key==="2"?o("top"):O.key==="3"?o("seat"):O.key==="4"?o("center"):O.key==="5"?o("north"):O.key==="6"?o("west"):O.key==="7"?o("follow"):O.key==="8"?o("fly"):(O.key==="9"||(O.key==="m"||O.key==="M")&&!O.metaKey&&!O.ctrlKey&&!O.altKey&&!((D=document.activeElement)!=null&&D.closest("input, textarea")))&&o("map")}),requestAnimationFrame(()=>ee()),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>ee()),{closeMenus:bt,updateModeUI:tt,repositionThumb:ee,setTimeDisplay:V,setDofActive:E,triggerFocusPing:Mt,setFollowPillVisible:yt,setFollowStatus:Et,setDogButtonVisible:Nt,setSeasonLabel:qt,setLowGraphicsActive:Gt,setFpsText:I,setMapModeActive:T,setCompassAngle:H}}function jy(i){const t=new ql(2200,32,24),e=new ds({side:Zs,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new Ut("#2e61ad")},uHorizon:{value:new Ut("#d2e2f2")},uSunGlow:{value:new Ut("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new sn(t,e)}function Ky(i,t,e,n,s,o={}){var g,x;i.colorSpace=go,i.wrapS=Ps,i.wrapT=Ps,t.colorSpace=go,t.wrapS=Ps,t.wrapT=Ps,e&&(e.colorSpace=go,e.wrapS=Ps,e.wrapT=Ps);const a=o.streamTex||null;a&&(a.colorSpace=go,a.wrapS=Ps,a.wrapT=Ps,a.minFilter=fs,a.magFilter=fs),n&&(n.colorSpace=Rs,n.wrapS=Ps,n.wrapT=Ps);const r=((g=o.sharedUniforms)==null?void 0:g.sunDirUniform)||{value:s.clone().normalize()},l=((x=o.sharedUniforms)==null?void 0:x.snowMixUniform)||{value:1},c=o.surfUvTransform||new Ci(1,1,0,0),u=!!o.useValleyNormalBlend,f=new $n({color:16777215,normalMap:i,normalMapType:u0,normalScale:new ln(1,1),roughness:.58,metalness:.02});return f.userData.sunDirUniform=r,f.userData.snowMixUniform=l,f.customProgramCacheKey=()=>u?"snow_terrain_season_v5_valley":"snow_terrain_season_v5",f.onBeforeCompile=_=>{_.uniforms.uSurfaceMap={value:t},_.uniforms.uRoadMap={value:e},_.uniforms.uStreamMap={value:a||e},_.uniforms.uStreamEnabled={value:a?1:0},_.uniforms.uSummerMap={value:n},_.uniforms.uSunDir=r,_.uniforms.uSnowMix=l,_.uniforms.uSurfUvTransform={value:c},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},f}function $y(){const i={value:0},t=new $n({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function Qy(i=!1){const t={value:1},e={value:1},n=new $n({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:Ro});return n.userData.treeSnowUniform=t,n.userData.treeScaleUniform=e,n.customProgramCacheKey=()=>i?"spruce_season_exp_v1":"spruce_season_v1",n.onBeforeCompile=s=>{s.uniforms.uTreeSnow=t,s.uniforms.uTreeScale=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},n}function Jy(i=null){const t=i||{value:1},e=new $n({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function tw(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const u=a()*256,f=a()*256,g=1+a()*5,x=4+a()*24;a()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):a()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(u,f,g,x),s.fillRect(u,f,g,x)}const r=new eh(t);r.wrapS=ha,r.wrapT=ha,r.colorSpace=Rs;const l=new eh(n);return l.wrapS=ha,l.wrapT=ha,new $n({map:r,roughnessMap:l,roughness:.72,metalness:.38})}function ew(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64),s=n.data,o=Math.PI*2;for(let c=0;c<64;c++){const u=c/64*o;for(let f=0;f<64;f++){const g=f/64*o,x=Math.sin(g*2+Math.sin(u*2)*1.1),_=Math.cos(g*3-u*2+.7),v=Math.sin(u*4+Math.cos(g*2)*1.3),d=.72+.14*x+.08*_+.06*v,m=Math.max(0,Math.min(255,Math.round(d*255))),A=(c*64+f)*4;s[A]=m,s[A+1]=m,s[A+2]=m,s[A+3]=255}}e.putImageData(n,0,0);const a=new eh(t);a.wrapS=ha,a.wrapT=ha,a.colorSpace=go,a.magFilter=fs,a.minFilter=fs;const r={value:0},l=new Ko({color:16777215,transparent:!0,opacity:.62,depthWrite:!1,side:Ro,fog:!0});return l.userData.timeUniform=r,l.customProgramCacheKey=()=>"ghost_spectral_v1",l.onBeforeCompile=c=>{c.uniforms.uGhostTex={value:a},c.uniforms.uGhostTime=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`)},l}function nw({sunDirUniform:i=null,snowMixUniform:t=null}={}){return new ds({uniforms:{uSunDir:i||{value:new y(.5,.7,.5).normalize()},uSunIntensity:{value:1.4},uSnowMix:t||{value:1},uFogColor:{value:new Ut("#d2e2f2")},uFogDensity:{value:68e-5},uTint:{value:new Ut("#ffffff")}},vertexShader:`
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
    `,transparent:!0,blending:dr,depthTest:!0,depthWrite:!1,side:Ro,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const Cn=new Pn().makeScale(0,0,0);function iw({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new ol,o=new ol,a=new ol,r=new Pn,l=new Pn,c=new y,u=new Xo,f={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function g(w){w.updateMatrixWorld(),w.matrixWorldInverse.copy(w.matrixWorld).invert(),c.setFromMatrixPosition(w.matrixWorld);const P=(R,z,L)=>{const b=Math.min(z,w.fov+R),S=w.near*Math.tan(ue.degToRad(.5*b))/w.zoom,U=2*S,Y=w.aspect*U,Z=-.5*Y;r.makePerspective(Z,Z+Y,S,S-U,w.near,w.far),l.multiplyMatrices(r,w.matrixWorldInverse),L.setFromProjectionMatrix(l)};P(i,135,s),P(t,145,o),P(e,162,a),f.skiersVisible=0,f.skiersCulled=0,f.skiersTrailOnly=0,f.carriersVisible=0,f.carriersCulled=0,f.wheelsVisible=0,f.wheelsCulled=0,f.treeChunksVisible=0,f.treeChunksCulled=0,f.treesVisible=0,f.treesCulled=0}function x(w,P=.6){return u.set(w,P),s.intersectsSphere(u)}function _(w,P=1.2){return u.set(w,P),o.intersectsSphere(u)}function v(w){return s.intersectsBox(w)}function d(w){return a.intersectsBox(w)||w.distanceToPoint(c)<=n}function m(w,P=1.4){return u.set(w,P),a.intersectsSphere(u)||A(w,n+P)}function A(w,P){const R=w.x-c.x,z=w.y-c.y,L=w.z-c.z;return R*R+z*z+L*L<=P*P}function C(){return{...f}}return{camPos:c,stats:f,updateFromCamera:g,isInVisualView:x,isInTrailView:_,isBoxInVisualView:v,isBoxInForestView:d,isInForestView:m,isWithinDist:A,getStats:C}}const cf={CENTER_1:!1,CENTER_2:!0};function Rp(i,t,e,n,s,o,a,r){const l=t.pos[0]-e.x*o,c=t.pos[2]-e.z*o,u=t.pos[0]-e.x*a,f=t.pos[2]-e.z*a,g=s+.18,x=l-n.x*g,_=c-n.z*g,v=l+n.x*g,d=c+n.z*g,m=u-n.x*g,A=f-n.z*g,C=u+n.x*g,w=f+n.z*g,P=r?r(x,_):t.pos[1],R=r?r(v,d):t.pos[1],z=r?r(m,A):t.pos[1],L=r?r(C,w):t.pos[1],b=Math.min(P,R)-.02,S=.5*(z+L)+.36,U=Math.min(z,L)-.26,Y=[x,b,_],Z=[v,b,d],Q=[m,S,A],nt=[C,S,w],j=[m,U,A],lt=[C,U,w],X=new Float32Array([...Y,...Z,...nt,...Y,...nt,...Q,...j,...Q,...nt,...j,...nt,...lt,...Y,...Q,...j,...Z,...lt,...nt,...Y,...lt,...Z,...Y,...j,...lt]),N=new ai;return N.setAttribute("position",new Ze(X,3)),N.setAttribute("uv",new Ze(new Float32Array(48),2)),N.computeVertexNormals(),i.push(N),{topStationPos:new y(t.pos[0],t.pos[1],t.pos[2]),tVec:e.clone(),rightVec:n.clone(),startOffsetU:o,endOffsetU:a,halfW:g,yStart:b,yEndTop:S}}function Vs(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),a=new Uint32Array(e);let r=0,l=0;for(const u of i){const f=u.attributes.position.array,g=u.attributes.normal.array,x=u.attributes.uv?u.attributes.uv.array:null,_=u.attributes.position.count;if(n.set(f,r*3),s.set(g,r*3),x&&o.set(x,r*2),u.index){const v=u.index.array;for(let d=0;d<v.length;d++)a[l+d]=v[d]+r;l+=v.length}else{for(let v=0;v<_;v++)a[l+v]=r+v;l+=_}r+=_}const c=new ai;return c.setAttribute("position",new Ze(n,3)),c.setAttribute("normal",new Ze(s,3)),c.setAttribute("uv",new Ze(o,2)),c.setIndex(new Ze(a,1)),c}function Pi(i,t,e,n,s,o=6){const a=new y().subVectors(e,t),r=a.length();if(r<1e-4)return;const l=new Ai(s,n,r,o),c=new y().addVectors(t,e).multiplyScalar(.5),u=new Oi().setFromUnitVectors(new y(0,1,0),a.clone().normalize()),f=new Pn().compose(c,u,new y(1,1,1));l.applyMatrix4(f),i.push(l)}function To(i,t,e,n,s,o,a,r,l=0){const c=new We(o,a,r);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function hu(i,t,e,n,s,o){const a=new y().subVectors(e,t),r=a.length();if(r<1e-4)return;const l=a.normalize(),c=o.clone().addScaledVector(l,-o.dot(l));c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();const u=new y().crossVectors(l,c).normalize();c.crossVectors(u,l).normalize();const f=new y().addVectors(t,e).multiplyScalar(.5),g=new Pn().makeBasis(u,l,c);g.setPosition(f);const x=new We(n,r,s);x.applyMatrix4(g),i.push(x)}function uu(i,t,e,n,s,o,a,r,l,c=!0){const u=t-o.x*a,f=e-o.z*a,g=t+o.x*a,x=e+o.z*a,_=t-o.x*r,v=e-o.z*r,d=t+o.x*r,m=e+o.z*r,A=l?l(_,v):n,C=l?l(d,m):n,w=new y(u,s,f),P=new y(g,s,x),R=new y(_,A-.32,v),z=new y(d,C-.32,m);if(Pi(i,R,w,.056,.042,4),Pi(i,z,P,.056,.042,4),Pi(i,w,P,.044,.044,4),c){const L=w.clone().lerp(P,.28),b=P.clone().lerp(w,.28),S=w.clone().lerp(R,Math.min(.45,.26/Math.max(.4,w.y-R.y))),U=P.clone().lerp(z,Math.min(.45,.26/Math.max(.4,P.y-z.y)));Pi(i,S,L,.02,.02,4),Pi(i,U,b,.02,.02,4)}return{lTop:w,rTop:P}}function sw(i,t,e,n=null,s={}){const{sampleTerrainNormal:o=null,snowMixUniform:a=null,sunDirUniform:r=null,centerConfig:l=cf}=s,c=new Set([2,3,4,6]),u=.55,f=4.55,g=3.65,x=1.6,_=.7,v=new ls,d=[],m=[],A=[],C=[],w=[],P=[],R=[],z=[],L=[],b=[],S=[],U=[],Y=[],Z=[],Q=[],nt=new $n({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),j=new $n({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),lt=new $n({color:4482634,roughness:.64,metalness:.28,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),X=new $n({color:9740186,roughness:.5,metalness:.48,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),N=new $n({color:2500910,roughness:.55,metalness:.65}),B=new $n({color:3356477,roughness:.65,metalness:.45}),G=24,ot={value:Array.from({length:G},()=>new ln(99999,99999))},st={value:0};if(s!=null&&s.enableExpPoleShader){const $=(gt,It)=>{const ve=gt.onBeforeCompile;gt.customProgramCacheKey=()=>`pole_black_${It}_v1`,gt.onBeforeCompile=(Te,me)=>{ve&&ve(Te,me),Te.uniforms.uBlackPoles=ot,Te.uniforms.uBlackPoleCount=st,Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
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
            }`)}};$(nt,"blue"),$(j,"red"),$(lt,"green"),$(X,"silver"),$(B,"wheel")}function K($,gt){if(!(s!=null&&s.enableExpPoleShader))return;const It=st.value;for(let ve=0;ve<It;ve++){const Te=ot.value[ve];if((Te.x-$)*(Te.x-$)+(Te.y-gt)*(Te.y-gt)<.09)return}It<G&&(ot.value[It].set($,gt),st.value=It+1)}const W=new $n({color:15231511,roughness:.48,metalness:.12}),rt=new $n({color:16777215,roughness:.46,metalness:.24}),_t=new $n({color:5520426,roughness:.86,metalness:.03}),dt=new $n({color:15857404,roughness:.62,metalness:.02}),bt={value:1},ht=new $n({color:13216126,roughness:.84,metalness:.02,flatShading:!0});ht.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",ht.onBeforeCompile=$=>{$.uniforms.uRampSnow=bt,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};const tt=[],ee=new Map,V=new y(0,1,0),E=new Pn,Mt=new Pn;for(const $ of i){const gt=$.type==="chair_lift",It=$.type==="rope_tow",ve=$.style==="tilted_green",Te=$.id===1?!l.CENTER_1:$.id===8?!l.CENTER_2:!!$.inactive,me=$.id===4,Ke=!gt&&!It&&c.has($.id),je=me?S:d,hn=me?S:w,en=me?U:P,xn=me?S:z,rn=me?Q:Y,ii=gt?1.85:It?.25:1.5,In=gt?.27:It?.15:ve?.21:.22,Ue=gt?.085:.062,_n=gt?.055:.04,nn=$.pylons.map(Un=>({...Un,pos:[...Un.pos]})),He=gt||!It?[]:null;He&&ee.set($.id,He);let Tn=0;if(Ke&&nn.length>=2){const Un=nn[1].pos[0]-nn[0].pos[0],Ae=nn[1].pos[2]-nn[0].pos[2],kn=Math.hypot(Un,Ae)||1,cs=Un/kn,Wi=Ae/kn;nn[0].pos[0]-=cs*u,nn[0].pos[2]-=Wi*u,e&&(nn[0].pos[1]=e(nn[0].pos[0],nn[0].pos[2])),Tn=u}const Dn=[],Zn=[],Jn=[];let Ds=null,Di=null,Ki=null,Hs=null,Io=null;for(let Un=0;Un<nn.length;Un++){const Ae=nn[Un],kn=gt&&!!Ae.is_mid_station,cs=gt&&Un===nn.length-1,Wi=!gt&&!It,qi=Wi&&!!Ae.is_station,xs=kn?.88:cs?ii*.5*1.16:It?Un===0?.25:.24:ve?qi?Un===0?$.id===8?.6:1:.95:Ae.is_entry?$.id===8?1.08*.8:1.08:ii*.9:qi?Ke?ii/1.5*.7:ii/1.5:Wi?ii*.9:ii,ki=It&&e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],tn=new y(Ae.pos[0],ki+xs,Ae.pos[2]);gt&&Jn.push(new y(tn.x,tn.y+.035,tn.z));const Es=Math.max(0,Un-1),Ts=Math.min(nn.length-1,Un+1),wn=new y(nn[Ts].pos[0]-nn[Es].pos[0],0,nn[Ts].pos[2]-nn[Es].pos[2]).normalize(),Nn=new y(-wn.z,0,wn.x),Xi=tn.clone().addScaledVector(Nn,-In),ui=tn.clone().addScaledVector(Nn,In);if(Un===0&&(Di=wn.clone(),Ki=Nn.clone()),Un===nn.length-1&&(Hs=wn.clone(),Io=Nn.clone()),gt){const Vn=kn?Ue*.5:Ue,Gn=kn?_n*.5:_n,oi=new y(Ae.pos[0],Ae.pos[1]-.18,Ae.pos[2]),vi=tn.clone().add(new y(0,-.14,0));Pi(d,oi,vi,Vn,Gn*1.04,6);const Ei=tn.clone().add(new y(0,.03,0));Pi(m,vi,Ei,Gn*1.08,Gn*1.04,6),Pi(m,Xi,ui,kn?.024:.03,kn?.024:.03,5);const Ui=tn.clone().add(new y(0,kn?-.28:-.35,0)),Kn=kn?.015:.019;if(Pi(m,Ui,Xi.clone().lerp(tn,.25),Kn,Kn,4),Pi(m,Ui,ui.clone().lerp(tn,.25),Kn,Kn,4),He){const es=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1];He.push({base:[Ae.pos[0],es,Ae.pos[2]],top:[tn.x,tn.y,tn.z],segments:[[[Ae.pos[0],es-.1,Ae.pos[2]],[tn.x,tn.y+.03,tn.z],.13],[[Xi.x,Xi.y,Xi.z],[ui.x,ui.y,ui.z],.11]]})}}else if(ve&&Ae.is_station){const Vn=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],Gn=new y(Ae.pos[0],Vn-.32,Ae.pos[2]),oi=new y(Ae.pos[0],tn.y-.1,Ae.pos[2]);hu(A,Gn,oi,.14,.14,wn),E.makeBasis(Nn.clone().negate(),V,wn),Mt.makeTranslation(Ae.pos[0],tn.y-.17,Ae.pos[2]);const vi=Mt.clone().multiply(E);To(A,vi,0,0,0,.26,.16,.28),He&&He.push({base:[Ae.pos[0],Vn,Ae.pos[2]],top:[tn.x,tn.y,tn.z],segments:[[[Ae.pos[0],Vn-.1,Ae.pos[2]],[tn.x,tn.y,tn.z],.22],[[Xi.x,Xi.y,Xi.z],[ui.x,ui.y,ui.z],.16]]}),$.id===8&&Un===nn.length-1&&(Ds=Rp(R,Ae,wn,Nn,In,x,_,e))}else if(ve){const oi=Ae.pos[0]+Nn.x*.21,vi=Ae.pos[2]+Nn.z*.21,Ei=e?e(oi,vi):Ae.pos[1],Ui=new y(oi,Ei-.3,vi),Kn=new y(Ae.pos[0]+Nn.x*-.11,tn.y-.03,Ae.pos[2]+Nn.z*-.11);hu(A,Ui,Kn,.095,.125,wn),E.makeBasis(Nn.clone().negate(),V,wn),Mt.makeTranslation(oi,Ei+.02,vi),To(z,Mt.clone().multiply(E),0,0,0,.14,.12,.16);const es=In+.055,_s=tn.clone().addScaledVector(Nn,-es),vs=tn.clone().addScaledVector(Nn,es);hu(C,_s,vs,.052,.064,wn),Mt.makeTranslation(Kn.x,tn.y+.025,Kn.z),To(C,Mt.clone().multiply(E),0,0,0,.15,.048,.088),He&&He.push({base:[oi,Ei,vi],top:[tn.x,tn.y,tn.z],segments:[[[oi,Ei-.05,vi],[Kn.x,Kn.y,Kn.z],.13],[[_s.x,_s.y,_s.z],[vs.x,vs.y,vs.z],.11]]})}else if(!It&&Ae.is_station){const Vn=tn.y+.06,Gn=.24,oi=In+.13,vi=oi+.12,Ei=uu(je,Ae.pos[0]+wn.x*Gn,Ae.pos[2]+wn.z*Gn,Ae.pos[1],Vn,Nn,oi,vi,e,!1),Ui=uu(je,Ae.pos[0]-wn.x*Gn,Ae.pos[2]-wn.z*Gn,Ae.pos[1],Vn,Nn,oi,vi,e,!1);Pi(je,Ei.lTop,Ui.lTop,.04,.04,4),Pi(je,Ei.rTop,Ui.rTop,.04,.04,4),E.makeBasis(Nn.clone().negate(),V,wn),Mt.makeTranslation(Ae.pos[0],Vn+.03,Ae.pos[2]);const Kn=Mt.clone().multiply(E),es=.44,_s=oi*1.48,vs=Gn*2+.3,zs=Math.cos(es)*_s*.5,Ns=Math.sin(es)*_s*.5;if(To(hn,Kn,-zs,Ns,0,_s,.028,vs,es),To(hn,Kn,zs,Ns,0,_s,.028,vs,-es),To(en,Kn,-zs,Ns+.036,0,_s*1.04,.052,vs+.03,es),To(en,Kn,zs,Ns+.036,0,_s*1.04,.052,vs+.03,-es),To(en,Kn,0,Ns*2+.044,0,.09,.048,vs+.03,0),He){const $s=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],oo=Vn+.03+Ns*2+.05;He.push({base:[Ae.pos[0],$s,Ae.pos[2]],top:[tn.x,oo,tn.z],segments:[[[Ae.pos[0]-Nn.x*vi,$s,Ae.pos[2]-Nn.z*vi],[Ei.lTop.x,Vn,Ei.lTop.z],.15],[[Ae.pos[0]+Nn.x*vi,$s,Ae.pos[2]+Nn.z*vi],[Ei.rTop.x,Vn,Ei.rTop.z],.15],[[Ae.pos[0]-Nn.x*oi,Vn+.06,Ae.pos[2]-Nn.z*oi],[Ae.pos[0]+Nn.x*oi,Vn+.06,Ae.pos[2]+Nn.z*oi],.24]]})}$.id===3&&Un===nn.length-1&&(Ds=Rp(R,Ae,wn,Nn,In,f,g,e))}else if(It){E.makeBasis(Nn.clone().negate(),V,wn),Mt.makeTranslation(Ae.pos[0],ki,Ae.pos[2]);const Vn=Mt.clone().multiply(E);Un===0?(To(d,Vn,0,.04,.02,.22,.2,.26),To(z,Vn,0,.146,.02,.23,.015,.27),To(d,Vn,0,.05,.16,.13,.2,.12)):To(d,Vn,0,.035,-.02,.19,.18,.22),Pi(C,new y(Ae.pos[0],ki+.08,Ae.pos[2]),new y(Ae.pos[0],tn.y-.012,Ae.pos[2]),.028,.024,6)}else{const Vn=(In+.12)*1.2,Gn=Vn+.12*1.2;if(uu(je,Ae.pos[0],Ae.pos[2],Ae.pos[1],tn.y,Nn,Vn,Gn,e,!0),He){const oi=e?e(Ae.pos[0],Ae.pos[2]):Ae.pos[1],vi=[Ae.pos[0]-Nn.x*Gn,oi,Ae.pos[2]-Nn.z*Gn],Ei=[Ae.pos[0]+Nn.x*Gn,oi,Ae.pos[2]+Nn.z*Gn],Ui=[tn.x-Nn.x*Vn,tn.y,tn.z-Nn.z*Vn],Kn=[tn.x+Nn.x*Vn,tn.y,tn.z+Nn.z*Vn];He.push({base:[Ae.pos[0],oi,Ae.pos[2]],top:[tn.x,tn.y,tn.z],segments:[[vi,Ui,.13],[Ei,Kn,.13],[Ui,Kn,.13]]})}}if(Ae.is_station&&ve)Z.push({liftIdx:tt.length,pos:new y(tn.x,tn.y-.04,tn.z),radius:In*.98,wasVisible:!0});else if(Ae.is_station&&It)Z.push({liftIdx:tt.length,pos:new y(tn.x,tn.y-.012,tn.z),radius:In*.96,wasVisible:!0});else if(Ae.is_station)rn.push({liftIdx:tt.length,pos:new y(tn.x,tn.y-.07,tn.z),radius:In*.95,wasVisible:!0});else if(kn){const Gn=tn.y+.02,oi=.05,vi=Gn+oi,Ei=vi+.036,Ui=new Oi().setFromUnitVectors(new y(1,0,0),Nn);for(const Kn of[Xi,ui]){const es=new y(Kn.x-wn.x*.3,Ei,Kn.z-wn.z*.3),_s=new y(Kn.x+wn.x*.3,Ei,Kn.z+wn.z*.3),vs=new y(Kn.x,tn.y,Kn.z),zs=new y(Kn.x,Ei,Kn.z);Pi(m,es,_s,.017,.017,5),Pi(m,vs,zs,.016,.016,4),Pi(m,vs,new y(Kn.x-wn.x*.2,Ei,Kn.z-wn.z*.2),.012,.012,4),Pi(m,vs,new y(Kn.x+wn.x*.2,Ei,Kn.z+wn.z*.2),.012,.012,4);for(let Ns=-2;Ns<=2;Ns++){const $s=Ns*.15,oo=new Ai(oi,oi,.028,10);oo.rotateZ(Math.PI*.5),oo.applyQuaternion(Ui),oo.translate(Kn.x+wn.x*$s,vi,Kn.z+wn.z*$s),z.push(oo)}}Dn.push(new y(ui.x-wn.x*.3,Gn,ui.z-wn.z*.3)),Dn.push(new y(ui.x+wn.x*.3,Gn,ui.z+wn.z*.3)),Zn.push(new y(Xi.x-wn.x*.3,Gn,Xi.z-wn.z*.3)),Zn.push(new y(Xi.x+wn.x*.3,Gn,Xi.z+wn.z*.3))}else for(const Vn of[Xi,ui]){const Gn=new Ai(.055,.055,.03,10);Gn.rotateZ(Math.PI*.5);const oi=new Oi().setFromUnitVectors(new y(1,0,0),Nn);Gn.applyQuaternion(oi),Gn.translate(Vn.x,gt||It?Vn.y:Vn.y-.04,Vn.z),xn.push(Gn)}if(!kn){const Vn=gt?.02:It?0:-.02,Gn=ve?Xi:ui,oi=ve?ui:Xi;Dn.push(Gn.clone().add(new y(0,Vn,0))),Zn.push(oi.clone().add(new y(0,Vn,0)))}}const Do=(Un,Ae=.013,kn=L,cs=!1)=>{const Wi=[];let qi=0;const xs=[0];for(let ki=0;ki<Un.length-1;ki++){const tn=Un[ki],Es=Un[ki+1],Ts=tn.distanceTo(Es),wn=4;for(let Nn=0;Nn<wn;Nn++){const Xi=Nn/wn,ui=(Nn+1)/wn,Vn=new y().lerpVectors(tn,Es,Xi),Gn=new y().lerpVectors(tn,Es,ui),oi=cs||Ts<1.5?0:.14*Math.min(Ts/10,1.4),vi=oi*Math.sin(Math.PI*Xi),Ei=oi*Math.sin(Math.PI*ui);Vn.y-=vi,Gn.y-=Ei,Pi(kn,Vn,Gn,Ae,Ae,4),Wi.length===0&&Wi.push(Vn.clone()),qi+=Vn.distanceTo(Gn),Wi.push(Gn.clone()),xs.push(qi)}}return{samples:Wi,cumLens:xs,totalLen:qi}},$i=gt?.013/1.5:It?.0085:.013,is=gt?b:me?S:L,Us=Do(Dn,$i,is,It),js=Do(Zn.slice().reverse(),$i,is,It);if(gt&&Jn.length>=2)for(let kn=0;kn<Jn.length-1;kn++){const cs=Jn[kn],Wi=Jn[kn+1],qi=cs.distanceTo(Wi),xs=qi<1.5?0:.24*Math.min(qi/10,1.4);for(let ki=0;ki<6;ki++){const tn=ki/6,Es=(ki+1)/6,Ts=new y().lerpVectors(cs,Wi,tn),wn=new y().lerpVectors(cs,Wi,Es);Ts.y-=xs*Math.sin(Math.PI*tn),wn.y-=xs*Math.sin(Math.PI*Es),Pi(b,Ts,wn,.013,.013,4)}}const Ks=new Lo;for(const Un of Us.samples)Ks.expandByPoint(Un);for(const Un of js.samples)Ks.expandByPoint(Un);Ks.expandByScalar(gt?4:1.8);const Uo=gt?2.55:It?1.15:1.65*1.5*1.5,zo=Math.max(4,Math.floor(Us.totalLen/Uo)),jn=!gt,so=It,No=jn&&Dn.length>0&&Zn.length>0?Dn[Dn.length-1].clone().add(Zn[Zn.length-1]).multiplyScalar(.5):null,Fo=jn&&Dn.length>0&&Zn.length>0?Dn[0].clone().add(Zn[0]).multiplyScalar(.5):null,_o=jn?Math.PI*In:0,gs=jn?Math.PI*In:0,bi=jn?Us.totalLen+_o+js.totalLen+gs:0,vo=gt?.62:It?.38:.72;tt.push({id:$.id,name:$.name,type:$.type,style:$.style||null,isChair:gt,isBabyLift:so,isClosedLoop:jn,isGhost:me,isInactive:Te,isReversed:ve,active:!Te,activeSpeedU:vo,poleH:ii,crossHalf:In,upCable:Us,downCable:js,topTurnCenter:No,topTurnFwd:Hs,topTurnRight:Io,topArcLen:_o,botTurnCenter:Fo,botTurnFwd:Di,botTurnRight:Ki,botArcLen:gs,loopLen:bi,loopDist:jn&&ve?.29*(bi/(zo*2)):0,bounds:Ks,nCarriers:zo,speedU:Te?0:vo,phase:ve?.29/zo:0,carriers:[],midStation:$.mid_station||null,botExtendU:Tn,exitRamp:Ds,rampStartOffsetU:$.id===3?f:$.id===8?x:0})}const yt=new sn(Vs(d),nt);if(yt.castShadow=!0,yt.receiveShadow=!0,v.add(yt),m.length>0){const $=new sn(Vs(m),j);$.castShadow=!0,$.receiveShadow=!0,v.add($)}if(A.length>0){const $=new sn(Vs(A),lt);$.castShadow=!0,$.receiveShadow=!0,v.add($)}if(C.length>0){const $=new sn(Vs(C),X);$.castShadow=!0,$.receiveShadow=!0,v.add($)}if(w.length>0){const $=new sn(Vs(w),_t);$.castShadow=!0,$.receiveShadow=!0,v.add($)}let Et=null;if(P.length>0&&(Et=new sn(Vs(P),dt),Et.castShadow=!0,Et.receiveShadow=!0,v.add(Et)),R.length>0){const $=new sn(Vs(R),ht);$.castShadow=!0,$.receiveShadow=!0,v.add($)}const Nt=new sn(Vs(z),B);Nt.castShadow=!0,v.add(Nt);const qt=[new Ai(1,1,.045,10),new We(1.92,.024,.14),new We(.14,.024,1.92),new Ai(.24,.24,.075,8)],Gt=Vs(qt),I=new ci(Gt,B,Math.max(1,Y.length));I.count=Y.length,v.add(I);const T=new ci(Gt,X,Math.max(1,Z.length));T.count=Z.length,v.add(T);const H=n||nt;if(S.length>0){const $=new sn(Vs(S),H);v.add($)}let O=null;U.length>0&&(O=new sn(Vs(U),H),v.add(O));const at=new ci(Gt,H,Math.max(1,Q.length));if(at.count=Q.length,v.add(at),L.length>0){const $=new sn(Vs(L),N);v.add($)}if(b.length>0){const $=new sn(Vs(b),N);$.castShadow=!0,v.add($)}let D=0,it=0,mt=0,pt=0;for(const $ of tt)$.isChair?pt+=$.nCarriers*2:$.isBabyLift?mt+=$.nCarriers*2:$.isGhost?it+=$.nCarriers*2:D+=$.nCarriers*2;const Ht=new $n({color:9410206,roughness:.58,metalness:.08}),wt=[],oe=new Ai(.014,.015,.026,6);oe.translate(0,.012,0),wt.push(oe);const ye=new Ai(.01,.011,.185,6);ye.translate(0,.105,0),wt.push(ye);const Le=new Ai(.013,.014,.024,6);Le.translate(0,.195,0),wt.push(Le);const ce=new ci(Vs(wt),Ht,Math.max(1,mt));ce.count=mt,ce.castShadow=!0;const se=new Ai(.0085,.0085,1,4);se.translate(0,.5,0);const fe=new ci(se,B,Math.max(1,D));fe.count=D;const Ee=new ci(se,H,Math.max(1,it));Ee.count=it;const q=new Ai(.0145,.0145,1,5);q.translate(0,.5,0);const Zt=new ci(q,W,Math.max(1,D));Zt.count=D;const vt=new ci(q,H,Math.max(1,it));vt.count=it;const Xt=new Ai(.015,.015,.3,5);Xt.rotateZ(Math.PI*.5);const ae=new ci(Xt,B,Math.max(1,D));ae.count=D;const te=new ci(Xt,H,Math.max(1,it));te.count=it;const De=[];Pi(De,new y(0,0,-.045),new y(0,0,.045),.015,.015,5),Pi(De,new y(0,-.025,0),new y(0,-.004,0),.022,.022,6);const on=[new y(0,-.008,0),new y(-.088,-.042,0),new y(-.088,-.125,0),new y(.104,-.235,0),new y(.104,-.575,0),new y(.075,-.6,0),new y(-.082,-.6,0)];for(let $=0;$<on.length-1;$++)Pi(De,on[$],on[$+1],.0115,.0115,5);Pi(De,new y(-.088,-.575,.062),new y(-.088,-.495,.062),.008,.008,4),Pi(De,new y(-.088,-.495,.062),new y(-.088,-.495,-.064),.008,.008,4),Pi(De,new y(-.088,-.575,-.064),new y(-.088,-.415,-.064),.008,.008,4),Pi(De,new y(.088,-.575,-.064),new y(.088,-.415,-.064),.008,.008,4),Pi(De,new y(-.088,-.415,-.064),new y(.088,-.415,-.064),.008,.008,4);const mn=new We(.165,.026,.132);mn.translate(0,-.574,0),De.push(mn);for(const $ of[-.528,-.492,-.456,-.424]){const gt=new We(.16,.022,.018);gt.translate(0,$,-.062),De.push(gt)}const Xe=new ci(Vs(De),rt,pt);Xe.castShadow=!1;const Ge=[],Se=new We(.05,.04,.09);Se.translate(0,-.01,0),Ge.push(Se);const Rn=[new y(0,-.01,0),new y(-.088,-.08,0),new y(.104,-.235,0),new y(.104,-.575,0)];for(let $=0;$<Rn.length-1;$++)Pi(Ge,Rn[$],Rn[$+1],.02,.02,4);const Wn=new We(.175,.036,.145);Wn.translate(0,-.574,0),Ge.push(Wn);const un=new We(.175,.145,.03);un.translate(0,-.482,-.06),Ge.push(un);const Ni=new Ko({colorWrite:!1,depthWrite:!1}),ti=new ci(Vs(Ge),Ni,pt);ti.castShadow=!0,ti.receiveShadow=!1;const Ln=($,gt)=>{Xe.setMatrixAt($,gt),ti.setMatrixAt($,gt)},ei=()=>{Xe.instanceMatrix.needsUpdate=!0,ti.instanceMatrix.needsUpdate=!0},_i=[new Ut("#c9a83f"),new Ut("#3c6ca2"),new Ut("#b14340")];for(let $=0;$<pt;$++)Xe.setColorAt($,_i[$%3]);Xe.instanceColor&&(Xe.instanceColor.needsUpdate=!0),v.add(fe,Zt,ae,Ee,vt,te,ce,Xe,ti);for(const $ of[I,T,at,fe,Zt,ae,Ee,vt,te,ce,Xe,ti])$.frustumCulled=!1;let wi=0,Fi=0,ts=0,Ii=0;function Si($,gt){const It=$.loopLen,ve=((gt.baseLoopS+$.loopDist)%It+It)%It,Te=$.upCable.totalLen,me=Te+$.topArcLen,Ke=me+$.downCable.totalLen;gt.loopS=ve,ve<Te?(gt.side="up",gt.segU=ve/Math.max(1e-5,Te)):ve<me?(gt.side="top_turn",gt.segU=(ve-Te)/Math.max(1e-5,$.topArcLen)):ve<Ke?(gt.side="down",gt.segU=(ve-me)/Math.max(1e-5,$.downCable.totalLen)):(gt.side="bot_turn",gt.segU=(ve-Ke)/Math.max(1e-5,$.botArcLen))}for(const $ of tt)if($.isClosedLoop){const gt=$.nCarriers*2;for(let It=0;It<gt;It++){const ve={baseLoopS:It/gt*$.loopLen,loopS:0,segU:0,baseU:0,side:"up",curLagU:0,riderS:0,guideRider:null,isGuiding:!1,anim:null,instIdx:$.isBabyLift?ts++:$.isGhost?Fi++:wi++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0};Si($,ve),ve.baseU=ve.side==="up"?ve.segU:0,$.carriers.push(ve)}}else for(let gt=0;gt<$.nCarriers;gt++)$.carriers.push({baseU:gt/$.nCarriers,side:"up",instIdx:$.isChair?Ii++:$.isGhost?Fi++:wi++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0}),$.carriers.push({baseU:$.style==="tilted_green"?(gt+.41)/$.nCarriers%1:gt/$.nCarriers,side:"down",instIdx:$.isChair?Ii++:$.isGhost?Fi++:wi++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0});{const $=[];for(const gt of tt)if(!(gt.isChair||gt.isBabyLift||gt.isGhost||gt.isInactive))for(const It of gt.carriers)$.push(It);if($.length>0){const gt=Math.max(1,Math.round($.length*.03));for(let It=0;It<gt;It++){const ve=It+Math.floor(Math.random()*($.length-It)),Te=$[ve];$[ve]=$[It],Te.isBroken=!0,Te.brokenType=Math.random()<.5?"no_stem_stick":"no_stick"}}}function vn($,gt,It,ve){const Te=Math.max(0,Math.min($.totalLen,gt)),me=$.cumLens;let Ke=0,je=me.length-1;for(;Ke+1<je;){const xn=Ke+je>>1;me[xn]<=Te?Ke=xn:je=xn}const hn=Math.max(me[je]-me[Ke],1e-5),en=(Te-me[Ke])/hn;It.lerpVectors($.samples[Ke],$.samples[je],en),ve.subVectors($.samples[je],$.samples[Ke]).normalize()}function fn($,gt,It,ve){const Te=(gt%1+1)%1*$.totalLen;vn($,Te,It,ve)}function ri($,gt,It){const ve=e?e(gt,It):0,Te=$.exitRamp;if(!Te)return ve;const me=gt-Te.topStationPos.x,Ke=It-Te.topStationPos.z,je=-(me*Te.tVec.x+Ke*Te.tVec.z),hn=me*Te.rightVec.x+Ke*Te.rightVec.z,en=(Te.startOffsetU-je)/Math.max(1e-4,Te.startOffsetU-Te.endOffsetU);return en>=0&&en<=1&&Math.abs(hn)<=Te.halfW?Math.max(ve,Te.yStart+(Te.yEndTop-Te.yStart)*en):ve}function Mi($,gt,It,ve){const Te=$.exitRamp;if(!Te)return;const me=Te.startOffsetU-(Te.startOffsetU-Te.endOffsetU)*.42,Ke=($.isReversed?-1:1)*$.crossHalf*.92,je=Te.topStationPos.x-Te.tVec.x*me+Te.rightVec.x*Ke,hn=Te.topStationPos.z-Te.tVec.z*me+Te.rightVec.z*Ke,en=Te.yStart+(Te.yEndTop-Te.yStart)*.42+.025;gt.anim={type:"ramp_throw",t:0,fallDur:.36,retractDur:1,startPos:It.clone(),landPos:new y(je,en,hn),startYaw:ve}}function F($,gt,It){$.anim={type:"guide_retract",t:0,dur:.4,startPos:gt.clone(),startYaw:It}}let ft=null;{const $=Ue=>{const _n=Math.max(0,Math.min(1,Ue));return _n*_n*(3-2*_n)},gt=[],It=[],ve=[],Te=[],me=[],Ke=[],je=[],hn=[],en=new y,xn=new y,rn=new y(0,1,0),ii=.252;let In=0;for(const Ue of tt){if(Ue.isChair||Ue.type==="rope_tow"||Ue.isGhost||Ue.isInactive)continue;const _n=Ue.isReversed?.042:-.042,nn=Ue.upCable.totalLen,He=Ue.id===3?1.75:Ue.id===1||Ue.id===5?.95:Ue.id===8?.8:.55+(Ue.botExtendU||0),Tn=nn-(Ue.rampStartOffsetU>0?Ue.rampStartOffsetU+.45:1);if(Tn<=He+.5)continue;const Dn=Math.max(2,Math.ceil((Tn-He)/.65));for(let Zn=0;Zn<=Dn;Zn++){const Jn=He+(Tn-He)*Zn/Dn;fn(Ue.upCable,Jn/Math.max(nn,1e-4),en,xn);const Ds=Math.hypot(xn.x,xn.z)||1,Di=xn.x/Ds,Ki=xn.z/Ds,Hs=-Ki,Io=Di,Do=$((Jn-He)/.75)*$((Tn-Jn)/.75);for(let $i=0;$i<3;$i++){const is=$i*.5,Us=_n+(is-.5)*2*ii,js=en.x+Hs*Us,Ks=en.z+Io*Us,Uo=(e?e(js,Ks):en.y)+.015;o?o(js,Ks,rn):rn.set(0,1,0),gt.push(js,Uo,Ks),It.push(rn.x,rn.y,rn.z),ve.push(is,Jn),Te.push(Jn),me.push(Do),Ke.push(Di,0,Ki),je.push(Hs,0,Io)}if(Zn<Dn){const $i=In+Zn*3,is=$i+3;hn.push($i,$i+1,is+1,$i,is+1,is),hn.push($i+1,$i+2,is+2,$i+1,is+2,is+1)}}In+=(Dn+1)*3}if(hn.length>0){const Ue=new ai;Ue.setAttribute("position",new li(gt,3)),Ue.setAttribute("normal",new li(It,3)),Ue.setAttribute("uv",new li(ve,2)),Ue.setAttribute("aAlong",new li(Te,1)),Ue.setAttribute("aFade",new li(me,1)),Ue.setAttribute("aTangent",new li(Ke,3)),Ue.setAttribute("aRight",new li(je,3)),Ue.setIndex(hn),ft=nw({sunDirUniform:r,snowMixUniform:a});const _n=new sn(Ue,ft);_n.name="TbarCompactedTracks",_n.renderOrder=-1,_n.frustumCulled=!1,v.add(_n)}}const Lt=new y,kt=new y,ut=new y,Me=new y,we=new y,re=new Oi,Ie=new y(1,1,1),Qe=new Pn,cn=new y(0,1,0);{let $=!1,gt=!1,It=!1,ve=!1,Te=!1,me=!1,Ke=!1;for(let je=0;je<tt.length;je++){const hn=tt[je];if(hn.active)continue;for(const xn of hn.carriers){if(hn.isInactive&&hn.type==="t-bar"){xn.wasVisible=!0,yn(hn,xn,Lt,kt),ve=!0;continue}xn.wasVisible=!1,hn.isChair?(Ln(xn.instIdx,Cn),Ke=!0):hn.isBabyLift?(ce.setMatrixAt(xn.instIdx,Cn),me=!0):hn.isGhost?(Ee.setMatrixAt(xn.instIdx,Cn),vt.setMatrixAt(xn.instIdx,Cn),te.setMatrixAt(xn.instIdx,Cn),Te=!0):(fe.setMatrixAt(xn.instIdx,Cn),Zt.setMatrixAt(xn.instIdx,Cn),ae.setMatrixAt(xn.instIdx,Cn),ve=!0)}const en=(xn,rn)=>{let ii=!1;for(let In=0;In<xn.length;In++){const Ue=xn[In];Ue.liftIdx===je&&(re.setFromAxisAngle(cn,0),Ie.set(Ue.radius,1,Ue.radius),Qe.compose(Ue.pos,re,Ie),rn.setMatrixAt(In,Qe),ii=!0)}return ii};en(Y,I)&&($=!0),en(Z,T)&&(gt=!0),en(Q,at)&&(It=!0)}$&&(I.instanceMatrix.needsUpdate=!0),gt&&(T.instanceMatrix.needsUpdate=!0),It&&(at.instanceMatrix.needsUpdate=!0),ve&&(fe.instanceMatrix.needsUpdate=!0,Zt.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0),Te&&(Ee.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0),me&&(ce.instanceMatrix.needsUpdate=!0),Ke&&ei()}const dn=$=>{const gt=Math.max(0,Math.min(1,$));return gt*gt*(3-2*gt)},Bn=($,gt,It)=>{let ve=(gt-$+Math.PI)%(Math.PI*2);return ve<0&&(ve+=Math.PI*2),$+(ve-Math.PI)*It};function Xn($,gt,It,ve){var _n,nn;if($.isChair){const He=Math.atan2(ve.x,ve.z);return re.setFromAxisAngle(cn,He),Ie.set(1,1,1),Qe.compose(It,re,Ie),Ln(gt.instIdx,Qe),"chair"}if($.isBabyLift){if(gt.isOccupied?we.subVectors(gt.barPos,It):we.set(0,0,0),we.lengthSq()>1e-6)we.normalize();else{const He=Math.hypot(ve.x,ve.z)||1,Tn=ve.x/He,Dn=ve.z/He,Zn=-Dn,Jn=Tn;we.set(Zn*.94-Tn*.22,-.18,Jn*.94-Dn*.22).normalize()}return re.setFromUnitVectors(cn,we),Ie.set(1,1,1),Qe.compose(It,re,Ie),ce.setMatrixAt(gt.instIdx,Qe),"babyStick"}const Te=Math.atan2(ve.x,ve.z);let me,Ke=.18,je=.55;if(gt.isOccupied)ut.copy(gt.barPos),me=gt.barYaw,Ke=.28,je=gt.isGuiding?.65:.4;else if(((_n=gt.anim)==null?void 0:_n.type)==="ramp_throw"){const He=gt.anim;if(He.t<He.fallDur){const Tn=Math.max(0,He.t/He.fallDur),Dn=1-(1-Tn)*(1-Tn);ut.x=He.startPos.x+(He.landPos.x-He.startPos.x)*Dn,ut.z=He.startPos.z+(He.landPos.z-He.startPos.z)*Dn,ut.y=He.startPos.y+(He.landPos.y-He.startPos.y)*(Tn*Tn)+Math.sin(Tn*Math.PI)*.06,ut.y=Math.max(ut.y,ri($,ut.x,ut.z)+.025),me=He.startYaw+Math.sin(Tn*Math.PI*.5)*.35,Ke=.28}else{const Tn=Math.min(1,(He.t-He.fallDur)/He.retractDur),Dn=dn(Tn),Zn=It.x,Jn=It.y-.32,Ds=It.z,Di=Math.sin(Tn*Math.PI*2.5)*(1-Tn)*Tn*.06;ut.x=He.landPos.x+(Zn-He.landPos.x)*Dn-ve.x*Di,ut.y=He.landPos.y+(Jn-He.landPos.y)*Dn,ut.z=He.landPos.z+(Ds-He.landPos.z)*Dn-ve.z*Di,ut.y=Math.max(ut.y,ri($,ut.x,ut.z)+.025),me=Bn(He.startYaw+.35,Te,Dn),Ke=.28+(.18-.28)*Dn}je=.55}else if(((nn=gt.anim)==null?void 0:nn.type)==="guide_retract"){const He=gt.anim,Tn=Math.min(1,He.t/He.dur),Dn=dn(Tn);ut.set(He.startPos.x+(It.x-He.startPos.x)*Dn,He.startPos.y+(It.y-.32-He.startPos.y)*Dn,He.startPos.z+(It.z-He.startPos.z)*Dn),me=Bn(He.startYaw,Te,Dn),Ke=.28+(.18-.28)*Dn,je=.6}else gt.isBroken&&gt.brokenType==="no_stem_stick"?(ut.set(It.x,It.y-.24,It.z),me=Te):(ut.set(It.x,It.y-.32,It.z),me=Te);we.subVectors(It,ut);const hn=Math.max(.05,we.length());we.multiplyScalar(1/hn);const en=gt.isBroken&&gt.brokenType==="no_stem_stick",xn=en?0:Math.min(Ke,hn*je),rn=Math.max(.02,hn-xn);re.setFromUnitVectors(cn,we);const ii=$.isGhost?Ee:fe,In=$.isGhost?vt:Zt,Ue=$.isGhost?te:ae;return en?In.setMatrixAt(gt.instIdx,Cn):(Ie.set(1,xn,1),Qe.compose(ut,re,Ie),In.setMatrixAt(gt.instIdx,Qe)),Me.copy(ut).addScaledVector(we,xn),Ie.set(1,rn,1),Qe.compose(Me,re,Ie),ii.setMatrixAt(gt.instIdx,Qe),gt.isBroken?Ue.setMatrixAt(gt.instIdx,Cn):(re.setFromAxisAngle(cn,me),Ie.set(1,1,1),Qe.compose(ut,re,Ie),Ue.setMatrixAt(gt.instIdx,Qe)),$.isGhost?"ghostTbar":"tbar"}function yn($,gt,It,ve){return mi($,gt,It,ve),Xn($,gt,It,ve)}function pi($){for(const gt of tt)if(!(!gt.active||gt.speedU===0))if(gt.isClosedLoop){gt.loopDist+=$*gt.speedU,gt.phase=gt.loopDist/gt.upCable.totalLen%1;for(const It of gt.carriers)if(Si(gt,It),It.anim){It.anim.t+=$;const ve=It.anim.type==="ramp_throw"?It.anim.fallDur+It.anim.retractDur:It.anim.dur;It.anim.t>=ve&&(It.anim=null)}}else gt.phase=(gt.phase+$*gt.speedU/gt.upCable.totalLen)%1}function En($,gt,{hideCarriers:It=!0}={}){const ve=tt.find(en=>en.id===$);if(!ve)return!1;const Te=!!gt;if(ve.active===Te&&(Te||!It))return Te;ve.active=Te,ve.speedU=Te?ve.activeSpeedU:0;let me=!1,Ke=!1,je=!1,hn=!1;for(const en of ve.carriers)if(Te)en.wasVisible=!1;else if(en.isOccupied=!1,en.riders.length=0,en.anim=null,en.guideRider=null,en.isGuiding=!1,en.curLagU=0,It)en.wasVisible=!1,ve.isChair?(Ln(en.instIdx,Cn),me=!0):ve.isBabyLift?(ce.setMatrixAt(en.instIdx,Cn),hn=!0):ve.isGhost?(Ee.setMatrixAt(en.instIdx,Cn),vt.setMatrixAt(en.instIdx,Cn),te.setMatrixAt(en.instIdx,Cn),je=!0):(fe.setMatrixAt(en.instIdx,Cn),Zt.setMatrixAt(en.instIdx,Cn),ae.setMatrixAt(en.instIdx,Cn),Ke=!0);else{en.wasVisible=!0;const xn=yn(ve,en,Lt,kt);xn==="chair"?me=!0:xn==="babyStick"?hn=!0:xn==="ghostTbar"?je=!0:Ke=!0}return me&&ei(),Ke&&(fe.instanceMatrix.needsUpdate=!0,Zt.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0),je&&(Ee.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0),hn&&(ce.instanceMatrix.needsUpdate=!0),Te}function Je($){const gt=!!$;Et&&(Et.visible=gt),O&&(O.visible=gt),bt.value=gt?1:0}function ni($){const gt=$==="summer";for(const It of tt)It.isInactive||(It.type==="t-bar"||It.type==="rope_tow")&&(gt?En(It.id,!1,{hideCarriers:!1}):En(It.id,!0))}function On($=null){let gt=!1,It=!1,ve=!1,Te=!1,me=!1,Ke=!1,je=!1,hn=0,en=0;const xn=(Ue,_n)=>{Ue.isChair?(Ln(_n.instIdx,Cn),gt=!0):Ue.isBabyLift?(ce.setMatrixAt(_n.instIdx,Cn),Te=!0):Ue.isGhost?(Ee.setMatrixAt(_n.instIdx,Cn),vt.setMatrixAt(_n.instIdx,Cn),te.setMatrixAt(_n.instIdx,Cn),ve=!0):(fe.setMatrixAt(_n.instIdx,Cn),Zt.setMatrixAt(_n.instIdx,Cn),ae.setMatrixAt(_n.instIdx,Cn),It=!0)};for(const Ue of tt){if(!Ue.active){if(Ue.isChair||Ue.isGhost)for(const nn of Ue.carriers)nn.wasVisible&&(Ue.isChair?hn++:en++);continue}if(!(!$||(Ue.isChair?$.isBoxInForestView(Ue.bounds):$.isBoxInVisualView(Ue.bounds)))){for(const nn of Ue.carriers)nn.wasVisible&&(xn(Ue,nn),nn.wasVisible=!1),$&&$.stats.carriersCulled++;continue}for(const nn of Ue.carriers){if(mi(Ue,nn,Lt,kt),!(!$||(Ue.isChair?$.isInForestView(Lt,2.5):$.isInVisualView(Lt,2.2)))){nn.wasVisible&&(xn(Ue,nn),nn.wasVisible=!1),$&&$.stats.carriersCulled++;continue}nn.wasVisible=!0,Ue.isChair?hn++:Ue.isGhost&&en++,$&&$.stats.carriersVisible++;const Tn=Xn(Ue,nn,Lt,kt);Tn==="chair"?gt=!0:Tn==="babyStick"?Te=!0:Tn==="ghostTbar"?ve=!0:It=!0}}const rn=hn>0;Xe.visible=rn,ti.visible=rn;const ii=en>0;Ee.visible=ii,vt.visible=ii,te.visible=ii;const In=(Ue,_n)=>{let nn=!1;for(let He=0;He<Ue.length;He++){const Tn=Ue[He],Dn=tt[Tn.liftIdx];if(!Dn||!Dn.active)continue;if(!(!$||$.isInVisualView(Tn.pos,1))){Tn.wasVisible&&(_n.setMatrixAt(He,Cn),nn=!0,Tn.wasVisible=!1),$&&$.stats.wheelsCulled++;continue}Tn.wasVisible=!0,$&&$.stats.wheelsVisible++;const Jn=Dn.isClosedLoop?(Dn.isReversed?-1:1)*Dn.loopDist/Dn.crossHalf:(Dn.isReversed?-1:1)*Dn.phase*Dn.upCable.totalLen/Tn.radius;re.setFromAxisAngle(cn,Jn),Ie.set(Tn.radius,1,Tn.radius),Qe.compose(Tn.pos,re,Ie),_n.setMatrixAt(He,Qe),nn=!0}return nn};me=In(Y,I),Ke=In(Z,T),je=In(Q,at),me&&(I.instanceMatrix.needsUpdate=!0),Ke&&(T.instanceMatrix.needsUpdate=!0),je&&(at.instanceMatrix.needsUpdate=!0),It&&(fe.instanceMatrix.needsUpdate=!0,Zt.instanceMatrix.needsUpdate=!0,ae.instanceMatrix.needsUpdate=!0),ve&&(Ee.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0),Te&&(ce.instanceMatrix.needsUpdate=!0),gt&&ei()}function mi($,gt,It,ve){if(!$.isClosedLoop){const me=(gt.baseU+$.phase)%1,Ke=gt.side==="up"?$.upCable:$.downCable;return fn(Ke,me,It,ve),me}Si($,gt);const Te=$.upCable.totalLen;if(gt.side==="up")vn($.upCable,gt.loopS,It,ve);else if(gt.side==="top_turn"){const me=gt.segU*Math.PI,Ke=Math.cos(me),je=Math.sin(me),hn=$.isReversed?-1:1,en=$.crossHalf,xn=$.topTurnCenter,rn=$.topTurnRight,ii=$.topTurnFwd;It.set(xn.x+(Ke*hn*rn.x+je*ii.x)*en,xn.y,xn.z+(Ke*hn*rn.z+je*ii.z)*en),ve.set(-je*hn*rn.x+Ke*ii.x,0,-je*hn*rn.z+Ke*ii.z).normalize()}else if(gt.side==="down")vn($.downCable,gt.loopS-Te-$.topArcLen,It,ve);else{const me=gt.segU*Math.PI,Ke=Math.cos(me),je=Math.sin(me),hn=$.isReversed?-1:1,en=$.crossHalf,xn=$.botTurnCenter,rn=$.botTurnRight,ii=$.botTurnFwd;It.set(xn.x+(-Ke*hn*rn.x-je*ii.x)*en,xn.y,xn.z+(-Ke*hn*rn.z-je*ii.z)*en),ve.set(je*hn*rn.x-Ke*ii.x,0,je*hn*rn.z-Ke*ii.z).normalize()}return gt.segU}function hi($,gt,It){ft&&($&&ft.uniforms.uFogColor.value.copy($),gt&&ft.uniforms.uTint.value.copy(gt),typeof It=="number"&&(ft.uniforms.uSunIntensity.value=It))}return{group:v,centerConfig:l,liftSimData:tt,liftPolesById:ee,advanceLifts:pi,updateCarrierVisuals:On,getCarrierPoseInto:mi,sampleCableInto:fn,sampleCableDistInto:vn,startRampThrow:Mi,startGuideRetract:F,setLiftActive:En,setSnowVisible:Je,setSeason:ni,setTimeColors:hi,markPoleBlack:K}}const fu=!0;function nl(i,t=null,e=null,n=!1,s=!1){let o=0,a=0;for(const w of i)o+=w.geo.attributes.position.count,a+=w.geo.index?w.geo.index.count:w.geo.attributes.position.count;const r=new Float32Array(o*3),l=new Float32Array(o*3),c=s?new Float32Array(o*2):null,u=t?new Float32Array(o*3):null,f=t?new Float32Array(o*3):null,g=e?new Float32Array(o*3):null,x=e&&!n?new Float32Array(o*3):null,_=n?null:new Float32Array(o),v=n?new Float32Array(o*2):null,d=new Uint32Array(a);let m=0,A=0;for(let w=0;w<i.length;w++){const P=i[w],R=P.geo,z=R.attributes.position.count;if(r.set(R.attributes.position.array,m*3),l.set(R.attributes.normal.array,m*3),c&&R.attributes.uv&&c.set(R.attributes.uv.array,m*2),t){const L=t[w].geo;u.set(L.attributes.position.array,m*3),f.set(L.attributes.normal.array,m*3)}if(e){const L=e[w].geo;g.set(L.attributes.position.array,m*3),x&&x.set(L.attributes.normal.array,m*3)}if(v){const L=P.limb??0,b=R.attributes.position.array;for(let S=0;S<z;S++){let U=P.part;U===2&&b[S*3+1]>.343&&(U=3),v[(m+S)*2]=U,v[(m+S)*2+1]=L}}else _.fill(P.part,m,m+z);if(R.index){const L=R.index.array;for(let b=0;b<L.length;b++)d[A+b]=L[b]+m;A+=L.length}else{for(let L=0;L<z;L++)d[A+L]=m+L;A+=z}m+=z}const C=new ai;return C.setAttribute("position",new Ze(r,3)),C.setAttribute("normal",new Ze(l,3)),c&&C.setAttribute("uv",new Ze(c,2)),u&&f&&(C.setAttribute("aSitPos",new Ze(u,3)),C.setAttribute("aSitNormal",new Ze(f,3))),g&&(C.setAttribute("aSquatPos",new Ze(g,3)),x&&C.setAttribute("aSquatNormal",new Ze(x,3))),v?C.setAttribute("aPartLimb",new Ze(v,2)):C.setAttribute("aPart",new Ze(_,1)),C.setIndex(new Ze(d,1)),C}function fr(i,t,e){const n=new Ai(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function zc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=fr(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:e?.135:.13,r=new We(o,a,o);r.rotateZ(-.14),r.rotateX(-.58),r.translate(-.07,.205,.016),n.push({geo:r,part:1});const l=new We(o,a,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,u=e?.04:.038,f=new We(c,.092,u);f.rotateX(Math.PI*.5-.06),f.translate(-.032,.146,.02),n.push({geo:f,part:0});const g=new We(c,.092,u);g.rotateX(Math.PI*.5-.06),g.translate(.032,.146,.02),n.push({geo:g,part:0});const x=new We(c,.092,u);x.rotateX(-.14),x.translate(-.032,.096,.068),n.push({geo:x,part:0});const _=new We(c,.092,u);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const d=t?.25:.22,m=new Ai(t?.0055:.006,.0045,d,3,1,!0);m.rotateX(1.18),m.translate(-.084,.162,.035),n.push({geo:m,part:0});const A=new Ai(t?.0055:.006,.0045,d,3,1,!0);A.rotateX(1.18),A.translate(.084,.162,.035),n.push({geo:A,part:0})}const v=new Po(.044,0);return v.translate(0,.345,-.015),n.push({geo:v,part:2}),n}function Nc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[];if(e){const v=fr(.048,.062,.155);v.rotateY(1.32),v.rotateZ(.18),v.translate(0,.132,0),n.push({geo:v,part:1});const d=new We(.028,.135,.028);d.rotateX(-1.28),d.translate(.024,.155,.09),n.push({geo:d,part:1});const m=new We(.028,.135,.028);m.rotateX(1.28),m.translate(-.024,.155,-.09),n.push({geo:m,part:1});const A=new We(.038,.076,.04);A.rotateX(-.82),A.translate(.006,.08,.056),n.push({geo:A,part:0});const C=new We(.038,.076,.04);C.rotateX(.82),C.translate(-.006,.08,-.056),n.push({geo:C,part:0});const w=new We(.038,.076,.04);w.rotateX(.35),w.translate(.006,.04,.072),n.push({geo:w,part:0});const P=new We(.038,.076,.04);P.rotateX(-.35),P.translate(-.006,.04,-.072),n.push({geo:P,part:0});const R=new Po(.044,0);return R.translate(.015,.228,.016),n.push({geo:R,part:2}),n}const s=fr(t?.046:.048,t?.06:.064,t?.15:.16);s.rotateX(.42),s.translate(0,.148,-.004),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:.13,r=new We(o,a,o);r.rotateZ(-.24),r.rotateX(-.92),r.translate(-.072,.146,.048),n.push({geo:r,part:1});const l=new We(o,a,o);l.rotateZ(.24),l.rotateX(-.92),l.translate(.072,.146,.048),n.push({geo:l,part:1});const c=t?.072:.076,u=new We(.036,c,.038);u.rotateX(-1.12),u.translate(-.032,.086,.008),n.push({geo:u,part:0});const f=new We(.036,c,.038);f.rotateX(-1.12),f.translate(.032,.086,.008),n.push({geo:f,part:0});const g=new We(.036,c,.038);g.rotateX(.48),g.translate(-.032,.044,.024),n.push({geo:g,part:0});const x=new We(.036,c,.038);if(x.rotateX(.48),x.translate(.032,.044,.024),n.push({geo:x,part:0}),i){const v=t?.25:.22,d=new Ai(t?.0055:.006,.0045,v,3,1,!0);d.rotateX(.45),d.translate(-.088,.095,.082),n.push({geo:d,part:0});const m=new Ai(t?.0055:.006,.0045,v,3,1,!0);m.rotateX(.45),m.translate(.088,.095,.082),n.push({geo:m,part:0})}const _=new Po(.044,0);return _.translate(0,.242,.042),n.push({geo:_,part:2}),n}function ow(){const i=new We(.026,.012,.34);i.translate(-.034,.008,.02);const t=new We(.026,.012,.34);t.translate(.034,.008,.02);const e=nl([{geo:i,part:0},{geo:t,part:0}]),n=new We(.095,.014,.35);n.translate(0,.009,0);const s=[],o=fr(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const a=new We(.03,.13,.03);a.rotateZ(-.26),a.rotateX(-.65),a.translate(-.072,.213,.039),s.push({geo:a,part:1});const r=new We(.03,.13,.03);r.rotateZ(.26),r.rotateX(-.65),r.translate(.072,.213,.039),s.push({geo:r,part:1});const l=new We(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new We(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const u=new We(.036,.076,.038);u.translate(-.032,.048,0),s.push({geo:u,part:0});const f=new We(.036,.076,.038);f.translate(.032,.048,0),s.push({geo:f,part:0});const g=new Ai(.006,.0045,.22,3,1,!0);g.rotateX(.22),g.translate(-.088,.115,.068),s.push({geo:g,part:0});const x=new Ai(.006,.0045,.22,3,1,!0);x.rotateX(.22),x.translate(.088,.115,.068),s.push({geo:x,part:0});const _=new Po(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const v=[],d=fr(.046,.06,.15);d.rotateX(.58),d.translate(0,.185,.03),v.push({geo:d,part:1});const m=new We(.028,.105,.028);m.rotateZ(-.2),m.rotateX(.6),m.translate(-.068,.212,.045),v.push({geo:m,part:1});const A=new We(.028,.105,.028);A.rotateZ(.2),A.rotateX(.6),A.translate(.068,.212,.045),v.push({geo:A,part:1});const C=new We(.036,.072,.038);C.rotateX(-.24),C.translate(-.032,.106,-.014),v.push({geo:C,part:0});const w=new We(.036,.072,.038);w.rotateX(-.24),w.translate(.032,.106,-.014),v.push({geo:w,part:0});const P=new We(.036,.072,.038);P.rotateX(-.1),P.translate(-.032,.044,-.002),v.push({geo:P,part:0});const R=new We(.036,.072,.038);R.rotateX(-.1),R.translate(.032,.044,-.002),v.push({geo:R,part:0});const z=new Ai(.0055,.0045,.25,3,1,!0);z.rotateX(Math.PI*.5+.09),z.translate(-.082,.195,-.09),v.push({geo:z,part:0});const L=new Ai(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(.082,.195,-.09),v.push({geo:L,part:0});const b=new Po(.044,0);b.translate(0,.292,.095),v.push({geo:b,part:2});const S=[],U=fr(.048,.062,.155);U.rotateY(1.32),U.translate(0,.2,0),S.push({geo:U,part:1});const Y=new We(.028,.135,.028);Y.rotateX(-1.12),Y.translate(.024,.228,.092),S.push({geo:Y,part:1});const Z=new We(.028,.135,.028);Z.rotateX(1.12),Z.translate(-.024,.228,-.092),S.push({geo:Z,part:1});const Q=new We(.038,.076,.04);Q.rotateX(-.24),Q.translate(.006,.106,.062),S.push({geo:Q,part:0});const nt=new We(.038,.076,.04);nt.rotateX(.24),nt.translate(-.006,.106,-.062),S.push({geo:nt,part:0});const j=new We(.038,.076,.04);j.rotateX(-.1),j.translate(.006,.044,.076),S.push({geo:j,part:0});const lt=new We(.038,.076,.04);lt.rotateX(.1),lt.translate(-.006,.044,-.076),S.push({geo:lt,part:0});const X=new Po(.044,0);X.translate(0,.322,.016),S.push({geo:X,part:2});const N=(()=>{const B=[],G=fr(.048,.064,.16);G.translate(0,.21,0),B.push({geo:G,part:1,limb:0});const ot=new We(.03,.13,.03);ot.rotateZ(-.12),ot.translate(-.072,.205,0),B.push({geo:ot,part:1,limb:1});const st=new We(.03,.13,.03);st.rotateZ(.12),st.translate(.072,.205,0),B.push({geo:st,part:1,limb:2});const K=new We(.036,.076,.038);K.translate(-.032,.118,0),B.push({geo:K,part:0,limb:3});const W=new We(.036,.076,.038);W.translate(.032,.118,0),B.push({geo:W,part:0,limb:4});const rt=new We(.036,.076,.038);rt.translate(-.032,.048,0),B.push({geo:rt,part:0,limb:3});const _t=new We(.036,.076,.038);_t.translate(.032,.048,0),B.push({geo:_t,part:0,limb:4});const dt=new Po(.044,0);return dt.translate(0,.335,0),B.push({geo:dt,part:2,limb:0}),nl(B,zc({hasPoles:!1,isAero:!1,isSnowboarder:!1}),Nc({hasPoles:!1,isAero:!1,isSnowboarder:!1}),!0)})();return{skisGeo:e,boardGeo:n,stdBodyGeo:nl(s,zc({hasPoles:!0,isAero:!1,isSnowboarder:!1}),Nc({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:nl(v,zc({hasPoles:!0,isAero:!0,isSnowboarder:!1}),Nc({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:nl(S,zc({hasPoles:!1,isAero:!1,isSnowboarder:!0}),Nc({hasPoles:!1,isAero:!1,isSnowboarder:!0})),pedBodyGeo:N}}function aw(){const i=new $n({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_ped_walk_v6",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function rw(){const i=new $n({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_squat_v2",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function ji(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function bs(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function rs(i,t,e){return i+bs(t-i)*e}function lw(i,t,e,n,s=null,o=!1,a=null,r=null,l=null,c=null,u=null){var qf,Yf,Zf,jf,Kf,$f;const{liftSimData:f,getCarrierPoseInto:g,sampleCableInto:x,sampleCableDistInto:_,startRampThrow:v,startGuideRetract:d}=i,m=i.centerConfig||{CENTER_1:!0,CENTER_2:!1},A=t.routes,C=.58,w=.73,P=1.35,R=1.08,z=.85,L=1.05,b=1.1,S=.55,U=1.28,Y=.88,Z=1.55,Q=Math.tan(ue.degToRad(53)),nt=.085,j=.5,lt=.55,X=.12,N=10;for(const M of f)M.boardOffsetU=M.isChair?0:M.isBabyLift?j:M.id===5?L:M.id===1?R:M.id===8?z:M.id===2?w+(M.botExtendU||0):M.id===3?P+(M.botExtendU||0):C+(M.botExtendU||0),M.boardU=M.isChair?0:Math.min(.1,M.boardOffsetU/Math.max(1,M.upCable.totalLen)),M.disembarkOffsetU=M.isChair?U:M.isBabyLift?lt:M.rampStartOffsetU>0?M.rampStartOffsetU+S:b,M.disembarkU=1-M.disembarkOffsetU/Math.max(1,M.upCable.totalLen),M.tbarBatch={riders:[],slots:[],soloLocked:!1};const B=new Map(f.map(M=>[M.id,M])),G=B.get(1),ot=B.get(8),st=!!(m.CENTER_1&&G),K=!!(m.CENTER_2&&ot),W=M=>M===1?st:M===8?K:M!==4&&M!==7,rt=[...st?[1]:[],...K?[8]:[],2,3,5,6],_t=[...st?[1]:[],...K?[8]:[],5,6],dt=G?G.upCable.samples[0]:null,bt=G?new y().set(G.upCable.samples[1].x-dt.x,0,G.upCable.samples[1].z-dt.z).normalize():null,ht=bt?new y(-bt.z,0,bt.x).normalize():null,tt=G&&dt&&ht?new y().copy(dt).addScaledVector(ht,-G.crossHalf):null,ee=(M,et)=>{const Ot=tt.x+bt.x*M+ht.x*et,ct=tt.z+bt.z*M+ht.z*et;return new y(Ot,e(Ot,ct),ct)},V=B.get(5),E=V?V.upCable.samples[0]:null,Mt=V?new y().subVectors(V.upCable.samples[1],E).normalize():null,yt=Mt?new y(-Mt.z,0,Mt.x).normalize():null,Et=B.get(2),Nt=Et?Et.upCable.samples[0]:null,qt=Et?new y().subVectors(Et.upCable.samples[1],Nt).normalize():null,Gt=qt?new y(-qt.z,0,qt.x).normalize():null,I=B.get(3),T=I?I.upCable.samples[0]:null,H=I?new y().subVectors(I.upCable.samples[1],T).normalize():null,O=H?new y(-H.z,0,H.x).normalize():null,at=I?I.upCable.samples:null,D=at?at[at.length-1]:null,it=at?at[at.length-2]:null,mt=D&&it?new y(D.x-it.x,0,D.z-it.z).normalize():null,pt=mt?new y(-mt.z,0,mt.x).normalize():null,Ht=D&&pt?D.x-pt.x*I.crossHalf:0,wt=D&&pt?D.z-pt.z*I.crossHalf:0,oe=(M,et,Ot,ct)=>{const Ct=[0];let ne=0;for(let Vt=1;Vt<et.length;Vt++)ne+=et[Vt-1].distanceTo(et[Vt]),Ct.push(ne);const zt=et.length,Pt=new Float32Array(zt),Bt=new Float32Array(zt);for(let Vt=0;Vt<zt;Vt++){let $t=0,Qt=0;if(Vt>0){const he=et[Vt].x-et[Vt-1].x,pe=et[Vt].z-et[Vt-1].z,Be=Math.hypot(he,pe);Be>1e-5&&($t+=he/Be,Qt+=pe/Be)}if(Vt<zt-1){const he=et[Vt+1].x-et[Vt].x,pe=et[Vt+1].z-et[Vt].z,Be=Math.hypot(he,pe);Be>1e-5&&($t+=he/Be,Qt+=pe/Be)}const be=Math.hypot($t,Qt)||1;$t/=be,Qt/=be,Pt[Vt]=-Qt,Bt[Vt]=$t}return{...M,pts:et,leftWidths:Ot,rightWidths:ct,cumLens:Ct,rightX:Pt,rightZ:Bt,totalLen:ne}},ye=(M,et,Ot,ct)=>{const Ct=et.slice(),ne=Ot.slice(),zt=ct.slice(),Pt=Ct.length-9,Bt=Ct[Pt],Vt=Ct[Pt-1],$t=Bt.x-Vt.x,Qt=Bt.z-Vt.z,be=Math.hypot($t,Qt)||1,he=$t/be,pe=Qt/be,Be=tt.x+bt.x*G.boardOffsetU+ht.x*.64,Oe=tt.z+bt.z*G.boardOffsetU+ht.z*.64,pn=-ht.x,de=-ht.z,Wt=.75*Math.hypot(Be-Bt.x,Oe-Bt.z),ke=ne[Pt],St=zt[Pt];for(let h=1;h<=8;h++){const Rt=h/8,xt=Rt*Rt,p=xt*Rt,At=2*p-3*xt+1,Jt=p-2*xt+Rt,J=-2*p+3*xt,Kt=p-xt,ie=At*Bt.x+Jt*he*Wt+J*Be+Kt*pn*Wt,Tt=At*Bt.z+Jt*pe*Wt+J*Oe+Kt*de*Wt;Ct[Pt+h]=new y(ie,e(ie,Tt),Tt),ne[Pt+h]=ke*(1-Rt)+.24*Rt,zt[Pt+h]=St*(1-Rt)+.24*Rt}return oe({...M,to_lift:1},Ct,ne,zt)},Le=(M,et,Ot,ct)=>{const Ct=et.length-9,ne=et[Ct],zt=et.slice(0,Ct+1),Pt=Ot.slice(0,Ct+1),Bt=ct.slice(0,Ct+1),Vt=[ne.clone(),ee(.45,1.55),ee(-.95,1.25),ee(-1.85,.95),ee(-2.2,-.35),ee(-2.25,-1.75),ee(-1.45,-2.55),ee(-.25,-2.4),ee(.85,-2.05),ee(1.35,-1.75)],$t=new Bx(Vt,!1,"centripetal",.35),Qt=26,be=Pt[Ct],he=Bt[Ct];for(let pe=1;pe<=Qt;pe++){const Be=pe/Qt,Oe=$t.getPoint(Be);Oe.y=e(Oe.x,Oe.z),zt.push(Oe);const pn=Math.min(1,Be*2.5);Pt.push(be*(1-pn)+.22*pn),Bt.push(he*(1-pn)+.22*pn)}return oe({...M,to_lift:8},zt,Pt,Bt)},ce=(M,et,Ot)=>{if(!ot||M.length<4)return{pts:M,leftWidths:et,rightWidths:Ot};const ct=new y,Ct=new y;x(ot.upCable,ot.disembarkU,ct,Ct),ct.y=e(ct.x,ct.z);const ne=new y(Ct.x,0,Ct.z).normalize(),zt=new y(-ne.z,0,ne.x).normalize(),Pt=ot.upCable.samples[ot.upCable.samples.length-1],Bt=ot.isReversed?-1:1,Vt=Pt.x-zt.x*ot.crossHalf*Bt,$t=Pt.z-zt.z*ot.crossHalf*Bt;if((M[2].x-Vt)*zt.x+(M[2].z-$t)*zt.z>1){const be=(he,pe)=>{const Be=new y(Vt+ne.x*he+zt.x*pe,0,$t+ne.z*he+zt.z*pe);return Be.y=e(Be.x,Be.z),Be};return{pts:[ct,be(-2.15,1.05),be(-1.65,1.75),...M.slice(2)],leftWidths:[.24,.24,.24,...et.slice(2)],rightWidths:[.24,.24,.24,...Ot.slice(2)]}}return{pts:[ct,...M.slice(2)],leftWidths:[.24,...et.slice(2)],rightWidths:[.24,...Ot.slice(2)]}},se=new Map;for(const M of f)se.set(M.id,[]);let fe=null;for(const M of A){const et=M.points.map(ne=>new y(ne[0],ne[1],ne[2])),Ot=M.points.map(ne=>ne[3]),ct=M.points.map(ne=>ne.length>4?ne[4]:ne[3]),Ct=[];M.is_rare_connector&&M.from_lift===1?(fe=et.map(ne=>ne.clone()),Ct.push({fromLift:0,baseRoute:{...M,from_lift:0}}),st&&Ct.push({fromLift:1,baseRoute:M}),K&&Ct.push({fromLift:8,baseRoute:{...M,from_lift:8}}),Ct.push({fromLift:5,baseRoute:{...M,from_lift:5}})):M.from_lift===1?(st&&Ct.push({fromLift:1,baseRoute:M}),K&&Ct.push({fromLift:8,baseRoute:{...M,from_lift:8}})):Ct.push({fromLift:M.from_lift,baseRoute:M});for(const{fromLift:ne,baseRoute:zt}of Ct){let Pt=et.map(Qt=>Qt.clone()),Bt=Ot.slice(),Vt=ct.slice();const $t=B.get(ne);if(zt.is_rare_connector&&$t){const Qt=new y,be=new y;x($t.upCable,$t.disembarkU,Qt,be),Qt.y=e(Qt.x,Qt.z);const he=(pe,Be)=>new y(pe,e(pe,Be),Be);if(ne===0){const pe=[he(-73.6,61.7),he(-76.5,62.9),he(-79.2,62.9),he(-81.5,61.5),he(-82.7,58.9),he(-83.5,56.4)];Pt=[Qt,...pe,...Pt.slice(3)],Bt=[...new Array(1+pe.length).fill(.26),...Bt.slice(3)],Vt=[...new Array(1+pe.length).fill(.26),...Vt.slice(3)]}else if(ne===8){const pe=[he(-79.2,62.4),he(-81.5,60.8)];Pt=[Qt,...pe,...Pt.slice(2)],Bt=[.24,.24,.24,...Bt.slice(2)],Vt=[.24,.24,.24,...Vt.slice(2)]}else Pt=[Qt,...Pt.slice(1)],Bt=[.26,...Bt.slice(1)],Vt=[.26,...Vt.slice(1)]}else if($t&&$t.isChair&&Pt.length>=7){const Qt=new y,be=new y;x($t.upCable,$t.disembarkU,Qt,be),Qt.y=e(Qt.x,Qt.z);const he=new y(be.x,0,be.z).normalize(),pe=new y(-he.z,0,he.x).normalize(),Be=$t.upCable.samples[$t.upCable.samples.length-1],Oe=Be.x-pe.x*$t.crossHalf,pn=Be.z-pe.z*$t.crossHalf,de=(ke,St)=>{const h=new y(Oe+he.x*ke+pe.x*St,0,pn+he.z*ke+pe.z*St);return h.y=e(h.x,h.z),h};(Pt[4].x-Oe)*he.x+(Pt[4].z-pn)*he.z<-1?(Pt=[Qt,de(-1,1.45),de(-1.45,2.15),de(-2.3,2.3),de(-3.1,2.25),...Pt.slice(6)],Bt=[.22,.22,.22,.22,.22,...Bt.slice(6)],Vt=[.22,.22,.22,.22,.22,...Vt.slice(6)]):(Pt=[Qt,de(-.35,.55),de(.4,1.15),...Pt.slice(3)],Bt=[.22,.22,.22,...Bt.slice(3)],Vt=[.22,.22,.22,...Vt.slice(3)])}else if($t&&!$t.isChair&&$t.type==="t-bar"&&Pt.length>=4)if(ne===8){const Qt=ce(Pt,Bt,Vt);Pt=Qt.pts,Bt=Qt.leftWidths,Vt=Qt.rightWidths}else{const Qt=new y,be=new y;x($t.upCable,$t.disembarkU,Qt,be),Qt.y=e(Qt.x,Qt.z);const he=new y(be.x,0,be.z).normalize(),pe=new y(-he.z,0,he.x).normalize(),Be=$t.upCable.samples[$t.upCable.samples.length-1],Oe=Be.x-pe.x*$t.crossHalf,pn=Be.z-pe.z*$t.crossHalf,de=Pt[2].x-Oe,Wt=Pt[2].z-pn,ke=de*he.x+Wt*he.z,St=de*pe.x+Wt*pe.z;if(zt.from_lift===3){const h=(Qt.x-Oe)*he.x+(Qt.z-pn)*he.z;let Rt=2;for(;Rt<Pt.length-2;){const p=Pt[Rt].x-Oe,At=Pt[Rt].z-pn,Jt=p*he.x+At*he.z,J=Math.hypot(Pt[Rt].x-Qt.x,Pt[Rt].z-Qt.z);if(Jt<h-.75&&J>1.35)break;Rt++}const xt=(Pt[Rt].x-Oe)*pe.x+(Pt[Rt].z-pn)*pe.z;if(Math.abs(xt)<.65){const p=new y(Oe+he.x*(h-.55)+pe.x*.68,0,pn+he.z*(h-.55)+pe.z*.68);p.y=e(p.x,p.z),Pt=[Qt,p,...Pt.slice(Rt)],Bt=[.24,.24,...Bt.slice(Rt)],Vt=[.24,.24,...Vt.slice(Rt)]}else if(xt>.65){const p=new y(Oe+he.x*(h-.25)+pe.x*1.3,0,pn+he.z*(h-.25)+pe.z*1.3);p.y=e(p.x,p.z),Pt=[Qt,p,...Pt.slice(Rt)],Bt=[.24,.24,...Bt.slice(Rt)],Vt=[.24,.24,...Vt.slice(Rt)]}else{const p=new y(Oe+he.x*(h-.35)+pe.x*-.72,0,pn+he.z*(h-.35)+pe.z*-.72);p.y=e(p.x,p.z),Pt=[Qt,p,...Pt.slice(Rt)],Bt=[.24,.24,...Bt.slice(Rt)],Vt=[.24,.24,...Vt.slice(Rt)]}}else if(zt.from_lift===6&&ke>0&&St<-.5){const h=new y(Oe+he.x*-1.05+pe.x*-.78,0,pn+he.z*-1.05+pe.z*-.78);h.y=e(h.x,h.z),Pt=[Qt,h,...Pt.slice(2)],Bt=[.24,.24,...Bt.slice(2)],Vt=[.24,.24,...Vt.slice(2)]}else Pt=[Qt,...Pt.slice(2)],Bt=[.24,...Bt.slice(2)],Vt=[.24,...Vt.slice(2)]}else if(ne===7&&($t!=null&&$t.isBabyLift)&&Pt.length>=6){const Qt=new y,be=new y;x($t.upCable,$t.disembarkU,Qt,be);const he=new y(be.x,0,be.z).normalize(),pe=new y(-he.z,0,he.x).normalize(),Be=Qt.clone().addScaledVector(pe,X);Be.y=e(Be.x,Be.z);const Oe=Be.clone().addScaledVector(he,-.15).addScaledVector(pe,.6);Oe.y=e(Oe.x,Oe.z);const pn=$t.upCable.samples[0],de=pn.clone().addScaledVector(he,$t.boardOffsetU-.08).addScaledVector(pe,.45);de.y=e(de.x,de.z);const Wt=ke=>{var xt;const St=[Be.clone()],h=[.22],Rt=[.22];for(const[p,At,Jt,J]of ke){const Kt=pn.clone().addScaledVector(he,p).addScaledVector(pe,At);Kt.y=e(Kt.x,Kt.z),St.push(Kt),h.push(Jt),Rt.push(J)}St.push(de.clone()),h.push(.22),Rt.push(.22),(xt=se.get(ne))==null||xt.push(oe(zt,St,h,Rt))};Wt([[5.75,.78,.26,.34],[4.85,1.08,.34,.45],[3.75,1.18,.38,.5],[2.65,1.12,.36,.48],[1.55,.92,.3,.4]]),Wt([[5.7,1.05,.32,.4],[4.75,1.72,.52,.62],[3.65,1.98,.6,.68],[2.55,1.88,.55,.64],[1.45,1.25,.38,.45]]),Wt([[5.75,1.35,.36,.45],[4.95,2.95,.55,.55],[4.05,3.02,.58,.5],[3.1,2.1,.55,.58],[2.15,1.15,.36,.48],[1.25,.82,.28,.36]]),Wt([[5.75,.78,.28,.36],[4.9,1.08,.35,.45],[3.95,1.68,.48,.56],[3.05,2.42,.55,.52],[2.15,2.32,.48,.46],[1.25,1.48,.34,.4]]),Pt=[Be,Oe,...Pt.slice(2,Pt.length-2),de],Bt=[.22,.22,...Bt.slice(2,Bt.length-2),.22],Vt=[.22,.22,...Vt.slice(2,Vt.length-2),.22]}if(V&&zt.to_lift===5&&Pt.length>=6){const Qt=[-2.25,-1.65,-1.15,-.72],be=[1.02,1.03,1.04,V.boardOffsetU];for(let he=0;he<4;he++){const pe=new y().copy(E).addScaledVector(Mt,be[he]).addScaledVector(yt,Qt[he]);pe.y=e(pe.x,pe.z),Pt[Pt.length-4+he]=pe,Bt[Bt.length-4+he]=.24,Vt[Vt.length-4+he]=.24}}if(Et&&zt.to_lift===2&&Pt.length>=6){const Qt=[-3.1,-2.35,-1.6,-.92],be=[1.85,1.68,1.5,Et.boardOffsetU+.08];for(let he=0;he<4;he++){const pe=new y().copy(Nt).addScaledVector(qt,be[he]).addScaledVector(Gt,Qt[he]);pe.y=e(pe.x,pe.z),Pt[Pt.length-4+he]=pe,Bt[Bt.length-4+he]=.24,Vt[Vt.length-4+he]=.24}}if(I&&zt.to_lift===3&&Pt.length>=7){Pt=Pt.slice(0,Pt.length-3),Bt=Bt.slice(0,Bt.length-3),Vt=Vt.slice(0,Vt.length-3);const Qt=new y().copy(T).addScaledVector(H,I.boardOffsetU+.33).addScaledVector(O,.44);Qt.y=e(Qt.x,Qt.z),Pt[Pt.length-1]=Qt;for(let be=Math.max(0,Pt.length-3);be<Pt.length;be++)Bt[be]=.22,Vt[be]=.22}if(I&&mt&&zt.from_lift!==3)for(let Qt=0;Qt<Pt.length;Qt++){const be=Pt[Qt].x-Ht,he=Pt[Qt].z-wt,pe=be*mt.x+he*mt.z;if(pe<-4.8||pe>-3.45)continue;const Be=be*pt.x+he*pt.z;if(Be>=-.15&&Be<=.9){const Oe=Ht+mt.x*pe+pt.x*.92,pn=wt+mt.z*pe+pt.z*.92;Pt[Qt]=new y(Oe,e(Oe,pn),pn),Vt[Qt]=Math.min(Vt[Qt],.18)}}if(G&&tt&&zt.to_lift===1&&Pt.length>=10){const Qt=Pt.length-9;if(st&&K){const be=ye(zt,Pt,Bt,Vt),he=Le(zt,Pt,Bt,Vt);be.isCenterBound=he.isCenterBound=!0,be.centerDecisionDist=he.centerDecisionDist=be.cumLens[Qt],be.centerRoute1=he.centerRoute1=be,be.centerRoute2=he.centerRoute2=he,(qf=se.get(ne))==null||qf.push(be)}else K?(Yf=se.get(ne))==null||Yf.push(Le(zt,Pt,Bt,Vt)):st&&((Zf=se.get(ne))==null||Zf.push(ye(zt,Pt,Bt,Vt)));continue}(jf=se.get(ne))==null||jf.push(oe(zt,Pt,Bt,Vt))}}const Ee=[];for(const M of f){if(M.isChair||M.type!=="t-bar"||!M.active)continue;const et=M.upCable.samples;if(!et||et.length<2)continue;const Ot=et[0],ct=et[et.length-1],Ct=ct.x-Ot.x,ne=ct.z-Ot.z,zt=Math.hypot(Ct,ne);if(zt<2)continue;const Pt=Ct/zt,Bt=ne/zt,Vt=-Bt,$t=Pt,Qt=M.isReversed?-1:1,be=Ot.x-Vt*M.crossHalf*Qt,he=Ot.z-$t*M.crossHalf*Qt,pe=ct.x-Vt*M.crossHalf*Qt,Be=ct.z-$t*M.crossHalf*Qt;Ee.push({id:M.id,ax:be,az:he,bx:pe,bz:Be,ux:Pt,uz:Bt,len:zt,minX:Math.min(be,pe)-1.4,maxX:Math.max(be,pe)+1.4,minZ:Math.min(he,Be)-1.4,maxZ:Math.max(he,Be)+1.4})}const q=ow(),Zt=rw(),vt=new $n({color:16777215,roughness:.4,metalness:.14}),Xt=l||Zt,ae=4,te=o?144:288,De=te+ae,mn=te-(o?3:6),Xe=o?9:18,Ge=o?4:6,Se=3,Rn=o?["std","snb","aero"]:["std","snb","aero","std","snb","std"],Wn=new Array(De),un=new Uint8Array(De),Ni=new Uint8Array(De);let ti=0,Ln=0,ei=0,_i=0,wi=0,Fi=0;for(let M=0;M<De;M++){if(M>=te){Ni[M]=1,un[M]=0,Wn[M]="std",ti++;continue}const et=M>=mn;un[M]=et?1:0;let Ot;if(et)Ot=Rn[M-mn],Ot==="snb"?Fi++:Ot==="aero"?wi++:_i++;else{const ct=M%12,Ct=M<Xe&&(ct===3||ct===11),ne=M>=Xe+Ge+Se&&(ct===3||ct===7||ct===11);Ot=Ct||ne?"snb":ct===2||ct===5||ct===9?"aero":"std",Ot==="snb"?ei++:Ot==="aero"?Ln++:ti++}Wn[M]=Ot}const ts=ti+Ln,Ii=ei,Si=_i+wi,vn=Fi,fn=new ci(q.skisGeo,vt,ts),ri=new ci(q.boardGeo,vt,Ii);fn.castShadow=!1,ri.castShadow=!1;const Mi=new ci(q.stdBodyGeo,Zt,ti),F=new ci(q.aeroBodyGeo,Zt,Ln),ft=new ci(q.snbBodyGeo,Zt,ei);for(const M of[Mi,F,ft])M.castShadow=!0;const Lt=new ci(q.skisGeo,Xt,Math.max(1,Si));Lt.count=Si;const kt=new ci(q.boardGeo,Xt,Math.max(1,vn));kt.count=vn;const ut=new ci(q.stdBodyGeo,Xt,Math.max(1,_i));ut.count=_i;const Me=new ci(q.aeroBodyGeo,Xt,Math.max(1,wi));Me.count=wi;const we=new ci(q.snbBodyGeo,Xt,Math.max(1,Fi));we.count=Fi;for(const M of[Lt,kt,ut,Me,we])M.castShadow=!1,M.receiveShadow=!1;const re=f[0],Ie=[];if(re)for(let M=0;M<re.carriers.length;M+=5)Ie.push(re.carriers[M]);const Qe=Math.max(1,Ie.length),cn=q.snbBodyGeo.clone(),dn=new Float32Array(Qe).fill(1),Bn=new Float32Array(Qe),Xn=new Float32Array(Qe*3);cn.setAttribute("aSit",new us(dn,1)),cn.setAttribute("aSquat",new us(Bn,1)),cn.setAttribute("aHelmetColor",new us(Xn,3));const yn=new ci(cn,Zt,Qe);yn.count=Ie.length,yn.castShadow=!0,yn.visible=!1;const pi=[new Ut("#2a8c6c"),new Ut("#e05a2b"),new Ut("#2c6fb8"),new Ut("#d9a326"),new Ut("#b83b4a"),new Ut("#4a7c59"),new Ut("#5a5f6b")],En=[new Ut("#2b211b"),new Ut("#5c402c"),new Ut("#8c6745"),new Ut("#d94b38"),new Ut("#2e5c94")],Je=[];for(let M=0;M<Ie.length;M++){const et=Ie[M],Ot=pi[M%pi.length],ct=En[M*3%En.length];yn.setColorAt(M,Ot),Xn[M*3]=ct.r,Xn[M*3+1]=ct.g,Xn[M*3+2]=ct.b,Je.push({id:M,slot:M,liftId:0,baseU:et.baseU,side:et.side,prevU:(et.baseU+((re==null?void 0:re.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new y,yaw:0,wasVisible:!0})}yn.instanceColor&&(yn.instanceColor.needsUpdate=!0);const ni=o?[8,86,85,70,54,36]:[8,86,85,70,55,54,39,24,23],On=o?[12,13,28,44,45,62]:[12,13,28,43,44,60,75,76,90],mi=1,hi=7,$=ni.length+On.length+mi+hi,gt=new Set(ni);let It=null,ve=null,Te=null,me=null,Ke=null,je=null;const hn=22;let en=null;const xn=48;let rn=null;const ii=38,In=10;let Ue=null,_n=null,nn=null,He=null,Tn=null;const Dn=5;let Zn=null,Jn=null;const Ds={value:0};let Di=null;{const M=aw();It=new Float32Array($*4),ve=new Float32Array($*3),Te=new us(It,4),q.pedBodyGeo.setAttribute("aPedAnim",Te),q.pedBodyGeo.setAttribute("aHelmetColor",new us(ve,3)),me=new ci(q.pedBodyGeo,M,$),me.count=$,me.castShadow=!0;const et=new We(.018,.24,.018),Ot=new Ko({color:14876415,transparent:!0,opacity:1,blending:hr,depthWrite:!1,toneMapped:!1});en=new ci(et,Ot,hn),en.count=hn,en.castShadow=!1,en.receiveShadow=!1,en.frustumCulled=!1;for(let de=0;de<hn;de++)en.setMatrixAt(de,Cn);en.instanceMatrix.needsUpdate=!0;const ct=new Ai(.008,.006,.046,5);ct.rotateX(Math.PI*.5);const Ct=new $n({color:2237998,roughness:.4,metalness:.5});Jn=new ci(ct,Ct,$),Jn.count=$,Jn.castShadow=!1,Jn.visible=!1;const ne=new Ao(.22,.95,8,1,!0);ne.translate(0,-.475,0),ne.rotateX(-Math.PI*.5);const zt=new ds({uniforms:{uNight:Ds},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:hr,side:io,toneMapped:!1});Di=new ci(ne,zt,$),Di.count=$,Di.castShadow=!1,Di.receiveShadow=!1,Di.frustumCulled=!1,Di.visible=!1;for(let de=0;de<$;de++)Jn.setMatrixAt(de,Cn),Di.setMatrixAt(de,Cn);Jn.instanceMatrix.needsUpdate=!0,Di.instanceMatrix.needsUpdate=!0;const Pt=[],Bt=de=>{const Wt=de.attributes.uv.array;for(let ke=0;ke<Wt.length;ke+=2)Wt[ke]=.16,Wt[ke+1]=.5;return de};for(const de of[-.042,.042]){const Wt=Bt(new We(.009,.012,.26));Wt.translate(de,.008,-.01),Pt.push({geo:Wt,part:0,limb:0});const ke=Bt(new We(.009,.012,.068));ke.rotateX(-.72),ke.translate(de,.028,.138),Pt.push({geo:ke,part:0,limb:0});for(const St of[-.065,.065]){const h=Bt(new We(.009,.032,.014));h.translate(de,.028,St),Pt.push({geo:h,part:0,limb:0})}}const Vt=new We(.098,.015,.22,6,1,8);Vt.translate(0,.0485,-.01),Pt.push({geo:Vt,part:0,limb:0});const $t=128,Qt=64,be=new Uint8Array($t*Qt*4),he=new Uint8Array($t*Qt);for(let de=0;de<Qt;de++){const Wt=de/(Qt-1),St=Math.min(Math.abs(Wt-.23),Math.abs(Wt-.77))/.04,h=Math.exp(-St*St);for(let Rt=0;Rt<$t;Rt++){const xt=Rt/($t-1),p=Math.min(Math.abs(xt-.333),Math.abs(xt-.667)),At=Math.min(1,p/.024),J=(.96+.04*Math.sin(xt*42+Wt*10))*(.94+.06*h),Kt=156*J,ie=114*J,Tt=74*J,le=188,_e=194,Ce=202,ze=(de*$t+Rt)*4;be[ze]=Math.min(255,Math.round(le+(Kt-le)*At)),be[ze+1]=Math.min(255,Math.round(_e+(ie-_e)*At)),be[ze+2]=Math.min(255,Math.round(Ce+(Tt-Ce)*At)),be[ze+3]=255,he[de*$t+Rt]=Math.round(115+140*At)}}const pe=new of(be,$t,Qt,xo);pe.needsUpdate=!0,pe.magFilter=fs,pe.minFilter=ka,pe.generateMipmaps=!0,pe.colorSpace=Rs;const Be=new of(he,$t,Qt,oh);Be.needsUpdate=!0,Be.magFilter=fs,Be.minFilter=fs;const Oe=nl(Pt,null,null,!1,!0),pn=new $n({map:pe,displacementMap:Be,displacementScale:.006,displacementBias:-.006,roughness:.68,metalness:.05});je=new ci(Oe,pn,hi),je.count=hi,je.castShadow=!0,je.receiveShadow=!1;{const de=new Rf(.105,0),Wt=new Ko({color:16777215,transparent:!0,opacity:.94,blending:hr,depthWrite:!1,toneMapped:!1});rn=new ci(de,Wt,xn),rn.count=xn,rn.castShadow=!1,rn.receiveShadow=!1,rn.frustumCulled=!1;for(let jt=0;jt<xn;jt++)rn.setMatrixAt(jt,Cn),rn.setColorAt(jt,jt%2===0?new Ut(5.5,.55,.08):new Ut(4.8,1.35,.14));rn.instanceMatrix.needsUpdate=!0,rn.instanceColor&&(rn.instanceColor.needsUpdate=!0);const ke=new Po(.32,0),St=new $n({color:16777215,roughness:.96,metalness:.02,flatShading:!0});Ue=new ci(ke,St,ii),Ue.count=ii,Ue.castShadow=!0,Ue.receiveShadow=!1,Ue.frustumCulled=!1;for(let jt=0;jt<ii;jt++)Ue.setMatrixAt(jt,Cn);Ue.instanceMatrix.needsUpdate=!0;const h=new Lf(1,.075,5,22);h.rotateX(Math.PI*.5);const Rt=new Ko({color:new Ut(6.2,.36,.06),transparent:!0,opacity:.9,blending:hr,depthWrite:!1,toneMapped:!1});_n=new sn(h,Rt),_n.visible=!1,_n.frustumCulled=!1;const xt=new Po(.45,0),p=new Ko({color:new Ut(7.5,.42,.08),transparent:!0,opacity:.95,blending:hr,depthWrite:!1,toneMapped:!1});nn=new sn(xt,p),nn.visible=!1,nn.frustumCulled=!1;const At=new Pf(1,9);At.rotateX(-Math.PI*.5);const Jt=new Ko({color:984582,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});He=new ci(At,Jt,In),He.count=In,He.frustumCulled=!1;for(let jt=0;jt<In;jt++)He.setMatrixAt(jt,Cn);He.instanceMatrix.needsUpdate=!0,Tn=new qx(16717832,0,60,1.35);const J=[];for(const jt of[-1,1]){const Ne=new Ai(.015,.021,.044,5);Ne.rotateZ(-jt*.62),Ne.rotateX(.18),Ne.translate(jt*.044,.378,.006),J.push(Ne);const Re=new Ai(.009,.015,.04,5);Re.rotateZ(-jt*.16),Re.rotateX(.54),Re.translate(jt*.062,.408,.024),J.push(Re);const qe=new Po(.013,0);qe.translate(jt*.066,.424,.036),J.push(qe)}const Kt=J.map(jt=>jt.index?jt.toNonIndexed():jt);let ie=0;for(const jt of Kt)ie+=jt.attributes.position.count;const Tt=new Float32Array(ie*3),le=new Float32Array(ie*3);let _e=0;for(const jt of Kt)Tt.set(jt.attributes.position.array,_e),le.set(jt.attributes.normal.array,_e),_e+=jt.attributes.position.array.length,jt.dispose();for(const jt of J)jt.dispose();const Ce=new ai;Ce.setAttribute("position",new Ze(Tt,3)),Ce.setAttribute("normal",new Ze(le,3));const ze=new $n({color:15087942,roughness:.92,metalness:0});Zn=new ci(Ce,ze,Dn),Zn.count=Dn,Zn.castShadow=!0,Zn.receiveShadow=!1,Zn.frustumCulled=!1;for(let jt=0;jt<Dn;jt++)Zn.setMatrixAt(jt,Cn);Zn.instanceMatrix.needsUpdate=!0}}const Ki=new ls;Ki.add(fn,ri,Mi,F,ft,me,je,Jn,Di,en,...rn?[rn]:[],...Ue?[Ue,_n,nn,He,Tn]:[],...Zn?[Zn]:[],Lt,kt,ut,Me,we,yn);const Hs=[new Ut("#e21d24"),new Ut("#e21d24"),new Ut("#c81922"),new Ut("#f03a2f"),new Ut("#ff5a1f"),new Ut("#1d63dc"),new Ut("#f2b705"),new Ut("#239c88")],Io=[new Ut("#aeb7c2"),new Ut("#bac2cc"),new Ut("#a3acb8"),new Ut("#202630"),new Ut("#d9232a")],Do=[new Ut("#ff5a1f"),new Ut("#1e88e5"),new Ut("#fdd835"),new Ut("#8e24aa"),new Ut("#00acc1")],$i=new Float32Array(ti*3),is=new Float32Array(Ln*3),Us=new Float32Array(ei*3),js=new Float32Array(ti),Ks=new Float32Array(Ln),Uo=new Float32Array(ei),zo=new us(js,1),jn=new us(Ks,1),so=new us(Uo,1);zo.setUsage(po),jn.setUsage(po),so.setUsage(po),q.stdBodyGeo.setAttribute("aSit",zo),q.aeroBodyGeo.setAttribute("aSit",jn),q.snbBodyGeo.setAttribute("aSit",so);const No=new Float32Array(ti),Fo=new Float32Array(Ln),_o=new Float32Array(ei),gs=new us(No,1),bi=new us(Fo,1),vo=new us(_o,1);gs.setUsage(po),bi.setUsage(po),vo.setUsage(po),q.stdBodyGeo.setAttribute("aSquat",gs),q.aeroBodyGeo.setAttribute("aSquat",bi),q.snbBodyGeo.setAttribute("aSquat",vo);const Un=f.map(()=>[]),Ae=f.map(()=>[]),kn=[],cs=3,Wi=2,qi=cs*Wi,xs=(()=>{const M=Array.from({length:cs},()=>[]);let et=0,Ot=0;return{subscribe(ct){const Ct=Math.floor(Math.random()*cs);M[Ct].push(ct)},update(ct){if(!(ct<=0))for(Ot+=ct;Ot>=Wi;){Ot-=Wi;const Ct=M[et];et=(et+1)%cs;for(let ne=0;ne<Ct.length;ne++){const zt=Ct[ne];if(zt.state!=="SKIING"||!zt.route||!zt.posInitialized||zt.standUpTimer>0||zt.resumeBlend>0||!(zt.isBaby?zt.dist>1&&zt.dist<zt.route.totalLen-1.2&&zt.lastMoveSpd>.2:zt.lastHalfW>.32&&zt.dist>4&&zt.dist<zt.route.totalLen-12&&zt.lastMoveSpd>.45))continue;n(zt.pos.x,zt.pos.z,Pe);const Bt=Math.hypot(Pe.x,Pe.z),$t=.032*(zt.isBaby?ji(.14,.42,Bt):ji(.28,.47,Bt))*zt.fallTrait;if($t<=0)continue;const Qt=1-Math.exp(-$t*qi);if(Math.random()<Qt){zt.state="FALLING",zt.fallPhase="SLIDING",zt.fallPhaseT=0,zt.fallSide=Math.abs(zt.roll)>.05?Math.sign(zt.roll):Math.random()<.5?-1:1;const be=Math.max(zt.isBaby?.25:.45,zt.lastMoveSpd);zt.fallVx=Math.sin(zt.moveYaw)*be,zt.fallVz=Math.cos(zt.moveYaw)*be,zt.fallSpinDir=(Math.random()<.5?-1:1)*(1.4+Math.random()*2.2),zt.fallStartAngle=zt.roll*.65,zt.fallLieAngle=zt.fallStartAngle,zt.squatAmt=0,zt.hasLastTrail=!1}}}}}})();function ki(M,et){if(M.isChair)return;const Ot=M.tbarBatch;if(Ot.riders.length>0){let ct=Ot.riders.length<=et.length;for(let Ct=0;ct&&Ct<Ot.riders.length;Ct++)et[Ct]!==Ot.riders[Ct]&&(ct=!1);ct||(Ot.riders.length=0,Ot.slots.length=0,Ot.soloLocked=!1)}if(Ot.riders.length===0&&et.length>0){const ct=Math.floor(Math.random()*N)===0,Ct=M.id===3&&!ct?-nt:(M.id===2||M.id===8)&&!ct?nt:Math.random()<.5?-nt:nt;Ot.riders.push(et[0]),Ot.slots.push(Ct),Ot.soloLocked=ct,!ct&&et.length>=2&&(Ot.riders.push(et[1]),Ot.slots.push(-Ct))}else Ot.riders.length===1&&!Ot.soloLocked&&et.length>=2&&(Ot.riders.push(et[1]),Ot.slots.push(-Ot.slots[0]))}const tn={std:new Int32Array(ti),aero:new Int32Array(Ln),snb:new Int32Array(ei)},Es=new Int32Array(ts),Ts=new Int32Array(Ii),wn={std:new Int32Array(_i),aero:new Int32Array(wi),snb:new Int32Array(Fi)},Nn=new Int32Array(Si),Xi=new Int32Array(vn),ui=(M,et=!1,Ot=!1)=>{if(M===7){const Bt=se.get(7)||[];if(Bt.length>0)return Bt[Math.floor(Math.random()*Bt.length)]}if(Ot||M===4){const Bt=se.get(4)||[];if(Bt.length>0)return Bt[Math.floor(Math.random()*Bt.length)]}const ct=(se.get(M)||[]).filter(Bt=>Bt.to_lift!==4&&(Bt.to_mid_station||W(Bt.to_lift)));if(ct.length===0)return se.get(5)[0];let Ct=ct;if(et){const Bt=ct.filter(Vt=>!Vt.to_mid_station&&Vt.to_lift!==7);Bt.length>0&&(Ct=Bt)}const ne=Ct.filter(Bt=>!Bt.is_rare_connector),zt=Ct.filter(Bt=>Bt.is_rare_connector);if(zt.length>0&&(ne.length===0||Math.random()<.02))return zt[Math.floor(Math.random()*zt.length)];const Pt=ne.length>0?ne:Ct;if(!et&&M===0){const Bt=Pt.find(Vt=>Vt.to_mid_station);if(Bt&&Math.random()<.3)return Bt}return Pt[Math.floor(Math.random()*Pt.length)]};let Vn=0,Gn=0,oi=0,vi=0,Ei=0,Ui=0,Kn=0,es=0,_s=0,vs=0;const zs=[],Ns=rt.map(M=>{const et=B.get(M);if(!et||!et.active)return[];const Ot=et.carriers.filter(Ct=>!Ct.isBroken&&Ct.side==="up"&&Ct.baseU>=et.boardU+.015&&Ct.baseU<et.disembarkU-.015),ct=Math.max(2,Math.floor(Ot.length/(o?7:14)));return Ot.filter((Ct,ne)=>ne%ct===0).map(Ct=>({lid:M,car:Ct}))});let $s=!0,oo=0;for(;$s;){$s=!1;for(const M of Ns)oo<M.length&&(zs.push(M[oo]),$s=!0);oo++}let gr=0;function Mo(M){M.laneBias=(Math.random()*2-1)*.82,M.driftAmp=.18+Math.random()*.24,M.driftFreq=.045+Math.random()*.065,M.driftPhase=Math.random()*Math.PI*2}const pl=f[4],ma=pl?pl.carriers.filter(M=>!M.isBroken&&M.side==="up"&&M.baseU>=pl.boardU+.015):[],ga=ma.length>0?ma[Math.floor(ma.length*.5)]:null,ao=B.get(7),yo=ao?ao.carriers.filter(M=>M.side==="up"&&M.baseU>=ao.boardU+.04&&M.baseU<=ao.disembarkU-.08):[],xr=yo.length>=2?[yo[Math.min(1,yo.length-1)],yo[Math.min(3,yo.length-1)]]:yo,ml=[new Ut("#f2b705"),new Ut("#e21d24"),new Ut("#239c88"),new Ut("#ff5a1f")],_r=[.6,.67,.73,.8];for(let M=0;M<De;M++){const et=Ni[M]===1,Ot=un[M]===1,ct=Wn[M],Ct=ct==="snb",ne=ct==="aero",zt=Ct?.45+Math.random()*.48:ne?.05+Math.random()*.14:.1+Math.random()*.88,Pt=et?ml[(M-te)%ml.length]:Hs[M%Hs.length],Bt=Io[M%Io.length];let Vt=0,$t=0;Ot?ct==="snb"?(Vt=es++,$t=vs++,wn.snb[Vt]=M,Xi[$t]=M):($t=_s++,Nn[$t]=M,ct==="aero"?(Vt=Kn++,wn.aero[Vt]=M):(Vt=Ui++,wn.std[Vt]=M)):ct==="snb"?(Vt=oi++,$t=Ei++,tn.snb[Vt]=M,Ts[$t]=M,ft.setColorAt(Vt,Pt),Us[Vt*3]=Bt.r,Us[Vt*3+1]=Bt.g,Us[Vt*3+2]=Bt.b,ri.setColorAt($t,Do[M%Do.length])):($t=vi++,Es[$t]=M,fn.setColorAt($t,ne?new Ut("#d4242b"):new Ut("#1a2029")),ct==="aero"?(Vt=Gn++,tn.aero[Vt]=M,F.setColorAt(Vt,Pt),is[Vt*3]=Bt.r,is[Vt*3+1]=Bt.g,is[Vt*3+2]=Bt.b):(Vt=Vn++,tn.std[Vt]=M,Mi.setColorAt(Vt,Pt),$i[Vt*3]=Bt.r,$i[Vt*3+1]=Bt.g,$i[Vt*3+2]=Bt.b));let Qt,be,he,pe,Be,Oe,pn;if(et)Qt=.34+Math.random()*.12,be=.25+Math.random()*.45,he=.72+Math.random()*.25,pe=.75+Math.random()*.35,Be=.72+Math.random()*.16,Oe=.12+Math.random()*.08,pn=10*(.75+Math.random()*.5);else if(ne)Qt=1.65+Math.random()*.42,be=.05+Math.random()*.25,he=.85+Math.random()*.3,pe=.55+Math.random()*.35,Be=.68+Math.random()*.2,Oe=.03+Math.random()*.04,pn=Ot?0:.4+Math.random()*.45;else if(Ct)Qt=.92+(1-zt)*.44+Math.random()*.14,be=.25+Math.random()*.75,he=.58+Math.random()*.36,pe=.48+Math.random()*.34,Be=1.1+Math.random()*.16,Oe=.12+Math.random()*.14,pn=Ot?0:.65+Math.random()*1.05;else{const h=Math.random();h<.35?(Qt=.85+Math.random()*.5,be=1.4+Math.random()*1.5,he=1.05+Math.random()*.35,pe=.9+Math.random()*.45,Be=1.16+Math.random()*.12,Oe=.22+Math.random()*.14,pn=Ot?0:.45+Math.random()*.95):h<.7?(Qt=.88+Math.random()*.52,be=.05+Math.random()*.35,he=.46+Math.random()*.26,pe=.68+Math.random()*.38,Be=1.12+Math.random()*.12,Oe=.06+Math.random()*.08,pn=Ot?0:.45+Math.random()*.95):(Qt=.64+Math.random()*.28,be=2.6+Math.random()*1.4,he=.55+Math.random()*.3,pe=.38+Math.random()*.24,Be=1.25+Math.random()*.1,Oe=.15+Math.random()*.12,pn=Ot?0:.8+Math.random()*1.1)}const de={id:M,role:ct,isAero:ne,isSnowboarder:Ct,isGhost:Ot,isBaby:et,scale:et?_r[(M-te)%_r.length]:1,swivelTrait:zt,modelSlot:Vt,gearSlot:$t,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:Qt,turnHold:be,turnAgility:he,traverseFreq:pe,maxTraverseRad:Be,skidFactor:Oe,curSpeed:Qt*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:Ct?.55+zt*.65:ne?.1+zt*.45:.2+zt*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:Ct?.52+zt*.48:ne?.5+zt*.4:.62+zt*.88,rollGain:Ct?.26+zt*.16:ne?.08:.14+zt*.24,pos:new y,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,fallTrait:pn,fallPhase:"",fallPhaseT:0,fallSide:1,fallVx:0,fallVz:0,fallSpinDir:0,fallStartAngle:0,fallLieAngle:0,squatAmt:0,standUpTimer:0,standUpDur:1.15,lastHalfW:.5,lastMoveSpd:0,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,centerDecided:!1,queueSnap:!1,exitHoldPos:new y,exitTimer:0,exitSeenReturn:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new y,lastTrailWidth:Ct?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new y,lastTrailRight:new y,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};Mo(de);const Wt=Xe+Ge+Se,ke=Wt+Math.min(zs.length,o?42:84),St=mn-(o?15:34);if(et){const h=M-te;if(h<2&&xr.length>0){const Rt=xr[Math.min(h,xr.length-1)];de.state="RIDING",de.liftId=7,de.carrier=Rt,de.slotOffset=X,Rt.riders.push(de)}else{const Rt=ui(7);de.state="SKIING",de.liftId=7,de.route=Rt,de.dist=(h===2?.35:.72)*Rt.totalLen}}else if(Ot){const h=M-mn,Rt=o?1:2,xt=o?2:3;if(h<Rt&&ga)de.state="RIDING",de.liftId=4,de.carrier=ga,de.slotOffset=h===0?-nt:nt,ga.curLagU=Y,ga.riders.push(de);else if(h<Rt+xt){const p=h-Rt,At=ui(4,Ct,!0);de.state="SKIING",de.liftId=4,de.route=At,de.dist=(p+.5)/xt*At.totalLen*.88}else de.state="QUEUE",de.liftId=4,de.queueSnap=!0,Un[4].push(de)}else if(M<Xe){const xt=f[0].carriers.filter(At=>At.side==="up").filter((At,Jt)=>!gt.has(Jt)),p=xt[Math.floor(M*xt.length/Xe)%xt.length];de.state="RIDING",de.liftId=0,de.carrier=p,de.slotOffset=0,p.riders.push(de)}else if(M<Xe+Ge){const h=(se.get(0)||[]).find(Rt=>Rt.to_mid_station)||ui(0,!1);de.state="SKIING",de.route=h,de.dist=((M-Xe)/Ge+.08)*h.totalLen*.8}else if(M<Wt&&((Kf=f[0])!=null&&Kf.midStation))de.state="QUEUE_MID",de.liftId=0,de.queueSnap=!0,Ae[0].push(de);else if(M<ke){const h=zs[gr],Rt=Math.random()<.5?-nt:nt;h.car.riders.length===0?(de.slotOffset=Rt,h.car.riders.push(de),Math.floor(Math.random()*N)!==0&&M+1<ke||gr++):(de.slotOffset=-h.car.riders[0].slotOffset,h.car.riders.push(de),gr++),de.state="RIDING",de.liftId=h.lid,de.carrier=h.car,h.car.curLagU=Y}else if(M<St){const h=rt,Rt=[0,...rt],xt=Ct?h[M%h.length]:Rt[M%Rt.length],p=ui(xt,Ct);de.state="SKIING",de.route=p,de.centerDecided=!1;const At=M*.6180339887%1*p.totalLen*.88;de.dist=p.isCenterBound&&p.centerDecisionDist>0?Math.min(At,p.centerDecisionDist*.95):At}else{const h=rt[M%rt.length];de.state="QUEUE",de.liftId=h,de.queueSnap=!0,Un[h].push(de)}kn.push(de),!de.isGhost&&de.fallTrait>0&&xs.subscribe(de)}for(const M of f)ki(M,Un[M.id]);q.stdBodyGeo.setAttribute("aHelmetColor",new us($i,3)),q.aeroBodyGeo.setAttribute("aHelmetColor",new us(is,3)),q.snbBodyGeo.setAttribute("aHelmetColor",new us(Us,3));for(const M of[fn,ri,Mi,F,ft])M.instanceColor&&(M.instanceColor.needsUpdate=!0);const wo=[];let Yi=null,As=null,zi=0,vr=null,Cs=null,Qs=-93.182,Js=50.14,Ws=59.15,ro=5,Bo=.34,lo=5,xa=64.16,to=null,So=0,Mr=null,co=null,Ya=null,_a=null,va=null;const gl=new Ut(4.5,6,8),Ma=new Ut(2.2,3.2,4.5);function Oo(M,et,Ot,ct,Ct,ne){const zt=Math.max(0,Math.min(Ot,ct));let Pt=0,Bt=et.length-1;for(;Pt+1<Bt;){const Qt=Pt+Bt>>1;et[Qt]<=zt?Pt=Qt:Bt=Qt}const Vt=Math.max(1e-5,et[Bt]-et[Pt]),$t=Math.max(0,Math.min(1,(zt-et[Pt])/Vt));Ct.lerpVectors(M[Pt],M[Bt],$t),ne.subVectors(M[Bt],M[Pt]).normalize()}{const M=(h,Rt)=>new y(h,e(h,Rt),Rt);co=new y(-72.27,e(-72.27,60.97),60.97),re&&(x(re.upCable,re.disembarkU,co,new y),co.y=e(co.x,co.z)),Ya=[M(-73.6,61.7),M(-76.5,62.9),M(-79.2,62.9),M(-81.5,61.5),M(-82.7,58.9),M(-83.5,56.4)];const et=fe&&fe.length>=17?fe.slice(3,17).map(h=>M(h.x,h.z)):[M(-85.59,53.76),M(-90.16,51.49),M(-93.75,51),M(-99.25,46.75),M(-103.25,35.5)];vr=M(-103.25,35.5),Yi=[co.clone(),...Ya,...et],As=[0];for(let h=1;h<Yi.length;h++)zi+=Yi[h-1].distanceTo(Yi[h]),As.push(zi);Cs=(r==null?void 0:r.radio_tower)||null,Qs=Cs?Cs.pos[0]:-93.182,Js=Cs?Cs.pos[2]:50.14,Ws=Cs?e(Qs,Js):59.15,ro=(Cs==null?void 0:Cs.height_u)||5,Bo=(Cs==null?void 0:Cs.base_half_u)||.34,lo=ro,xa=Ws+lo+.01,to=M(Qs,Js+Bo+.12),So=zi*.5;let Ot=1/0;for(let h=0;h<Yi.length;h++){const Rt=Yi[h],xt=(Rt.x-Qs)*(Rt.x-Qs)+(Rt.z-Js)*(Rt.z-Js);xt<Ot&&(Ot=xt,So=As[h])}Mr=re?re.downCable.samples[0]:co,_a=M(Mr.x-.16,Mr.z+.12);const ct=re?re.upCable.samples[0]:M(150.83,128.04);va=M(ct.x,ct.z);const Ct=Math.max(8,Math.ceil(zi/.45)),ne=(Ct+1)*3,zt=new Float32Array(ne*3),Pt=new Float32Array(ne*2),Bt=new Uint16Array(Ct*12),Vt=new y,$t=new y,Qt=.34;for(let h=0;h<=Ct;h++){const Rt=h/Ct*zi;Oo(Yi,As,zi,Rt,Vt,$t);const xt=Math.hypot(-$t.z,$t.x)||1,p=-$t.z/xt*Qt,At=$t.x/xt*Qt,Jt=Vt.x-p,J=Vt.z-At,Kt=Vt.x+p,ie=Vt.z+At,Tt=h*3;if(zt[Tt*3]=Jt,zt[Tt*3+1]=e(Jt,J)+.014,zt[Tt*3+2]=J,zt[(Tt+1)*3]=Vt.x,zt[(Tt+1)*3+1]=e(Vt.x,Vt.z)+.016,zt[(Tt+1)*3+2]=Vt.z,zt[(Tt+2)*3]=Kt,zt[(Tt+2)*3+1]=e(Kt,ie)+.014,zt[(Tt+2)*3+2]=ie,Pt[Tt*2]=0,Pt[Tt*2+1]=Rt,Pt[(Tt+1)*2]=.5,Pt[(Tt+1)*2+1]=Rt,Pt[(Tt+2)*2]=1,Pt[(Tt+2)*2+1]=Rt,h<Ct){const le=h*12,_e=(h+1)*3;Bt[le]=Tt,Bt[le+1]=Tt+1,Bt[le+2]=_e+1,Bt[le+3]=Tt,Bt[le+4]=_e+1,Bt[le+5]=_e,Bt[le+6]=Tt+1,Bt[le+7]=Tt+2,Bt[le+8]=_e+2,Bt[le+9]=Tt+1,Bt[le+10]=_e+2,Bt[le+11]=_e+1}}const be=new ai;be.setAttribute("position",new Ze(zt,3)),be.setAttribute("uv",new Ze(Pt,2)),be.setIndex(new Ze(Bt,1)),be.computeBoundingSphere();const he=new ds({uniforms:v0.merge([Ye.fog,{uNight:Ds,uTotalLen:{value:zi}}]),vertexShader:`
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
      `,fog:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Ke=new sn(be,he),Ke.renderOrder=2,Ki.add(Ke);const pe=re?re.carriers.filter(h=>h.side==="up"):[],Be=re?re.carriers.filter(h=>h.side==="down"):[],Oe=ni.length,pn=On.length,de=new Set(o?[0]:[0,1]),Wt=new Ut(7369850),ke=[new Ut("#181a20"),new Ut("#1e2028"),new Ut("#d9232a"),new Ut("#1d63dc"),new Ut("#239c88"),new Ut("#e86a17"),new Ut("#8b32b8"),new Ut("#2a221b")],St=new y;for(let h=0;h<$;h++){const Rt=Hs[(h*3+1)%Hs.length].clone().lerp(Wt,.1),xt=ke[h%ke.length];me.setColorAt(h,Rt),ve[h*3]=xt.r,ve[h*3+1]=xt.g,ve[h*3+2]=xt.b;const p=de.has(h),At={id:kn.length+h,slot:h,coatColor:Rt,isPedestrian:!0,isAero:!1,isSnowboarder:!1,isGhost:!1,isBaby:!1,liftId:0,carrier:null,prevU:0,state:"RIDE_UP",walkSpeed:.34+Math.random()*.08,laneOffset:(Math.random()*2-1)*.16,viewX:vr.x+(Math.random()*2-1)*.42,viewZ:vr.z+(Math.random()*2-1)*.42,pathDist:0,climbFrac:0,isDaredevil:p,willClimbTower:!1,willElectrocute:!1,electrocuteAt:0,stateTimer:0,getupPhaseT:0,walkPhase:Math.random()*Math.PI*2,walkAmp:0,climbMix:0,squatAmt:0,fallLieAngle:0,fallSide:1,fallVx:0,fallVy:0,fallVz:0,fallSpinDir:0,scale:1,sprayAccum:0,skiPitch:0,terrainRoll:0,roll:0,pos:new y,yaw:0,wasVisible:!0};if(h<mi)At.state="WALK_OUT",At.willClimbTower=!!Cs,At.pathDist=So*.5,Oo(Yi,As,zi,At.pathDist,At.pos,St),At.yaw=Math.atan2(St.x,St.z);else if(h<mi+Oe&&pe.length>0){const Jt=Math.min(pe.length-1,Math.max(0,ni[h-mi])),J=pe[Jt];At.state="RIDE_UP",At.carrier=J,At.prevU=(J.baseU+re.phase)%1,J.riders.push(At)}else if(h<mi+Oe+pn&&Be.length>0){const Jt=Math.min(Be.length-1,Math.max(0,On[h-mi-Oe])),J=Be[Jt];At.state="RIDE_DOWN",At.carrier=J,At.prevU=(J.baseU+re.phase)%1,J.riders.push(At)}else if(h-(mi+Oe+pn)>=2){const Jt=h-(mi+Oe+pn);At.isSleigher=!0,At.isCenterExpSleigher=!0,At.isSummonedExpSleigher=!0,At.isTempSleigher=!0,At.tempHornSlot=Jt-2,At.name="temp_slaigher",At.sleighSlot=Jt,At.scale=.78,At.walkSpeed=.56,At.sleighTurnSign=1,At.sleighVx=0,At.sleighVz=0,At.sleighSpeed=0,At.sleighTravelDist=0,At.sleighOnFire=!1,At.sleighFalling=!1,At.sleighTopX=-76,At.sleighTopZ=53,At.sleighDirX=.69,At.sleighDirZ=-.73,At.yaw=Math.atan2(At.sleighDirX,At.sleighDirZ),At.state="SLEIGH_IDLE",At.stateTimer=0,At.pos.set(0,-100,0)}else{const Jt=h-(mi+Oe+pn);At.isSleigher=!0,At.sleighSlot=Jt,At.scale=Jt===0?.75:.79,At.walkSpeed=.52+Jt*.045,At.sleighTopX=-89.4-Jt*.6,At.sleighTopZ=52.4+Jt*.7,At.sleighDirX=-.97,At.sleighDirZ=-.242,At.sleighRunDist=Jt===0?4.2:3.25,At.sleighTurnSign=Jt===0?-1:1,At.sleighBaseYaw=Math.atan2(At.sleighDirX,At.sleighDirZ),At.sleighTravelDist=0,At.sleighVx=0,At.sleighVz=0,At.sleighSpeed=0,At.sleighFalling=!1,At.state="SLEIGH_MOUNT",At.stateTimer=.55,At.pos.set(At.sleighTopX,e(At.sleighTopX,At.sleighTopZ),At.sleighTopZ),At.yaw=At.sleighBaseYaw}wo.push(At)}me.instanceColor&&(me.instanceColor.needsUpdate=!0)}const bo=[...kn,...wo],Qo=new y,ya=new y,Fs=new y,Ms=new y,yr=new y,Za=new y,ss=new y,ys=new y,ws={leftW:.5,rightW:.5,segIdx:0},ja={leftW:.5,rightW:.5,segIdx:0},Bs={segIdx:0,dist:0,t:0},wr={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function Sr(M,et,Ot,ct,Ct=ws,ne=null,zt=-1){const Pt=M.cumLens,Bt=Pt.length-1,Vt=Math.max(0,Math.min(M.totalLen,et));let $t=0,Qt=Bt;if(zt>=0&&zt<Bt&&Vt>=Pt[zt]){const pe=Math.min(Bt-1,zt+3);let Be=!1;for(let Oe=zt;Oe<=pe;Oe++)if(Vt<=Pt[Oe+1]||Oe===Bt-1){$t=Oe,Qt=Oe+1,Be=!0;break}if(!Be)for(;$t+1<Qt;){const Oe=$t+Qt>>1;Pt[Oe]<=Vt?$t=Oe:Qt=Oe}}else for(;$t+1<Qt;){const pe=$t+Qt>>1;Pt[pe]<=Vt?$t=pe:Qt=pe}const be=Math.max(Pt[Qt]-Pt[$t],1e-5),he=(Vt-Pt[$t])/be;if(Ot.lerpVectors(M.pts[$t],M.pts[Qt],he),ct.subVectors(M.pts[Qt],M.pts[$t]).normalize(),Ct.leftW=M.leftWidths[$t]*(1-he)+M.leftWidths[Qt]*he,Ct.rightW=M.rightWidths[$t]*(1-he)+M.rightWidths[Qt]*he,Ct.segIdx=$t,ne&&M.rightX){const pe=M.rightX[$t]*(1-he)+M.rightX[Qt]*he,Be=M.rightZ[$t]*(1-he)+M.rightZ[Qt]*he,Oe=Math.hypot(pe,Be)||1;ne.set(pe/Oe,0,Be/Oe)}return .5*(Ct.leftW+Ct.rightW)}function br(M,et,Ot,ct,Ct=Bs){const ne=M.pts,zt=M.cumLens,Pt=ne.length-2,Bt=Math.max(0,Math.min(Pt,ct)),Vt=Math.min(Pt,Bt+2);let $t=Bt,Qt=1/0,be=0;for(let pe=Bt;pe<=Vt;pe++){const Be=ne[pe].x,Oe=ne[pe].z,pn=ne[pe+1].x-Be,de=ne[pe+1].z-Oe,Wt=pn*pn+de*de,ke=Wt>1e-8?Math.max(0,Math.min(1,((et-Be)*pn+(Ot-Oe)*de)/Wt)):0,St=Be+pn*ke-et,h=Oe+de*ke-Ot,Rt=St*St+h*h;Rt<=Qt&&(Qt=Rt,$t=pe,be=ke)}const he=zt[$t+1]-zt[$t];return Ct.segIdx=$t,Ct.t=be,Ct.dist=zt[$t]+be*he,Ct}function xl(M,et,Ot,ct,Ct,ne=wr){const zt=Math.min(1,Math.min(Ot/3.2,(et.totalLen-Ot)/3.2)),Pt=ji(.08,.35,ct),Bt=.5*(Ct.rightW-Ct.leftW),Vt=ue.clamp(M.laneBias+M.driftAmp*Math.sin(Ot*M.driftFreq+M.driftPhase),-.82,.82),$t=(Bt+Vt*ct*.68)*Pt*zt,Qt=Math.max(0,Ct.leftW-.16)*zt*Pt,be=Math.max(0,Ct.rightW-.16)*zt*Pt;return ne.lat=ue.clamp($t,-Qt,be),ne.maxLeft=Qt,ne.maxRight=be,ne.edgeFade=zt,ne.narrowScale=Pt,ne}const k=[];for(const M of(r==null?void 0:r.huts)||[]){const et=M.yaw||0,Ot=Math.cos(et),ct=Math.sin(et),Ct=M.length_u*.5+.24,ne=M.width_u*.5+.24,zt=Math.hypot(Ct,ne);if(k.push({x:M.pos[0],z:M.pos[2],cos:Ot,sin:ct,halfL:Ct,halfW:ne,minX:M.pos[0]-zt,maxX:M.pos[0]+zt,minZ:M.pos[2]-zt,maxZ:M.pos[2]+zt}),M.roof_style==="inverted"){const Pt=M.length_u*.48+.23-.03,Bt=-M.width_u*.08,Vt=M.pos[0]+Pt*Ot+Bt*ct,$t=M.pos[2]-Pt*ct+Bt*Ot,Qt=.23+.22,be=M.width_u*.36+.22,he=Math.hypot(Qt,be);k.push({x:Vt,z:$t,cos:Ot,sin:ct,halfL:Qt,halfW:be,minX:Vt-he,maxX:Vt+he,minZ:$t-he,maxZ:$t+he})}}function Dt(M){for(let et=0;et<k.length;et++){const Ot=k[et];if(M.x<Ot.minX||M.x>Ot.maxX||M.z<Ot.minZ||M.z>Ot.maxZ)continue;const ct=M.x-Ot.x,Ct=M.z-Ot.z,ne=ct*Ot.cos-Ct*Ot.sin,zt=ct*Ot.sin+Ct*Ot.cos,Pt=Ot.halfL-Math.abs(ne),Bt=Ot.halfW-Math.abs(zt);if(Pt>0&&Bt>0){let Vt=ne,$t=zt;Pt<Bt?Vt=ne>=0?Ot.halfL:-Ot.halfL:$t=zt>=0?Ot.halfW:-Ot.halfW,M.x=Ot.x+Vt*Ot.cos+$t*Ot.sin,M.z=Ot.z-Vt*Ot.sin+$t*Ot.cos}}}function ge(M,et,Ot,ct,Ct,ne,zt){const Pt=M+Ot*Ct,Bt=et+ct*Ct;for(let Vt=0;Vt<Ee.length;Vt++){const $t=Ee[Vt];if(Pt<$t.minX||Pt>$t.maxX||Bt<$t.minZ||Bt>$t.maxZ)continue;const Qt=Pt-$t.ax,be=Bt-$t.az,he=Qt*$t.ux+be*$t.uz;if(he<2.5||he>$t.len-2.5)continue;const pe=-$t.uz,Be=$t.ux,Oe=pe*Ot+Be*ct;if(Math.abs(Oe)<=.25)continue;const pn=Qt*pe+be*Be,de=Math.abs(pn);if(de>=1.15)continue;const Wt=(1.15-de)*.95;let ke;if(de>=.15)ke=pn>=0?1:-1;else{const h=Oe>=0?zt-Ct:Ct+ne,Rt=Oe>=0?Ct+ne:zt-Ct;ke=h>=Rt?1:-1}const St=ke*(Oe>=0?1:-1)*Wt;return ue.clamp(Ct+St,-ne,zt)}return Ct}const Ft=new y,Yt=new y,xe=new y,an=new y,Ve=new y,Mn=new y,$e=new y,Pe=new y,Vi=new y,Fe=new Oi,Fn=new Gs(0,0,0,"YXZ"),zn=new y(1,1,1),Zi=new y(1,1,1),Hn=new Pn,_l=new Pn,hh=new Pn,Ff=new Pn,Jo=new y(0,1,0),mm=new y(1,0,0),gm=new y(0,0,1),qo=new Oi,wa=new Oi,Er=new Oi,Zl=new Oi,ta=new y,Gi={y:0,pitch:0,terrainRoll:0};function Sa(M,et,Ot,ct=Gi){const Ct=Math.sin(Ot),ne=Math.cos(Ot),zt=ne,Pt=-Ct,Bt=e(M,et),Vt=e(M+Ct*.16,et+ne*.16),$t=e(M-Ct*.16,et-ne*.16),Qt=e(M+zt*.048,et+Pt*.048),be=e(M-zt*.048,et-Pt*.048);return ct.pitch=Math.atan2($t-Vt,.32),ct.terrainRoll=Math.atan2(Qt-be,.096),ct.y=Math.max(Bt,.5*(Vt+$t),.5*(be+Qt))+.016,ct}for(const M of f){if(M.midCableU=-1,M.midApproachRoute=(se.get(M.id)||[]).find(Pt=>Pt.to_mid_station)||null,!(($f=M.midStation)!=null&&$f.board_pos))continue;const[et,,Ot]=M.midStation.board_pos,ct=M.upCable.samples,Ct=M.upCable.cumLens;let ne=1/0,zt=0;for(let Pt=0;Pt<ct.length;Pt++){const Bt=ct[Pt].x-et,Vt=ct[Pt].z-Ot,$t=Bt*Bt+Vt*Vt;$t<ne&&(ne=$t,zt=Pt)}M.midCableU=Ct[zt]/Math.max(M.upCable.totalLen,1e-4)}function Bf(M,et,Ot){if(et===0||!M.midApproachRoute){const ne=Math.max(.02,M.midCableU-4e-4);x(M.upCable,ne,xe,an);const zt=Math.hypot(an.x,an.z)||1,Pt=an.x/zt,Bt=an.z/zt;return Ot.set(xe.x,e(xe.x,xe.z),xe.z),Math.atan2(Pt,Bt)}const ct=M.midApproachRoute,Ct=Math.max(.5,ct.totalLen-.35-(et-1)*.32);return Sr(ct,Ct,Qo,ya),Ot.set(Qo.x,e(Qo.x,Qo.z),Qo.z),Math.atan2(ya.x,ya.z)}function uh(M,et,Ot){const ct=M.upCable.samples[0];return Ve.subVectors(M.upCable.samples[1],ct).normalize(),Mn.set(-Ve.z,0,Ve.x).normalize(),Ot.copy(ct).addScaledVector(Ve,M.boardOffsetU).addScaledVector(Mn,et),Math.atan2(Ve.x,Ve.z)}function vl(M,et,Ot,ct,Ct=null){if(!s||M.isGhost)return;if(!M.hasLastTrail){M.lastTrailPos.copy(M.pos),M.lastTrailWidth=et,M.lastTrailSlip=0,M.lastTrailAlpha=0,M.lastTrailBirth=ct,M.hasLastTrail=!0,M.hasLastTrailEdge=!1;return}const ne=M.pos.x-M.lastTrailPos.x,zt=M.pos.z-M.lastTrailPos.z,Pt=ne*ne+zt*zt;if(Pt>=.045){if(Pt>3.5*3.5){M.lastTrailPos.copy(M.pos),M.lastTrailWidth=et,M.lastTrailSlip=0,M.lastTrailAlpha=0,M.lastTrailBirth=ct,M.hasLastTrailEdge=!1;return}const Bt=Math.atan2(ne,zt),Vt=Math.min(Math.abs(bs(M.yaw-Bt)),Math.PI*.5),$t=Math.sin(Vt),Qt=Math.cos(Vt),be=Math.abs(M.roll),he=M.isSnowboarder?.38:.36,pe=Math.max(et,Math.min(M.isSnowboarder?.4:.38,et*Qt+he*$t+be*.05)),Be=Math.min(1,$t*1.35+be*.25),Oe=s.addTrailSegment(M.lastTrailPos.x,M.lastTrailPos.y,M.lastTrailPos.z,M.pos.x,M.pos.y,M.pos.z,M.lastTrailWidth,pe,M.lastTrailAlpha,Ot,M.lastTrailBirth,ct,M.isSnowboarder,M.lastTrailSlip,Be,M.hasLastTrailEdge?M.lastTrailLeft:null,M.hasLastTrailEdge?M.lastTrailRight:null,M.lastTrailLeft,M.lastTrailRight,Ct);M.lastTrailPos.copy(M.pos),M.lastTrailWidth=pe,M.lastTrailSlip=Be,M.lastTrailAlpha=Ot,M.lastTrailBirth=ct,M.hasLastTrailEdge=!!Oe}}const Of=a?a.maxDist:0,kf=Of*Of;function Vf(M,et,Ot,ct,Ct,ne,zt=0,Pt=.25){if(!a||!ct||M.isGhost)return;const Bt=M.pos.x-ct.x,Vt=M.pos.y-ct.y,$t=M.pos.z-ct.z;if(Bt*Bt+Vt*Vt+$t*$t>kf)return;const Qt=zt>0?ji(.55,1.3,Ct):ji(.92,1.78,Ct),be=zt>0?1:ji(.07,.22,Pt),he=Math.pow(Qt,1.35)*(.12+.88*be),pe=ne+Math.abs(M.roll)*.65,Be=zt>0?Math.max(.75,ji(.15,.65,pe)):Math.pow(ji(.24,.78,pe),1.45),Oe=he*(.04+1.25*Be+zt*.75);if(Oe<.1)return;M.sprayAccum+=et*(26+84*Oe),M.sprayAccum>10&&(M.sprayAccum=10);const pn=Math.floor(M.sprayAccum);if(pn<=0)return;M.sprayAccum-=pn;const de=Math.sin(M.yaw),Wt=Math.cos(M.yaw),ke=Wt,St=-de,h=Math.cos(M.skiPitch),Rt=Math.sin(M.skiPitch),xt=-h*de,p=Rt,At=-h*Wt,Jt=(M.isSnowboarder?.178:.155)*M.scale,J=Math.min(1.6,Ct/1.35);for(let Kt=0;Kt<pn;Kt++){const ie=(Kt+.5)/pn,Tt=Ct*et*ie,le=Ot-et*ie,_e=Jt+Math.random()*.018+Tt,Ce=(M.isSnowboarder?(Math.random()-.5)*.075:((Kt&1)===0?-.034:.034)+(Math.random()-.5)*.018)*M.scale,ze=M.pos.x+xt*_e+ke*Ce,jt=M.pos.z+At*_e+St*Ce,Ne=e(ze,jt)+.008,Re=(.14+Math.random()*.14+.18*Oe)*J,qe=(Math.random()-.5)*.03,Sn=xt*Re+ke*qe,bn=p*Re,gi=At*Re+St*qe,fi=.03+.024*Math.min(1.2,Oe),di=.26+.28*Math.min(1.2,Oe),Bi=Math.min(.64,.28+.34*Oe);a.emit(ze,Ne,jt,Sn,bn,gi,fi,di,Bi,le)}}function ba(M,et,Ot,ct,Ct){if(!a||!ct||M.isGhost||Ct<=.08)return;const ne=M.pos.x-ct.x,zt=M.pos.y-ct.y,Pt=M.pos.z-ct.z;if(ne*ne+zt*zt+Pt*Pt>kf)return;const Bt=Math.min(1.6,Ct/.95);M.sprayAccum+=et*(45+135*Bt),M.sprayAccum>14&&(M.sprayAccum=14);const Vt=Math.floor(M.sprayAccum);if(Vt<=0)return;M.sprayAccum-=Vt;const $t=1/Math.max(Ct,1e-4),Qt=M.fallVx*$t,be=M.fallVz*$t,he=-be,pe=Qt;for(let Be=0;Be<Vt;Be++){const Oe=(Be+.5)/Vt,pn=Ot-et*Oe,de=(Math.random()-.5)*.28*M.scale-Ct*et*Oe,Wt=(Math.random()-.5)*.28*M.scale,ke=M.pos.x+Qt*de+he*Wt,St=M.pos.z+be*de+pe*Wt,h=e(ke,St)+.025+Math.random()*.03,Rt=(.12+Math.random()*.22)*Bt,xt=(Math.random()-.5)*.28*Bt,p=-Qt*Rt+he*xt,At=.14+Math.random()*.24,Jt=-be*Rt+pe*xt,J=(.055+.055*Bt)*M.scale,Kt=.55+.55*Bt,ie=Math.min(.82,.36+.42*Bt);a.emit(ke,h,St,p,At,Jt,J,Kt,ie,pn)}}let Ea="winter",fh=!1,jl=!1;const xm=new Ut(5,2.2,.35),_m=new Ut(4.2,.85,.12),dh=4.2;let Tr=0,ph=!1;const Kl=new y,$l=[],Ql=[];let Gf=0;const vm=new Ut(2.4,.22,.04),Hf=new Ut(.85,.06,.04),Mm=new Ut(.11,.03,.03),mh=new Ut,gh=[];let Ml=null,xh=null,Wf=()=>-1,Xf=()=>{};{let ne=null,zt=null;if(c&&c.length>=3){const Wt=Math.floor(c.length/3);ne=new Int32Array(7544),ne.fill(-1),zt=new Int32Array(Wt);for(let ke=0;ke<Wt;ke++){const St=c[ke*3],h=c[ke*3+1],Rt=Math.max(0,Math.min(91,Math.floor((St- -180)/4))),p=Math.max(0,Math.min(81,Math.floor((h- -160)/4)))*92+Rt;zt[ke]=ne[p],ne[p]=ke}}const Pt=[];for(const Wt of f)for(const ke of Wt.pylons||[])ke.pos&&Pt.push({x:ke.pos[0],z:ke.pos[2],r:ke.is_station?.34:.2});const Bt=(r==null?void 0:r.huts)||[],Vt=new Set,$t=[],Qt=new We(1,1,1),be=new $n({color:7030830,roughness:.88,metalness:.04}),he=new $n({color:15660540,roughness:.9,metalness:.02}),pe=[be,be,he,be,be,be],Be=new Oi,Oe=new Gs(0,0,0,"YXZ"),pn=(Wt,ke,St,h)=>{const Rt=Wt.length_u||.8,xt=Wt.height_u||.45,p=Wt.width_u||.6,At=new sn(Qt,pe);At.scale.set(Rt,xt,p),At.castShadow=!0,At.receiveShadow=!0;const Jt=e(Wt.pos[0],Wt.pos[2]);At.position.set(Wt.pos[0],Jt+xt*.5,Wt.pos[2]),At.rotation.order="YXZ",At.rotation.y=Wt.yaw||0,At.updateMatrixWorld(),Ki.add(At),n(Wt.pos[0],Wt.pos[2],Pe);const J=.5*Math.sqrt(Rt*Rt+xt*xt+p*p),Kt=ke.sleighVx*.68-St*.42+Pe.x*.55,ie=ke.sleighVz*.68-h*.42+Pe.z*.55,Tt=.22+Math.min(1.15,ke.sleighSpeed*.14);$t.push({mesh:At,L:Rt,H:xt,W:p,radius:J,vx:Kt,vy:Tt,vz:ie,wx:-ie/Math.max(.25,J)*1.45,wy:(Math.random()-.5)*2.2,wz:Kt/Math.max(.25,J)*1.45,dustAccum:0,settled:!1})};xh=(Wt,ke,St)=>{for(let h=0;h<$t.length;h++){const Rt=$t[h];if(Rt.settled)continue;const xt=Rt.mesh;Rt.vy-=.981*Wt,xt.position.x+=Rt.vx*Wt,xt.position.y+=Rt.vy*Wt,xt.position.z+=Rt.vz*Wt,Oe.set(Rt.wx*Wt,Rt.wy*Wt,Rt.wz*Wt,"YXZ"),Be.setFromEuler(Oe),xt.quaternion.premultiply(Be).normalize(),xt.updateMatrix();const p=xt.matrix.elements,At=.5*(Math.abs(p[1])+Math.abs(p[5])+Math.abs(p[9])),Jt=e(xt.position.x,xt.position.z);if(xt.position.y<=Jt+At+.01){xt.position.y=Jt+At,Rt.vy<-.18?Rt.vy=-Rt.vy*.26:Rt.vy=0,n(xt.position.x,xt.position.z,Pe),Rt.vx+=Pe.x*.981*Wt,Rt.vz+=Pe.z*.981*Wt;const J=Math.max(0,1-Wt*.34);Rt.vx*=J,Rt.vz*=J,Rt.wx+=(-Rt.vz/Math.max(.25,Rt.radius)*1.6-Rt.wx)*Math.min(1,Wt*4.5),Rt.wz+=(Rt.vx/Math.max(.25,Rt.radius)*1.6-Rt.wz)*Math.min(1,Wt*4.5),Rt.wy*=Math.max(0,1-Wt*1.8);const Kt=Math.hypot(Rt.vx,Rt.vz);if(Kt>.22&&a&&xt.position.distanceToSquared(St)<14400)for(Rt.dustAccum+=Wt*(4+Kt*8);Rt.dustAccum>=1;)Rt.dustAccum-=1,a.emit(xt.position.x+(Math.random()-.5)*Rt.L*.7,Jt+.04,xt.position.z+(Math.random()-.5)*Rt.W*.7,(Math.random()-.5)*.35,.22+Math.random()*.35,(Math.random()-.5)*.35,.1+Math.random()*.08,.6+Math.random()*.5,.75,ke);Kt<.04&&Math.abs(Rt.vy)<.02&&Math.hypot(Pe.x,Pe.z)<.14&&(Rt.settled=!0)}(Math.abs(xt.position.x)>190||Math.abs(xt.position.z)>170)&&(Rt.settled=!0)}},Ml=(Wt,ke,St)=>{var le,_e,Ce;let h=!1,Rt="",xt=-1,p=-1,At=null,Jt=0,J=0;const Kt=Wt.pos.x,ie=Wt.pos.z;if(ne&&c){const ze=Math.max(0,Math.floor((Kt- -180-1)/4)),jt=Math.min(91,Math.floor((Kt- -180+1)/4)),Ne=Math.max(0,Math.floor((ie- -160-1)/4)),Re=Math.min(81,Math.floor((ie- -160+1)/4));for(let qe=Ne;qe<=Re;qe++){for(let Sn=ze;Sn<=jt;Sn++){let bn=ne[qe*92+Sn];for(;bn!==-1;){const gi=c[bn*3],fi=c[bn*3+1],di=Math.max(.14,c[bn*3+2]*.28)+.11,Bi=Kt-gi,Qi=ie-fi,ho=Bi*Bi+Qi*Qi;if(ho<di*di&&ho>1e-6){const Xs=Math.sqrt(ho);Jt=Bi/Xs,J=Qi/Xs,Wt.pos.x=gi+Jt*di,Wt.pos.z=fi+J*di,h=!0,Rt="tree",xt=bn;break}bn=zt[bn]}if(h)break}if(h)break}}if(!h)for(let ze=0;ze<Pt.length;ze++){const jt=Pt[ze],Ne=Kt-jt.x,Re=ie-jt.z,qe=jt.r+.11,Sn=Ne*Ne+Re*Re;if(Sn<qe*qe&&Sn>1e-6){const bn=Math.sqrt(Sn);Jt=Ne/bn,J=Re/bn,Wt.pos.x=jt.x+Jt*qe,Wt.pos.z=jt.z+J*qe,h=!0,Rt="pole",At=jt;break}}if(!h)for(let ze=0;ze<Bt.length;ze++){if(Vt.has(ze))continue;const jt=Bt[ze],Ne=Kt-jt.pos[0],Re=ie-jt.pos[2];if(Ne*Ne+Re*Re>4)continue;const qe=Math.cos(jt.yaw||0),Sn=Math.sin(jt.yaw||0),bn=Ne*qe-Re*Sn,gi=Ne*Sn+Re*qe,fi=(jt.length_u||.8)*.5+.14,di=(jt.width_u||.6)*.5+.14;if(Math.abs(bn)<fi&&Math.abs(gi)<di){const Bi=fi-Math.abs(bn),Qi=di-Math.abs(gi),ho=Bi<Qi?bn>=0?1:-1:0,Xs=Bi<Qi?0:gi>=0?1:-1;Jt=ho*qe+Xs*Sn,J=-ho*Sn+Xs*qe;const Yo=Math.min(Bi,Qi)+.02;Wt.pos.x+=Jt*Yo,Wt.pos.z+=J*Yo,h=!0,Rt="house",p=ze;break}}if(!h&&Wt.sleighSpeed>=5)for(let ze=0;ze<bo.length;ze++){const jt=bo[ze];if(!jt||jt===Wt||jt.state==="ANNIHILATED"||jt.state==="SLEIGH_ANNIHILATED"||jt.state==="SLEIGH_VANISHED"||jt.state==="SLEIGH_IDLE")continue;const Ne=Kt-jt.pos.x,Re=ie-jt.pos.z,qe=Ne*Ne+Re*Re;if(qe<.3*.3&&Math.abs(jt.pos.y-Wt.pos.y)<.45){const Sn=Math.sqrt(Math.max(1e-6,qe));if(Jt=Ne/Sn,J=Re/Sn,h=!0,Rt="person",jt.carrier&&jt.carrier.riders&&(jt.carrier.riders=jt.carrier.riders.filter(bn=>bn!==jt),jt.carrier=null),jt.isPedestrian)jt.state="SLEIGH_ANNIHILATED",jt.sleighOnFire=!1,me.setColorAt(jt.slot,jt.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0);else{const bn=Un[jt.liftId];if(bn){const gi=bn.indexOf(jt);gi!==-1&&bn.splice(gi,1)}jt.state="ANNIHILATED"}break}}if(!h)return!1;if(Wt.pos.y=e(Wt.pos.x,Wt.pos.z),Rt==="tree"&&xt>=0?(le=u==null?void 0:u.onHitTree)==null||le.call(u,xt):Rt==="pole"&&At?(_e=u==null?void 0:u.onHitPole)==null||_e.call(u,At.x,At.z):Rt==="house"&&p>=0&&Wt.sleighSpeed>=5&&(Vt.add(p),(Ce=u==null?void 0:u.onHitHut)==null||Ce.call(u,p),pn(Bt[p],Wt,Jt,J)),Wt.sleighSpeed>=5){if(Tr=dh,Kl.copy(Wt.pos),$l.length=0,Ql.length=0,He){n(Wt.pos.x,Wt.pos.z,Pe),qo.setFromUnitVectors(Jo,Pe),wa.setFromAxisAngle(Jo,Math.random()*Math.PI*2),Fe.copy(qo).multiply(wa),$e.set(Wt.pos.x,Wt.pos.y+.03,Wt.pos.z);const jt=1.9+Math.random()*.7;zn.set(jt,1,jt),Hn.compose($e,Fe,zn),He.setMatrixAt(Gf%In,Hn),He.instanceMatrix.needsUpdate=!0,Gf++,zn.set(1,1,1)}_n&&nn&&(n(Wt.pos.x,Wt.pos.z,Pe),qo.setFromUnitVectors(Jo,Pe),_n.position.set(Wt.pos.x,Wt.pos.y+.08,Wt.pos.z),_n.quaternion.copy(qo),_n.scale.set(.3,.3,.3),_n.visible=!0,nn.position.set(Wt.pos.x,Wt.pos.y+.25,Wt.pos.z),nn.scale.setScalar(.5),nn.visible=!0);const ze=xn;for(let jt=0;jt<ze;jt++){const Ne=jt/ze*Math.PI*2+(Math.random()-.5)*.55,Re=jt%3===0,qe=Re?.8+Math.random()*2.4:2.2+Math.random()*4.8,Sn=Re?4.5+Math.random()*4.2:2+Math.random()*3.8;$l.push({x:Wt.pos.x,y:Wt.pos.y+.14,z:Wt.pos.z,vx:Math.cos(Ne)*qe+Wt.sleighVx*.18,vy:Sn,vz:Math.sin(Ne)*qe+Wt.sleighVz*.18,rx:Math.random()*6,ry:Math.random()*6,scale:1.3+Math.random()*2.1}),rn&&rn.setColorAt(jt,jt%4===0?new Ut(7.2,.45,.06):jt%2===0?new Ut(5.8,.12,.04):new Ut(4.5,.85,.08))}rn&&rn.instanceColor&&(rn.instanceColor.needsUpdate=!0,ph=!0);for(let jt=0;jt<ii;jt++){const Ne=jt<10,Re=Math.random()*Math.PI*2,qe=Ne?.15+Math.random()*.45:.75+Math.random()*1.95;Ql.push({x:Wt.pos.x+Math.cos(Re)*qe*.25,y:Wt.pos.y+(Ne?.15:.45),z:Wt.pos.z+Math.sin(Re)*qe*.25,vx:Math.cos(Re)*qe*(Ne?.4:1.05),vy:Ne?1.5+Math.random()*1.9:2.1+Math.random()*1.8,vz:Math.sin(Re)*qe*(Ne?.4:1.05),baseScale:Ne?1.1+Math.random()*.9:1.7+Math.random()*1.7,seed:Math.random()*6.28,heatBias:Ne?.65:Math.random()*.55})}if(ba(Wt,.42,ke,St,8.5),a&&Wt.pos.distanceToSquared(St)<22500)for(let jt=0;jt<20;jt++){const Ne=jt/20*Math.PI*2+(Math.random()-.5)*.2,Re=1.2+Math.random()*1.8;a.emit(Wt.pos.x+Math.cos(Ne)*.25,Wt.pos.y+.12,Wt.pos.z+Math.sin(Ne)*.25,Math.cos(Ne)*Re,.35+Math.random()*.95,Math.sin(Ne)*Re,.24+Math.random()*.16,1.4+Math.random()*.8,.9,ke)}return Wt.sleighOnFire=!1,Wt.sleighVx=0,Wt.sleighVz=0,Wt.sleighSpeed=0,Wt.state="SLEIGH_ANNIHILATED",me.setColorAt(Wt.slot,Wt.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0),!0}const Tt=Wt.sleighVx*Jt+Wt.sleighVz*J;return Tt<0&&(Wt.sleighVx-=1.45*Tt*Jt,Wt.sleighVz-=1.45*Tt*J),Wt.sleighVx*=.62,Wt.sleighVz*=.62,Wt.sleighSpeed=Math.hypot(Wt.sleighVx,Wt.sleighVz),ba(Wt,.08,ke,St,Math.max(.8,Wt.sleighSpeed*2)),Wt.sleighSpeed>=.45&&Wt.state!=="SLEIGH_STOP"&&(Wt.state="SLEIGH_STOP",Wt.sleighFalling=!0,Wt.stateTimer=2.15,Wt.fallLieAngle=0,Wt.roll=0),!0};let de=0;Wf=(Wt,ke)=>{const St=wo.filter(Jt=>Jt.isSummonedExpSleigher);if(St.length===0)return-1;let h=St.find(Jt=>Jt.state==="SLEIGH_IDLE")||St.find(Jt=>Jt.state==="SLEIGH_VANISHED"||Jt.state==="SLEIGH_ANNIHILATED");h||(h=St[de%St.length],de++);const Rt=e(Wt,ke);n(Wt,ke,Pe);const xt=Math.hypot(Pe.x,Pe.z),p=xt>.04?Pe.x/xt:.69,At=xt>.04?Pe.z/xt:-.73;return h.sleighTopX=Wt,h.sleighTopZ=ke,h.pos.set(Wt,Rt,ke),h.sleighDirX=p,h.sleighDirZ=At,h.yaw=Math.atan2(p,At),h.sleighVx=0,h.sleighVz=0,h.sleighSpeed=0,h.sleighTravelDist=0,h.sleighOnFire=!1,h.sleighFalling=!1,h.roll=0,h.fallLieAngle=0,h.state="SLEIGH_MOUNT",h.stateTimer=.5,me.setColorAt(h.slot,h.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0),h.id},Xf=Wt=>{const ke=bo[Wt];!ke||!ke.isTempSleigher||ke.state==="SLEIGH_IDLE"||ke.state==="SLEIGH_VANISHED"||ke.state==="SLEIGH_ANNIHILATED"||(gh.push(ke),ke.sleighOnFire=!1,ke.sleighVx=0,ke.sleighVz=0,ke.sleighSpeed=0,ke.state="SLEIGH_VANISHED",me.setColorAt(ke.slot,ke.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0))}}let yl=0;new y(.8,1,.8);const Ta=new y,Aa=new Oi,Ar=new Gs;function ym(M){yl=ue.clamp(((M||0)-1.25)/1.25,0,1),Ds.value=yl;const et=Ea!=="summer"&&yl>.05;Jn.visible=et,Di.visible=et}function wm(M=null,et=-1){if(!re)return;let Ot=!1;for(let ct=0;ct<Je.length;ct++){const Ct=Je[ct],ne=(Ct.baseU+re.phase)%1;ne<Ct.prevU&&(Ct.side=Ct.side==="up"?"down":"up"),Ct.prevU=ne;const zt=Ct.side==="up"?re.upCable:re.downCable;if(x(zt,ne,Ft,Yt),Ct.pos.set(Ft.x,Ft.y-.688,Ft.z),!(Ct.id===et||!M||M.isInForestView(Ft,2.5))){Ct.wasVisible&&(yn.setMatrixAt(Ct.slot,Cn),Ct.wasVisible=!1,Ot=!0),M&&M.stats.skiersCulled++;continue}Ct.wasVisible=!0,M&&M.stats.skiersVisible++,Ct.yaw=Math.atan2(Yt.x,Yt.z),Fn.set(0,Ct.yaw,0,"YXZ"),Fe.setFromEuler(Fn),Hn.compose(Ct.pos,Fe,zn),yn.setMatrixAt(Ct.slot,Hn),Ot=!0}Ot&&(yn.instanceMatrix.needsUpdate=!0)}function Sm(M){Ea=M==="summer"?"summer":"winter";const et=Ea==="summer";if(fn.visible=!et,ri.visible=!et,Mi.visible=!et,F.visible=!et,ft.visible=!et,Lt.visible=!et,kt.visible=!et,ut.visible=!et,Me.visible=!et,we.visible=!et,me.visible=!et,en.visible=!et,rn&&(rn.visible=!et),je&&(je.visible=!et),Ke&&(Ke.visible=!et),Jn.visible=!et&&yl>.05,Di.visible=!et&&yl>.05,yn.visible=et,et&&re)for(let Ot=0;Ot<Je.length;Ot++)Je[Ot].wasVisible=!1,Je[Ot].prevU=(Je[Ot].baseU+re.phase)%1;else{for(let Ot=0;Ot<kn.length;Ot++)kn[Ot].wasVisible=!1;for(let Ot=0;Ot<wo.length;Ot++)wo[Ot].wasVisible=!1}}function bm(M,et=0,Ot=null,ct=null,Ct=-1){var Wt,ke;if(Ea==="summer"){wm(ct,Ct);return}let ne=!1,zt=!1,Pt=!1,Bt=!1,Vt=!1,$t=!1,Qt=!1,be=!1,he=!1,pe=!1;const Be=(St,h)=>{if(St.isGhost){St.isSnowboarder?(kt.setMatrixAt(St.gearSlot,h),Qt=!0):(Lt.setMatrixAt(St.gearSlot,h),$t=!0);return}St.isSnowboarder?(ri.setMatrixAt(St.gearSlot,h),zt=!0):(fn.setMatrixAt(St.gearSlot,h),ne=!0)},Oe=(St,h,Rt,xt=0)=>{if(St.isGhost){St.role==="snb"?(we.setMatrixAt(St.modelSlot,h),pe=!0):St.role==="aero"?(Me.setMatrixAt(St.modelSlot,h),he=!0):(ut.setMatrixAt(St.modelSlot,h),be=!0);return}St.role==="snb"?(ft.setMatrixAt(St.modelSlot,h),Uo[St.modelSlot]=Rt,_o[St.modelSlot]=xt,Vt=!0):St.role==="aero"?(F.setMatrixAt(St.modelSlot,h),Ks[St.modelSlot]=Rt,Fo[St.modelSlot]=xt,Bt=!0):(Mi.setMatrixAt(St.modelSlot,h),js[St.modelSlot]=Rt,No[St.modelSlot]=xt,Pt=!0)},pn=St=>{Be(St,Cn),Oe(St,Cn,0,0)};for(const St of f)for(const h of St.carriers)h.isOccupied=!1,h.isGuiding=!1;function de(St,h,{fromStop:Rt=!1}={}){St.carrier=null,St.state="SKIING",St.route=ui(St.isGhost?4:h.id,St.isSnowboarder,St.isGhost),St.centerDecided=!1,St.dist=0,St.segIdx=0,St.slalomPhase=Math.random()*Math.PI*2,St.carvePhase=Math.random()*Math.PI*2,St.carveEffort=0,St.pauseCooldown=10+Math.random()*20,St.squatAmt=0,St.standUpTimer=0,St.fallLieAngle=0,St.hasLastTrail=!1,St.hasLastGrade=!1,Mo(St),St.moveYaw=St.yaw,St.posInitialized=!0,St.resumeBlend=.9,Rt?(St.curSpeed=St.desiredSpeed*.24,St.accelStart=.18,St.accelDuration=1.6,St.accelTimer=1.6):(St.curSpeed=St.desiredSpeed*.55,St.accelStart=.45,St.accelDuration=1.4,St.accelTimer=1)}for(const St of f){if(!St.active)continue;const h=Un[St.id],Rt=Ae[St.id],xt=St.midCableU;if(!(h.length===0&&Rt.length===0))for(const p of St.carriers){if(p.isBroken||p.side!=="up"||p.riders.length>0||p.guideRider)continue;const At=g(St,p,Ft,Yt),Jt=Math.min(.08,(St.isChair?.85:St.isBabyLift?.35:.28)/Math.max(1,St.upCable.totalLen));if(h.length>0&&(St.isChair?At<.045:At>=St.boardU&&At<=St.boardU+Jt)){if(St.isChair){const J=h.shift();J.state="RIDING",J.liftId=St.id,J.carrier=p,J.slotOffset=0,J.posInitialized=!1,J.hasLastTrail=!1,J.queueSnap=!1,p.riders.push(J)}else if(St.isBabyLift){const J=h[0];uh(St,X,$e);const Kt=Math.hypot(J.pos.x-$e.x,J.pos.z-$e.z);if(J.queueSnap||Kt<.12){const ie=h.shift();ie.state="RIDING",ie.liftId=St.id,ie.carrier=p,ie.slotOffset=X,ie.posInitialized=!1,ie.hasLastTrail=!1,ie.queueSnap=!1,p.riders.push(ie)}}else if(ki(St,h),St.tbarBatch.riders.length>0){const J=St.tbarBatch.riders[0];uh(St,St.tbarBatch.slots[0],$e);const Kt=Math.hypot(J.pos.x-$e.x,J.pos.z-$e.z);if(J.queueSnap||Kt<.12){let Tt=1;if(St.tbarBatch.riders.length===2&&h.length>=2){const le=St.tbarBatch.riders[1];uh(St,St.tbarBatch.slots[1],$e);const _e=Math.hypot(le.pos.x-$e.x,le.pos.z-$e.z),Ce=le.queueSnap||_e<.16;if(!Ce&&At<St.boardU+Jt*.78)continue;Ce&&(Tt=2)}for(let le=0;le<Tt&&h.length>0;le++){const _e=h.shift();_e.state="RIDING",_e.liftId=St.id,_e.carrier=p,_e.slotOffset=St.tbarBatch.slots[le],_e.posInitialized=!1,_e.hasLastTrail=!1,_e.queueSnap=!1,p.riders.push(_e)}p.curLagU=0,p.anim=null,St.tbarBatch.riders.length=0,St.tbarBatch.slots.length=0,St.tbarBatch.soloLocked=!1,ki(St,h)}}}else if(Rt.length>0&&xt>0&&At>=xt-6e-4&&At<=xt+.0011){const J=Rt[0];Bf(St,0,$e);const Kt=Math.hypot(J.pos.x-$e.x,J.pos.z-$e.z);if(J.queueSnap||Kt<.25){const ie=Rt.shift();ie.state="RIDING",ie.liftId=St.id,ie.carrier=p,ie.slotOffset=0,ie.posInitialized=!1,ie.hasLastTrail=!1,ie.queueSnap=!1,p.riders.push(ie)}}if(h.length===0&&Rt.length===0)break}}for(const St of f){if(!St.active||St.isChair||!St.isClosedLoop)continue;const h=St.upCable.totalLen,Rt=h-St.disembarkOffsetU;for(const xt of St.carriers){if(xt.riders.length===0)continue;if(g(St,xt,Ft,Yt),St.isBabyLift){if(xt.riderS=xt.loopS,xt.side!=="up"||xt.loopS>=Rt){const Kt=Math.hypot(Yt.x,Yt.z)||1,ie=Yt.x/Kt,Tt=Yt.z/Kt,le=-Tt,_e=ie,Ce=Math.atan2(ie,Tt);for(let ze=0;ze<xt.riders.length;ze++){const jt=xt.riders[ze];if(!jt.wasVisible||!jt.posInitialized){const Ne=Ft.x+le*X+ie*.035,Re=Ft.z+_e*X+Tt*.035;jt.pos.set(Ne,e(Ne,Re)+.01,Re),jt.yaw=Ce,jt.bodyYaw=Ce}de(jt,St),jt.curSpeed=jt.desiredSpeed*.65}xt.riders.length=0}continue}const p=xt.side==="up"||xt.side==="top_turn"?xt.loopS:h+St.topArcLen,At=ji(St.boardU,St.boardU+.032,p/Math.max(1e-4,h));let Jt=Y;for(let Kt=0;Kt<2;Kt++){_(St.upCable,Math.max(0,p-Jt),xe,an);const ie=Math.hypot(an.x,an.z)||1,Tt=xe.x-an.x/ie*.055,le=xe.z-an.z/ie*.055,_e=e(Tt,le)+.19,Ce=Ft.y-_e,ze=Math.hypot(Ft.x-Tt,Ft.z-le);if(Ce>ze*Q){const jt=Math.max(.25,ie-Math.max(0,an.y)/Q);Jt=Math.min(Z,Jt+(Ce/Q-ze)/jt)}}Jt*=At,xt.curLagU+=(Jt-xt.curLagU)*Math.min(1,M*5);const J=Math.max(0,Math.min(h,p-xt.curLagU));if(xt.riderS=J,J>=Rt||xt.side==="down"||xt.side==="bot_turn"){_(St.upCable,Math.min(J,Rt),xe,an);const Kt=Math.hypot(an.x,an.z)||1,ie=an.x/Kt,Tt=an.z/Kt,le=-Tt,_e=ie,Ce=Math.atan2(ie,Tt);for(let Re=0;Re<xt.riders.length;Re++){const qe=xt.riders[Re];if(!qe.wasVisible||!qe.posInitialized){const Sn=xe.x+le*qe.slotOffset,bn=xe.z+_e*qe.slotOffset;qe.pos.set(Sn,e(Sn,bn)+.016,bn),qe.yaw=Ce,qe.bodyYaw=Ce}}const ze=xe.x-ie*.055,jt=xe.z-Tt*.055,Ne=e(ze,jt);if($e.set(ze,Ne+.19,jt),St.rampStartOffsetU>0){for(let Re=0;Re<xt.riders.length;Re++)de(xt.riders[Re],St);xt.riders.length=0,v(St,xt,$e,Ce)}else{let Re=xt.riders[0];if(xt.riders.length>1){const fi=xt.riders[0],di=xt.riders[1];Re=St.isReversed?di.slotOffset>fi.slotOffset?di:fi:di.slotOffset<fi.slotOffset?di:fi}for(let fi=0;fi<xt.riders.length;fi++){const di=xt.riders[fi];di!==Re&&de(di,St)}Re.state="EXIT_GUIDE",Re.carrier=xt,Re.exitTimer=0,Re.exitSeenReturn=xt.side==="down",Re.hasLastTrail=!1;const Sn=-(St.isReversed?-1:1)*(St.crossHalf+.04),bn=xe.x+le*Sn,gi=xe.z+_e*Sn;Re.exitHoldPos.set(bn,e(bn,gi)+.016,gi),xt.guideRider=Re,xt.riders.length=0}}}}xs.update(M);for(let St=0;St<kn.length;St++){const h=kn[St];if(h.state==="ANNIHILATED"){h.wasVisible&&(pn(h),h.wasVisible=!1);continue}const Rt=h.id===Ct;let xt=!0,p=0,At=h.yaw,Jt=0;if(h.state==="QUEUE"){const J=f[h.liftId],Kt=Un[h.liftId];J.isBabyLift||ki(J,Kt);const ie=Math.max(0,Kt.indexOf(h)),Tt=J.upCable.samples[0];Ve.subVectors(J.upCable.samples[1],Tt).normalize(),Mn.set(-Ve.z,0,Ve.x).normalize();let le=Math.atan2(Ve.x,Ve.z);const _e=J.isChair||J.isBabyLift?-1:J.tbarBatch.riders.indexOf(h);if(J.isChair)$e.copy(Tt).addScaledVector(Ve,-.35-ie*.22).addScaledVector(Mn,ie%2===0?-.07:.07);else if(J.isBabyLift)if(ie===0)$e.copy(Tt).addScaledVector(Ve,J.boardOffsetU).addScaledVector(Mn,X);else{const Ne=J.boardOffsetU-.08-(ie-1)*.16,Re=.38+(ie-1)*.22;$e.copy(Tt).addScaledVector(Ve,Ne).addScaledVector(Mn,Re),le=Math.atan2(Ve.x*.75-Mn.x*.66,Ve.z*.75-Mn.z*.66)}else if(_e>=0)$e.copy(Tt).addScaledVector(Ve,J.boardOffsetU).addScaledVector(Mn,J.tbarBatch.slots[_e]);else{const Ne=Math.max(0,ie-J.tbarBatch.riders.length);if(J.id===3){const Re=Math.floor(Ne/2),qe=Ne%2,Sn=J.boardOffsetU+.33+Re*.3,bn=.44+Re*.055+(qe===0?-.1:.1);$e.copy(Tt).addScaledVector(Ve,Sn).addScaledVector(Mn,bn),le=Re===0?Math.atan2(-Ve.x*.62-Mn.x*.78,-Ve.z*.62-Mn.z*.78):Math.atan2(-Ve.x*.96-Mn.x*.28,-Ve.z*.96-Mn.z*.28)}else if(J.id===2){const Re=Math.floor(Ne/2),qe=Ne%2,Sn=-(.78+Re*.34),bn=J.boardOffsetU+.08+Re*.09+(qe===0?.13:-.13);$e.copy(Tt).addScaledVector(Ve,bn).addScaledVector(Mn,Sn),le=Re===0?Math.atan2(Ve.x*.55+Mn.x*.84,Ve.z*.55+Mn.z*.84):Math.atan2(Ve.x*.22+Mn.x*.97,Ve.z*.22+Mn.z*.97)}else if(J.id===8){const Re=Math.floor(Ne/2),qe=Ne%2,Sn=-(.52+Re*.22),bn=J.boardOffsetU+(qe===0?.09:-.09)-Re*.18;$e.copy(Tt).addScaledVector(Ve,bn).addScaledVector(Mn,Sn),le=Math.atan2(Ve.x*.84+Mn.x*.54,Ve.z*.84+Mn.z*.54)}else{const Re=J.id===5,qe=Re?-1:1,Sn=Re?.68:.52,bn=Math.floor(Ne/2),gi=Ne%2,fi=qe*(Sn+bn*.24),di=J.boardOffsetU+(gi===0?.09:-.09)-bn*.025;$e.copy(Tt).addScaledVector(Ve,di).addScaledVector(Mn,fi),le=Math.atan2(Ve.x*.88-qe*Mn.x*.48,Ve.z*.88-qe*Mn.z*.48)}}const Ce=$e.x-h.pos.x,ze=$e.z-h.pos.z,jt=Math.hypot(Ce,ze);if(h.queueSnap)h.pos.copy($e),h.yaw=le,h.queueSnap=!1;else if(J.isChair)if(jt<.012)h.pos.copy($e),h.yaw=le;else{const Ne=Math.min(1,M*6);h.pos.lerp($e,Ne),h.yaw=rs(h.yaw,le,Ne)}else if(jt>.035){const Re=J.isBabyLift?.65:_e>=0?1.45:1.15,qe=Math.min(jt,M*Re);h.pos.x+=Ce/jt*qe,h.pos.z+=ze/jt*qe,Dt(h.pos);const Sn=Math.atan2(Ce,ze);h.yaw=rs(h.yaw,Sn,Math.min(1,M*14))}else h.pos.x=$e.x,h.pos.z=$e.z,h.yaw=rs(h.yaw,le,Math.min(1,M*16));if(h.bodyYaw=h.yaw,h.roll=0,h.hasLastTrail=!1,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2),xt){Sa(h.pos.x,h.pos.z,h.yaw),h.pos.y=Gi.y-(1-h.scale)*.01,h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll;const Ne=J.midStation;if(Ne!=null&&Ne.platform_pos){const[Re,,qe]=Ne.platform_pos,Sn=Ne.platform_width_u||1,bn=Ne.platform_depth_u||.72,gi=Ne.platform_yaw??.29,fi=h.pos.x-Re,di=h.pos.z-qe,Bi=Math.cos(gi),Qi=Math.sin(gi),ho=fi*Bi-di*Qi,Xs=fi*Qi+di*Bi;if(Math.abs(ho)<=Sn*.5+.04&&Math.abs(Xs)<=bn*.5+.04){const Yo=e(Re,qe)+.14;Yo+.012>h.pos.y&&(h.pos.y=Yo+.012,h.skiPitch=0,h.terrainRoll=0)}}}}else if(h.state==="QUEUE_MID"){const J=f[h.liftId],Kt=Math.max(0,Ae[h.liftId].indexOf(h)),ie=Bf(J,Kt,$e);if(h.queueSnap||h.pos.distanceToSquared($e)<1e-4)h.pos.copy($e),h.yaw=ie,h.queueSnap=!1;else{const Tt=Math.min(1,M*4.5);h.pos.lerp($e,Tt),h.yaw=rs(h.yaw,ie,Tt)}if(h.bodyYaw=h.yaw,h.roll=0,h.hasLastTrail=!1,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2),xt){Sa(h.pos.x,h.pos.z,h.yaw),h.pos.y=Gi.y,h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll;const Tt=J.midStation;if(Tt!=null&&Tt.platform_pos){const[le,,_e]=Tt.platform_pos,Ce=Tt.platform_width_u||1,ze=Tt.platform_depth_u||.72,jt=Tt.platform_yaw??.29,Ne=h.pos.x-le,Re=h.pos.z-_e,qe=Math.cos(jt),Sn=Math.sin(jt),bn=Ne*qe-Re*Sn,gi=Ne*Sn+Re*qe;if(Math.abs(bn)<=Ce*.5+.04&&Math.abs(gi)<=ze*.5+.04){const fi=e(le,_e)+.14;fi+.012>h.pos.y&&(h.pos.y=fi+.012,h.skiPitch=0,h.terrainRoll=0)}}}}else if(h.state==="RIDING"){const J=f[h.liftId],Kt=h.carrier;if(!Kt){de(h,J);continue}if(J.isChair)if(g(J,Kt,Ft,Yt)>J.disembarkU)Kt.riders=Kt.riders.filter(Tt=>Tt!==h),h.carrier=null,h.state="SKIING",h.route=ui(h.isGhost?4:J.id,h.isSnowboarder,h.isGhost),h.centerDecided=!1,h.dist=0,h.segIdx=0,h.slalomPhase=Math.random()*Math.PI*2,h.carvePhase=Math.random()*Math.PI*2,h.carveEffort=0,h.curSpeed=h.desiredSpeed*.25,h.pauseCooldown=10+Math.random()*20,h.squatAmt=0,h.standUpTimer=0,h.fallLieAngle=0,h.hasLastTrail=!1,h.hasLastGrade=!1,Mo(h),h.pos.set(Ft.x,e(Ft.x,Ft.z),Ft.z),h.moveYaw=Math.atan2(Yt.x,Yt.z),h.yaw=h.moveYaw,h.bodyYaw=h.moveYaw,h.posInitialized=!0,h.accelStart=.25,h.accelDuration=1.8,h.accelTimer=1.8,h.resumeBlend=.85,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2);else if(xt=Rt||!ct||ct.isInForestView(Ft,2.5),!xt)h.pos.copy(Ft),h.hasLastTrail=!1;else{Jt=1;const Tt=Math.atan2(Yt.x,Yt.z),le=Math.sin(Tt),_e=Math.cos(Tt);h.yaw=Tt,h.bodyYaw=Tt,At=h.isSnowboarder?Tt+Math.PI*.47:Tt,h.skiPitch=h.isSnowboarder?.05:.18,h.terrainRoll=h.isSnowboarder?.22:0,h.roll=0,h.pos.set(Ft.x+le*.072,Ft.y-.635,Ft.z+_e*.072),Vi.set(Ft.x,Ft.y-.688,Ft.z),h.hasLastTrail=!1}else if(J.isBabyLift)if(g(J,Kt,Ft,Yt),xt=Rt||!ct||ct.isInVisualView(Ft,1.8),!xt)h.pos.copy(Ft),h.hasLastTrail=!1;else{const ie=Math.hypot(Yt.x,Yt.z)||1,Tt=Yt.x/ie,le=Yt.z/ie,_e=-le,Ce=Tt,ze=Ft.x+_e*X+Tt*.035,jt=Ft.z+Ce*X+le*.035;h.yaw=Math.atan2(Tt,le),h.bodyYaw=h.yaw,Sa(ze,jt,h.yaw),h.pos.set(ze,Gi.y-(1-h.scale)*.01,jt),h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll,h.roll=0,Kt.isOccupied||(Kt.barPos.set(ze-Tt*.035,h.pos.y+.16*h.scale,jt-le*.035),Kt.barYaw=h.yaw,Kt.isOccupied=!0)}else if(_(J.upCable,Kt.riderS,xe,an),xt=Rt||!ct||ct.isInVisualView(xe,1.8),!xt)h.pos.copy(xe),h.hasLastTrail=!1;else{const ie=Math.hypot(an.x,an.z)||1,Tt=an.x/ie,le=an.z/ie,_e=-le,Ce=Tt,ze=xe.x+_e*h.slotOffset,jt=xe.z+Ce*h.slotOffset;if(h.yaw=Math.atan2(Tt,le),h.bodyYaw=h.yaw,Sa(ze,jt,h.yaw),h.pos.set(ze,Gi.y,jt),h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll,h.roll=0,!Kt.isOccupied){const Ne=xe.x-Tt*.055,Re=xe.z-le*.055,qe=e(Ne,Re);Kt.barPos.set(Ne,qe+.19,Re),Kt.barYaw=h.yaw,Kt.isOccupied=!0}}}else if(h.state==="EXIT_GUIDE"){const J=f[h.liftId],Kt=h.carrier;if(!J||!J.active||!Kt||Kt.guideRider!==h){de(h,J||f[1],{fromStop:!0});continue}h.exitTimer+=M,g(J,Kt,Ft,Yt);const ie=Math.min(1,M*3.8);h.pos.x+=(h.exitHoldPos.x-h.pos.x)*ie,h.pos.z+=(h.exitHoldPos.z-h.pos.z)*ie,Kt.side==="down"&&(h.exitSeenReturn=!0);const Tt=Kt.side==="down"?Kt.segU*J.downCable.totalLen:0,le=Math.atan2(Ft.x-h.pos.x,Ft.z-h.pos.z);h.yaw=rs(h.yaw,le,Math.min(1,M*4.5)),h.bodyYaw=rs(h.bodyYaw,le,Math.min(1,M*7)),h.hasLastTrail=!1,xt=Rt||!ct||ct.isInVisualView(Ft,2.2),xt?(Sa(h.pos.x,h.pos.z,h.yaw),h.pos.y=Gi.y,h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll,h.roll=0):h.pos.y=e(h.pos.x,h.pos.z)+.016;const _e=Kt.side==="down"?Math.min(1,Tt/Math.max(.2,J.disembarkOffsetU)):0,Ce=h.pos.x+Math.sin(h.bodyYaw)*.085,ze=h.pos.z+Math.cos(h.bodyYaw)*.085,jt=h.pos.y+.23+_e*.06,Ne=Ft.x-Ce,Re=Ft.y-jt,qe=Ft.z-ze,Sn=Math.max(.15,Math.hypot(Ne,Re,qe)),bn=Ne/Sn,gi=Re/Sn,fi=qe/Sn,di=Ce-bn*.14,Bi=ze-fi*.14,Qi=Math.max(jt-gi*.14,e(di,Bi)+.05);if(Kt.barPos.set(di,Qi,Bi),Kt.barYaw=Math.atan2(Ne,qe),Kt.isOccupied=!0,Kt.isGuiding=!0,Kt.side==="down"&&Tt>=J.disembarkOffsetU-.18||h.exitSeenReturn&&Kt.side!=="down"||Kt.side==="bot_turn"||h.exitTimer>6){d(Kt,Kt.barPos,Kt.barYaw),Kt.guideRider=null,Kt.isOccupied=!1,Kt.isGuiding=!1,de(h,J,{fromStop:!0});continue}}else if(h.state==="BRAKING"){const J=h.route,Kt=.7;h.stateTimer-=M;const ie=Math.max(0,Math.min(1,1-h.stateTimer/Kt)),Tt=ji(0,1,ie),le=Math.max(.55,h.curSpeed)*.48*(1-Tt);h.pos.x+=Math.sin(h.moveYaw)*le*M,h.pos.z+=Math.cos(h.moveYaw)*le*M,br(J,h.pos.x,h.pos.z,h.segIdx,Bs),h.segIdx=Bs.segIdx,h.dist=Math.min(J.totalLen-.5,Math.max(h.dist,Bs.dist));const _e=h.pos.x,Ce=h.pos.z;xt=Rt||!ct||ct.isInVisualView(h.pos,1.2);const ze=xt||!ct||ct.isInTrailView(h.pos,1.5);if(xt||ze){h.yaw=rs(h.brakeStartYaw,h.brakeTargetYaw,Tt),h.bodyYaw=h.yaw;const jt=Math.sign(bs(h.brakeTargetYaw-h.brakeStartYaw))||1;if(h.roll=-jt*.34*Math.sin(ie*Math.PI),xt){Sa(_e,Ce,h.yaw),h.pos.y=Gi.y,h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll,vl(h,h.isSnowboarder?.18:.14,.78,et,h.moveYaw),n(_e,Ce,Pe);const Ne=Math.hypot(Pe.x,Pe.z);let Re=.85;if(Ne>.04){const qe=Pe.x/Ne,Sn=Pe.z/Ne;Re=Math.abs(Math.sin(h.yaw)*Sn-Math.cos(h.yaw)*qe)}Vf(h,M,et,Ot,Math.max(.55,h.curSpeed)*Math.max(.25,1-Tt),Re,.55)}else h.pos.y=e(_e,Ce)+.016,vl(h,h.isSnowboarder?.18:.14,.78,et,h.moveYaw),ct&&ct.stats.skiersTrailOnly++}else h.hasLastTrail=!1;h.stateTimer<=0&&(h.state="RESTING",h.stateTimer=3+Math.random()*2.5,h.yaw=h.brakeTargetYaw,h.bodyYaw=h.yaw,h.roll=0)}else if(h.state==="RESTING")h.stateTimer-=M,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2),xt&&(Sa(h.pos.x,h.pos.z,h.yaw),h.pos.y=Gi.y,h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll,h.roll=0,h.bodyYaw=h.yaw+Math.sin(et*1.15+h.slalomPhase)*.18,h.isSnowboarder&&(p=-.045)),h.stateTimer<=0&&(h.state="SKIING",h.posInitialized=!0,h.moveYaw=h.preBrakeMoveYaw,h.resumeBlend=.9,h.accelStart=.12,h.accelDuration=2.6,h.accelTimer=2.6,h.pauseCooldown=28+Math.random()*26,h.hasLastTrail=!1,h.hasLastGrade=!1,h.curSpeed=h.desiredSpeed*.22,h.carveEffort=0);else if(h.state==="FALLING"){const J=h.route;if(!J){h.state="SKIING",h.fallPhase="",h.fallLieAngle=0,h.squatAmt=0;continue}if(h.fallPhaseT+=M,n(h.pos.x,h.pos.z,Pe),h.fallPhase==="SLIDING"){const Kt=ji(0,.28,h.fallPhaseT);h.fallLieAngle=ue.lerp(h.fallStartAngle,h.fallSide*1.48,Kt);const ie=2.55;h.fallVx+=Pe.x*ie*M,h.fallVz+=Pe.z*ie*M;const Tt=Math.hypot(h.fallVx,h.fallVz),le=h.fallPhaseT>4.2?(h.fallPhaseT-4.2)*1.4:0,_e=(1.38+.34*Tt+le)*M;if(Tt<=_e||Tt<.04)h.fallVx=0,h.fallVz=0;else{const Xs=(Tt-_e)/Tt;h.fallVx*=Xs,h.fallVz*=Xs}h.pos.x+=h.fallVx*M,h.pos.z+=h.fallVz*M,br(J,h.pos.x,h.pos.z,h.segIdx,Bs),h.segIdx=Bs.segIdx,h.dist=Math.min(J.totalLen-1,Math.max(0,Math.max(h.dist,Bs.dist)));const Ce=h.segIdx,ze=Bs.t,jt=J.pts[Ce].x+(J.pts[Ce+1].x-J.pts[Ce].x)*ze,Ne=J.pts[Ce].z+(J.pts[Ce+1].z-J.pts[Ce].z)*ze,Re=J.rightX[Ce]+(J.rightX[Ce+1]-J.rightX[Ce])*ze,qe=J.rightZ[Ce]+(J.rightZ[Ce+1]-J.rightZ[Ce])*ze,Sn=J.leftWidths[Ce]+(J.leftWidths[Ce+1]-J.leftWidths[Ce])*ze,bn=J.rightWidths[Ce]+(J.rightWidths[Ce+1]-J.rightWidths[Ce])*ze,gi=(h.pos.x-jt)*Re+(h.pos.z-Ne)*qe,fi=-(Sn+.35),di=bn+.35;if(gi<fi||gi>di){const Yo=ue.clamp(gi,fi,di)-gi;h.pos.x+=Re*Yo,h.pos.z+=qe*Yo}Dt(h.pos);const Bi=Math.hypot(h.fallVx,h.fallVz),Qi=ji(.08,.75,Bi);h.yaw=bs(h.yaw+h.fallSpinDir*Qi*M),h.bodyYaw=h.yaw,h.pos.y=e(h.pos.x,h.pos.z)+.016-(1-h.scale)*.01,xt=Rt||!ct||ct.isInVisualView(h.pos,1.4);const ho=xt||!ct||ct.isInTrailView(h.pos,1.5);if(xt||ho){const Xs=Bi>.08?Math.atan2(h.fallVx,h.fallVz):h.yaw;vl(h,.34*h.scale,.85,et,Xs),xt&&Bi>.08&&ba(h,M,et,Ot,Bi)}else h.hasLastTrail=!1;(Bi<=.05&&h.fallPhaseT>=.4||h.fallPhaseT>=6.5)&&(h.fallVx=0,h.fallVz=0,h.fallLieAngle=h.fallSide*1.48,h.fallPhase="SQUAT_LYING",h.fallPhaseT=0,h.hasLastTrail=!1)}else if(h.fallPhase==="SQUAT_LYING")h.fallVx=0,h.fallVz=0,h.fallLieAngle=h.fallSide*1.48,h.squatAmt=ji(1.65,2.2,h.fallPhaseT),h.pos.y=e(h.pos.x,h.pos.z)+.016-(1-h.scale)*.01,xt=Rt||!ct||ct.isInVisualView(h.pos,1.4),h.fallPhaseT>=2.2&&(h.squatAmt=1,h.fallPhase="RIGHTING",h.fallPhaseT=0);else{h.fallVx=0,h.fallVz=0,h.squatAmt=1;const Kt=ji(0,.65,h.fallPhaseT);h.fallLieAngle=h.fallSide*1.48*(1-Kt),h.pos.y=e(h.pos.x,h.pos.z)+.016-(1-h.scale)*.01,xt=Rt||!ct||ct.isInVisualView(h.pos,1.4),h.fallPhaseT>=.65&&(h.state="SKIING",h.fallPhase="",h.fallLieAngle=0,h.squatAmt=1,h.standUpDur=1.15,h.standUpTimer=1.15,h.posInitialized=!0,h.moveYaw=h.yaw,h.curSpeed=h.desiredSpeed*.18,h.accelStart=.2,h.accelDuration=1.6,h.accelTimer=1.6,h.resumeBlend=1.2,h.pauseCooldown=14+Math.random()*18,h.hasLastTrail=!1,h.hasLastGrade=!1)}}else{if(h.standUpTimer>0?(h.standUpTimer=Math.max(0,h.standUpTimer-M),h.squatAmt=ji(0,1,h.standUpTimer/Math.max(.01,h.standUpDur))):h.squatAmt=0,st&&K&&((Wt=h.route)!=null&&Wt.isCenterBound)&&!h.centerDecided&&h.dist>=h.route.centerDecisionDist){h.centerDecided=!0;const si=Un[1].length,os=Un[8].length,eo=os<si?h.route.centerRoute2:si<os||Math.random()<.5?h.route.centerRoute1:h.route.centerRoute2;eo&&eo!==h.route&&(h.route=eo)}const J=h.route;if(!h.posInitialized){const si=Sr(J,h.dist,Fs,Ms,ja,yr),os=xl(h,J,h.dist,si,ja,wr).lat;h.curLat=os,h.pos.set(Fs.x+yr.x*os,Fs.y,Fs.z+yr.z*os),h.moveYaw=Math.atan2(Ms.x,Ms.z),h.yaw=h.moveYaw,h.bodyYaw=h.moveYaw,h.segIdx=ja.segIdx,h.curSpeed=h.desiredSpeed*.85,h.carveEffort=0,h.hasLastGrade=!1,h.posInitialized=!0}const Kt=J.pts.length-2;for(;h.segIdx<Kt&&h.dist>=J.cumLens[h.segIdx+1];)h.segIdx++;const ie=Math.max(0,Math.min(Kt,h.segIdx)),Tt=Math.max(J.cumLens[ie+1]-J.cumLens[ie],1e-5),le=Math.max(0,Math.min(1,(h.dist-J.cumLens[ie])/Tt)),_e=J.leftWidths[ie]+(J.leftWidths[ie+1]-J.leftWidths[ie])*le,Ce=J.rightWidths[ie]+(J.rightWidths[ie+1]-J.rightWidths[ie])*le,ze=.5*(_e+Ce),jt=J.pts[ie].x+(J.pts[ie+1].x-J.pts[ie].x)*le,Ne=J.pts[ie].y+(J.pts[ie+1].y-J.pts[ie].y)*le,Re=J.pts[ie].z+(J.pts[ie+1].z-J.pts[ie].z)*le,qe=J.rightX[ie]+(J.rightX[ie+1]-J.rightX[ie])*le,Sn=J.rightZ[ie]+(J.rightZ[ie+1]-J.rightZ[ie])*le,bn=(h.pos.x-jt)*qe+(h.pos.z-Re)*Sn,gi=Math.min(1,h.dist/3.2),fi=Math.min(1,(J.totalLen-h.dist)/5.5),di=ji(.26,.72,ze)*gi*fi,Bi=ze<.28||J.totalLen-h.dist<4.5?.85:Math.min(3.1,1.45+ze*.38+h.turnHold*.18),Qi=Math.min(J.totalLen,h.dist+Bi),ho=Sr(J,Qi,Za,ss,ws,ys,h.segIdx),Xs=Math.min(_e,ws.leftW),Yo=Math.min(Ce,ws.rightW),_h=xl(h,J,Qi,ho,ws,wr);let wl=_h.lat;h.avoidLiftTrack&&Qi>2.8&&J.totalLen-Qi>2.8&&ze>.35&&(wl=ge(Za.x,Za.z,ys.x,ys.z,wl,_h.maxLeft,_h.maxRight)),h.curLat=wl;const Rm=Za.x+ys.x*wl,Lm=Za.z+ys.z*wl,Im=Math.atan2(Rm-h.pos.x,Lm-h.pos.z),Qf=Math.max(0,-ss.y),Dm=.45+Qf*4.8,Um=Math.max(0,(Dm-h.desiredSpeed)/Math.max(.45,h.desiredSpeed)),zm=Math.max(0,(h.curSpeed-h.desiredSpeed*.88)/Math.max(.4,h.desiredSpeed)),Nm=h.isAero?.55:1,Fm=ue.clamp((.12*h.swivelTrait+Um*.78+zm*1.15)*Nm,0,1)*di;h.carveEffort+=(Fm-h.carveEffort)*Math.min(1,M*3.2);const Bm=ze<.8?1.35:1,Om=h.turnHold>1.5&&h.curSpeed<h.desiredSpeed*.56?1.65:1,km=(.7+h.traverseFreq*1.15)*(.72+.55*h.carveEffort)*Bm*Om;h.carvePhase+=M*km;let Cr=Math.sin(h.carvePhase);const Vm=-Math.max(0,Xs-.24),Gm=Math.max(0,Yo-.24),Jf=.58+Math.max(0,1.2-h.turnAgility)*.45,Jl=ue.clamp((Gm-bn)/Jf,0,1),tc=ue.clamp((bn-Vm)/Jf,0,1);Cr>.08&&Jl<.35?(h.carvePhase+=M*(4.6+3.2*(1-Jl)),Cr=Math.sin(h.carvePhase)):Cr<-.08&&tc<.35&&(h.carvePhase+=M*(4.6+3.2*(1-tc)),Cr=Math.sin(h.carvePhase));const td=Cr*(1+h.turnHold)/(1+h.turnHold*Math.abs(Cr)),Hm=td>=0?Jl:tc,vh=-td*(h.maxTraverseRad*h.carveEffort)*Hm,ed=Math.atan2(ss.x,ss.z),Mh=bs(Im-ed),nd=Math.min(1.36,h.maxTraverseRad+.04),Wm=ue.clamp(Mh+vh,Math.min(-nd,Mh),Math.max(nd,Mh)),Xm=bs(ed+Wm),yh=bs(Xm-h.moveYaw),id=Math.abs(yh),sd=ze<.3||h.dist<2.2||J.totalLen-h.dist<4.5||Jl<.15||tc<.15,od=2.9*h.turnAgility,ad=sd?Math.max(od,4.2):od,rd=id>.8?Math.max(ad,5.6):ad,qm=sd?7.5:2.2+4.8*h.turnAgility,wh=ue.clamp(yh*Math.min(1,M*qm),-rd*M,rd*M);h.moveYaw=bs(h.moveYaw+wh);const ld=Math.abs(wh)/Math.max(M,1e-4),Sh=Math.sin(h.moveYaw),bh=Math.cos(h.moveYaw);h.pos.y=Ne,xt=Rt||!ct||ct.isInVisualView(h.pos,1.2);const Ym=xt||!ct||ct.isInTrailView(h.pos,1.5),Zm=Math.hypot(ss.x,ss.z)||1,cd=ue.clamp((Sh*ss.x+bh*ss.z)/Zm,-1,1),ec=h.hasLastGrade?h.lastGrade:ss.y,jm=h.hasLastGrade?ec<0?-ec:0:ss.y<0?-ss.y*Math.max(0,cd):0,Eh=ec>0?ec:0,Km=4.4*jm,$m=6.5*Eh,hd=1-Math.max(0,cd),Qm=((.72+h.skidFactor*1.05)*hd+(.14+h.skidFactor*.95)*Math.min(2.6,ld))*h.curSpeed,Jm=(.34+.17*h.curSpeed)*h.curSpeed,ud=Eh>.01?h.desiredSpeed*Math.max(.24,1-ji(.01,.2,Eh)*.76):h.desiredSpeed*.62*(1-hd*.45),tg=h.curSpeed<ud?(ud-h.curSpeed)*1.4:0;h.curSpeed=ue.clamp(h.curSpeed+(Km+tg-$m-Jm-Qm)*M,.2,2.4);const eg=Math.max(.25,1-ji(.58,1.48,id)*.75),ng=J.to_lift===3?Math.floor(Math.max(0,Un[3].length-2)/2):0,nc=J.to_mid_station?Math.max(J.totalLen-4.2,J.totalLen-(Ae[J.to_lift].length>0?.35+(Ae[J.to_lift].length-1)*.32:0)):J.to_lift===3?Math.max(J.totalLen-4,J.totalLen-ng*.3):J.totalLen,ig=.5+.5*ji(0,2.4,nc-h.dist);let fd=1;if(h.accelTimer>0){h.accelTimer=Math.max(0,h.accelTimer-M);const si=1-h.accelTimer/Math.max(.01,h.accelDuration);fd=h.accelStart+(1-h.accelStart)*ji(0,1,si)}const Sl=h.curSpeed*eg*ig*fd;if(h.lastHalfW=ze,h.lastMoveSpd=Sl,h.pos.x+=Sh*Sl*M,h.pos.z+=bh*Sl*M,br(J,h.pos.x,h.pos.z,h.segIdx,Bs),h.segIdx=Bs.segIdx,h.dist=Math.max(h.dist+Sl*M*.1,Math.min(J.totalLen,Bs.dist)),ze<.28||bn<-_e||bn>Ce){const si=h.segIdx,os=Bs.t,eo=J.pts[si].x+(J.pts[si+1].x-J.pts[si].x)*os,ea=J.pts[si].z+(J.pts[si+1].z-J.pts[si].z)*os,Ka=J.rightX[si]+(J.rightX[si+1]-J.rightX[si])*os,Lr=J.rightZ[si]+(J.rightZ[si+1]-J.rightZ[si])*os,Ah=J.leftWidths[si]+(J.leftWidths[si+1]-J.leftWidths[si])*os,sc=J.rightWidths[si]+(J.rightWidths[si+1]-J.rightWidths[si])*os,bl=h.pos.x-eo,oc=h.pos.z-ea,Ca=bl*Ka+oc*Lr,Ir=-(Ah+.02),vd=sc+.02;if(Ca<Ir||Ca>vd){const Md=(ue.clamp(Ca,Ir,vd)-Ca)*Math.min(1,M*10);h.pos.x+=Ka*Md,h.pos.z+=Lr*Md}}Dt(h.pos);const dd=J.pts.length-1,ic=J.pts[dd],pd=J.pts[dd-1],md=ic.x-pd.x,gd=ic.z-pd.z,sg=Math.hypot(md,gd)||1,xd=h.pos.x-ic.x,_d=h.pos.z-ic.z,Th=Math.hypot(xd,_d),og=(xd*md+_d*gd)/sg>-.15,ag=J.to_lift===7?h.dist>nc-.9&&Th<.45:!J.to_mid_station&&J.to_lift!==3&&h.dist>nc-1.6&&(Th<.95||Th<1.8&&og);if(h.dist>=nc||ag){if(h.hasLastTrail=!1,h.hasLastGrade=!1,h.posInitialized=!1,h.squatAmt=0,h.standUpTimer=0,h.fallLieAngle=0,J.continue_from_lift!=null&&!h.isBaby&&!h.isGhost){const os=ui(J.continue_from_lift,h.isSnowboarder,!1);if(os){h.state="SKIING",h.route=os,h.centerDecided=!1,h.dist=0,h.segIdx=0,h.posInitialized=!0,h.resumeBlend=.7,Mo(h),h.curSpeed=Math.max(h.curSpeed,h.desiredSpeed*.45);continue}}if(h.isBaby){h.state="QUEUE",h.liftId=7,h.queueSnap=!1,Un[7].push(h);continue}if(h.isGhost){h.state="QUEUE",h.liftId=4,h.queueSnap=!1,Un[4].push(h),ki(f[4],Un[4]);continue}if(!h.isSnowboarder&&J.to_mid_station&&((ke=f[J.to_lift])!=null&&ke.midStation)){h.state="QUEUE_MID",h.liftId=J.to_lift,h.queueSnap=!1,Ae[J.to_lift].push(h);continue}let si=J.to_lift;if(si===4)si=rt[St%rt.length];else if(h.isSnowboarder&&si===7)si=_t[St%_t.length];else if(h.id<Xe&&!h.isSnowboarder){const eo=f[0].carriers.find(ea=>ea.side==="up"&&ea.riders.length===0);if(eo){h.state="RIDING",h.liftId=0,h.carrier=eo,h.slotOffset=0,eo.riders.push(h);continue}}h.state="QUEUE",h.liftId=si,h.queueSnap=!1,Un[si].push(h),ki(f[si],Un[si]);continue}const Pr=h.pos.x,Rr=h.pos.z;if(h.resumeBlend>0&&(h.resumeBlend=Math.max(0,h.resumeBlend-M)),xt||Ym){const si=h.isAero?.22:h.isSnowboarder?.62:.42+h.swivelTrait*.32,os=vh*(.04+h.skidFactor*.85),eo=ue.clamp(yh*si+os,-.65,.65),ea=bs(h.moveYaw+eo);h.yaw=rs(h.yaw,ea,Math.min(1,M*10)),h.bodyYaw=h.isSnowboarder?h.yaw:rs(h.moveYaw,h.yaw,.58);const Ka=wh/Math.max(M,1e-4),Lr=ue.clamp((-Ka*.55-vh*.65)*h.rollGain,-.5,.5);h.roll+=(Lr-h.roll)*Math.min(1,M*9);const Ah=Math.abs(bs(h.yaw-h.moveYaw)),sc=Math.min(1,Math.sin(Math.min(Ah,Math.PI*.5))*1.4+Math.abs(h.roll)*1.6);if(xt){if(ze<.1){const Ca=e(Pr,Rr);h.pos.y=Math.max(Ca+.014,Ne);const Ir=(J.pts[ie+1].y-J.pts[ie].y)/Tt;h.skiPitch=-Math.asin(ue.clamp(Ir,-.5,.5)),h.terrainRoll=0}else Sa(Pr,Rr,h.yaw),h.pos.y=Gi.y-(1-h.scale)*.01,h.skiPitch=Gi.pitch,h.terrainRoll=Gi.terrainRoll;vl(h,h.isBaby?.11*h.scale:h.isSnowboarder?.15:.11,.34+sc*.35,et,h.moveYaw),n(Pr,Rr,Pe),h.lastGrade=-(Pe.x*Sh+Pe.z*bh)/Math.max(.2,Pe.y),h.hasLastGrade=!0;const bl=Math.hypot(Pe.x,Pe.z);let oc=Math.min(.65,ld*.25);if(bl>.04){const Ca=Pe.x/bl,Ir=Pe.z/bl;oc=Math.abs(Math.sin(h.yaw)*Ir-Math.cos(h.yaw)*Ca)}Vf(h,M,et,Ot,Sl,oc,0,Qf)}else h.hasLastGrade=!1,h.pos.y=ze<.1?Math.max(e(Pr,Rr)+.014,Ne):e(Pr,Rr)+.016-(1-h.scale)*.01,vl(h,h.isBaby?.11*h.scale:h.isSnowboarder?.15:.11,.34+sc*.35,et,h.moveYaw),ct&&ct.stats.skiersTrailOnly++}else h.hasLastGrade=!1,h.hasLastTrail=!1;if(h.pauseCooldown-=M,!h.isBaby&&h.pauseCooldown<=0&&h.resumeBlend<=0&&ze>.35&&h.dist>5&&h.dist<J.totalLen-16){const si=h.isAero?.012:.032;if(Math.random()<si*M&&(n(Pr,Rr,Pe),Math.hypot(Pe.x,Pe.z)>.08)){const eo=Math.atan2(Pe.x,Pe.z),ea=eo+Math.PI*.5,Ka=eo-Math.PI*.5,Lr=Math.abs(bs(ea-h.yaw))<=Math.abs(bs(Ka-h.yaw));h.preBrakeMoveYaw=h.moveYaw,h.brakeStartYaw=h.yaw,h.brakeTargetYaw=Lr?ea:Ka,h.state="BRAKING",h.stateTimer=.7}}}if(!xt){h.wasVisible&&(pn(h),h.wasVisible=!1),ct&&ct.stats.skiersCulled++;continue}if(h.wasVisible=!0,ct&&ct.stats.skiersVisible++,Zi.setScalar(h.scale),h.state==="FALLING"){const J=Math.min(1,Math.abs(h.fallLieAngle)/1.48);qo.setFromUnitVectors(Jo,Pe),Zl.identity().slerp(qo,J),wa.setFromAxisAngle(Jo,h.yaw),Er.setFromAxisAngle(gm,h.fallLieAngle),Fe.copy(Zl).multiply(wa).multiply(Er),ta.copy(h.pos).addScaledVector(Pe,.048*J*h.scale),Hn.compose(ta,Fe,Zi),Be(h,Hn),Oe(h,Hn,0,h.squatAmt)}else Fn.set(h.skiPitch,Jt?At:h.yaw,h.terrainRoll+h.roll*.25,"YXZ"),Fe.setFromEuler(Fn),Hn.compose(h.pos,Fe,Zi),Be(h,Hn),Fn.set(0,h.bodyYaw,h.roll*.65,"YXZ"),Fe.setFromEuler(Fn),Jt?Hn.compose(Vi,Fe,Zi):($e.set(h.pos.x,h.pos.y+p*h.scale,h.pos.z),Hn.compose($e,Fe,Zi)),Oe(h,Hn,Jt,h.squatAmt)}ne&&(fn.instanceMatrix.needsUpdate=!0),zt&&(ri.instanceMatrix.needsUpdate=!0),Pt&&(Mi.instanceMatrix.needsUpdate=!0,zo.needsUpdate=!0,gs.needsUpdate=!0),Bt&&(F.instanceMatrix.needsUpdate=!0,jn.needsUpdate=!0,bi.needsUpdate=!0),Vt&&(ft.instanceMatrix.needsUpdate=!0,so.needsUpdate=!0,vo.needsUpdate=!0),$t&&(Lt.instanceMatrix.needsUpdate=!0),Qt&&(kt.instanceMatrix.needsUpdate=!0),be&&(ut.instanceMatrix.needsUpdate=!0),he&&(Me.instanceMatrix.needsUpdate=!0),pe&&(we.instanceMatrix.needsUpdate=!0);{let St=!1,h=null,Rt=null;for(;gh.length>0;){const xt=gh.pop();if(ba(xt,.36,et,Ot,3.8),a&&xt.pos.distanceToSquared(Ot)<14400)for(let p=0;p<10;p++){const At=p/10*Math.PI*2;a.emit(xt.pos.x+Math.cos(At)*.08,xt.pos.y+.08,xt.pos.z+Math.sin(At)*.08,Math.cos(At)*.38,.22+Math.random()*.28,Math.sin(At)*.38,.14,.85,.82,et)}}for(let xt=0;xt<wo.length;xt++){const p=wo[xt];let At=0,Jt=0,J=0,Kt=!1;if(p.state==="RIDE_UP"&&re&&p.carrier){const Tt=g(re,p.carrier,Ft,Yt),le=Tt<p.prevU;p.prevU=Tt,Tt>re.disembarkU||le?(p.carrier.riders=p.carrier.riders.filter(_e=>_e!==p),p.carrier=null,p.state="WALK_OUT",p.pathDist=0,p.willClimbTower=p.isDaredevil&&!!Cs,p.pos.copy(co),p.yaw=Math.atan2(Ya[0].x-co.x,Ya[0].z-co.z),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)):(At=1,p.yaw=Math.atan2(Yt.x,Yt.z),p.pos.set(Ft.x,Ft.y-.688,Ft.z),Kt=p.id===Ct||!ct||ct.isInForestView(Ft,2.5))}else if(p.state==="WALK_OUT"){Jt=1,p.walkPhase+=M*(p.walkSpeed*11.34),p.pathDist+=p.walkSpeed*M,p.willClimbTower&&p.pathDist>=So&&Cs?p.state="TOWER_WALK_IN":p.pathDist>=zi&&(p.pathDist=zi,p.state="VIEWING",p.stateTimer=12+Math.random()*14),Oo(Yi,As,zi,p.pathDist,Fs,Ms);const Tt=-Ms.z,le=Ms.x,_e=Fs.x+Tt*p.laneOffset,Ce=Fs.z+le*p.laneOffset;p.pos.set(_e,e(_e,Ce),Ce),Dt(p.pos),p.pos.y=e(p.pos.x,p.pos.z),p.yaw=rs(p.yaw,Math.atan2(Ms.x,Ms.z),Math.min(1,M*8)),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="VIEWING"){const Tt=p.viewX-p.pos.x,le=p.viewZ-p.pos.z,_e=Math.hypot(Tt,le);if(_e>.04){Jt=1,p.walkPhase+=M*(p.walkSpeed*11.34);const Ce=Math.min(_e,p.walkSpeed*M);p.pos.x+=Tt/_e*Ce,p.pos.z+=le/_e*Ce,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=rs(p.yaw,Math.atan2(Tt,le),Math.min(1,M*8))}else{const Ce=-1.15+Math.sin(et*.45+xt)*.35;p.yaw=rs(p.yaw,Ce,Math.min(1,M*3)),p.stateTimer-=M,p.stateTimer<=0&&(p.state="WALK_BACK",p.pathDist=zi)}Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="TOWER_WALK_IN"){const Tt=to.x-p.pos.x,le=to.z-p.pos.z,_e=Math.hypot(Tt,le);if(_e>.06){Jt=1,p.walkPhase+=M*(p.walkSpeed*12.5);const Ce=Math.min(_e,p.walkSpeed*1.1*M);p.pos.x+=Tt/_e*Ce,p.pos.z+=le/_e*Ce,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=rs(p.yaw,Math.atan2(Tt,le),Math.min(1,M*9))}else p.state="CLIMB_UP",p.climbFrac=0;Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="CLIMB_UP"){Jt=1,J=1,p.walkPhase+=M*7.5,p.climbFrac=Math.min(1,p.climbFrac+.42/Math.max(1,lo)*M);const Tt=ue.lerp(Bo,.09,p.climbFrac)+.068;p.pos.set(Qs,Ws+p.climbFrac*lo+.015,Js+Tt),p.yaw=Math.PI,p.climbFrac>=1&&(p.state="TOWER_WATCH",p.stateTimer=10,p.willElectrocute=Math.random()<.5,p.electrocuteAt=p.willElectrocute?3.5+Math.random()*5:99,p.pos.set(Qs,xa,Js+.072),p.yaw=-Math.PI*.5,p.walkAmp=0,p.climbMix=1,Jt=0,J=1),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.6)}else if(p.state==="TOWER_WATCH"){Jt=0,J=1,p.walkAmp=0,p.climbMix=1,p.pos.set(Qs,xa,Js+.072),p.yaw=-Math.PI*.5;const Tt=10-p.stateTimer;p.stateTimer-=M,p.willElectrocute&&Tt>=p.electrocuteAt?(p.state="ELECTROCUTED",p.stateTimer=.85):p.stateTimer<=0&&(p.state="CLIMB_DOWN",p.climbFrac=1),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.6)}else if(p.state==="ELECTROCUTED"){p.stateTimer-=M;const Tt=Math.sin(et*73)*.04,le=Math.cos(et*61)*.04;p.pos.set(Qs+Tt,xa+.02,Js+.072+le),p.yaw=bs(p.yaw+M*9.5),p.roll=Math.sin(et*55)*.42,h=p,me.setColorAt(p.slot,Math.sin(et*52)>0?gl:Ma),me.instanceColor&&(me.instanceColor.needsUpdate=!0),p.stateTimer<=0&&(me.setColorAt(p.slot,p.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0),p.roll=0,p.state="TOWER_FALL",p.fallLieAngle=0,p.fallVx=-.38-Math.random()*.12,p.fallVz=.38+Math.random()*.12,p.fallVy=.45,p.fallSpinDir=(Math.random()<.5?-1:1)*(3.5+Math.random()*2.5),p.fallPitchVel=(Math.random()<.5?-1:1)*(3.2+Math.random()*2.4),p.fallRollVel=(Math.random()<.5?-1:1)*(2.6+Math.random()*2.2)),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.8)}else if(p.state==="TOWER_FALL"){Jt=0,J=2,p.walkAmp=0,p.climbMix=2,p.fallVy-=3.8*M,p.pos.x+=p.fallVx*M,p.pos.y+=p.fallVy*M,p.pos.z+=p.fallVz*M,p.yaw=bs(p.yaw+p.fallSpinDir*M),p.fallLieAngle=bs(p.fallLieAngle+(p.fallPitchVel||-2.8)*M),p.roll=bs(p.roll+(p.fallRollVel||2.4)*M);const Tt=e(p.pos.x,p.pos.z);p.pos.y<=Tt+.016&&(p.pos.y=Tt+.016,p.roll=0,p.fallLieAngle=-1.48,p.squatAmt=0,p.walkAmp=0,p.climbMix=0,J=0,p.state="TOWER_LYING",p.stateTimer=15,a&&ba(p,.2,et,Ot,1.6)),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.8)}else if(p.state==="TOWER_LYING")p.walkAmp=0,p.climbMix=0,p.fallLieAngle=-1.48,p.squatAmt=0,p.pos.y=e(p.pos.x,p.pos.z)+.016,p.stateTimer-=M,p.stateTimer<=0&&(p.state="TOWER_GETUP",p.getupPhaseT=0),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4);else if(p.state==="TOWER_GETUP"){if(p.getupPhaseT+=M,p.pos.y=e(p.pos.x,p.pos.z)+.016,p.getupPhaseT<.55)p.fallLieAngle=-1.48,p.squatAmt=ji(0,.55,p.getupPhaseT);else if(p.getupPhaseT<1.2){const Tt=ji(.55,1.2,p.getupPhaseT);p.fallLieAngle=-1.48*(1-Tt),p.squatAmt=1}else p.getupPhaseT<2.1?(p.fallLieAngle=0,p.squatAmt=1-ji(1.2,2.1,p.getupPhaseT)):(p.fallLieAngle=0,p.squatAmt=0,p.state="WALK_BACK",p.pathDist=So);Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="CLIMB_DOWN"){Jt=1,J=1,p.walkPhase-=M*7.5,p.climbFrac=Math.max(0,p.climbFrac-.46/Math.max(1,lo)*M);const Tt=ue.lerp(Bo,.09,p.climbFrac)+.068;p.pos.set(Qs,Ws+p.climbFrac*lo+.015,Js+Tt),p.yaw=Math.PI,p.climbFrac<=0&&(p.state="WALK_BACK",p.pathDist=So),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.6)}else if(p.state==="WALK_BACK"){Jt=1,p.walkPhase+=M*(p.walkSpeed*11.34),Oo(Yi,As,zi,p.pathDist,Fs,Ms);const Tt=-Ms.z,le=Ms.x,_e=Fs.x-Tt*p.laneOffset,Ce=Fs.z-le*p.laneOffset,ze=Math.hypot(_e-p.pos.x,Ce-p.pos.z);if(ze>.14){const jt=Math.min(ze,p.walkSpeed*M);p.pos.x+=(_e-p.pos.x)/ze*jt,p.pos.z+=(Ce-p.pos.z)/ze*jt,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=rs(p.yaw,Math.atan2(_e-p.pos.x,Ce-p.pos.z),Math.min(1,M*8))}else{p.pathDist=Math.max(0,p.pathDist-p.walkSpeed*M),Oo(Yi,As,zi,p.pathDist,Fs,Ms);const jt=Fs.x- -Ms.z*p.laneOffset,Ne=Fs.z-Ms.x*p.laneOffset;p.pos.x+=(jt-p.pos.x)*Math.min(1,M*10),p.pos.z+=(Ne-p.pos.z)*Math.min(1,M*10),Dt(p.pos),p.pos.y=e(p.pos.x,p.pos.z),p.yaw=rs(p.yaw,Math.atan2(-Ms.x,-Ms.z),Math.min(1,M*8)),p.pathDist<=0&&(p.state="QUEUE_DOWN")}Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="QUEUE_DOWN"){const Tt=_a.x-p.pos.x,le=_a.z-p.pos.z,_e=Math.hypot(Tt,le);if(_e>.05){Jt=1,p.walkPhase+=M*(p.walkSpeed*11.34);const Ce=Math.min(_e,p.walkSpeed*M);p.pos.x+=Tt/_e*Ce,p.pos.z+=le/_e*Ce,p.pos.y=e(p.pos.x,p.pos.z),p.yaw=rs(p.yaw,Math.atan2(Tt,le),Math.min(1,M*8))}else if(p.pos.copy(_a),p.yaw=rs(p.yaw,2.2,Math.min(1,M*6)),re&&re.active)for(const Ce of re.carriers){if(Ce.side!=="down"||Ce.riders.length>0)continue;const ze=g(re,Ce,Ft,Yt);if(ze<.0045){Ce.riders.push(p),p.carrier=Ce,p.prevU=ze,p.state="RIDE_DOWN";break}}Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}else if(p.state==="RIDE_DOWN"&&re&&p.carrier){const Tt=g(re,p.carrier,Ft,Yt),le=Tt<p.prevU;p.prevU=Tt,Tt>.985||le?(p.carrier.riders=p.carrier.riders.filter(_e=>_e!==p),p.carrier=null,p.state="VALLEY_WAIT",p.stateTimer=18,p.pos.copy(va)):(At=1,p.yaw=Math.atan2(Yt.x,Yt.z),p.pos.set(Ft.x,Ft.y-.688,Ft.z),Kt=p.id===Ct||!ct||ct.isInForestView(Ft,2.5))}else if(p.state==="VALLEY_WAIT")p.pos.copy(va),p.stateTimer-=M,p.stateTimer<=0&&(p.state="QUEUE_UP"),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2);else if(p.state==="SLEIGH_WALK_UP"){Jt=1,p.walkPhase+=M*(p.walkSpeed*17.5);const Tt=p.sleighTopX-p.pos.x,le=p.sleighTopZ-p.pos.z,_e=Math.hypot(Tt,le);if(_e<.25)p.state="SLEIGH_MOUNT",p.stateTimer=.55,p.yaw=Math.atan2(p.sleighDirX,p.sleighDirZ);else{const Ce=Math.min(_e,p.walkSpeed*M);p.pos.x+=Tt/_e*Ce,p.pos.z+=le/_e*Ce;const ze=Math.abs(Math.sin(p.walkPhase))*.032*(p.scale||1);p.pos.y=e(p.pos.x,p.pos.z)+ze,p.yaw=rs(p.yaw,Math.atan2(Tt,le),Math.min(1,M*8))}Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="SLEIGH_MOUNT")At=2,p.stateTimer-=M,p.yaw=rs(p.yaw,Math.atan2(p.sleighDirX,p.sleighDirZ),Math.min(1,M*8)),p.pos.y=e(p.pos.x,p.pos.z),p.stateTimer<=0&&(p.state="SLEIGH_RIDE_DOWN",p.sleighSpeed=p.isCenterExpSleigher?.72:.48,p.sleighVx=p.sleighDirX*p.sleighSpeed,p.sleighVz=p.sleighDirZ*p.sleighSpeed,p.sleighTravelDist=0),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4);else if(p.state==="SLEIGH_RIDE_DOWN"&&p.isCenterExpSleigher){n(p.pos.x,p.pos.z,Pe),p.sleighVx+=Pe.x*.981*M,p.sleighVz+=Pe.z*.981*M;const Tt=Math.hypot(p.sleighVx,p.sleighVz);if(Tt>1e-4){const le=(5e-4*Tt*Tt+.003)*M,_e=Math.max(.25,Math.min(8.6,Tt-le));let Ce=p.sleighVx/Tt*_e,ze=p.sleighVz/Tt*_e;const jt=Math.hypot(Pe.x,Pe.z);if(jt>.05){const qe=Math.max(.06,.3-_e*.04)*M,Sn=Ce/_e,bn=ze/_e,gi=Pe.x/jt,fi=Pe.z/jt,di=Sn+(gi-Sn)*qe,Bi=bn+(fi-bn)*qe,Qi=Math.hypot(di,Bi)||1;Ce=di/Qi*_e,ze=Bi/Qi*_e}const Ne=Tt>2.2?Math.sin(et*13)*.16*Math.min(1,(Tt-2.2)/3.5):0;p.sleighVx=Ce,p.sleighVz=ze,p.sleighSpeed=_e;const Re=Math.atan2(p.sleighVx,p.sleighVz)+Ne;p.yaw=rs(p.yaw,Re,Math.min(1,Math.max(1.2,4.5-Tt*.45)*M))}p.pos.x+=p.sleighVx*M,p.pos.z+=p.sleighVz*M,p.pos.y=e(p.pos.x,p.pos.z),p.sleighTravelDist+=p.sleighSpeed*M,Ml&&Ml(p,et,Ot),At=2+ue.clamp(p.sleighSpeed/2.778,0,1),p.sleighSpeed>=5?(Rt=p,p.sleighOnFire=!0,me.setColorAt(p.slot,Math.sin(et*48)>0?xm:_m),me.instanceColor&&(me.instanceColor.needsUpdate=!0),ba(p,M,et,Ot,p.sleighSpeed*.75)):p.sleighOnFire&&(p.sleighOnFire=!1,me.setColorAt(p.slot,p.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0)),(p.sleighSpeed>=8.333||p.pos.x>=45||Math.abs(p.pos.z)>=120||p.sleighTravelDist>=115)&&(p.state="SLEIGH_SHARP_TURN",p.stateTimer=.28,p.sleighTurnStartYaw=p.yaw),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.8)}else if(p.state==="SLEIGH_RIDE_DOWN"){n(p.pos.x,p.pos.z,Pe);const le=Math.max(.1,Pe.x*p.sleighDirX+Pe.z*p.sleighDirZ)*1.75-(.014*p.sleighSpeed*p.sleighSpeed+.01);p.sleighSpeed=Math.max(.25,Math.min(2.8,p.sleighSpeed+le*M)),At=2+ue.clamp(p.sleighSpeed/2.778,0,1),p.sleighVx=p.sleighDirX*p.sleighSpeed,p.sleighVz=p.sleighDirZ*p.sleighSpeed,p.pos.x+=p.sleighVx*M,p.pos.z+=p.sleighVz*M,p.pos.y=e(p.pos.x,p.pos.z),p.sleighTravelDist+=p.sleighSpeed*M,p.yaw=Math.atan2(p.sleighDirX,p.sleighDirZ),p.sleighTravelDist>=p.sleighRunDist&&(p.sleighSpeed>.55?(p.state="SLEIGH_SHARP_TURN",p.stateTimer=.28,p.sleighTurnStartYaw=p.yaw):(p.state="SLEIGH_STOP",p.sleighFalling=!1,p.stateTimer=.75,p.fallLieAngle=0,p.roll=0)),Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.5)}else if(p.state==="SLEIGH_SHARP_TURN"){At=2+ue.clamp(p.sleighSpeed/2.778,0,1),p.stateTimer-=M;const Tt=Math.min(1,Math.max(0,1-p.stateTimer/.28));p.yaw=bs(p.sleighTurnStartYaw+p.sleighTurnSign*(Math.PI*.5)*Tt),p.pos.x+=p.sleighVx*M,p.pos.z+=p.sleighVz*M,p.pos.y=e(p.pos.x,p.pos.z),ba(p,M,et,Ot,p.sleighSpeed*1.4),p.isCenterExpSleigher&&(Ml&&Ml(p,et,Ot),p.state==="SLEIGH_SHARP_TURN"&&p.sleighSpeed>=5&&(Rt=p)),p.isCenterExpSleigher&&(p.state==="SLEIGH_SHARP_TURN"||p.state==="SLEIGH_ANNIHILATED")||p.state==="SLEIGH_SHARP_TURN"&&p.stateTimer<=0&&(p.state="SLEIGH_STOP",p.sleighFalling=!0,p.stateTimer=2.15,p.fallLieAngle=0,p.roll=0,n(p.pos.x,p.pos.z,Pe),p.sleighVx=p.sleighVx*.72+Pe.x*p.sleighSpeed*.45,p.sleighVz=p.sleighVz*.72+Pe.z*p.sleighSpeed*.45),p.state==="SLEIGH_SHARP_TURN"&&(Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.5))}else if(p.state==="SLEIGH_IDLE"||p.state==="SLEIGH_ANNIHILATED"||p.state==="SLEIGH_VANISHED")Kt=!1;else if(p.state==="SLEIGH_STOP"){p.stateTimer-=M;const Tt=p.sleighFalling?1.1:3.5;if(p.sleighVx*=Math.max(0,1-M*Tt),p.sleighVz*=Math.max(0,1-M*Tt),p.sleighSpeed=Math.hypot(p.sleighVx,p.sleighVz),p.sleighSpeed>.02){const le=p.pos.x+p.sleighVx*M,_e=p.pos.z+p.sleighVz*M;Math.hypot(le- -95.21,_e-52.81)<.85||Math.hypot(le- -95.75,_e-51.98)<.85||Math.hypot(le- -96.22,_e-50.48)<.85||Math.hypot(le- -96.49,_e-51.31)<.85?(p.sleighVx=0,p.sleighVz=0,p.sleighSpeed=0):(p.pos.x=le,p.pos.z=_e,p.pos.y=e(p.pos.x,p.pos.z))}if(p.sleighFalling?(At=p.stateTimer>.55?2+ue.clamp(p.sleighSpeed/2.778,0,1)*.4:0,p.stateTimer>.45?(p.roll=bs(p.roll+(p.sleighTurnSign||1)*M*(2.6+p.sleighSpeed*7.2)),p.fallLieAngle=Math.min(1.25,p.fallLieAngle+M*3.8)):(p.roll*=Math.max(0,1-M*7.5),p.fallLieAngle*=Math.max(0,1-M*7.5)),p.sleighSpeed>.1&&ba(p,M,et,Ot,p.sleighSpeed*1.65),p.isCenterExpSleigher&&p.sleighSpeed>=5?Rt=p:p.sleighOnFire&&(p.sleighOnFire=!1,me.setColorAt(p.slot,p.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0))):At=p.stateTimer>.35?2:0,p.stateTimer<=0)if(p.sleighFalling=!1,p.roll=0,p.fallLieAngle=0,p.sleighOnFire&&(p.sleighOnFire=!1,me.setColorAt(p.slot,p.coatColor),me.instanceColor&&(me.instanceColor.needsUpdate=!0)),p.isCenterExpSleigher)if(p.isSummonedExpSleigher&&(Math.abs(p.pos.x)>155||Math.abs(p.pos.z)>135))p.state="SLEIGH_VANISHED",Kt=!1;else{if(Math.abs(p.pos.x)>155||Math.abs(p.pos.z)>135)p.sleighTravelDist=0,p.pos.set(p.sleighTopX,e(p.sleighTopX,p.sleighTopZ),p.sleighTopZ),p.sleighDirX=.69,p.sleighDirZ=-.73;else{n(p.pos.x,p.pos.z,Pe);const le=Math.hypot(Pe.x,Pe.z);le>.05&&(p.sleighDirX=Pe.x/le,p.sleighDirZ=Pe.z/le)}p.yaw=Math.atan2(p.sleighDirX,p.sleighDirZ),p.state="SLEIGH_MOUNT",p.stateTimer=.5}else p.state="SLEIGH_WALK_UP",p.yaw=Math.atan2(p.sleighTopX-p.pos.x,p.sleighTopZ-p.pos.z);Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.4)}else if(p.state==="QUEUE_UP"){if(p.pos.copy(va),re&&re.active)for(const Tt of re.carriers){if(Tt.side!=="up"||Tt.riders.length>0)continue;const le=g(re,Tt,Ft,Yt);if(le<.0045){Tt.riders.push(p),p.carrier=Tt,p.prevU=le,p.state="RIDE_UP";break}}Kt=p.id===Ct||!ct||ct.isInVisualView(p.pos,1.2)}if(p.walkAmp+=(Jt-p.walkAmp)*Math.min(1,M*10),p.climbMix+=(J-p.climbMix)*Math.min(1,M*10),!Kt){p.wasVisible&&(me.setMatrixAt(p.slot,Cn),p.isSleigher&&je&&je.setMatrixAt(p.sleighSlot,Cn),p.isTempSleigher&&Zn&&Zn.setMatrixAt(p.tempHornSlot,Cn),Jn.visible&&(Jn.setMatrixAt(p.slot,Cn),Di.setMatrixAt(p.slot,Cn)),p.wasVisible=!1,St=!0);continue}p.wasVisible=!0,St=!0,It[p.slot*4]=p.walkPhase,It[p.slot*4+1]=p.walkAmp,It[p.slot*4+2]=p.isSleigher&&p.state==="SLEIGH_WALK_UP"?-1:p.climbMix,It[p.slot*4+3]=At>0?At:-p.squatAmt;const ie=p.scale||1;if(zn.set(.8*ie,ie,.8*ie),p.state==="TOWER_FALL")Fn.set(p.fallLieAngle,p.yaw,p.roll,"YXZ"),Fe.setFromEuler(Fn),ta.set(0,-.18,0).applyQuaternion(Fe).add(p.pos),ta.y+=.18,Hn.compose(ta,Fe,zn);else if(p.state==="TOWER_LYING"||p.state==="TOWER_GETUP"&&p.fallLieAngle!==0){n(p.pos.x,p.pos.z,Pe);const Tt=Math.min(1,Math.abs(p.fallLieAngle)/1.48);qo.setFromUnitVectors(Jo,Pe),Zl.identity().slerp(qo,Tt),wa.setFromAxisAngle(Jo,p.yaw),Er.setFromAxisAngle(mm,p.fallLieAngle),Fe.copy(Zl).multiply(wa).multiply(Er),ta.copy(p.pos).addScaledVector(Pe,.048*Tt),Hn.compose(ta,Fe,zn)}else if(p.isSleigher&&(p.state==="SLEIGH_RIDE_DOWN"||p.state==="SLEIGH_SHARP_TURN"||p.state==="SLEIGH_MOUNT"||p.state==="SLEIGH_STOP"&&At>0))n(p.pos.x,p.pos.z,Pe),qo.setFromUnitVectors(Jo,Pe),wa.setFromAxisAngle(Jo,p.yaw),Fe.copy(qo).multiply(wa),p.state==="SLEIGH_STOP"&&p.sleighFalling&&(Fn.set(p.fallLieAngle*.45,0,p.roll,"YXZ"),Er.setFromEuler(Fn),Fe.multiply(Er)),je&&($e.set(.864,.864,.864),Hn.compose(p.pos,Fe,$e),je.setMatrixAt(p.sleighSlot,Hn)),ta.copy(p.pos).addScaledVector(Pe,.046),Hn.compose(ta,Fe,zn);else{const Tt=p.state==="TOWER_WATCH"?-.32:p.roll;Fn.set(0,p.yaw,Tt,"YXZ"),Fe.setFromEuler(Fn),Hn.compose(p.pos,Fe,zn),p.isSleigher&&je&&(Ta.set(0,.458*ie,.023*ie).applyQuaternion(Fe).add(p.pos),Ar.set(0,p.yaw,Math.PI,"YXZ"),Aa.setFromEuler(Ar),$e.set(.864,.864,.864),Hn.compose(Ta,Aa,$e),je.setMatrixAt(p.sleighSlot,Hn),Hn.compose(p.pos,Fe,zn))}if(me.setMatrixAt(p.slot,Hn),p.isTempSleigher&&Zn)if(At>=1.5){const Tt=ue.clamp(At-2,0,1);Ff.makeRotationX(-Tt*1.32),_l.makeTranslation(0,.019,0).multiply(Ff).multiply(hh.makeTranslation(0,-.152,0)),_l.premultiply(Hn),Zn.setMatrixAt(p.tempHornSlot,_l)}else Zn.setMatrixAt(p.tempHornSlot,Hn);if(zn.set(1,1,1),Jn.visible){const Tt=p.state==="CLIMB_UP"||p.state==="CLIMB_DOWN",le=p.state==="WALK_OUT"||p.state==="VIEWING"||p.state==="TOWER_WALK_IN"||p.state==="WALK_BACK"||p.state==="QUEUE_DOWN"||p.state==="QUEUE_UP"||p.state==="SLEIGH_WALK_UP",_e=p.state==="TOWER_WATCH"||p.state==="ELECTROCUTED";if(Tt)Ta.set(0,.315*ie,.045*ie).applyQuaternion(Fe).add(p.pos),Ar.set(.05,p.yaw,0,"YXZ"),Aa.setFromEuler(Ar),Hn.compose(Ta,Aa,zn),Jn.setMatrixAt(p.slot,Hn),Di.setMatrixAt(p.slot,Cn);else if(le||_e){const Ce=le?Math.sin(p.walkPhase)*.48*p.walkAmp:.32,ze=(_e?.093:.058)*ie,jt=(_e?.148:.258-.125*Math.cos(Ce))*ie,Ne=(_e?.018:-.125*Math.sin(Ce))*ie;Ta.set(ze,jt,Ne).applyQuaternion(Fe).add(p.pos);const Re=_e?.04:.2-Ce*.45,qe=_e?0:p.yaw;Ar.set(Re,qe,0,"YXZ"),Aa.setFromEuler(Ar),Hn.compose(Ta,Aa,zn),Jn.setMatrixAt(p.slot,Hn),Ta.add(Yt.set(0,0,.022).applyQuaternion(Aa)),Hn.compose(Ta,Aa,zn),Di.setMatrixAt(p.slot,Hn)}else Jn.setMatrixAt(p.slot,Cn),Di.setMatrixAt(p.slot,Cn)}}if(St&&(me.instanceMatrix.needsUpdate=!0,Te.needsUpdate=!0,je&&(je.instanceMatrix.needsUpdate=!0),Zn&&(Zn.instanceMatrix.needsUpdate=!0),Jn.visible&&(Jn.instanceMatrix.needsUpdate=!0,Di.instanceMatrix.needsUpdate=!0)),xh&&xh(M,et,Ot),h){for(let xt=0;xt<hn;xt++){const p=et*28+xt*1.73,At=.08+xt*.37%.16,Jt=.1+xt*.29%.26;$e.set(h.pos.x+Math.cos(p)*At,h.pos.y+Jt+Math.sin(p*1.7)*.06,h.pos.z+Math.sin(p)*At),Fn.set(Math.sin(p*2.1)*1.2,p,Math.cos(p*1.9)*1.2,"YXZ"),Fe.setFromEuler(Fn),zn.setScalar(1+.75*Math.sin(et*40+xt)),Hn.compose($e,Fe,zn),en.setMatrixAt(xt,Hn)}zn.setScalar(1),en.instanceMatrix.needsUpdate=!0,fh=!0}else if(fh){for(let xt=0;xt<hn;xt++)en.setMatrixAt(xt,Cn);en.instanceMatrix.needsUpdate=!0,fh=!1}if(rn&&Tr>0){Tr=Math.max(0,Tr-M);const xt=dh-Tr,p=Tr/dh;if(Tn){Tn.position.set(Kl.x,Kl.y+1.8,Kl.z);const At=Math.exp(-xt*4.5)*44,Jt=p*(10+4.5*Math.sin(et*29));Tn.intensity=At+Jt}if(_n)if(xt<1.35){const At=xt/1.35,Jt=.4+Math.pow(At,.65)*11.5;_n.scale.set(Jt,1-At*.55,Jt),_n.material.opacity=Math.max(0,(1-At)*.92),_n.visible=!0}else _n.visible=!1;if(nn)if(xt<.78){const At=xt/.78,Jt=At<.18?.8+At/.18*3.8:4.6*(1-(At-.18)/.82);nn.scale.setScalar(Math.max(.05,Jt)),nn.rotation.y+=M*4.5,nn.material.opacity=Math.max(0,1-At*At),nn.visible=!0}else nn.visible=!1;if(Ue){for(let At=0;At<Ql.length;At++){const Jt=Ql[At];Jt.vx*=Math.max(0,1-M*.72),Jt.vz*=Math.max(0,1-M*.72),Jt.vy=Jt.vy*Math.max(0,1-M*.45)+.18*M,Jt.x+=Jt.vx*M,Jt.y+=Jt.vy*M,Jt.z+=Jt.vz*M;const J=Math.min(1,xt*2.8),Kt=Math.min(1,p*2.2);$e.set(Jt.x,Jt.y,Jt.z),Fn.set(et*.8+Jt.seed,et*1.1+Jt.seed*1.7,Jt.seed,"YXZ"),Fe.setFromEuler(Fn),zn.setScalar(Math.max(.02,Jt.baseScale*J*Kt*(1+xt*.22))),Hn.compose($e,Fe,zn),Ue.setMatrixAt(At,Hn);const ie=Math.min(1,(xt+(1-Jt.heatBias)*.6)/2.3);ie<.42?mh.lerpColors(vm,Hf,ie/.42):mh.lerpColors(Hf,Mm,(ie-.42)/.58),Ue.setColorAt(At,mh)}zn.setScalar(1),Ue.instanceMatrix.needsUpdate=!0,Ue.instanceColor&&(Ue.instanceColor.needsUpdate=!0)}for(let At=0;At<$l.length;At++){const Jt=$l[At];Jt.vy-=4.2*M,Jt.x+=Jt.vx*M,Jt.y+=Jt.vy*M,Jt.z+=Jt.vz*M;const J=e(Jt.x,Jt.z);Jt.y<J+.05&&(Jt.y=J+.05,Jt.vx*=.62,Jt.vz*=.62,Jt.vy=Math.abs(Jt.vy)*.36),Jt.rx+=M*10,Jt.ry+=M*8.5,$e.set(Jt.x,Jt.y,Jt.z),Fn.set(Jt.rx,Jt.ry,Jt.rx*.7,"YXZ"),Fe.setFromEuler(Fn),zn.setScalar(Jt.scale*Math.min(1,p*1.9)),Hn.compose($e,Fe,zn),rn.setMatrixAt(At,Hn)}zn.setScalar(1),rn.instanceMatrix.needsUpdate=!0,jl=!0}else if(rn&&Rt){if(Tn&&(Tn.intensity=0),_n&&(_n.visible=!1),nn&&(nn.visible=!1),ph){for(let Kt=0;Kt<xn;Kt++)rn.setColorAt(Kt,Kt%2===0?new Ut(5.5,.55,.08):new Ut(4.8,1.35,.14));if(rn.instanceColor&&(rn.instanceColor.needsUpdate=!0),Ue){for(let Kt=0;Kt<ii;Kt++)Ue.setMatrixAt(Kt,Cn);Ue.instanceMatrix.needsUpdate=!0}ph=!1}const xt=-Math.sin(Rt.yaw),p=-Math.cos(Rt.yaw),At=-p,Jt=xt,J=Math.min(2.2,.8+(Rt.sleighSpeed-5)*.45);for(let Kt=0;Kt<xn;Kt++){const ie=(et*7.5+Kt*.31)%1,Tt=ie*.85*J,le=Math.sin(et*36+Kt*2.1)*(.04+ie*.1),_e=.04+ie*.24*J;$e.set(Rt.pos.x+xt*Tt+At*le,Rt.pos.y+_e,Rt.pos.z+p*Tt+Jt*le),Fn.set(et*9+Kt,Kt*1.3,et*7,"YXZ"),Fe.setFromEuler(Fn),zn.setScalar((1.1-ie*.85)*(.85+.35*J)*.65),Hn.compose($e,Fe,zn),rn.setMatrixAt(Kt,Hn)}zn.setScalar(1),rn.instanceMatrix.needsUpdate=!0,jl=!0}else if(rn&&jl){for(let xt=0;xt<xn;xt++)rn.setMatrixAt(xt,Cn);if(rn.instanceMatrix.needsUpdate=!0,Ue){for(let xt=0;xt<ii;xt++)Ue.setMatrixAt(xt,Cn);Ue.instanceMatrix.needsUpdate=!0}_n&&(_n.visible=!1),nn&&(nn.visible=!1),Tn&&(Tn.intensity=0),jl=!1}}}const Em=new Xo(new y(0,35,0),320);for(const M of[fn,ri,Mi,F,ft,me,je,Jn,Lt,kt,ut,Me,we,yn])M.boundingSphere=Em;const Tm=[Mi,F,ft,fn,ri,me,ut,Me,we,Lt,kt,yn];function Am(M,et){return et==null||et<0?-1:M===yn?Ea==="summer"&&et<Je.length?et:-1:Ea==="summer"?-1:M===Mi?tn.std[et]??-1:M===F?tn.aero[et]??-1:M===ft?tn.snb[et]??-1:M===fn?Es[et]??-1:M===ri?Ts[et]??-1:M===me?et<wo.length?kn.length+et:-1:M===ut?wn.std[et]??-1:M===Me?wn.aero[et]??-1:M===we?wn.snb[et]??-1:M===Lt?Nn[et]??-1:M===kt?Xi[et]??-1:-1}function Cm(){return Ea==="summer"?Je:bo}function Pm(M){var Ot,ct,Ct,ne,zt;if(Ea==="summer")return Je[M]?`Riding ${((Ot=f[0])==null?void 0:Ot.name)||"Lift"}`:"";const et=bo[M];if(!et)return"";if(et.isPedestrian){if(et.state==="RIDE_UP"||et.state==="RIDE_DOWN")return`Riding ${((ct=f[0])==null?void 0:ct.name)||"Chairlift"}`;if(et.state==="WALK_OUT")return"Walking to High West";if(et.state==="VIEWING")return"Enjoying High West view";if(et.state==="TOWER_WALK_IN")return"Approaching Radio Tower";if(et.state==="CLIMB_UP"||et.state==="CLIMB_DOWN")return"Climbing Radio Tower";if(et.state==="TOWER_WATCH")return"Watching horizon from tower";if(et.state==="ELECTROCUTED")return"Electrocuted on tower!";if(et.state==="TOWER_FALL")return"Falling from Radio Tower";if(et.state==="TOWER_LYING"||et.state==="TOWER_GETUP")return"Recovering on snow";if(et.state==="WALK_BACK")return"Walking back to Chairlift";if(et.state==="QUEUE_DOWN"||et.state==="QUEUE_UP"||et.state==="VALLEY_WAIT")return"Waiting for Chairlift";if(et.state==="SLEIGH_WALK_UP")return"Carrying sleigh to summit";if(et.state==="SLEIGH_MOUNT")return et.isTempSleigher?"temp_slaigher mounting":"Getting on sleigh";if(et.state==="SLEIGH_RIDE_DOWN"||et.state==="SLEIGH_SHARP_TURN"){const Pt=Math.round((et.sleighSpeed||0)*36);return et.isTempSleigher?`temp_slaigher (${Pt} km/h)`:et.isCenterExpSleigher?`Center sleigh experiment (${Pt} km/h)`:`Sledding down slope (${Pt} km/h)`}return et.state==="SLEIGH_ANNIHILATED"?"Annihilated at 180+ km/h!":et.state==="SLEIGH_VANISHED"?et.isTempSleigher?"temp_slaigher vanished in snow dust":"Vanished in snow dust":et.state==="SLEIGH_IDLE"?"Idle sleigher":et.state==="SLEIGH_STOP"?et.isTempSleigher?"temp_slaigher tumbling":"Stopping near forest":"Walking"}return et.state==="ANNIHILATED"?"Annihilated by 180+ km/h sleigh!":et.state==="RIDING"?`Riding ${((Ct=f[et.liftId])==null?void 0:Ct.name)||"Lift"}`:et.state==="EXIT_GUIDE"?`Exiting ${((ne=f[et.liftId])==null?void 0:ne.name)||"Lift"}`:et.state==="QUEUE_MID"?"Waiting at 12-та станція":et.state==="QUEUE"?`Queuing at ${((zt=f[et.liftId])==null?void 0:zt.name)||"Lift"}`:et.state==="FALLING"?et.fallPhase==="SQUAT_LYING"||et.fallPhase==="RIGHTING"?"Getting up":"Fallen":et.state==="BRAKING"?"Braking":et.state==="RESTING"?"Resting":et.isSnowboarder?"Snowboarding":"Skiing"}return{group:Ki,updateSkiers:bm,skiers:kn,pedestrians:wo,summerRiders:Je,getActivePeople:Cm,setSeason:Sm,setNightGlow:ym,pickableMeshes:Tm,resolveSkierId:Am,getSkierStatus:Pm,summonSleigherAt:Wf,defocusTempSleigher:Xf}}function Lp(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new eh(e);return o.colorSpace=Rs,o}function cw(i,t,e=!1){const n=new ls,s=Lp(.24),o=new ls,a=[],r=new S0({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let L=0;L<l;L++){const b=L/l*Math.PI*2+L%3*.19,S=165+L%5*45,U=new Dx(r),Y=90+L%4*35;U.scale.set(Y*1.8,Y*.55,1);const Z=Math.cos(b)*S,Q=Math.sin(b)*S,nt=6+L%4*3.5;U.position.set(Z,nt,Q),o.add(U),a.push({sp:U,x0:Z,z0:Q,phase:L*.7,speed:.14+L%3*.04})}n.add(o);const c=e?900:2200,u=new Float32Array(c*3),f=new Float32Array(c),g=new Float32Array(c),x=i*1.15,_=t*1.15;for(let L=0;L<c;L++)u[L*3+0]=(Math.random()-.5)*x,u[L*3+1]=2+Math.random()*88,u[L*3+2]=(Math.random()-.5)*_,f[L]=1.8+Math.random()*1.6,g[L]=Math.random()*Math.PI*2;const v=new ai;v.setAttribute("position",new Ze(u,3)),v.setAttribute("aVel",new Ze(f,1)),v.setAttribute("aPhase",new Ze(g,1));const d={value:0},m={value:new y(x,90,_)},A=new E0({map:Lp(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});A.customProgramCacheKey=()=>"winter_snow_gpu_v1",A.onBeforeCompile=L=>{L.uniforms.uTime=d,L.uniforms.uSnowSpan=m,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const C=new T0(v,A);C.frustumCulled=!1,n.add(C);let w=0;function P(L){w+=L;for(const b of a)b.sp.position.x=b.x0+Math.sin(w*b.speed+b.phase)*14,b.sp.position.z=b.z0+Math.cos(w*b.speed*.8+b.phase)*10;d.value=w}function R(L,b,S){L&&r.color.copy(L),typeof S=="number"&&(r.opacity=S),b&&A.color.copy(b)}function z(L){const b=Math.max(0,Math.min(1,L));A.opacity=.78*b,C.visible=b>.005}return{group:n,updateAtmosphere:P,setTimeColors:R,setSnowOpacity:z}}const hw=`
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
`;function fw(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),a=new Float32Array(n*2),r=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n);r.fill(-1e3);const f=new Uint16Array(s);for(let Z=0;Z<e;Z++){const Q=Z*4,nt=Z*6;f[nt]=Q,f[nt+1]=Q+1,f[nt+2]=Q+2,f[nt+3]=Q,f[nt+4]=Q+2,f[nt+5]=Q+3}const g=new ai,x=new Ze(o,3);x.setUsage(po);const _=new Ze(a,2);_.setUsage(po);const v=new Ze(r,1);v.setUsage(po);const d=new Ze(l,1);d.setUsage(po);const m=new Ze(c,1);m.setUsage(po);const A=new Ze(u,1);A.setUsage(po),g.setAttribute("position",x),g.setAttribute("aUvW",_),g.setAttribute("aBirth",v),g.setAttribute("aAlpha",d),g.setAttribute("aMode",m),g.setAttribute("aSlip",A),g.setIndex(new Ze(f,1)),g.boundingSphere=new Xo(new y(0,30,0),340);const C=new ds({vertexShader:hw,fragmentShader:uw,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!1,blending:jp,blendEquation:la,blendSrc:$c,blendDst:kl,blendEquationAlpha:la,blendSrcAlpha:Kp,blendDstAlpha:kl,depthTest:!0,depthWrite:!1,side:io,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),w=new sn(g,C);w.name="CarvedSkiTrails",w.frustumCulled=!1,w.renderOrder=-1;let P=0,R=-1,z=0;const L=[x,_,v,d,m,A];function b(Z,Q,nt,j){return t?t(Z,Q)+.014+j:nt+.014}function S(Z,Q,nt,j,lt,X,N,B,G,ot,st,K,W=!1,rt=0,_t=0,dt=null,bt=null,ht=null,tt=null,ee=null){const V=j-Z,E=X-nt,Mt=Math.hypot(V,E);if(Mt<.02||Mt>3.5)return!1;const yt=1/Mt,Et=V*yt,Nt=E*yt,qt=-Nt,Gt=Et;let I=qt,T=Gt;if(ee!==null&&Number.isFinite(ee)){const on=Math.sin(ee),mn=Math.cos(ee);on*Et+mn*Nt>.85&&(I=-mn,T=on)}const H=B*.5,O=j-I*H,at=X-T*H,D=j+I*H,it=X+T*H,mt=t?t(j,X):lt,pt=t?Math.max(0,lt-mt-.016):0,Ht=b(O,at,lt,pt),wt=b(D,it,lt,pt);let oe=!!(dt&&bt),ye=0,Le=0,ce=0,se=0,fe=0,Ee=0;if(oe){ye=dt.x,Le=dt.y,ce=dt.z,se=bt.x,fe=bt.y,Ee=bt.z;const on=(O-ye)*Et+(at-ce)*Nt,mn=(D-se)*Et+(it-Ee)*Nt;(on<=.005||mn<=.005)&&(oe=!1)}if(!oe){const on=N*.5;ye=Z-qt*on,ce=nt-Gt*on,se=Z+qt*on,Ee=nt+Gt*on;const mn=t?t(Z,nt):Q,Xe=t?Math.max(0,Q-mn-.016):0;Le=b(ye,ce,Q,Xe),fe=b(se,Ee,Q,Xe)}const q=P*4,Zt=q*3,vt=q*2;o[Zt]=ye,o[Zt+1]=Le,o[Zt+2]=ce,o[Zt+3]=se,o[Zt+4]=fe,o[Zt+5]=Ee,o[Zt+6]=D,o[Zt+7]=wt,o[Zt+8]=it,o[Zt+9]=O,o[Zt+10]=Ht,o[Zt+11]=at;const Xt=Math.max(.01,Math.hypot(se-ye,Ee-ce)),ae=Math.max(.01,B);a[vt]=0,a[vt+1]=Xt,a[vt+2]=Xt,a[vt+3]=Xt,a[vt+4]=ae,a[vt+5]=ae,a[vt+6]=0,a[vt+7]=ae,r[q]=st,r[q+1]=st,r[q+2]=K,r[q+3]=K;const te=oe?G:0;l[q]=te,l[q+1]=te,l[q+2]=ot,l[q+3]=ot;const De=W?1:0;return c[q]=De,c[q+1]=De,c[q+2]=De,c[q+3]=De,u[q]=rt,u[q+1]=rt,u[q+2]=_t,u[q+3]=_t,ht&&ht.set(O,Ht,at),tt&&tt.set(D,wt,it),z===0&&(R=P),z=Math.min(e,z+1),P=(P+1)%e,!0}function U(Z){if(C.uniforms.uTime.value=Z,z>0){const Q=z>=e,nt=Q?0:R,j=Q?e:Math.min(z,e-R),lt=Q?0:z-j;for(let X=0;X<L.length;X++){const N=L[X],B=4*N.itemSize;N.clearUpdateRanges(),N.addUpdateRange(nt*B,j*B),lt>0&&N.addUpdateRange(0,lt*B),N.needsUpdate=!0}z=0,R=-1}}function Y(Z,Q){Z&&C.uniforms.uFogColor.value.copy(Z),Q&&C.uniforms.uTint.value.copy(Q)}return{mesh:w,addTrailSegment:S,update:U,setTimeColors:Y}}const dw=`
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
`;function mw(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),r=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);a.fill(-1e3),r.fill(.5);const u=new ai,f=(U,Y)=>{const Z=new Ze(U,Y);return Z.setUsage(po),Z},g=f(s,3),x=f(o,3),_=f(a,1),v=f(r,1),d=f(l,1),m=f(c,1);u.setAttribute("position",g),u.setAttribute("aVel",x),u.setAttribute("aBirth",_),u.setAttribute("aLife",v),u.setAttribute("aSize",d),u.setAttribute("aAlpha",m),u.boundingSphere=new Xo(new y(0,35,0),340);const A=new ds({vertexShader:dw,fragmentShader:pw,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1}),C=new T0(u,A);C.name="SnowSprayParticles",C.frustumCulled=!1,C.renderOrder=3;let w=0,P=-1,R=0;const z=[g,x,_,v,d,m];function L(U,Y,Z,Q,nt,j,lt,X,N,B){const G=w,ot=G*3;s[ot]=U,s[ot+1]=Y,s[ot+2]=Z,o[ot]=Q,o[ot+1]=nt,o[ot+2]=j,a[G]=B,r[G]=X,l[G]=lt,c[G]=N,R===0&&(P=w),R=Math.min(t,R+1),w=(w+1)%t}function b(U,Y){if(A.uniforms.uTime.value=U,Y>0&&(A.uniforms.uViewportH.value=Y),R>0){const Z=R>=t,Q=Z?0:P,nt=Z?t:Math.min(R,t-P),j=Z?0:R-nt;for(let lt=0;lt<z.length;lt++){const X=z[lt],N=X.itemSize;X.clearUpdateRanges(),X.addUpdateRange(Q*N,nt*N),j>0&&X.addUpdateRange(0,j*N),X.needsUpdate=!0}R=0,P=-1}}function S(U,Y){U&&A.uniforms.uFogColor.value.copy(U),Y&&A.uniforms.uTint.value.copy(Y)}return{points:C,emit:L,update:b,setTimeColors:S,maxDist:e}}function ir(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let a=0,r=0;for(const c of i){const u=c.attributes.position.count;if(n.set(c.attributes.position.array,a*3),s.set(c.attributes.normal.array,a*3),c.index){const f=c.index.array;for(let g=0;g<f.length;g++)o[r+g]=f[g]+a;r+=f.length}else{for(let f=0;f<u;f++)o[r+f]=a+f;r+=u}a+=u}const l=new ai;return l.setAttribute("position",new Ze(n,3)),l.setAttribute("normal",new Ze(s,3)),l.setIndex(new Ze(o,1)),l}function du(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Uint32Array(e);let r=0,l=0;for(const u of i){const f=u.attributes.position.count;if(n.set(u.attributes.position.array,r*3),s.set(u.attributes.normal.array,r*3),o.set(u.attributes.color.array,r*3),u.index){const g=u.index.array;for(let x=0;x<g.length;x++)a[l+x]=g[x]+r;l+=g.length}else{for(let g=0;g<f;g++)a[l+g]=r+g;l+=f}r+=f}const c=new ai;return c.setAttribute("position",new Ze(n,3)),c.setAttribute("normal",new Ze(s,3)),c.setAttribute("color",new Ze(o,3)),c.setIndex(new Ze(a,1)),c}function gw(i,t,e,n,s,o){const a=new We(t,e,n);a.applyMatrix4(o);const r=a.attributes.position.count,l=new Float32Array(r*3);for(let c=0;c<r;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;a.setAttribute("color",new Ze(l,3)),i.push(a)}function Yl(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;return i.setAttribute("color",new Ze(n,3)),i}function sr(i,t,e,n,s,o=null){const a=new We(t,e,n);a.applyMatrix4(s),o&&Yl(a,o),i.push(a)}function xw(i,t,e,n,s,o,a=null){const r=t*.5,l=e*.5,c=s+n,u=new Float32Array([-r,s,l,-r,c,0,-r,s,-l,r,s,-l,r,c,0,r,s,l]),f=new ai;f.setAttribute("position",new Ze(u,3)),f.computeVertexNormals(),f.applyMatrix4(o),a&&Yl(f,a),i.push(f)}function _w(i,t,e,n,s,o,a,r=null){const l=[[0,e,s],[t,e,o],[t,0,s],[t,-e,o],[0,-e,s],[-t,-e,o],[-t,0,s],[-t,e,o]],c=[];for(let f=0;f<8;f++){const[g,x,_]=l[f],[v,d,m]=l[(f+1)%8];c.push(g,n,x,v,n,d,v,m,d,g,n,x,v,m,d,g,_,x)}const u=new ai;u.setAttribute("position",new li(c,3)),u.computeVertexNormals(),u.applyMatrix4(a),r&&Yl(u,r),i.push(u)}function Ip(i,t,e,n,s,o,a,r,l=null){const c=n+o,u=c+a,f=n,g=n+a,x=n+s,_=x+a,v=[[0,e,f,g],[t,e,x,_],[t,0,f,g],[t,-e,x,_],[0,-e,f,g],[-t,-e,x,_],[-t,0,f,g],[-t,e,x,_]],d=[];for(let A=0;A<8;A++){const[C,w,P,R]=v[A],[z,L,b,S]=v[(A+1)%8];d.push(0,u,0,C,R,w,z,S,L),d.push(0,c,0,z,b,L,C,P,w),d.push(C,P,w,z,b,L,z,S,L,C,P,w,z,S,L,C,R,w)}const m=new ai;m.setAttribute("position",new li(d,3)),m.computeVertexNormals(),m.applyMatrix4(r),l&&Yl(m,l),i.push(m)}function or(i,t,e,n,s,o=5,a=null){const r=new y().subVectors(e,t),l=r.length();if(l<1e-4)return;const c=new Ai(s,n,l,o),u=new y().addVectors(t,e).multiplyScalar(.5),f=new Oi().setFromUnitVectors(new y(0,1,0),r.normalize());c.applyMatrix4(new Pn().compose(u,f,new y(1,1,1))),a&&Yl(c,a),i.push(c)}const vw=`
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
`;function yw(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new Xl(1,1),s=new Zx;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),a=new Float32Array(e),r=new Float32Array(e);let l=0;for(let f=0;f<i.length;f++){const g=i[f];for(let x=0;x<t;x++)o[l*3]=g.x,o[l*3+1]=g.y,o[l*3+2]=g.z,a[l]=(x/t+f*.173%1)%1,r[l]=(f*19+x*37)%97/97,l++}s.setAttribute("aOrigin",new us(o,3)),s.setAttribute("aPhase",new us(a,1)),s.setAttribute("aSeed",new us(r,1)),s.boundingSphere=new Xo(new y(0,35,0),340);const c=new ds({vertexShader:vw,fragmentShader:Mw,uniforms:{uTime:{value:0},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1}),u=new sn(s,c);return u.name="HutChimneySmoke",u.frustumCulled=!1,u.renderOrder=3,{mesh:u,mat:c}}function ww(i,t,e,n=null,s={}){const o=!!(s!=null&&s.enableExpHutBreak),a=new ls;a.name="TrostianLandmarks";const r=[],l=[],c=[],u=[],f=[],g=[],x=[],_=[],v=[],d=new Oi,m=new y(1,1,1),A=new Pn;new y;const C=new Gs,w=["#563d2b","#4d3727","#5f4430","#483426"].map(V=>new Ut(V)),P=new Ut("#3d3834"),R=new Ut("#2e2118"),z=new Ut,L=new Ut,b=i.huts||[],S=V=>{let E=0;for(let Mt=0;Mt<V.length;Mt++)E+=V[Mt].attributes.position.count;return E};for(let V=0;V<b.length;V++){const E=o?S(r):0,Mt=o?S(l):0,yt=o?S(c):0,Et=o?S(u):0;try{const Nt=b[V],[qt,,Gt]=Nt.pos,I=e(qt,Gt),T=Nt.length_u,H=Nt.width_u,O=Nt.height_u,at=Nt.yaw||0;z.copy(w[V%w.length]),L.copy(z).multiplyScalar(.86);const D=new Pn().compose(new y(qt,I,Gt),d.setFromAxisAngle(new y(0,1,0),at),m),it=(vt,Xt,ae,te,De,on,mn,Xe=0,Ge=0,Se=0,Rn=null)=>{C.set(Xe,Ge,Se,"YXZ"),A.compose(new y(Xt,ae,te),new Oi().setFromEuler(C),m),A.premultiply(D),sr(vt,De,on,mn,A,Rn)};if(Nt.roof_style==="inverted"){it(r,0,-.24,0,T*1.02,.58,H*1.02,0,0,0,P),it(r,0,O*.5+.03,0,T*.96,O,H*.96,0,0,0,z);const vt=T*.48,Xt=H*.48,ae=1.18,te=vt*ae,De=Xt*ae,on=O+.02,mn=.32,Xe=.09,Ge=1/ae,Se=on+(1-Ge)*Xe,Rn=Se+Ge*mn;_w(r,vt,Xt,O+.02,Se,Rn,D,z),Ip(r,te,De,on-.01,mn,Xe,.045,D,L),Ip(c,te*1.03,De*1.03,on+.032,mn,Xe,.058,D);const Wn=.46,un=.36,Ni=H*.72,ti=T*.48+Wn*.5-.03,Ln=-H*.08,ei=.26,_i=(Wn+.12)/Math.cos(ei),wi=un+.05;it(r,ti,-.22,Ln,Wn*1.04,.56,Ni*1.04,0,0,0,P),it(r,ti,un*.5+.03,Ln,Wn,un,Ni,0,0,0,z),it(r,ti+.02,wi,Ln,_i,.036,Ni*1.12,0,0,-ei,L),it(c,ti+.02,wi+.036,Ln,_i*1.04,.05,Ni*1.14,0,0,-ei);const Fi=O*.68+.03;for(const Mi of[-T*.31,-T*.15])it(u,Mi,Fi,H*.485,.17,.14,.02);for(const Mi of[T*.11,T*.24,T*.37])it(u,Mi,Fi,H*.485,.11,.11,.02);for(const Mi of[-T*.28,0,T*.28])it(u,Mi,Fi,-H*.485,.15,.13,.02);it(r,-T*.25,O*.26+.03,H*.485,.38,O*.46,.03,0,0,0,R),it(r,ti,un*.38+.03,Ln+Ni*.505,.14,un*.68,.025,0,0,0,R);const ts=T*.24,Ii=-H*.2,Si=Math.abs(ts)/te,vn=Math.abs(Ii)/De,ri=on+(1-Math.max(Si,vn))*Xe+Math.min(Si,vn)*mn+.16;it(l,ts,ri,Ii,.065,.28,.065),Nt.has_smoke!==!1&&v.push(new y(ts,ri+.16,Ii).applyMatrix4(D));continue}it(r,0,-.22,0,T*1.02,.56,H*1.02,0,0,0,P),it(r,0,O*.5+.03,0,T*.96,O,H*.96,0,0,0,z);const mt=.5,pt=H*.62,Ht=Math.sin(mt)*pt*.5,wt=Math.cos(mt)*pt*.5,oe=O+.02+Ht;xw(r,T*.96,H*.96,Ht*1.9,O+.02,D,z),it(r,0,oe,-wt,T*1.12,.04,pt,-mt,0,0,L),it(r,0,oe,wt,T*1.12,.04,pt,mt,0,0,L),it(c,0,oe+.038,-wt,T*1.14,.055,pt*1.04,-mt,0,0),it(c,0,oe+.038,wt,T*1.14,.055,pt*1.04,mt,0,0),it(c,0,O+.05+Ht*2,0,T*1.14,.055,.1);const ye=Math.min(.18,T*.22),Le=Math.min(.16,O*.34),ce=O*.55+.03,se=T>1.1?2:1;for(let vt=0;vt<se;vt++){const Xt=se===1?T*.18:vt===0?-T*.24:T*.24;it(u,Xt,ce,H*.485,ye,Le,.02),it(u,Xt,ce,-H*.485,ye,Le,.02)}const fe=se===2?0:-T*.18;it(r,fe,O*.34+.03,H*.485,Math.min(.16,T*.18),O*.58,.025,0,0,0,R);const Ee=T*.22,q=oe+Ht+.1,Zt=-H*.14;it(l,Ee,q,Zt,.065,.28,.065),Nt.has_smoke!==!1&&v.push(new y(Ee,q+.16,Zt).applyMatrix4(D))}finally{o&&(f[V]={wood:[E,S(r)],dark:[Mt,S(l)],snow:[yt,S(c)],win:[Et,S(u)]})}}const U=i.mid_station;if(U!=null&&U.platform_pos||U!=null&&U.board_pos){const[V,,E]=U.platform_pos||U.board_pos,Mt=U.platform_width_u||1,yt=U.platform_depth_u||.72,Et=.48,Nt=U.platform_yaw??.29,qt=e(V,E)+.14,Gt=new We(Mt,Et,yt),I=Jy(n),T=new sn(Gt,I);T.name="MidStationPlatform",T.position.set(V,qt-Et*.5,E),T.rotation.y=Nt,T.castShadow=!0,T.receiveShadow=!0,a.add(T)}if(i.radio_tower){const V=i.radio_tower,[E,,Mt]=V.pos,yt=e(E,Mt),Et=V.height_u||5,Nt=V.base_half_u||.34,qt=.09,Gt=6,I=(D,it,mt)=>{const pt=ue.lerp(Nt,qt,D);return new y(E+it*pt,yt+D*Et,Mt+mt*pt)},T=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[D,it]of T){const mt=new y(E+D*(Nt+.03),yt-.35,Mt+it*(Nt+.03)),pt=I(1,D,it);or(g,mt,pt,.032,.02,5)}for(let D=0;D<Gt;D++){const it=D/Gt,mt=(D+1)/Gt;for(let pt=0;pt<4;pt++){const[Ht,wt]=T[pt],[oe,ye]=T[(pt+1)%4],Le=I(it,Ht,wt),ce=I(it,oe,ye),se=I(mt,Ht,wt),fe=I(mt,oe,ye);or(g,se,fe,.016,.016,4),or(g,Le,fe,.012,.012,4),or(g,ce,se,.012,.012,4)}}for(const D of[.78,.94]){const it=yt+Et*D,mt=ue.lerp(Nt,qt,D)*2.55;A.makeTranslation(E,it,Mt),sr(g,mt,.03,mt,A);const pt=D>.9?4:3;for(let Ht=0;Ht<pt;Ht++){const wt=Ht/pt*Math.PI*2+D,oe=mt*.52;A.compose(new y(E+Math.cos(wt)*oe,it+.14,Mt+Math.sin(wt)*oe),d.setFromAxisAngle(new y(0,1,0),-wt),m),sr(x,.04,.24,.08,A)}}or(g,new y(E,yt+Et,Mt),new y(E,yt+Et+.68,Mt),.018,.008,5),A.makeTranslation(E+.56,yt+.12,Mt+.36),sr(g,.38,.34,.32,A);const H=new ql(.036,8,6),O=new $n({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),at=new sn(H,O);at.position.set(E,yt+Et+.69,Mt),a.add(at),a.userData.beaconMat=O}if(i.bridge){const V=i.bridge,E=new y(...V.p0),Mt=new y(...V.p1),yt=new y().subVectors(Mt,E),Et=Math.hypot(yt.x,yt.z),Nt=new y(yt.x/Et,0,yt.z/Et),qt=new y(-Nt.z,0,Nt.x),Gt=Math.atan2(Nt.x,Nt.z),I=V.width_u||.3,T=I*.5,H=Math.max(E.y,Mt.y),O=new y((E.x+Mt.x)*.5,H,(E.z+Mt.z)*.5),at=new Oi().setFromAxisAngle(new y(0,1,0),Gt),D=new Ut("#5c4330");A.compose(new y(O.x,H,O.z),at,m),sr(r,I,.055,Et,A,D),A.compose(new y(O.x,H+.042,O.z),at,m),sr(c,I*.88,.032,Et,A);const it=(pt,Ht=0,wt=0)=>new y(ue.lerp(E.x,Mt.x,pt)+qt.x*Ht,H+wt,ue.lerp(E.z,Mt.z,pt)+qt.z*Ht),mt=.14;for(const pt of[-1,1]){const Ht=pt*(T-.014);for(let wt=0;wt<5;wt++){const oe=.06+wt/4*.88;or(r,it(oe,Ht,-.02),it(oe,Ht,mt),.013,.013,4,D)}or(r,it(.06,Ht,mt),it(.94,Ht,mt),.012,.012,4,D)}}const Y=[],Z=[],Q=[],nt=new Ut,j=i.cars||[];for(let V=0;V<j.length;V++){const E=j[V],Mt=V===1||V===2,[yt,,Et]=E.pos,Nt=E.yaw||0,qt=E.length_u||.45,Gt=E.width_u||.19,I=E.height_u||.18,T=Math.sin(Nt),H=Math.cos(Nt),O=H,at=-T,D=e(yt,Et),it=e(yt+T*.18,Et+H*.18),mt=e(yt-T*.18,Et-H*.18),pt=e(yt+O*.08,Et+at*.08),Ht=e(yt-O*.08,Et-at*.08),wt=Math.atan2(mt-it,.36),oe=Math.atan2(pt-Ht,.16),ye=Math.max(D,.5*(it+mt),.5*(Ht+pt));C.set(wt,Nt,oe,"YXZ");const Le=new Pn().compose(new y(yt,ye,Et),d.setFromEuler(C),m),ce=(Zt,vt,Xt,ae,te,De,on,mn=!1)=>{A.makeTranslation(vt,Xt,ae),A.premultiply(Le),mn?gw(Zt,te,De,on,nt,A):sr(Zt,te,De,on,A)},se=Mt?Y:_,fe=Mt?Z:l,Ee=Mt?Q:u;nt.set(E.color||"#4a5d42"),ce(se,0,I*.42,0,Gt,I*.48,qt,!0),ce(se,0,I*.8,-qt*.07,Gt*.88,I*.38,qt*.54,!0),ce(fe,0,I*.78,-qt*.07,Gt*.9,I*.24,qt*.5);const q=I*.36;for(const Zt of[-1,1])for(const vt of[-1,1])ce(fe,Zt*(Gt*.46),q*.44,vt*(qt*.31),Gt*.14,q,q*1.15);ce(c,0,I*1.005,-qt*.07,Gt*.82,.018,qt*.48);for(const Zt of[-1,1])ce(Ee,Zt*(Gt*.32),I*.44,qt*.505,Gt*.18,I*.14,.015)}let lt=null;if(r.length>0){const V=new $n({color:16777215,vertexColors:!0,roughness:.86,metalness:.02});lt=new sn(du(r),V),lt.castShadow=!0,lt.receiveShadow=!0,a.add(lt)}let X=null,N=null;l.length>0&&(X=new $n({color:2959654,roughness:.88,metalness:.12}),N=new sn(ir(l),X),N.castShadow=!0,N.receiveShadow=!0,a.add(N));let B=null;if(c.length>0){const V=new $n({color:15857404,roughness:.62,metalness:.02});B=new sn(ir(c),V),B.castShadow=!0,B.receiveShadow=!0,a.add(B)}let G=null,ot=null;if(u.length>0&&(G=new $n({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3}),ot=new sn(ir(u),G),a.add(ot)),g.length>0){const V=t||new $n({color:8423826,roughness:.62,metalness:.45}),E=new sn(ir(g),V);E.castShadow=!0,E.receiveShadow=!0,a.add(E)}if(x.length>0){const V=new $n({color:13357786,roughness:.45,metalness:.2}),E=new sn(ir(x),V);E.castShadow=!0,a.add(E)}let st=null;if(_.length>0){st=new $n({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const V=new sn(du(_),st);V.castShadow=!0,V.receiveShadow=!0,a.add(V)}const K=new ls;if(K.name="WinterOnlyCars",Y.length>0&&st){const V=new sn(du(Y),st);V.castShadow=!0,V.receiveShadow=!0,K.add(V)}if(Z.length>0&&X){const V=new sn(ir(Z),X);V.castShadow=!0,V.receiveShadow=!0,K.add(V)}if(Q.length>0&&G){const V=new sn(ir(Q),G);K.add(V)}a.add(K);let W=null,rt=null;if(v.length>0){const V=yw(v);V.mesh&&(a.add(V.mesh),rt=V.mesh,W=V.mat)}function _t(V){if(W&&(W.uniforms.uTime.value=V),a.userData.beaconMat){const E=.7+1.3*Math.max(0,Math.sin(V*2.8));a.userData.beaconMat.emissiveIntensity=E}}function dt(V){G&&(G.emissiveIntensity=V)}function bt(V,E){W&&(V&&W.uniforms.uFogColor.value.copy(V),E&&W.uniforms.uTint.value.copy(E))}function ht(V){B&&(B.visible=!!V)}function tt(V){const E=V==="summer";rt&&(rt.visible=!E),K.visible=!E}function ee(V){if(!o)return;const E=f[V];if(!E)return;const Mt=(yt,Et)=>{if(!yt||!Et||Et[1]<=Et[0])return;const Nt=yt.geometry.attributes.position;Nt.array.fill(0,Et[0]*3,Et[1]*3),Nt.needsUpdate=!0};Mt(lt,E.wood),Mt(N,E.dark),Mt(B,E.snow),Mt(ot,E.win)}return{group:a,updateLandmarks:_t,setNightGlow:dt,setTimeColors:bt,setSnowVisible:ht,setSeason:tt,hideHut:ee}}function Sw(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function bw(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Dp(i,t,e){return i+bw(t-i)*e}function Fc(i,t,e,n,s,o){const a=new ls;a.position.set(e,s,n);const r=o?.054:.058,l=new We(.028,r,o?.03:.038);l.translate(0,-r*.5,0);const c=new sn(l,i);c.castShadow=!0,c.receiveShadow=!0,a.add(c);const u=new ls;u.position.set(0,-r,o?0:-.004),a.add(u);const f=o?.048:.05,g=new We(.022,f,.024);g.translate(0,-f*.5,0);const x=new sn(g,t);x.castShadow=!0,x.receiveShadow=!0,u.add(x);const _=new We(.025,.016,.034);_.translate(0,-f-.004,.008);const v=new sn(_,t);return v.castShadow=!0,u.add(v),{hip:a,knee:u,meshes:[c,x,v]}}function Ew(){const i=new ls;i.name="MountainDog";const t=new $n({color:"#b87c3c",roughness:.78,metalness:.03}),e=new $n({color:"#4b311d",roughness:.8,metalness:.03}),n=new $n({color:"#e0c294",roughness:.82,metalness:.02}),s=new $n({color:"#121114",roughness:.45,metalness:.08}),o=new $n({color:"#8c1f1f",roughness:.55,metalness:.08}),a=new Ko({colorWrite:!1,depthWrite:!1}),r=.108,l=new ls;l.position.set(0,r,0),i.add(l);const c=[],u=V=>(V.castShadow=!0,V.receiveShadow=!0,c.push(V),V),f=new sn(new ql(.24,8,6),a);f.position.set(0,.035,.01),l.add(f),c.push(f);const g=new We(.098,.086,.132),x=u(new sn(g,t));x.position.set(0,.006,.048),l.add(x);const _=new We(.09,.07,.052),v=u(new sn(_,n));v.position.set(0,-.005,.098),l.add(v);const d=new We(.084,.076,.122),m=u(new sn(d,t));m.position.set(0,.008,-.058),l.add(m);const A=new We(.092,.02,.142),C=u(new sn(A,e));C.position.set(0,.044,-.008),l.add(C);const w=new ls;w.position.set(0,.038,.096),l.add(w);const P=new Ai(.034,.046,.068,6);P.rotateX(.42);const R=u(new sn(P,t));R.position.set(0,.022,.015),w.add(R);const z=new Ai(.039,.042,.018,7);z.rotateX(.42);const L=u(new sn(z,o));L.position.set(0,.02,.016),w.add(L);const b=new We(.07,.06,.072),S=u(new sn(b,t));S.position.set(0,.06,.038),w.add(S);const U=new We(.042,.022,.06),Y=u(new sn(U,n));Y.position.set(0,.042,.088),w.add(Y);const Z=new We(.04,.022,.058),Q=u(new sn(Z,e));Q.position.set(0,.056,.088),w.add(Q);const nt=u(new sn(new We(.021,.016,.016),s));nt.position.set(0,.056,.118),w.add(nt);const j=new Ao(.022,.056,3);j.scale(1,1,.45),j.rotateZ(.2),j.rotateX(.14);const lt=u(new sn(j,t));lt.position.set(-.025,.11,.03),w.add(lt);const X=new Ao(.013,.026,3);X.scale(1,1,.45),X.rotateZ(.2),X.rotateX(.14);const N=u(new sn(X,e));N.position.set(-.029,.126,.032),w.add(N);const B=new Ao(.022,.056,3);B.scale(1,1,.45),B.rotateZ(-.2),B.rotateX(.14);const G=u(new sn(B,t));G.position.set(.025,.11,.03),w.add(G);const ot=new Ao(.013,.026,3);ot.scale(1,1,.45),ot.rotateZ(-.2),ot.rotateX(.14);const st=u(new sn(ot,e));st.position.set(.029,.126,.032),w.add(st);const K=new ls;K.position.set(0,.032,-.112),l.add(K);const W=new Ao(.022,.105,5);W.rotateX(-Math.PI*.5+.55),W.translate(0,.025,-.042);const rt=u(new sn(W,t));K.add(rt);const _t=new Ao(.015,.046,5);_t.rotateX(-Math.PI*.5+.72),_t.translate(0,.052,-.088);const dt=u(new sn(_t,e));K.add(dt);const bt=Fc(t,n,-.036,.08,-.012,!0),ht=Fc(t,n,.036,.08,-.012,!0),tt=Fc(t,n,-.033,-.084,-.01,!1),ee=Fc(t,n,.033,-.084,-.01,!1);for(const V of[bt,ht,tt,ee])l.add(V.hip),c.push(...V.meshes);return{root:i,bodyPivot:l,headPivot:w,tailPivot:K,legs:{fl:bt,fr:ht,bl:tt,br:ee},pickableMeshes:c,baseBodyY:r}}function Tw({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:a=null}){var tt,ee,V;const l=new Map,c=(E,Mt)=>E+2048<<14^Mt+2048;if(n&&n.length>=3)for(let E=0;E<n.length;E+=3){const Mt=n[E],yt=n[E+1],Et=Math.max(.24,n[E+2]*.56),Nt=Math.floor(Mt/2),qt=Math.floor(yt/2),Gt=c(Nt,qt);let I=l.get(Gt);I||(I=[],l.set(Gt,I)),I.push({x:Mt,z:yt,r:Et})}const u=[];if(e!=null&&e.huts)for(const E of e.huts){if(!E.pos)continue;const Mt=Math.hypot(E.length_u||1,E.width_u||.7)*.5+.28;u.push({x:E.pos[0],z:E.pos[2],r:Mt})}if((tt=e==null?void 0:e.radio_tower)!=null&&tt.pos){const E=e.radio_tower.pos;u.push({x:E[0],z:E[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((ee=e==null?void 0:e.mid_station)!=null&&ee.board_pos){const E=e.mid_station.board_pos;u.push({x:E[0],z:E[2],r:.65})}if(t)for(const E of t)for(const Mt of E.pylons||[])Mt.pos&&u.push({x:Mt.pos[0],z:Mt.pos[2],r:Mt.is_station?.65:.34});function f(E,Mt,yt=.2){const Et=Math.floor(E/2),Nt=Math.floor(Mt/2);for(let qt=-1;qt<=1;qt++)for(let Gt=-1;Gt<=1;Gt++){const I=l.get(c(Et+qt,Nt+Gt));if(I)for(let T=0;T<I.length;T++){const H=I[T];if(Math.hypot(E-H.x,Mt-H.z)<H.r+yt)return!1}}for(let qt=0;qt<u.length;qt++){const Gt=u[qt];if(Math.hypot(E-Gt.x,Mt-Gt.z)<Gt.r+yt)return!1}return!0}const g=[];for(const E of t||[]){const Mt=E.id===1?!cf.CENTER_1:E.id===8?!cf.CENTER_2:!!E.inactive;if(E.type!=="chair_lift"&&E.type!=="rope_tow"&&!Mt&&E.bot_3&&g.push(new y(E.bot_3[0],E.bot_3[1],E.bot_3[2])),(V=E.mid_station)!=null&&V.board_pos){const yt=E.mid_station.board_pos;g.push(new y(yt[0],yt[1],yt[2]))}}const x=[];for(const E of(i==null?void 0:i.routes)||[]){if(E.from_lift!==1&&E.to_lift!==1)continue;const Mt=E.points||[];for(let yt=0;yt<Mt.length;yt+=2){const Et=Mt[yt];if(Et[1]>=55.5&&Et[0]>=-80.5&&Et[0]<=-60&&Et[2]>=50&&Et[2]<=63){const Nt=yt>0?Mt[yt-1]:Mt[Math.min(Mt.length-1,yt+1)],qt=yt+1<Mt.length?Mt[yt+1]:Et,Gt=qt[0]-Nt[0],I=qt[2]-Nt[2],T=Math.hypot(Gt,I)||1,H=-I/T,O=Gt/T,at=Et[3]??.24,D=Et[4]??at,it=[0];(at>.6||D>.6)&&it.push(-Math.min(at*.55,1.4),Math.min(D*.55,1));for(const mt of it){const pt=Et[0]+H*mt,Ht=Et[2]+O*mt,wt=s(pt,Ht);wt>=55.5&&f(pt,Ht,.25)&&x.push(new y(pt,wt,Ht))}}}}if(x.length===0){const E=s(-69,56.8);x.push(new y(-69,E,56.8))}let _=x[0],v=1/0;for(const E of x){const Mt=(E.x+71.5)*(E.x+71.5)+(E.z-57.5)*(E.z-57.5);Mt<v&&(v=Mt,_=E)}const d=Ew(),m=_.clone();m.y=s(m.x,m.z),d.root.position.copy(m);const A=1.22,C=A*.25,w=A*.5,P=4,R=6,z=7.5;let L="PATROLLING",b=C,S=1.2,U=0,Y=0,Z=0,Q=0,nt=0,j=x[Math.floor(Math.random()*x.length)].clone(),lt=0,X=0,N=null;const B=new y;function G(E,Mt,yt=null){let Et=null,Nt=Mt*Mt;for(let qt=0;qt<E.length;qt++){const Gt=E[qt];if(Gt===yt||Gt.state!=="SKIING"||Gt.isGhost||Gt.isPedestrian)continue;const I=Gt.pos.x-m.x,T=Gt.pos.z-m.z,H=I*I+T*T;H<Nt&&(Nt=H,Et=Gt)}return Et}function ot(){let E=x[Math.floor(Math.random()*x.length)];for(let Mt=0;Mt<6;Mt++){const yt=x[Math.floor(Math.random()*x.length)];if(yt.distanceToSquared(m)>4){E=yt;break}}j.copy(E),X=0}function st(){if(m.y<25.5)return!0;for(let E=0;E<g.length;E++){const Mt=g[E],yt=m.x-Mt.x,Et=m.z-Mt.z;if(yt*yt+Et*Et<z*z)return!0}return!1}function K(E,Mt){let yt=E-m.x,Et=Mt-m.z;const Nt=Math.hypot(yt,Et)||1;let qt=yt/Nt,Gt=Et/Nt,I=0,T=0;const H=(it,mt,pt)=>{const Ht=m.x-it,wt=m.z-mt,oe=Math.hypot(Ht,wt)||.001,ye=pt+.16,Le=ye+.85;if(oe<Le){const ce=Ht/oe,se=wt/oe,fe=Math.pow((Le-oe)/(Le-ye+.25),1.6)*2.2,Ee=-se,q=ce,Zt=Ee*qt+q*Gt>=0?1:-1;I+=ce*fe+Ee*Zt*fe*1.15,T+=se*fe+q*Zt*fe*1.15}},O=Math.floor(m.x/2),at=Math.floor(m.z/2);for(let it=-1;it<=1;it++)for(let mt=-1;mt<=1;mt++){const pt=l.get(c(O+it,at+mt));if(pt)for(let Ht=0;Ht<pt.length;Ht++)H(pt[Ht].x,pt[Ht].z,pt[Ht].r)}for(let it=0;it<u.length;it++)H(u[it].x,u[it].z,u[it].r);qt+=I,Gt+=T;const D=Math.hypot(qt,Gt)||1;return[qt/D,Gt/D]}function W(){const E=(Et,Nt,qt)=>{const Gt=m.x-Et,I=m.z-Nt,T=Math.hypot(Gt,I),H=qt+.12;if(T<H){const O=T>1e-4?Gt/T:1,at=T>1e-4?I/T:0;m.x=Et+O*H,m.z=Nt+at*H}},Mt=Math.floor(m.x/2),yt=Math.floor(m.z/2);for(let Et=-1;Et<=1;Et++)for(let Nt=-1;Nt<=1;Nt++){const qt=l.get(c(Mt+Et,yt+Nt));if(qt)for(let Gt=0;Gt<qt.length;Gt++)E(qt[Gt].x,qt[Gt].z,qt[Gt].r)}for(let Et=0;Et<u.length;Et++)E(u[Et].x,u[Et].z,u[Et].r)}function rt(E,Mt,yt){if(!a||!yt)return;const Et=m.x-yt.x,Nt=m.y-yt.y,qt=m.z-yt.z,Gt=a.maxDist;if(Et*Et+Nt*Nt+qt*qt>Gt*Gt)return;const I=.72+.72*Math.max(0,Math.sin(Y)),T=Math.min(1.45,b/A*1.25*I);nt+=E*(42+110*T),nt>14&&(nt=14);const H=Math.floor(nt);if(H<=0)return;nt-=H;const O=Math.sin(S),at=Math.cos(S),D=at,it=-O,mt=Math.cos(U),pt=Math.sin(U),Ht=-mt*O,wt=pt,oe=-mt*at;for(let ye=0;ye<H;ye++){const Le=(ye+.5)/H,ce=b*E*Le,se=Mt-E*Le,fe=.065+(Math.random()-.5)*.03,q=((ye&1)===0?-.045:.045)+(Math.random()-.5)*.045,Zt=m.x+O*fe+Ht*ce+D*q,vt=m.z+at*fe+oe*ce+it*q,Xt=s(Zt,vt)+.012+Math.random()*.016,ae=.24+Math.random()*.22+.24*T,te=(Math.random()-.5)*.1,De=Ht*ae+D*te,on=wt*ae+.06+Math.random()*.05,mn=oe*ae+it*te,Xe=.058+.048*Math.min(1.2,T),Ge=.36+.36*Math.min(1.2,T),Se=Math.min(.56,.26+.26*T);a.emit(Zt,Xt,vt,De,on,mn,Xe,Ge,Se,se)}}function _t(E,Mt,yt){const Et=Math.min(1,yt/A),qt=L==="CHASING"&&Et>.35?1:0,Gt=L==="FORCE_RETURN"?1:0;Z+=(qt-Z)*Math.min(1,E*7),Q+=(Gt-Q)*Math.min(1,E*6);const I=ue.lerp(7.5,16.5,Z+Q*.35);yt>.02&&(Y+=E*I*(.45+.75*Et));const T=Sw(.02,.12,yt),H=(1-Z)*Math.min(1,yt/Math.max(.05,C))*T,O=Z*T,at=Math.max(0,Math.sin(Y))*.088*O,D=Math.abs(Math.sin(Y*2))*.012*H*(1-Q*.3),it=Math.abs(Math.sin(Y))*.024*Q*(1-O);d.bodyPivot.position.y=d.baseBodyY+at+D+it;const mt=-Math.cos(Y)*.25*O;d.bodyPivot.rotation.x=mt;const pt=L==="PATROLLING"?.16+Math.sin(Mt*2.1)*.06:0;d.headPivot.rotation.x=-mt*.62+pt,d.headPivot.rotation.y=L==="PATROLLING"?Math.sin(Mt*1.4)*.14:0;const Ht=L==="CHASING"?13:4.5,wt=L==="CHASING"?.42:.2;d.tailPivot.rotation.y=Math.sin(Mt*Ht)*wt,d.tailPivot.rotation.x=ue.lerp(.15,-.28,O)+Math.sin(Y)*.18*O;const oe={fl:Y,br:Y+.35,fr:Y+Math.PI,bl:Y+Math.PI+.35},ye={fl:Y,fr:Y+.48,bl:Y+Math.PI+.15,br:Y+Math.PI+.62},Le=(ce,se,fe)=>{const Ee=oe[se],q=ye[se],Zt=Math.sin(Ee)*(Q>.3?.52:.36)*H,vt=Math.sin(q)*.88*O;ce.hip.rotation.x=-(Zt+vt);const Xt=Math.max(0,Math.cos(Ee))*.45*H,ae=Math.max(0,Math.cos(q))*(fe?.85:.72)*O;ce.knee.rotation.x=fe?Xt+ae:-(Xt*.7+ae*.6)};Le(d.legs.fl,"fl",!0),Le(d.legs.fr,"fr",!0),Le(d.legs.bl,"bl",!1),Le(d.legs.br,"br",!1)}function dt(E,Mt,yt,Et=null){let Nt=C,qt=j.x,Gt=j.z,I=2;if(L==="PATROLLING"){const it=G(yt,P);if(it)N=it,L="CHASING",lt=0;else{Nt=C,X+=E;const mt=Math.hypot(j.x-m.x,j.z-m.z),pt=Math.max(18,mt/C+10);lt>0?(lt-=E,Nt=0):(mt<.5||X>pt)&&(lt=.4+Math.random()*.9,ot(),Nt=0)}}if(L==="CHASING")if(I=2.8,st())N=null,L="FORCE_RETURN",ot();else if(!N||N.state==="RIDING"||N.state==="QUEUE"||N.state==="QUEUE_MID")N=null,L="PATROLLING",ot();else{const it=Math.hypot(N.pos.x-m.x,N.pos.z-m.z);if(it>R)N=null,L="PATROLLING",ot();else if(N.state==="RESTING"||N.state==="BRAKING"){const mt=G(yt,P,N);mt?(N=mt,Nt=A,qt=mt.pos.x+Math.sin(mt.yaw)*.35,Gt=mt.pos.z+Math.cos(mt.yaw)*.35):it<=.72?(Nt=0,qt=N.pos.x,Gt=N.pos.z):(Nt=it>1.2?A*.65:C*1.4,qt=N.pos.x,Gt=N.pos.z)}else Nt=it<.55?A*.55:A,qt=N.pos.x+Math.sin(N.yaw)*.35,Gt=N.pos.z+Math.cos(N.yaw)*.35}if(L==="FORCE_RETURN"){Nt=w,I=2.2;const it=Math.hypot(j.x-m.x,j.z-m.z);X+=E,(it<1.2||X>95)&&(L="PATROLLING",ot()),qt=j.x,Gt=j.z}if(b<Nt?b=Math.min(Nt,b+E*I):b=Math.max(Nt,b-E*Math.max(I,3)),b>.015){const[it,mt]=K(qt,Gt),pt=Math.atan2(it,mt);S=Dp(S,pt,Math.min(1,E*(L==="CHASING"?9.5:6))),m.x+=Math.sin(S)*b*E,m.z+=Math.cos(S)*b*E,W()}else if(L==="CHASING"&&N){const it=Math.atan2(N.pos.x-m.x,N.pos.z-m.z);S=Dp(S,it,Math.min(1,E*6))}m.y=s(m.x,m.z);const T=Math.sin(S),H=Math.cos(S),O=s(m.x+T*.16,m.z+H*.16),at=s(m.x-T*.16,m.z-H*.16),D=Math.atan2(at-O,.32);U+=(D-U)*Math.min(1,E*10),o(m.x,m.z,B),d.root.position.copy(m),d.root.rotation.order="YXZ",d.root.rotation.set(U,S,0),_t(E,Mt,b),L==="CHASING"&&b>A*.45&&rt(E,Mt,Et)}function bt(){return L==="CHASING"&&N?N.state!=="SKIING"&&b<.08?`Waiting by Skier #${N.id+1}`:`Chasing Skier #${N.id+1}`:L==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function ht(){return{state:L,speed:b,speedPct:Math.round(b/A*100),pos:m.toArray(),preyId:N?N.id:null,preyDist:N?Math.hypot(N.pos.x-m.x,N.pos.z-m.z):null}}return{group:d.root,pos:m,get yaw(){return S},pickableMeshes:d.pickableMeshes,update:dt,getStatusText:bt,getStateSummary:ht}}function Aw(i){const t=i?4:5,e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(a*2.3+.7)));e.push(Math.sin(r)*c,-.18,Math.cos(r)*c)}for(let a=0;a<t;a++){const r=a/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(a*2.7+1.1)));e.push(Math.sin(r)*c,.5,Math.cos(r)*c)}const s=t*2;e.push(0,1,0);for(let a=0;a<t;a++){const r=(a+1)%t,l=a,c=r,u=t+a,f=t+r;n.push(l,c,f),n.push(l,f,u),n.push(u,f,s)}const o=new ai;return o.setAttribute("position",new li(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function Cw(){const i={value:0},t=new $n({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function pu(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function Qr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Pw({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,streamField:s=null,widthU:o,heightU:a,sampleTerrainY:r,sampleTerrainNormal:l=null,isMobile:c=!1}){const u=i.naturalWidth||i.width||1180,f=i.naturalHeight||i.height||1025,g=pu(i,u,f),x=pu(t,u,f),_=pu(e,u,f),v=((n==null?void 0:n.huts)||[]).map(W=>({x:W.pos[0],z:W.pos[2],r2:Math.pow(Math.hypot(W.length_u||1,W.width_u||.7)*.56+.18,2)})),d=(W,rt)=>{for(let _t=0;_t<v.length;_t++){const dt=v[_t],bt=W-dt.x,ht=rt-dt.z;if(bt*bt+ht*ht<dt.r2)return!0}return!!(s&&s.isNearStreamXZ(W,rt,.18))},m=8,A=8,C=o*.5,w=a*.5,P=o/m,R=a/A,z=Array.from({length:m*A},(W,rt)=>({id:`shrub_chunk_${rt%m}_${Math.floor(rt/m)}`,items:[],bounds:new Lo})),L=c?1.8:1.25,b=Math.floor((o-2)/L),S=Math.floor((a-2)/L);for(let W=0;W<S;W++)for(let rt=0;rt<b;rt++){const _t=(Qr(rt,W)-.5)*L*.9,dt=(Qr(rt+97,W+53)-.5)*L*.9,bt=-C+1+(rt+.5)*L+_t,ht=-w+1+(W+.5)*L+dt,tt=Math.max(0,Math.min(u-1,Math.round((bt/o+.5)*(u-1)))),V=(Math.max(0,Math.min(f-1,Math.round((ht/a+.5)*(f-1))))*u+tt)*4;if(x[V+1]>71||x[V+2]>199||_[V]>20||_[V+1]>20||_[V+2]>20)continue;const E=g[V],Mt=g[V+1],yt=g[V+2];if((2*Mt-E-yt)/(E+Mt+yt+.001)<=.12||Mt<=E+14)continue;const Nt=.5+.25*Math.sin(bt*.23+ht*.17)+.25*Math.cos(bt*.37-ht*.29+1.4),qt=Math.max(-.08,Math.min(.12,(.45-(E+Mt+yt)/765)*.4));if(Nt+qt<=.46||d(bt,ht))continue;const Gt=Math.max(0,Math.min(m-1,Math.floor((bt+C)/P))),I=Math.max(0,Math.min(A-1,Math.floor((ht+w)/R))),T=r(bt,ht),H=Qr(rt*3+11,W*5+17),O=Qr(rt*7+29,W*2+41),at=Qr(rt*5+61,W*11+73),D=Qr(rt*13+3,W*17+9)*Math.PI*2,it=.165+O*.12,mt=.082+H*.06,pt=z[I*m+Gt];pt.items.push({x:bt,y:T,z:ht,rad:it,ht:mt,yaw:D,r:E,g:Mt,b:yt,cRand:at}),pt.bounds.expandByPoint(new y(bt-it,T-.05,ht-it)),pt.bounds.expandByPoint(new y(bt+it,T+mt+.05,ht+it))}const U=Aw(c),Y=Cw(),Z=new ls;Z.name="BilberryShrubs",Z.visible=!1;const Q=new ns,nt=new y(0,1,0),j=new y(0,1,0),lt=new Oi,X=new Oi,N=new Ut,B=new Ut("#234729"),G=[];let ot=0;for(const W of z){const rt=W.items.length;if(rt===0)continue;ot+=rt;const _t=new ci(U,Y,rt);_t.name=W.id,_t.castShadow=!1,_t.receiveShadow=!0,_t.frustumCulled=!1;for(let dt=0;dt<rt;dt++){const bt=W.items[dt];Q.position.set(bt.x,bt.y-.008,bt.z),l?(l(bt.x,bt.z,j),lt.setFromUnitVectors(nt,j),X.setFromAxisAngle(nt,bt.yaw),Q.quaternion.copy(lt).multiply(X)):Q.rotation.set(0,bt.yaw,0),Q.scale.set(bt.rad,bt.ht,bt.rad*(.86+bt.cRand*.28)),Q.updateMatrix(),_t.setMatrixAt(dt,Q.matrix),N.setRGB(bt.r/255,bt.g/255,bt.b/255,Rs),N.lerp(B,.1+bt.cRand*.08),N.multiplyScalar(.84+bt.cRand*.14),_t.setColorAt(dt,N)}_t.instanceMatrix.needsUpdate=!0,_t.instanceColor&&(_t.instanceColor.needsUpdate=!0),Z.add(_t),G.push({id:W.id,mesh:_t,count:rt,bounds:W.bounds.clone().expandByScalar(.25)})}function st(W){const rt=Math.max(0,Math.min(1,W));Y.userData.shrubScaleUniform.value=rt,Z.visible=rt>.001}function K(W){if(Z.visible)for(let rt=0;rt<G.length;rt++){const _t=G[rt];_t.mesh.visible=W.isBoxInVisualView(_t.bounds)}}return{group:Z,shrubMat:Y,chunks:G,totalShrubs:ot,setGrowth:st,updateVisibility:K}}function Rw(){const i=new Ao(1.06,1,5,1,!0);return i.translate(0,.5,0),i}function Lw(){const i=new Ao(1,.72,5,1,!0);i.translate(0,.36,0);const t=new Ao(.68,.56,5,1,!0);t.translate(0,.72,0);const e=i.attributes.position.array,n=i.attributes.normal.array,s=i.index.array,o=t.attributes.position.array,a=t.attributes.normal.array,r=t.index.array,l=i.attributes.position.count,c=new Float32Array(e.length+o.length),u=new Float32Array(n.length+a.length),f=new Uint32Array(s.length+r.length);c.set(e,0),c.set(o,e.length),u.set(n,0),u.set(a,n.length),f.set(s,0);for(let x=0;x<r.length;x++)f[s.length+x]=r[x]+l;const g=new ai;return g.setAttribute("position",new Ze(c,3)),g.setAttribute("normal",new Ze(u,3)),g.setIndex(new Ze(f,1)),g}const Iw=130,Dw=110,Bc=i=>i-Math.floor(i);function Uw({chunksMeta:i,treesU16:t,isMobile:e,enableExpSnowStrip:n=!1}){const s=new ls;s.name="ChunkedForest";const o=Rw(),a=e?o:Lw(),r=Qy(n),l=i.ranges,c=(P,R)=>l[R][0]+P/65535*(l[R][1]-l[R][0]),u=new Float32Array(i.totalTrees*3),f=new ns,g=new Ut,x=new Lo,_=[];for(const P of i.chunks){const R=new ci(o,r,P.count);R.name=P.id,R.castShadow=!1,R.receiveShadow=!1,R.frustumCulled=!1;for(let b=0;b<P.count;b++){const S=P.offset+b,U=S*6,Y=c(t[U+0],0),Z=c(t[U+1],1),Q=c(t[U+2],2),nt=c(t[U+3],3),j=c(t[U+4],4),lt=c(t[U+5],5),X=Bc(Math.sin(Y*12.9898+Q*78.233+lt*37.719)*43758.5453),N=Bc(Math.sin(Y*39.3467+Q*11.135+lt*83.155)*24634.6345),B=Bc(Math.sin(Y*73.156+Q*52.235+lt*19.417)*61293.1234),G=Bc(Math.sin(Y*27.482+Q*91.714+lt*61.903)*19283.7465),ot=nt*(.7+X*.62)+.08,st=j*(.72+N*.58),K=st*(.94+G*.12),W=st*(1.06-G*.12);u[S*3+0]=Y,u[S*3+1]=Q,u[S*3+2]=st,f.position.set(Y,Z-.16,Q),f.rotation.set(0,lt*Math.PI*2,0),f.scale.set(K,ot,W),f.updateMatrix(),R.setMatrixAt(b,f.matrix);const rt=.33+B*.11,_t=.3+G*.28,dt=.075+(.55*lt+.45*(1-B))*.125;g.setHSL(rt,_t,dt),R.setColorAt(b,g)}R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(R);const z=new Lo(new y(P.boundsMin[0],P.boundsMin[1]-.1,P.boundsMin[2]),new y(P.boundsMax[0],P.boundsMax[1],P.boundsMax[2]));x.union(z);const L=z.clone().expandByScalar(4);_.push({id:P.id,offset:P.offset,mesh:R,isHigh:!1,count:P.count,baseCount:P.baseCount,extraCount:P.extraCount,bounds:z,cullBounds:L})}let v=0,d=_.length;function m(P,{forceLow:R=!1}={}){v=0,d=0;for(let z=0;z<_.length;z++){const L=_[z],b=P.isBoxInForestView(L.cullBounds);if(L.mesh.visible=b,b){if(!e)if(R)L.isHigh&&(L.mesh.geometry=o,L.isHigh=!1);else{const S=L.bounds.distanceToPoint(P.camPos);L.isHigh&&S>Iw?(L.mesh.geometry=o,L.isHigh=!1):!L.isHigh&&S<Dw&&(L.mesh.geometry=a,L.isHigh=!0)}L.isHigh?v+=1:d+=1,P.stats.treeChunksVisible+=1,P.stats.treesVisible+=L.count}else P.stats.treeChunksCulled+=1,P.stats.treesCulled+=L.count}}function A(){return{highChunks:v,lowChunks:d}}const C=new Ut;function w(P){if(!n||P<0||P>=i.totalTrees)return;let R=0,z=_.length-1;for(;R<=z;){const L=R+z>>1,b=_[L];if(P<b.offset)z=L-1;else if(P>=b.offset+b.count)R=L+1;else{const S=P-b.offset;b.mesh.getColorAt(S,C),C.b<.45&&(C.b+=.5,b.mesh.setColorAt(S,C),b.mesh.instanceColor&&(b.mesh.instanceColor.needsUpdate=!0));return}}}return{group:s,treeMat:r,treeGeoLow:o,treeGeoHigh:a,chunks:_,forestBounds:x,treeObstacles:u,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:m,getLodStats:A,stripTreeSnow:w}}const zw=new Pn().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Nw="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",Fw="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",Bw=new y(0,1,0),Ow=new y(0,0,1);function kw({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?1536:2048,a=s?512:1024,r=n.clone().normalize(),l=new y;function c(j){if(l.copy(j).normalize(),l.y<.22){const lt=Math.hypot(l.x,l.z)||1e-5,X=Math.sqrt(1-.22*.22);l.x=l.x/lt*X,l.z=l.z/lt*X,l.y=.22}}c(r);const u=new pa(o,o,{format:xo,type:Wo,minFilter:Ls,magFilter:Ls,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});u.texture.name="StaticTreeShadowMap";const f=new A0({depthPacking:c0,side:Ro}),g=new lh(-200,200,200,-200,10,500),x={uStaticTreeShadowMap:{value:u.texture},uStaticTreeShadowMatrix:{value:new Pn},uStaticTreeShadowMapSize:{value:new ln(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,v=new y,d=new y,m=new y,A=new y(0,26,0),C=new y,w=new y,P=new Ut,R={staticRes:o,dynamicRes:a,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:185,dynamicTexelU:0,dynamicNear:20,dynamicFar:520,sunDir:r.toArray()};function z(j,{normalBias:lt=.02,depthBias:X=-25e-5}={}){if(!j||!j.isMeshStandardMaterial||_.has(j))return;_.add(j);const N=j.onBeforeCompile,G=typeof j.customProgramCacheKey=="function"&&j.customProgramCacheKey!==qa.prototype.customProgramCacheKey?j.customProgramCacheKey:null,ot=N?N.toString():"std";j.customProgramCacheKey=function(){return`${G?G.call(this):ot}|static_tree_shadow_v1`},j.onBeforeCompile=function(st,K){N&&N.call(this,st,K),st.uniforms.uStaticTreeShadowMap=x.uStaticTreeShadowMap,st.uniforms.uStaticTreeShadowMatrix=x.uStaticTreeShadowMatrix,st.uniforms.uStaticTreeShadowMapSize=x.uStaticTreeShadowMapSize,st.uniforms.uStaticTreeShadowStrength=x.uStaticTreeShadowStrength,st.uniforms.uStaticTreeNormalBias={value:lt},st.uniforms.uStaticTreeShadowBias={value:X},st.vertexShader=st.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const W=qn.lights_fragment_begin.replace(Nw,Fw);st.fragmentShader=st.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
          }`).replace("#include <lights_fragment_begin>",W)},j.needsUpdate=!0}function L(j,{skipObjects:lt=[],spruceMat:X=null}={}){const N=new Set(lt.filter(Boolean)),B=G=>{if(!N.has(G)){if(G.material){const ot=Array.isArray(G.material)?G.material:[G.material];for(let st=0;st<ot.length;st++){const K=ot[st];if(!K)continue;z(K,K===X?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let ot=0;ot<G.children.length;ot++)B(G.children[ot])}};B(j)}function b(j){if(!j||!j.forestBounds)return;const lt=performance.now(),X=j.forestBounds;X.getCenter(v),g.position.copy(v).addScaledVector(l,320),g.up.set(0,1,0),g.lookAt(v),g.updateMatrixWorld(),g.matrixWorldInverse.copy(g.matrixWorld).invert();let N=1/0,B=-1/0,G=1/0,ot=-1/0,st=1/0,K=-1/0;for(let V=0;V<2;V++)for(let E=0;E<2;E++)for(let Mt=0;Mt<2;Mt++)d.set(V?X.max.x:X.min.x,E?X.max.y:X.min.y,Mt?X.max.z:X.min.z),d.applyMatrix4(g.matrixWorldInverse),d.x<N&&(N=d.x),d.x>B&&(B=d.x),d.y<G&&(G=d.y),d.y>ot&&(ot=d.y),d.z<st&&(st=d.z),d.z>K&&(K=d.z);g.left=N-4,g.right=B+4,g.bottom=G-4,g.top=ot+4,g.near=Math.max(5,-K-6),g.far=-st+6,g.updateProjectionMatrix(),x.uStaticTreeShadowMatrix.value.copy(zw).multiply(g.projectionMatrix).multiply(g.matrixWorldInverse),R.staticNear=Number(g.near.toFixed(2)),R.staticFar=Number(g.far.toFixed(2)),R.staticSpan=Number(Math.max(g.right-g.left,g.top-g.bottom).toFixed(2));const W=i.getRenderTarget();i.getClearColor(P);const rt=i.getClearAlpha(),_t=i.shadowMap.enabled,dt=i.autoClear,bt=t.overrideMaterial,ht=new Array(t.children.length);for(let V=0;V<t.children.length;V++)ht[V]=t.children[V].visible,t.children[V].visible=t.children[V]===j.group;const tt=new Array(j.chunks.length),ee=new Array(j.chunks.length);for(let V=0;V<j.chunks.length;V++){const E=j.chunks[V];tt[V]=E.mesh.visible,ee[V]=E.mesh.geometry,E.mesh.visible=!0,j.treeGeoLow&&(E.mesh.geometry=j.treeGeoLow)}try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=f,i.setRenderTarget(u),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,g)}finally{t.overrideMaterial=bt;for(let V=0;V<t.children.length;V++)t.children[V].visible=ht[V];for(let V=0;V<j.chunks.length;V++){const E=j.chunks[V];E.mesh.visible=tt[V],E.mesh.geometry=ee[V]}i.setRenderTarget(W),i.setClearColor(P,rt),i.shadowMap.enabled=_t,i.autoClear=dt}R.bakeCount+=1,R.lastBakeMs=Number((performance.now()-lt).toFixed(2))}let S=-1;function U(j,lt){const X=j.position.distanceTo(lt),N=ue.clamp(X*.72,22,185);(S<0||Math.abs(N-S)>1.5)&&(S=ue.clamp(Math.round(N/2)*2,22,185));const B=S,G=2*B/a,ot=ue.smoothstep(B,115,170);m.lerpVectors(lt,A,ot);const st=Math.abs(l.y)>.98?Ow:Bw;C.crossVectors(st,l).normalize(),w.crossVectors(l,C).normalize();const K=m.dot(C),W=m.dot(w),rt=Math.round(K/G)*G-K,_t=Math.round(W/G)*G-W;m.addScaledVector(C,rt).addScaledVector(w,_t),e.target.position.copy(m),e.position.copy(m).addScaledVector(l,300),e.target.updateMatrixWorld();const dt=Math.min(210,B*1.1+75),bt=e.shadow.camera;bt.left=-B,bt.right=B,bt.top=B,bt.bottom=-B,bt.near=Math.max(15,300-dt),bt.far=300+dt,bt.updateProjectionMatrix(),e.shadow.bias=-4e-4,e.shadow.normalBias=.008,R.dynamicHalfSize=Number(B.toFixed(2)),R.dynamicTexelU=Number(G.toFixed(4)),R.dynamicNear=Number(bt.near.toFixed(2)),R.dynamicFar=Number(bt.far.toFixed(2))}const Y=new y;function Z(j,{forestCtrl:lt=null,skyDome:X=null,terrainMat:N=null}={}){var B,G,ot;r.copy(j).normalize(),c(r),R.sunDir=r.toArray(),(G=(B=X==null?void 0:X.material)==null?void 0:B.uniforms)!=null&&G.uSunDir&&X.material.uniforms.uSunDir.value.copy(r),(ot=N==null?void 0:N.userData)!=null&&ot.sunDirUniform&&N.userData.sunDirUniform.value.copy(r),lt&&(R.bakeCount===0||Y.angleTo(l)>=.003)&&(b(lt),Y.copy(l))}function Q(j){x.uStaticTreeShadowStrength.value=ue.clamp(j,0,1)}function nt(){return{...R,staticTreeShadowStrength:x.uStaticTreeShadowStrength.value}}return{attachToMaterial:z,attachToScene:L,bakeForestShadows:b,updateDynamicShadow:U,setSunDirection:Z,setStaticShadowStrength:Q,getStats:nt}}const Vw=2.39996323,Gw=`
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
  `}function Ww({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?fl:Wo,s=!t&&e?4:0,o=new ln;i.getDrawingBufferSize(o);let a=Math.max(1,o.x),r=Math.max(1,o.y),l=null,c=null,u=null,f=null,g=null;function x(){if(c)return;l=new Af(a,r,Wa),l.format=pr,l.minFilter=Ls,l.magFilter=Ls,c=new pa(a,r,{type:n,minFilter:fs,magFilter:fs,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const P=new ai;P.setAttribute("position",new Ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),P.setAttribute("uv",new Ze(new Float32Array([0,0,2,0,0,2]),2)),u=new lh(-1,1,1,-1,0,1);const R=t?14:24;f=new ds({vertexShader:Gw,fragmentShader:Hw(R),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new ln(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),g=new w0,g.add(new sn(P,f))}let _=0,v=12,d=!1,m=0;function A(P,R){const z=i.getPixelRatio();a=Math.max(1,Math.round(P*z)),r=Math.max(1,Math.round(R*z)),c&&c.setSize(a,r)}function C(P,R,{active:z=!1,focusDist:L=12,isDog:b=!1,dt:S=.016}={}){d=!!z;const U=d?1:0,Y=_;if(_+=(U-_)*Math.min(1,S*4.2),!d&&_<.002&&(_=0),d&&(Y<=.001?v=L:v+=(L-v)*Math.min(1,S*14)),_<=.001){m=0,i.render(P,R);return}x();const Z=b?.64:.78,Q=r/800*(t?4.8:6.2)*_;m=Q,f.uniforms.uCameraNear.value=R.near,f.uniforms.uCameraFar.value=R.far,f.uniforms.uFocusDist.value=Math.max(.5,v),f.uniforms.uFocusRange.value=Z,f.uniforms.uMaxBlurUv.value.set(Q/a,Q/r),f.uniforms.uStrength.value=_;const nt=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(P,R),i.setRenderTarget(nt),i.render(g,u)}finally{i.getRenderTarget()!==nt&&i.setRenderTarget(nt)}}function w(){return{active:d,strength:Number(_.toFixed(3)),focusDist:Number(v.toFixed(2)),maxBlurPx:Number(m.toFixed(2))}}return{setSize:A,render:C,getState:w}}const ih=ue.degToRad(130),Oc=ue.degToRad(2),ra={lift:"#9f1239",babyLift:"#2ecbff",beginner:"#2580f0",intermediate:"#e53935",pro:"#161b24",freeride:"#f59e0b"},Xw=`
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
`;function jw(i,t,e){return new ds({uniforms:{uWidthScale:e,uColor:{value:new Ut(i)},uOpacity:{value:t}},vertexShader:Xw,fragmentShader:qw,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,side:io})}function Kw(i,t,e,n,s){return new ds({uniforms:{uWidthScale:s,uColor:{value:new Ut(i)},uOpacity:{value:t},uCasingColor:{value:new Ut(e)},uCasingOpacity:{value:n}},vertexShader:Yw,fragmentShader:Zw,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,side:io})}function Up(i,t,e,n=null){const s=new ai;return s.setAttribute("position",new li(i,3)),s.setAttribute("aSide",new li(t,3)),n&&s.setAttribute("aEdge",new li(n,2)),s.setIndex(e),s.computeBoundingSphere(),s}function hf(i,t,e,n,s,o=null,a=1){const r=n.length;if(r<2)return;const l=i.length/3;for(let c=0;c<r;c++){const u=n[c];let f=0,g=0,x=0,_=0;if(c>0){f=u.x-n[c-1].x,g=u.z-n[c-1].z;const C=Math.hypot(f,g)||1;f/=C,g/=C}if(c<r-1){x=n[c+1].x-u.x,_=n[c+1].z-u.z;const C=Math.hypot(x,_)||1;x/=C,_/=C}let v,d,m=1;if(c===0)v=-_,d=x;else if(c===r-1)v=-g,d=f;else{const C=-g,w=f,P=-_,R=x;let z=C+P,L=w+R;const b=Math.hypot(z,L);if(b<1e-4)v=P,d=R;else{z/=b,L/=b;const S=z*P+L*R;m=Math.min(2.2,1/Math.max(.45,S)),v=z,d=L}}const A=s*m;i.push(u.x,u.y,u.z,u.x,u.y,u.z),t.push(-v*A,0,-d*A,v*A,0,d*A),o&&o.push(-1,a,1,a)}for(let c=0;c<r-1;c++){const u=l+c*2,f=u+1,g=u+2,x=u+3;e.push(u,f,g,f,x,g)}}function Jr(i,t,e,n,s,o,a,r=14){const l=i.length/3;i.push(n,s,o),t.push(0,0,0);for(let c=0;c<r;c++){const u=c/r*Math.PI*2;i.push(n,s,o),t.push(Math.cos(u)*a,0,Math.sin(u)*a)}for(let c=0;c<r;c++){const u=(c+1)%r;e.push(l,l+1+c,l+1+u)}}function $w(i,t,e=5,n=.48){if(!t||i.length<2)return i;const s=[{x:i[0].x,y:i[0].y,z:i[0].z}];for(let o=1;o<i.length;o++){const a=i[o-1],r=i[o],l=Math.hypot(r.x-a.x,r.z-a.z);if(l>e){const c=Math.ceil(l/e);for(let u=1;u<c;u++){const f=u/c,g=a.x+(r.x-a.x)*f,x=a.z+(r.z-a.z)*f;s.push({x:g,y:t(g,x)+n,z:x})}}s.push({x:r.x,y:r.y,z:r.z})}return s}function Qw(i,t,e,n,s,o,a=4.6,r=3.6){if(e.length<2)return;const l=[0];let c=0;for(let f=1;f<e.length;f++)c+=Math.hypot(e[f].x-e[f-1].x,e[f].z-e[f-1].z),l.push(c);if(c<1)return;const u=f=>{const g=ue.clamp(f,0,c);let x=0;for(;x<l.length-2&&l[x+1]<g;)x++;const _=Math.max(1e-5,l[x+1]-l[x]),v=(g-l[x])/_,d=e[x],m=e[x+1],A=d.x+(m.x-d.x)*v,C=d.z+(m.z-d.z)*v,w=(o?o(A,C):d.y+(m.y-d.y)*v)+.5;return{x:A,y:w,z:C,seg:x}};for(let f=0;f<c-.5;f+=a+r){const g=Math.min(c,f+a);if(g-f<.5)break;const x=u(f),_=u(g),v=[{x:x.x,y:x.y,z:x.z}];for(let U=x.seg+1;U<=_.seg;U++)l[U]>f+.05&&l[U]<g-.05&&v.push(e[U]);v.push({x:_.x,y:_.y,z:_.z});const d=v[0],m=v[1],A=d.x-m.x,C=d.z-m.z,w=Math.hypot(A,C)||1,P=v[v.length-1],R=v[v.length-2],z=P.x-R.x,L=P.z-R.z,b=Math.hypot(z,L)||1,S=v.map(U=>({x:U.x,y:U.y-.02,z:U.z}));S[0]={x:d.x+A/w*s,y:d.y-.02,z:d.z+C/w*s},S[S.length-1]={x:P.x+z/b*s,y:P.y-.02,z:P.z+L/b*s},hf(i.pos,i.side,i.idx,S,n+s),hf(t.pos,t.side,t.idx,v,n)}}function zp(i,t,e=null,n=!0){const s=i.length;if(s===0)return[];if(s===1){const c=i[0];return[{pos:new y(c.x,c.y,c.z),a:new y(c.x-1,c.y,c.z),b:new y(c.x+1,c.y,c.z),isPoint:!0}]}const o=[0];let a=0;for(let c=1;c<s;c++)a+=Math.hypot(i[c].x-i[c-1].x,i[c].z-i[c-1].z),o.push(a);const r=c=>{const u=ue.clamp(c,0,a);let f=0;for(;f<o.length-2&&o[f+1]<u;)f++;const g=Math.max(1e-5,o[f+1]-o[f]),x=(u-o[f])/g,_=i[f],v=i[f+1],d=_.x+(v.x-_.x)*x,m=_.z+(v.z-_.z)*x,A=n&&e?e(d,m)+.5:_.y+(v.y-_.y)*x;return new y(d,A,m)},l=Math.min(5,Math.max(1.5,a*.1));return t.map(c=>{const u=a*c,f=r(u),g=r(u-l),x=r(u+l);return{pos:f,a:g,b:x,isPoint:!1}})}function Jw(i,t,e,n,s,o){const a=Math.min(o,n*.5,s*.5);i.beginPath(),i.moveTo(t+a,e),i.lineTo(t+n-a,e),i.quadraticCurveTo(t+n,e,t+n,e+a),i.lineTo(t+n,e+s-a),i.quadraticCurveTo(t+n,e+s,t+n-a,e+s),i.lineTo(t+a,e+s),i.quadraticCurveTo(t,e+s,t,e+s-a),i.lineTo(t,e+a),i.quadraticCurveTo(t,e,t+a,e),i.closePath()}function tS({mapRoutesData:i,sampleTerrainY:t,horizonMesh:e=null}){const n=new ls;n.name="MapModeOverlay",n.visible=!1;const s=(i==null?void 0:i.features)||[],o={value:1},a=e?new Uf:null,r=new y,l=new y(0,-1,0),c=(H,O,at)=>{if(O!=null)return(t?t(H,at):O)+.48;if(a&&e){r.set(H,500,at),a.set(r,l);const D=a.intersectObject(e,!1);if(D.length>0)return D[0].point.y+.65}return(t?t(H,at):20)+.65},u=Math.cos(ih),f=Math.sin(ih),g=u,x=-f,_=f,v=u;let d=1/0,m=-1/0,A=1/0,C=-1/0,w=1/0,P=-1/0,R=1/0,z=-1/0,L=0,b=0,S=-1/0;const U=[];for(let H=0;H<s.length;H++){const O=s[H],at=(O.coords||[]).map(mt=>{const pt=mt[0],Ht=mt[2],wt=c(pt,mt[1],Ht);return{x:pt,y:wt,z:Ht}});if(at.length===0)continue;const it=O.in_roi!=="partial"&&O.in_roi!=="none"?$w(at,t,5,.48):at;if(O.includeInFit!==!1)for(let mt=0;mt<it.length;mt++){const pt=it[mt],Ht=pt.x*g+pt.z*x,wt=pt.x*_+pt.z*v;Ht<d&&(d=Ht),Ht>m&&(m=Ht),wt<A&&(A=wt),wt>C&&(C=wt),pt.x<w&&(w=pt.x),pt.x>P&&(P=pt.x),pt.z<R&&(R=pt.z),pt.z>z&&(z=pt.z),L+=pt.y,b++,pt.y>S&&(S=pt.y)}U.push({...O,pts:it})}const Y=.5*(d+m),Z=.5*(A+C),Q={centerX:Y*g+Z*_,centerY:b>0?L/b:28,centerZ:Y*x+Z*v,maxY:Number.isFinite(S)?S:60,spanW:Math.max(40,m-d),spanH:Math.max(40,C-A),minX:w,maxX:P,minZ:R,maxZ:z},nt={pos:[],side:[],idx:[]},j={beginner:{pos:[],side:[],edge:[],idx:[]},intermediate:{pos:[],side:[],edge:[],idx:[]},pro:{pos:[],side:[],edge:[],idx:[]},freeride:{pos:[],side:[],edge:[],idx:[]},lift:{pos:[],side:[],idx:[]},babyLift:{pos:[],side:[],idx:[]}},lt={pos:[],side:[],idx:[]},X={pos:[],side:[],idx:[]},N={pos:[],side:[],idx:[]},B=[];for(let H=0;H<U.length;H++){const O=U[H],at=O.category==="babyLift",D=O.category==="lift"||at,it=O.geometry_type==="Point",mt=!!O.thin,pt=O.zoomReveal!==void 0?!!O.zoomReveal:mt,Ht=O.lineClass||(at?"babyLift":D?"lift":mt?"narrow":"major"),wt=O.in_roi!=="partial"&&O.in_roi!=="none",oe=O.label??O.name??"",ye=O.labelStyle||(at?"babyLift":"named"),Le=ye==="badge"||ye==="subBadge",ce=ye==="subBadge";if(it){const ae=O.pts[0];Jr(lt.pos,lt.side,lt.idx,ae.x,ae.y+.08,ae.z,2),Jr(X.pos,X.side,X.idx,ae.x,ae.y+.1,ae.z,1.35),B.push({name:oe,isCodeBadge:!1,isSubBadge:!1,isBabyLift:!1,zoomReveal:!1,category:O.category,tier:O.tier??1,anchors:zp(O.pts,[.5],t,wt)});continue}if(O.pts.length<2)continue;let se=.96,fe=.46;O.category==="freeride"?(se=.32,fe=.18):Ht==="babyLift"?(se=1/1.5,fe=.48/1.5):Ht==="lift"?(se=1,fe=.48):Ht==="narrow"&&(se=.48,fe=.28);const Ee=j[O.category]||j.beginner;if(D){const ae=at?2.2:4.6,te=at?1.6:3.6;Qw(nt,Ee,O.pts,se,fe,t,ae,te);const De=O.pts[0],on=O.pts[O.pts.length-1],mn=at?1.25:1.85,Xe=at?.82:1.22,Ge=at?N:X;Jr(lt.pos,lt.side,lt.idx,De.x,De.y+.08,De.z,mn),Jr(Ge.pos,Ge.side,Ge.idx,De.x,De.y+.1,De.z,Xe),Jr(lt.pos,lt.side,lt.idx,on.x,on.y+.08,on.z,mn),Jr(Ge.pos,Ge.side,Ge.idx,on.x,on.y+.1,on.z,Xe)}else{const ae=se+fe,te=se/ae;hf(Ee.pos,Ee.side,Ee.idx,O.pts,ae,Ee.edge,te)}const q=O.tier??(at?1.2:D?1:mt?3:1.5),Zt=O.anchorFractions||(at?[.5]:[.52,.66,.36,.78,.24]),vt=O.pts[0],Xt=O.pts[O.pts.length-1];oe&&ye!=="none"&&B.push({name:oe,isCodeBadge:Le,isSubBadge:ce,isBabyLift:at,zoomReveal:pt,category:O.category,tier:q,startPos:at?new y(vt.x,vt.y,vt.z):null,endPos:at?new y(Xt.x,Xt.y,Xt.z):null,anchors:zp(O.pts,Zt,t,wt)})}B.sort((H,O)=>H.tier-O.tier);const G=[],ot=(H,O,at,D)=>{if(H.idx.length===0)return;const it=Up(H.pos,H.side,H.idx),mt=jw(O,at,o),pt=new sn(it,mt);pt.renderOrder=D,pt.frustumCulled=!1,n.add(pt),G.push(pt)},st=(H,O,at,D,it,mt)=>{if(H.idx.length===0)return;const pt=Up(H.pos,H.side,H.idx,H.edge),Ht=Kw(O,at,D,it,o),wt=new sn(pt,Ht);wt.renderOrder=mt,wt.frustumCulled=!1,n.add(wt),G.push(wt)};st(j.freeride,ra.freeride,.54,"#141c2b",.42,10),st(j.beginner,ra.beginner,.54,"#ffffff",.42,10),st(j.intermediate,ra.intermediate,.54,"#ffffff",.42,10),st(j.pro,ra.pro,.54,"#ffffff",.42,10),ot(nt,"#ffffff",.92,11),ot(j.lift,ra.lift,.98,12),ot(j.babyLift,ra.babyLift,.98,12),ot(lt,"#ffffff",.98,13),ot(X,ra.lift,1,14),ot(N,ra.babyLift,1,14);const K=document.getElementById("map-labels-canvas"),W=K?K.getContext("2d"):null;let rt=0,_t=0,dt=1,bt="";const ht=new y,tt=new y,ee=new y,V=new Float32Array(B.length*6),E=new Float32Array(B.length),Mt=new Float32Array(B.length),yt=new Uint8Array(B.length),Et=new Float32Array(B.length);let Nt="";function qt(H,O,at,D,it,mt,pt){for(let Ht=0;Ht<pt;Ht++){const wt=Ht*6,oe=V[wt]-H,ye=V[wt+1]-O,Le=V[wt+2],ce=V[wt+3],se=at+D+Le+ce;if(oe*oe+ye*ye>se*se)continue;const fe=V[wt+4],Ee=V[wt+5],q=Math.abs(it*fe+mt*Ee),Zt=Math.abs(-it*Ee+mt*fe);if(!(Math.abs(oe*it+ye*mt)>=at+Le*q+ce*Zt)&&!(Math.abs(-oe*mt+ye*it)>=D+Le*Zt+ce*q)&&!(Math.abs(oe*fe+ye*Ee)>=Le+at*q+D*Zt)&&!(Math.abs(-oe*Ee+ye*fe)>=ce+at*Zt+D*q))return!0}return!1}function Gt(H){const O=!!H;n.visible=O,K&&(K.style.display=O?"block":"none"),O&&(bt="")}function I(H,O,at,D=!1){if(!n.visible)return;const it=Math.max(40,at||280),mt=it/Math.max(10,O||it);if(o.value=ue.clamp(Math.pow(O/it,.72),.3,1.35),!K||!W)return;const pt=window.innerWidth,Ht=window.innerHeight,wt=Math.min(window.devicePixelRatio||1,2);(pt!==rt||Ht!==_t||wt!==dt)&&(rt=pt,_t=Ht,dt=wt,K.width=Math.max(1,Math.round(pt*wt)),K.height=Math.max(1,Math.round(Ht*wt)),D=!0);const oe=`${H.position.x.toFixed(2)},${H.position.y.toFixed(2)},${H.position.z.toFixed(2)},${H.quaternion.x.toFixed(4)},${H.quaternion.y.toFixed(4)},${H.quaternion.z.toFixed(4)},${pt}x${Ht}`;if(!D&&oe===bt)return;bt=oe,W.setTransform(wt,0,0,wt,0,0),W.clearRect(0,0,pt,Ht);const ye=pt<600,Le=ye?'600 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',ce=ye?'700 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',se=ye?'700 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',fe=ye?22:26,Ee=ye?8:10,q=ye?26:30,Zt=ye?24:28,vt=ye?20:23,Xt=ye?"compact":"desktop";if(Nt!==Xt){for(let Ge=0;Ge<B.length;Ge++){const Se=B[Ge];if(Se.isBabyLift)W.font='600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',Et[Ge]=W.measureText(Se.name).width,yt[Ge]=0;else if(!Se.isCodeBadge)W.font=Le,E[Ge]=W.measureText(Se.name).width+Ee*2,Mt[Ge]=fe,yt[Ge]=0;else if(Se.isSubBadge){W.font=se;const Rn=W.measureText(Se.name).width;Rn+8<=vt?(E[Ge]=vt,Mt[Ge]=vt,yt[Ge]=1):(E[Ge]=Rn+10,Mt[Ge]=vt,yt[Ge]=0)}else{W.font=ce;const Rn=W.measureText(Se.name).width;Rn+10<=q?(E[Ge]=q,Mt[Ge]=q,yt[Ge]=1):(E[Ge]=Math.max(Zt,Rn+12),Mt[Ge]=Zt,yt[Ge]=0)}}Nt=Xt}W.textAlign="center",W.textBaseline="middle";const ae=mt>=1.55,te=ye?20:64,De=ye?Ht-84:Ht-22,on=14,mn=pt-14;let Xe=0;for(let Ge=0;Ge<B.length;Ge++){const Se=B[Ge];if(Se.zoomReveal&&!ae)continue;let Rn=E[Ge],Wn=Mt[Ge],un=0;if(Se.isBabyLift){if(tt.copy(Se.startPos).project(H),ee.copy(Se.endPos).project(H),tt.z<-1||tt.z>1||ee.z<-1||ee.z>1)continue;const ri=Math.hypot((ee.x-tt.x)*.5*pt,-(ee.y-tt.y)*.5*Ht),Mi=ye?13.5:16,F=Et[Ge]/16+1.15,ft=Math.min(Mi,(ri-2)/F);if(un=Math.floor(ft*2)/2,un<5.5)continue;Rn=Math.min(ri,un*F),Wn=Math.max(11,Math.round(un*1.58))}const Ni=yt[Ge]===1,ti=Rn*.5+2.5,Ln=Wn*.5+2.5;let ei=0,_i=0,wi=0,Fi=1,ts=0,Ii=!1;for(let ri=0;ri<Se.anchors.length;ri++){const Mi=Se.anchors[ri];if(ht.copy(Mi.pos).project(H),ht.z<-1||ht.z>1)continue;const F=(ht.x*.5+.5)*pt,ft=(-ht.y*.5+.5)*Ht;let Lt=0;if(!Mi.isPoint&&!Se.isCodeBadge){tt.copy(Mi.a).project(H),ee.copy(Mi.b).project(H);const Qe=(ee.x-tt.x)*.5*pt,cn=-(ee.y-tt.y)*.5*Ht;Qe*Qe+cn*cn>1&&(Lt=Math.atan2(cn,Qe),Lt>Math.PI*.5?Lt-=Math.PI:Lt<-Math.PI*.5&&(Lt+=Math.PI))}const kt=Math.cos(Lt),ut=Math.sin(Lt),Me=Math.abs(kt),we=Math.abs(ut),re=ti*Me+Ln*we,Ie=ti*we+Ln*Me;if(!(F-re<on||F+re>mn||ft-Ie<te||ft+Ie>De)&&!qt(F,ft,ti,Ln,kt,ut,Xe)){ei=F,_i=ft,wi=Lt,Fi=kt,ts=ut,Ii=!0;break}}if(!Ii)continue;const Si=Xe*6;V[Si]=ei,V[Si+1]=_i,V[Si+2]=ti,V[Si+3]=Ln,V[Si+4]=Fi,V[Si+5]=ts,Xe++;const vn=ra[Se.category]||"#1e293b",fn=Se.category==="freeride"||Se.category==="babyLift";W.save(),W.translate(ei,_i),wi!==0&&W.rotate(wi),Ni?(W.beginPath(),W.arc(0,0,Rn*.5,0,Math.PI*2)):Jw(W,-Rn*.5,-Wn*.5,Rn,Wn,Wn*.5),W.fillStyle=vn,W.fill(),W.lineWidth=Se.category==="freeride"?1.5:1.4,W.strokeStyle=Se.category==="freeride"?"#141c2b":"rgba(255, 255, 255, 0.94)",W.stroke(),W.font=Se.isBabyLift?`600 ${un}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`:Se.isCodeBadge?Se.isSubBadge?se:ce:Le,W.fillStyle=fn?"#0f172a":"#ffffff",W.fillText(Se.name,0,.5),W.restore()}}function T(){for(let H=0;H<G.length;H++)G[H].geometry.dispose(),G[H].material.dispose()}return{group:n,bounds:Q,setVisible:Gt,update:I,dispose:T}}const uf=.1,z0=42*1.7,N0=42*2.9+1.1,Np=Math.cos(z0),Fp=Math.sin(z0),Bp=Math.cos(N0),Op=Math.sin(N0);function zl(i,t,e,n,s){const o=s*s,a=o*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*o+(-i+3*t-3*e+n)*a)}function eS(i,t,e){const n=(i==null?void 0:i.carve)||{depth_m:2.88,a_m:3.16,b_m:.28,lam_m:4.6,w0_m:2.5,outer_r_m:18,max_width_u:.196,margin_m:20.5},s=[];for(const X of(i==null?void 0:i.streams)||[]){const N=X.pts||[];for(let B=0;B<N.length-1;B++){const[G,ot,st]=N[B],[K,W,rt]=N[B+1];if(Math.max(st,rt)<=.01)continue;const _t=K-G,dt=W-ot,bt=Math.max(_t*_t+dt*dt,1e-8);s.push([G,ot,K,W,_t,dt,1/bt,st,rt])}}const o=s.length,a=new Float32Array(o),r=new Float32Array(o),l=new Float32Array(o),c=new Float32Array(o),u=new Float32Array(o),f=new Float32Array(o),g=new Float32Array(o);for(let X=0;X<o;X++){const N=s[X];a[X]=N[0],r[X]=N[1],l[X]=N[4],c[X]=N[5],u[X]=N[6],f[X]=N[7],g[X]=N[8]}const x=t*.5,_=e*.5,v=3,d=Math.ceil(t/v)+1,m=Math.ceil(e/v)+1,A=new Int32Array(d*m).fill(-1),C=Math.max(n.outer_r_m,n.margin_m)*uf+.55,w=[],P=[];for(let X=0;X<o;X++){const N=s[X],B=Math.min(N[0],N[2])-C,G=Math.max(N[0],N[2])+C,ot=Math.min(N[1],N[3])-C,st=Math.max(N[1],N[3])+C,K=Math.max(0,Math.floor((B+x)/v)),W=Math.min(d-1,Math.floor((G+x)/v)),rt=Math.max(0,Math.floor((ot+_)/v)),_t=Math.min(m-1,Math.floor((st+_)/v));for(let dt=rt;dt<=_t;dt++)for(let bt=K;bt<=W;bt++){const ht=dt*d+bt,tt=w.length;w.push(X),P.push(A[ht]),A[ht]=tt}}const R=new Int32Array(w),z=new Int32Array(P),L=n.a_m,b=n.b_m,S=1/n.lam_m,U=n.w0_m,Y=n.outer_r_m,Z=1/Y,Q=(n.max_width_u||.196)*.5;function nt(X,N,B=!0){const G=Math.max(0,Math.min(d-1,Math.floor((X+x)/v))),ot=Math.max(0,Math.min(m-1,Math.floor((N+_)/v)));let st=A[ot*d+G],K=0,W=0,rt=Y+10;for(;st!==-1;){const dt=R[st],bt=X-a[dt],ht=N-r[dt],tt=l[dt],ee=c[dt];let V=(bt*tt+ht*ee)*u[dt];V<0?V=0:V>1&&(V=1);const E=bt-V*tt,Mt=ht-V*ee,yt=Math.sqrt(E*E+Mt*Mt)*10;if(yt<rt&&(rt=yt),yt<Y){const Et=f[dt]+V*(g[dt]-f[dt]),Nt=yt*Z,qt=(1-Nt*Nt)*(1-Nt*Nt),I=Math.exp(-(Math.sqrt(yt*yt+U*U)-U)*S)*qt*Et,T=qt*Et;I>K&&(K=I),T>W&&(W=T)}st=z[st]}if(K===0&&W===0)return 0;let _t=-L*K+b*W;if(B&&rt>1.5&&rt<15.5){const dt=rt*Z,bt=Math.max(1e-4,1-dt*dt),ht=Math.min(1,W/bt),tt=Math.max(0,Math.min(1,(rt-1.5)/2)),ee=Math.max(0,Math.min(1,(15.5-rt)/3.5)),V=tt*ee,E=V*V*(3-2*V)*ht;if(E>1e-4){const Mt=X*10,yt=-N*10,Et=(Mt*Np+yt*Fp)/3.2,Nt=(-Mt*Fp+yt*Np)/3.2,qt=(Mt*Bp+yt*Op)/(3.2*.53),Gt=(-Mt*Op+yt*Bp)/(3.2*.53),I=.65*Math.sin(Et)*Math.cos(Nt+.7)+.35*Math.sin(qt+1.3)*Math.cos(Gt-.5);_t+=.1*E*I}}return _t*uf}function j(X,N){const B=Math.max(0,Math.min(d-1,Math.floor((X+x)/v))),G=Math.max(0,Math.min(m-1,Math.floor((N+_)/v)));let ot=A[G*d+B],st=1e9;for(;ot!==-1;){const K=R[ot],W=X-a[K],rt=N-r[K],_t=l[K],dt=c[K];let bt=(W*_t+rt*dt)*u[K];bt<0?bt=0:bt>1&&(bt=1);const ht=W-bt*_t,tt=rt-bt*dt,ee=ht*ht+tt*tt;ee<st&&(st=ee),ot=z[ot]}return Math.sqrt(st)}function lt(X,N,B=.18){const G=Math.max(0,Math.min(d-1,Math.floor((X+x)/v))),ot=Math.max(0,Math.min(m-1,Math.floor((N+_)/v)));let st=A[ot*d+G];for(;st!==-1;){const K=R[st],W=X-a[K],rt=N-r[K],_t=l[K],dt=c[K];let bt=(W*_t+rt*dt)*u[K];bt<0?bt=0:bt>1&&(bt=1);const ht=f[K]+bt*(g[K]-f[K]);if(ht>.04){const tt=Q*ht+B,ee=W-bt*_t,V=rt-bt*dt;if(ee*ee+V*V<tt*tt)return!0}st=z[st]}return!1}return{carve:n,evalDzU:nt,minDistUAt:j,isNearStreamXZ:lt}}function nS({streamsData:i,streamField:t,terrainHiY:e,rows:n,cols:s,mRows:o,mCols:a,meshStep:r,widthU:l,heightU:c,isMobile:u}){var X;const g=l/(a-1),x=c/(o-1),v=(((X=i==null?void 0:i.carve)==null?void 0:X.margin_m)||20.5)*uf+Math.hypot(g,x)*.55,d=o-1,m=a-1,A=new Uint8Array(d*m);for(let N=0;N<d;N++){const B=((N+.5)/d-.5)*c;for(let G=0;G<m;G++){const ot=((G+.5)/m-.5)*l;t.minDistUAt(ot,B)<=v&&(A[N*m+G]=1)}}for(let N=0;N<2;N++)for(let B=1;B<d-1;B++)for(let G=1;G<m-1;G++){const ot=B*m+G;if(A[ot])continue;A[ot-1]+A[ot+1]+A[ot-m]+A[ot+m]>=3&&(A[ot]=1)}let C=0;for(let N=0;N<A.length;N++)A[N]&&C++;const w=(N,B)=>N<0||N>=d||B<0||B>=m?!1:A[N*m+B]===1,P=(N,B)=>{const G=Math.min(n-1,Math.max(0,N)*r),ot=Math.min(s-1,Math.max(0,B)*r);return e[G*s+ot]};if(C===0)return{vSub:2,swappedCount:0,swappedCells:A,isSwappedCell:()=>!1,getCoarseY:P,boundaryBlendAt:()=>0,evalContinuousY:(N,B)=>P(Math.round((B/c+.5)*d),Math.round((N/l+.5)*m)),sampleValleyY:()=>null,resM:Number((g*10/2).toFixed(2))};const R=(N,B)=>{const G=Math.max(0,Math.min(m-1,Math.floor(N))),ot=Math.max(0,Math.min(d-1,Math.floor(B))),st=N-G,K=B-ot,W=P(ot,G),rt=P(ot+1,G),_t=P(ot+1,G+1),dt=P(ot,G+1);return st+K<=1?W+st*(dt-W)+K*(rt-W):_t+(1-st)*(rt-_t)+(1-K)*(dt-_t)},z=(N,B)=>{const G=Math.max(0,Math.min(s-2,Math.floor(N))),ot=Math.max(0,Math.min(n-2,Math.floor(B))),st=N-G,K=B-ot,W=Math.max(0,G-1),rt=Math.min(s-1,G+1),_t=Math.min(s-1,G+2),dt=Math.max(0,ot-1),bt=Math.min(n-1,ot+1),ht=Math.min(n-1,ot+2),tt=zl(e[dt*s+W],e[dt*s+G],e[dt*s+rt],e[dt*s+_t],st),ee=zl(e[ot*s+W],e[ot*s+G],e[ot*s+rt],e[ot*s+_t],st),V=zl(e[bt*s+W],e[bt*s+G],e[bt*s+rt],e[bt*s+_t],st),E=zl(e[ht*s+W],e[ht*s+G],e[ht*s+rt],e[ht*s+_t],st);return zl(tt,ee,V,E,K)},L=u?.72:.45,b=1/L,S=(N,B)=>{const G=Math.max(0,Math.min(m-1,Math.floor(N))),ot=Math.max(0,Math.min(d-1,Math.floor(B)));let st=L*L;for(let rt=-1;rt<=1;rt++){const _t=ot+rt;for(let dt=-1;dt<=1;dt++){const bt=G+dt;if(w(_t,bt))continue;const ht=N<bt?bt-N:N>bt+1?N-(bt+1):0,tt=B<_t?_t-B:B>_t+1?B-(_t+1):0,ee=ht*g*(ht*g)+tt*x*(tt*x);ee<st&&(st=ee)}}const K=Math.sqrt(st),W=Math.min(1,K*b);return W*W*(3-2*W)},U=(N,B)=>{const G=Math.max(0,Math.min(m,(N/l+.5)*m)),ot=Math.max(0,Math.min(d,(B/c+.5)*d)),st=(N/l+.5)*(s-1),K=(B/c+.5)*(n-1),W=R(G,ot),rt=S(G,ot);if(rt<=1e-4)return W;const _t=z(st,K),dt=t.evalDzU(N,B,!0);return W+rt*(_t-W+dt)},Y=3,Z=Y*Y,Q=new Int32Array(d*m).fill(-1),nt=new Float32Array(C*Z);let j=0;for(let N=0;N<d;N++)for(let B=0;B<m;B++){const G=N*m+B;if(!A[G])continue;Q[G]=j;const ot=j*Z;for(let st=0;st<=2;st++){const W=((N+st/2)/d-.5)*c;for(let rt=0;rt<=2;rt++){const dt=((B+rt/2)/m-.5)*l;let bt;if(st===0&&rt===0)bt=w(N-1,B-1)&&w(N-1,B)&&w(N,B-1)&&w(N,B)?U(dt,W):P(N,B);else if(st===0&&w(N-1,B)!==w(N,B)){const ht=rt/2;bt=P(N,B)*(1-ht)+P(N,B+1)*ht}else if(rt===0&&w(N,B-1)!==w(N,B)){const ht=st/2;bt=P(N,B)*(1-ht)+P(N+1,B)*ht}else if(st===2&&w(N,B)!==w(N+1,B)){const ht=rt/2;bt=P(N+1,B)*(1-ht)+P(N+1,B+1)*ht}else if(rt===2&&w(N,B)!==w(N,B+1)){const ht=st/2;bt=P(N,B+1)*(1-ht)+P(N+1,B+1)*ht}else bt=U(dt,W);nt[ot+st*Y+rt]=bt}}j++}function lt(N,B,G,ot){const st=Q[N*m+B];if(st<0)return null;const K=Math.max(0,Math.min(2-1e-4,(G-B)*2)),W=Math.max(0,Math.min(2-1e-4,(ot-N)*2)),rt=Math.min(1,Math.floor(K)),_t=Math.min(1,Math.floor(W)),dt=K-rt,bt=W-_t,ht=st*Z,tt=nt[ht+_t*Y+rt],ee=nt[ht+(_t+1)*Y+rt],V=nt[ht+(_t+1)*Y+rt+1],E=nt[ht+_t*Y+rt+1];return dt+bt<=1?tt+dt*(E-tt)+bt*(ee-tt):V+(1-dt)*(ee-V)+(1-bt)*(E-V)}return{vSub:2,swappedCount:C,swappedCells:A,isSwappedCell:w,getCoarseY:P,boundaryBlendAt:S,evalContinuousY:U,sampleValleyY:lt,resM:Number((g*10/2).toFixed(2))}}const iS=`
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
`;function oS(i){if(!i||i.length<=2)return i||[];const t=[i[0]];let e=i[0];for(let n=1;n<i.length-1;n++){const s=i[n],o=i[n+1],a=o[0]-e[0],r=o[1]-e[1],l=Math.hypot(a,r);if(l<=2.2){const c=l>1e-6?Math.max(0,Math.min(1,((s[0]-e[0])*a+(s[1]-e[1])*r)/(l*l))):0,u=e[0]+a*c,f=e[1]+r*c,g=Math.hypot(s[0]-u,s[1]-f),x=e[2]+(o[2]-e[2])*c;if(g<.05&&Math.abs(s[2]-x)<.05)continue}t.push(s),e=s}return t.push(i[i.length-1]),t}function aS(i,t,{snowMixUniform:e=null}={}){var v;const n=((i==null?void 0:i.streams)||[]).map(d=>({...d,pts:oS(d.pts)})),s=(((v=i==null?void 0:i.carve)==null?void 0:v.max_width_u)||.196)*.5;let o=0,a=0;for(const d of n){const m=d.pts.length;m>=2&&(o+=m*2,a+=(m-1)*6)}if(o===0||a===0)return{mesh:null,mat:null,update:()=>{},setLighting:()=>{}};const r=new Float32Array(o*3),l=new Float32Array(o*2),c=o<=65535?new Uint16Array(a):new Uint32Array(a);let u=0,f=0;for(const d of n){const m=d.pts,A=m.length;if(A<2)continue;let C=0;const w=u;for(let P=0;P<A;P++){const R=m[P],z=m[Math.max(0,P-1)],L=m[Math.min(A-1,P+1)];P>0&&(C+=Math.hypot(R[0]-z[0],R[1]-z[1]));const b=L[0]-z[0],S=L[1]-z[1],U=Math.hypot(b,S)||1,Y=-S/U,Z=b/U,Q=s*Math.max(0,Math.min(1,R[2])),nt=R[0]-Y*Q,j=R[1]-Z*Q,lt=R[0]+Y*Q,X=R[1]+Z*Q;let B=t(R[0],R[1])+.036;if(Q>.005){const ot=t(R[0]-Y*Q*.45,R[1]-Z*Q*.45),st=t(R[0]+Y*Q*.45,R[1]+Z*Q*.45);B=Math.max(B,Math.max(ot,st)+.012)}const G=w+P*2;r[G*3]=nt,r[G*3+1]=B,r[G*3+2]=j,r[(G+1)*3]=lt,r[(G+1)*3+1]=B,r[(G+1)*3+2]=X,l[G*2]=0,l[G*2+1]=C,l[(G+1)*2]=1,l[(G+1)*2+1]=C,P<A-1&&(c[f++]=G,c[f++]=G+1,c[f++]=G+3,c[f++]=G,c[f++]=G+3,c[f++]=G+2)}u+=A*2}const g=new ai;g.setAttribute("position",new Ze(r,3)),g.setAttribute("aUv",new Ze(l,2)),g.setIndex(new Ze(c,1)),g.computeBoundingSphere();const x=new ds({vertexShader:iS,fragmentShader:sS,uniforms:{uWinterColor:{value:new Ut().setRGB(.18,.32,.51,Xa)},uSummerColor:{value:new Ut().setRGB(.12,.25,.44,Xa)},uSnowMix:e||{value:1},uFogColor:{value:new Ut("#dfe8f4")},uFogDensity:{value:.0014},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:io}),_=new sn(g,x);return _.name="UnifiedSpringsWater",_.renderOrder=-1,{mesh:_,mat:x,update:()=>{},setLighting(d,m){d&&x.uniforms.uFogColor.value.copy(d),m&&x.uniforms.uTint.value.copy(m)}}}const rS=.45,lS=105,cS=125;function kp(i,t){const e=Math.ceil(i/t),n=e+(e&1),s=[0];for(let o=1;o<t;o++){const a=Math.min(i,o*n);a>s[s.length-1]&&s.push(a)}return s[s.length-1]!==i&&s.push(i),s}function F0({positions:i,uvs:t,normals:e,blends:n,baseVertCount:s,edgeTopIndices:o,indices:a,idxCursor:r}){const l=o.length;let c=s;for(let u=0;u<l;u++){const f=o[u];i[c*3+0]=i[f*3+0],i[c*3+1]=i[f*3+1]-rS,i[c*3+2]=i[f*3+2],t[c*2+0]=t[f*2+0],t[c*2+1]=t[f*2+1],e[c*3+0]=e[f*3+0],e[c*3+1]=e[f*3+1],e[c*3+2]=e[f*3+2],n[c]=n[f],c++}for(let u=0;u<l;u++){const f=(u+1)%l,g=o[u],x=o[f],_=s+u,v=s+f;a[r++]=g,a[r++]=x,a[r++]=_,a[r++]=x,a[r++]=v,a[r++]=_}return r}function hS({mr0:i,mr1:t,mc0:e,mc1:n,nCellRows:s,nCellCols:o,widthU:a,heightU:r,rows:l,cols:c,meshStep:u,terrainHiY:f,springCarve:g,boundsOut:x}){const _=[];for(let j=i;j<t;j+=2)_.push(j);_.push(t);const v=[];for(let j=e;j<n;j+=2)v.push(j);v.push(n);const d=_.length,m=v.length,A=d*m,C=2*(d-1)+2*(m-1),w=A+C,P=(d-1)*(m-1)*2+C*2,R=new Float32Array(w*3),z=new Float32Array(w*2),L=new Float32Array(w*3),b=new Float32Array(w),S=w<=65535?new Uint16Array(P*3):new Uint32Array(P*3),Y=a/o*1.1;for(let j=0;j<d;j++){const lt=_[j],X=(lt/s-.5)*r,N=.5-X/r,B=Math.min(l-1,lt*u);for(let G=0;G<m;G++){const ot=v[G],st=(ot/o-.5)*a,K=st/a+.5,W=Math.min(c-1,ot*u);let rt=f[B*c+W],_t=0,dt=0,bt=1,ht=0;if(g&&g.swappedCount>0){const ee=g.boundaryBlendAt(ot,lt);if(ee>1e-4){_t=ee,rt=g.evalContinuousY(st,X);const V=g.evalContinuousY(st-Y,X),E=g.evalContinuousY(st+Y,X),Mt=g.evalContinuousY(st,X-Y),yt=g.evalContinuousY(st,X+Y);dt=V-E,bt=2*Y,ht=Mt-yt;const Et=1/Math.sqrt(dt*dt+bt*bt+ht*ht);dt*=Et,bt*=Et,ht*=Et}}const tt=j*m+G;R[tt*3+0]=st,R[tt*3+1]=rt,R[tt*3+2]=X,z[tt*2+0]=K,z[tt*2+1]=N,L[tt*3+0]=dt,L[tt*3+1]=bt,L[tt*3+2]=ht,b[tt]=_t,x.min.x=Math.min(x.min.x,st),x.min.y=Math.min(x.min.y,rt),x.min.z=Math.min(x.min.z,X),x.max.x=Math.max(x.max.x,st),x.max.y=Math.max(x.max.y,rt),x.max.z=Math.max(x.max.z,X)}}let Z=0;for(let j=0;j<d-1;j++)for(let lt=0;lt<m-1;lt++){const X=j*m+lt,N=(j+1)*m+lt,B=(j+1)*m+(lt+1),G=j*m+(lt+1);S[Z++]=X,S[Z++]=N,S[Z++]=G,S[Z++]=N,S[Z++]=B,S[Z++]=G}const Q=[];for(let j=0;j<m-1;j++)Q.push(j);for(let j=0;j<d-1;j++)Q.push(j*m+(m-1));for(let j=m-1;j>0;j--)Q.push((d-1)*m+j);for(let j=d-1;j>0;j--)Q.push(j*m);F0({positions:R,uvs:z,normals:L,blends:b,baseVertCount:A,edgeTopIndices:Q,indices:S,idxCursor:Z});const nt=new ai;return nt.setAttribute("position",new Ze(R,3)),nt.setAttribute("uv",new Ze(z,2)),nt.setAttribute("normal",new Ze(L,3)),nt.setAttribute("aValleyBlend",new Ze(b,1)),nt.setIndex(new Ze(S,1)),nt.computeBoundingBox(),nt.computeBoundingSphere(),{geo:nt,triCount:P}}function uS({mr0:i,mr1:t,mc0:e,mc1:n,nCellRows:s,nCellCols:o,widthU:a,heightU:r,rows:l,cols:c,meshStep:u,terrainHiY:f,springCarve:g,boundsOut:x}){const _=g&&g.swappedCount>0?g.vSub:1,v=(t-i)*_+1,d=(n-e)*_+1,m=new Uint8Array(v*d);let A=0;for(let B=i;B<t;B++)for(let G=e;G<n;G++){const ot=(B-i)*_,st=(G-e)*_;if(_>1&&g.isSwappedCell(B,G)){A+=_*_*2;for(let W=0;W<=_;W++){const rt=(ot+W)*d+st;for(let _t=0;_t<=_;_t++)m[rt+_t]=1}}else A+=2,m[ot*d+st]=1,m[ot*d+st+_]=1,m[(ot+_)*d+st]=1,m[(ot+_)*d+st+_]=1}const C=new Int32Array(v*d).fill(-1);let w=0;for(let B=0;B<m.length;B++)m[B]&&(C[B]=w++);const P=[];for(let B=0;B<d-1;B++){const G=C[B];G>=0&&P.push(G)}for(let B=0;B<v-1;B++){const G=C[B*d+(d-1)];G>=0&&P.push(G)}for(let B=d-1;B>0;B--){const G=C[(v-1)*d+B];G>=0&&P.push(G)}for(let B=v-1;B>0;B--){const G=C[B*d];G>=0&&P.push(G)}const R=P.length,z=w+R,L=A+R*2,b=new Float32Array(z*3),S=new Float32Array(z*2),U=new Float32Array(z*3),Y=new Float32Array(z),Z=z<=65535?new Uint16Array(L*3):new Uint32Array(L*3),nt=a/o/_*.85,j=1/_,lt=(B,G)=>{const ot=Math.min(l-1,Math.max(0,B)*u),st=Math.min(c-1,Math.max(0,G)*u);return f[ot*c+st]};for(let B=0;B<v;B++){const G=i+B/_,ot=(G/s-.5)*r,st=.5-ot/r,K=B%_===0,W=i+Math.floor(B/_);for(let rt=0;rt<d;rt++){const _t=B*d+rt,dt=C[_t];if(dt<0)continue;const bt=e+rt/_,ht=(bt/o-.5)*a,tt=ht/a+.5,ee=rt%_===0,V=e+Math.floor(rt/_);let E,Mt=0;if(!g||g.swappedCount===0)E=lt(W,V);else if(K&&ee)g.isSwappedCell(W-1,V-1)&&g.isSwappedCell(W-1,V)&&g.isSwappedCell(W,V-1)&&g.isSwappedCell(W,V)?(Mt=g.boundaryBlendAt(bt,G),E=g.evalContinuousY(ht,ot)):(E=lt(W,V),Mt=0);else if(K&&g.isSwappedCell(W-1,V)!==g.isSwappedCell(W,V)){const yt=rt%_*j;E=lt(W,V)*(1-yt)+lt(W,V+1)*yt,Mt=0}else if(ee&&g.isSwappedCell(W,V-1)!==g.isSwappedCell(W,V)){const yt=B%_*j;E=lt(W,V)*(1-yt)+lt(W+1,V)*yt,Mt=0}else Mt=g.boundaryBlendAt(bt,G),E=g.evalContinuousY(ht,ot);if(b[dt*3+0]=ht,b[dt*3+1]=E,b[dt*3+2]=ot,S[dt*2+0]=tt,S[dt*2+1]=st,Y[dt]=Mt,Mt>1e-4){const yt=g.evalContinuousY(ht-nt,ot),Et=g.evalContinuousY(ht+nt,ot),Nt=g.evalContinuousY(ht,ot-nt),qt=g.evalContinuousY(ht,ot+nt),Gt=yt-Et,I=2*nt,T=Nt-qt,H=1/Math.sqrt(Gt*Gt+I*I+T*T);U[dt*3+0]=Gt*H,U[dt*3+1]=I*H,U[dt*3+2]=T*H}else U[dt*3+1]=1;x.min.x=Math.min(x.min.x,ht),x.min.y=Math.min(x.min.y,E),x.min.z=Math.min(x.min.z,ot),x.max.x=Math.max(x.max.x,ht),x.max.y=Math.max(x.max.y,E),x.max.z=Math.max(x.max.z,ot)}}let X=0;for(let B=i;B<t;B++)for(let G=e;G<n;G++){const ot=(B-i)*_,st=(G-e)*_;if(_>1&&g.isSwappedCell(B,G))for(let W=0;W<_;W++){const rt=ot+W,_t=rt+1;for(let dt=0;dt<_;dt++){const bt=st+dt,ht=bt+1,tt=C[rt*d+bt],ee=C[_t*d+bt],V=C[_t*d+ht],E=C[rt*d+ht];Z[X++]=tt,Z[X++]=ee,Z[X++]=E,Z[X++]=ee,Z[X++]=V,Z[X++]=E}}else{const W=C[ot*d+st],rt=C[(ot+_)*d+st],_t=C[(ot+_)*d+(st+_)],dt=C[ot*d+(st+_)];Z[X++]=W,Z[X++]=rt,Z[X++]=dt,Z[X++]=rt,Z[X++]=_t,Z[X++]=dt}}F0({positions:b,uvs:S,normals:U,blends:Y,baseVertCount:w,edgeTopIndices:P,indices:Z,idxCursor:X});const N=new ai;return N.setAttribute("position",new Ze(b,3)),N.setAttribute("uv",new Ze(S,2)),N.setAttribute("normal",new Ze(U,3)),N.setAttribute("aValleyBlend",new Ze(Y,1)),N.setIndex(new Ze(Z,1)),N.computeBoundingBox(),N.computeBoundingSphere(),{geo:N,triCount:L}}function fS({terrainHiY:i,rows:t,cols:e,mRows:n,mCols:s,meshStep:o,widthU:a,heightU:r,terrMat:l,springCarve:c=null}){const u=n-1,f=s-1,g=kp(u,6),x=kp(f,6),_=new ls;_.name="ChunkedTerrain";const v=[],d=[];let m=0,A=0;for(let L=0;L<g.length-1;L++){const b=g[L],S=g[L+1];for(let U=0;U<x.length-1;U++){const Y=x[U],Z=x[U+1],Q=new Lo,{geo:nt,triCount:j}=uS({mr0:b,mr1:S,mc0:Y,mc1:Z,nCellRows:u,nCellCols:f,widthU:a,heightU:r,rows:t,cols:e,meshStep:o,terrainHiY:i,springCarve:c,boundsOut:Q}),{geo:lt,triCount:X}=hS({mr0:b,mr1:S,mc0:Y,mc1:Z,nCellRows:u,nCellCols:f,widthU:a,heightU:r,rows:t,cols:e,meshStep:o,terrainHiY:i,springCarve:c,boundsOut:Q});m+=j,A+=X;const N=new sn(lt,l);N.name=`TerrainChunk_${L}_${U}`,N.receiveShadow=!0,N.frustumCulled=!1,N.renderOrder=-2,_.add(N);const B=Q.clone().expandByScalar(1.5);v.push({id:`${L}_${U}`,mesh:N,geoHigh:nt,geoLow:lt,isHigh:!1,bounds:Q,cullBounds:B})}}let C=0,w=v.length;function P(L,{forceLow:b=!1}={}){d.length=0,C=0,w=0;for(let S=0;S<v.length;S++){const U=v[S],Y=L.isBoxInVisualView(U.cullBounds);if(U.mesh.visible=Y,!!Y){if(b)U.isHigh&&(U.mesh.geometry=U.geoLow,U.isHigh=!1);else{const Z=U.bounds.distanceToPoint(L.camPos);U.isHigh&&Z>cS?(U.mesh.geometry=U.geoLow,U.isHigh=!1):!U.isHigh&&Z<lS&&(U.mesh.geometry=U.geoHigh,U.isHigh=!0)}U.isHigh?C++:w++,d.push(U.mesh)}}}function R(){return d}function z(){return{totalChunks:v.length,visibleChunks:d.length,highChunks:C,lowChunks:w}}return{group:_,chunks:v,updateVisibility:P,getVisibleMeshes:R,getLodStats:z,stats:{chunks:v.length,highTris:m,lowTris:A,swappedCells:(c==null?void 0:c.swappedCount)??0,vSub:(c==null?void 0:c.vSub)??1,resM:(c==null?void 0:c.resM)??null}}}const mu=["cullForest","lifts","skiers","dogTrailsSpray","landmarks","streamsWater","atmosphere","controls","mapOverlay","shadowUpdate","renderCpu","totalCpu","frameInterval","gpuMs"];function dS(i,t){const e=Math.min(t,i.length);if(e===0)return{avg:0,med:0,p95:0,n:0};const n=new Float64Array(e);let s=0;for(let r=0;r<e;r++){const l=i[r];n[r]=l,s+=l}n.sort();const o=n[Math.floor(e*.5)],a=n[Math.min(e-1,Math.floor(e*.95))];return{avg:Number((s/e).toFixed(3)),med:Number(o.toFixed(3)),p95:Number(a.toFixed(3)),n:e}}function pS(i,{windowSize:t=240}={}){var L;const e={},n={},s={};for(const b of mu)e[b]=new Float64Array(t),n[b]=0,s[b]=0;const o=i.getContext(),r=!!((L=i.capabilities)!=null&&L.isWebGL2)?o.getExtension("EXT_disjoint_timer_query_webgl2"):null,l=o.getExtension("WEBGL_debug_renderer_info"),c=l?o.getParameter(l.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER),u=16,f=new Array(u).fill(null);let g=0,x=0,_=0,v=null,d=0;const m=new ln;function A(b,S){const U=e[b];U[s[b]]=S,s[b]=(s[b]+1)%t,n[b]<t&&n[b]++}function C(){if(r){if(o.getParameter(r.GPU_DISJOINT_EXT)){for(d++;_>0;){const b=f[g];f[g]=null,b&&o.deleteQuery(b),g=(g+1)%u,_--}return}for(;_>0;){const b=f[g];if(!b||!o.getQueryParameter(b,o.QUERY_RESULT_AVAILABLE))break;const S=o.getQueryParameter(b,o.QUERY_RESULT);o.deleteQuery(b),f[g]=null,g=(g+1)%u,_--,A("gpuMs",S*1e-6)}}}function w(){if(C(),!r||_>=u-1)return;const b=o.createQuery();b&&(o.beginQuery(r.TIME_ELAPSED_EXT,b),v=b)}function P(){!r||!v||(o.endQuery(r.TIME_ELAPSED_EXT),f[x]=v,x=(x+1)%u,_++,v=null)}function R(){for(const b of mu)n[b]=0,s[b]=0;d=0}function z({riversMode:b,mapMode:S,valleyStats:U,terrainLod:Y,treeLod:Z,cullingStats:Q}){C(),i.getDrawingBufferSize(m);const nt={};for(const B of mu)nt[B]=dS(e[B],n[B]);const j=nt.totalCpu.med||0,lt=nt.gpuMs.med||0,X=Math.max(j,lt,.001),N=nt.frameInterval.med||0;return{glRenderer:c,hasTimerQuery:!!r,gpuDisjointCount:d,pixelRatio:i.getPixelRatio(),drawingBuffer:[m.x,m.y],riversMode:b,mapMode:S,valleyStats:U||null,terrainLod:Y||null,treeLod:Z||null,cullingStats:Q||null,renderInfo:{calls:i.info.render.calls,triangles:i.info.render.triangles,geometries:i.info.memory.geometries,textures:i.info.memory.textures,programs:i.info.programs?i.info.programs.length:null},impliedFps:Number((1e3/X).toFixed(1)),measuredDisplayFps:N>0?Number((1e3/N).toFixed(1)):0,metrics:nt}}return{record:A,beginGpuFrame:w,endGpuFrame:P,reset:R,snapshot:z}}const mS="http://www.w3.org/2000/svg",yi=new y,ar=new y,gu=new y,Vp=new Uf,Gp=new ln,Hp=new y,gS=new y,Hi=Array.from({length:10},()=>({x:0,y:0})),Nl=Array.from({length:16},()=>({x:0,y:0,r:0}));function xS(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function _S(i){let t=i|0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function rr(i,t,e,n,s,o=.085,a=.09){const r=_S(s),l=[],c=Math.PI*2/n,u=-Math.PI*.5+(r()-.5)*.14;for(let f=0;f<n;f++){const g=u+f*c+(r()-.5)*c*a,x=e*(1+(r()-.5)*2*o);l.push({x:i+Math.cos(g)*x,y:t+Math.sin(g)*x})}return l}function za(i){return i.map(t=>`${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" ")}function vS(i,t){const e=[],n=i.length;for(let s=0;s<n;s++){const o=i[s],a=i[(s+1)%n],r=o.y>=t,l=a.y>=t;if(r&&l)e.push(a);else if(r&&!l){const c=(t-o.y)/(a.y-o.y||1e-6);e.push({x:o.x+(a.x-o.x)*c,y:t})}else if(!r&&l){const c=(t-o.y)/(a.y-o.y||1e-6);e.push({x:o.x+(a.x-o.x)*c,y:t}),e.push(a)}}return e}function MS(i,t=.76,e=.7,n=1.5){let s=0,o=0;for(let r=0;r<i.length;r++)s+=i[r].x,o+=i[r].y;const a=i.length||1;return s/=a,o/=a,{pts:i.map(r=>({x:s+(r.x-s)*t,y:o+(r.y-o)*e+n})),cx:s,cy:o+n}}function yS(i,t,e,n,s){const o=e-i,a=n-t;if(o*o+a*a<1e-4)return{x:i,y:t};let l=1/0;const c=s.length;for(let u=0;u<c;u++){const f=s[u].x,g=s[u].y,x=s[(u+1)%c].x,_=s[(u+1)%c].y,v=x-f,d=_-g,m=o*d-a*v;if(Math.abs(m)<1e-7)continue;const A=f-i,C=g-t,w=(A*d-C*v)/m,P=(A*a-C*o)/m;w>0&&P>=-1e-4&&P<=1.0001&&w<l&&(l=w)}return Number.isFinite(l)?{x:i+o*l,y:t+a*l}:{x:i,y:t}}function Wp({size:i=128,baseRgb:t,grainRgb:e,burnRgb:n,grainStrength:s=.24,vignetteStrength:o=.5,speckleStrength:a=.14}){const r=document.createElement("canvas");r.width=i,r.height=i;const l=r.getContext("2d"),c=l.createImageData(i,i),u=c.data,f=i*.5;for(let g=0;g<i;g++){const x=(g-f)/f;for(let _=0;_<i;_++){const v=(_-f)/f,d=Math.min(1,Math.hypot(v,x)),m=Math.sin(g*.34+Math.sin(_*.085)*2.1)*.5+Math.sin(g*.79+_*.04)*.35+Math.sin(_*.12+g*.18)*.15,A=Math.max(0,Math.min(1,.5+m*.45)),C=(xS(_,g)-.5)*a,w=Math.pow(d,1.75)*o,P=(g*i+_)*4;for(let R=0;R<3;R++){let z=t[R]+(e[R]-t[R])*A*s;z=z+(n[R]-z)*w+C*255,u[P+R]=Math.max(0,Math.min(255,Math.round(z)))}u[P+3]=255}}return l.putImageData(c,0,0),r.toDataURL("image/png")}function An(i,t){const e=document.createElementNS(mS,i);if(t)for(const[n,s]of Object.entries(t))e.setAttribute(n,String(s));return e}function wS(i,t=11){const e=String(i||"").trim().split(/\s+/).filter(Boolean);if(e.length<=1)return e;const n=[];let s="";for(const o of e){const a=s?`${s} ${o}`:o;a.length<=t||!s?s=a:(n.push(s),s=o)}return s&&n.push(s),n.slice(0,3)}function xu(i){const t=An("g",{fill:"#141414",stroke:"#141414","stroke-linejoin":"round","stroke-linecap":"round"});if(i==="skipass"){const e=An("g",{transform:"rotate(-14)"});e.appendChild(An("rect",{x:-7.5,y:-5.4,width:15,height:10.8,rx:1.8,fill:"none","stroke-width":1.85})),e.appendChild(An("path",{d:"M-2.2,-5.4 L-2.2,-7.6 L2.2,-7.6 L2.2,-5.4",fill:"none","stroke-width":1.5})),e.appendChild(An("path",{d:"M-4.6,2.2 L-1.4,-1.8 L1.2,1.2 L3.1,-0.9 L5.0,2.2 Z","stroke-width":.8})),e.appendChild(An("line",{x1:-4.4,y1:-2.4,x2:-1.4,y2:-2.4,"stroke-width":1.5})),t.appendChild(e)}else i==="food"?(t.appendChild(An("path",{d:"M-4.2,-7.2 L-4.2,-1.6 M-2.3,-7.2 L-2.3,-1.6 M-0.4,-7.2 L-0.4,-1.6 M-4.2,-1.6 Q-2.3,0.4 -0.4,-1.6 M-2.3,-1.4 L-2.3,7.2",fill:"none","stroke-width":1.6})),t.appendChild(An("path",{d:"M3.6,7.2 L3.6,-6.8 C5.5,-5.2 5.6,-0.4 3.6,1.1",fill:"#141414","stroke-width":1.3}))):i==="rental"?(t.appendChild(An("rect",{x:-2.1,y:-7.8,width:4.2,height:15.6,rx:2.1,fill:"#141414",stroke:"none"})),t.appendChild(An("line",{x1:-6.4,y1:6.8,x2:6.4,y2:-6.8,"stroke-width":2.1})),t.appendChild(An("line",{x1:6.4,y1:6.8,x2:-6.4,y2:-6.8,"stroke-width":2.1}))):i==="tbar"?(t.appendChild(An("path",{d:"M0,-8.0 L0,4.8 M-5.8,4.8 L5.8,4.8 M-5.8,4.8 L-5.8,6.7 M5.8,4.8 L5.8,6.7",fill:"none","stroke-width":2})),t.appendChild(An("circle",{cx:0,cy:-6.8,r:1.5,fill:"#141414",stroke:"none"}))):i==="chairlift"&&(t.appendChild(An("path",{d:"M-5.2,-7.6 L5.2,-7.6 M0,-7.6 L0,-2.6 L-3.6,-1.6 L-3.6,3.8 L4.4,3.8 L4.4,6.4 L1.8,6.4",fill:"none","stroke-width":2})),t.appendChild(An("line",{x1:-3.6,y1:3.8,x2:4.4,y2:3.8,"stroke-width":2.4})));return t}function SS(i,t,e,n,s,o){const a=s-e,r=o-n,l=a*a+r*r;if(l<1e-4)return Math.hypot(i-e,t-n);const c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*r)/l));return Math.hypot(i-(e+a*c),t-(n+r*c))}function bS(i,t,e,n,s,o,a,r,l,c,u){const x=Math.max(e+18,Math.min(a-e-18,i)),_=Math.max(e+94,Math.min(r-e-18,t)),v=Math.hypot(i-x,t-_)*8,d=Math.max(n.minX,Math.min(x,n.maxX)),m=Math.max(n.minY,Math.min(_,n.maxY)),A=Math.hypot(x-d,_-m),C=e+10,w=A<C?(C-A)*5e3+25e3:0;let P=0;for(let b=0;b<u;b++){const S=c[b],U=e+S.r+14,Y=Math.hypot(x-S.x,_-S.y);Y<U&&(P+=(U-Y)*4e3+2e4)}const R=Math.hypot(x-s,_-o),z=_>o-e*.35?115:0,L=l?-65:0;return{x,y:_,score:w+P+v+R+z+L}}function ES({container:i=document.body,isMobile:t=!1}={}){const e=document.createElement("div");e.className="info-bubbles-layer";const n=An("svg",{class:"info-bubbles-stems","aria-hidden":"true"}),s=An("defs"),o=Wp({baseRgb:[34,46,60],grainRgb:[26,36,48],burnRgb:[18,26,36],grainStrength:.3,vignetteStrength:.42,speckleStrength:.06}),a=Wp({baseRgb:[234,214,176],grainRgb:[198,170,128],burnRgb:[164,134,92],grainStrength:.28,vignetteStrength:.28,speckleStrength:.16}),r=(N,B)=>{const G=An("pattern",{id:N,patternUnits:"userSpaceOnUse",width:128,height:128});return G.appendChild(An("image",{href:B,x:0,y:0,width:128,height:128})),G};s.appendChild(r("info-slate-grain",o)),s.appendChild(r("info-wood-badge",a)),n.appendChild(s),e.appendChild(n),i.appendChild(e);const l=new Map,c=t?48:56,u=28;function f(N,B,{isLift:G=!1,puffRadius:ot=c}={}){const st=document.createElement("div");st.className="info-bubble-puff",st.style.transform=`translate3d(${N.toFixed(1)}px, ${B.toFixed(1)}px, 0)`;const K=Math.round(ot*1.95),W=K*.5,rt=An("svg",{class:"info-puff-flash",viewBox:`${-W} ${-W} ${K} ${K}`,width:K,height:K});rt.style.marginLeft=`${-W}px`,rt.style.marginTop=`${-W}px`;const _t=rr(0,0,ot*.86,9,307,.14,.12);rt.appendChild(An("polygon",{points:za(_t),fill:G?"rgba(174, 212, 242, 0.52)":"rgba(155, 174, 194, 0.56)",stroke:G?"rgba(235, 246, 255, 0.45)":"rgba(255, 255, 255, 0.45)","stroke-width":1.2}));const dt=ot*.78;for(const[ht,tt,ee,V]of[[-dt*.85,-dt*.45,dt*.8,dt*.52],[-dt*.3,dt*.82,dt*.45,-dt*.78],[-dt*.15,-dt*.05,dt*.88,-dt*.18]])rt.appendChild(An("line",{x1:ht.toFixed(1),y1:tt.toFixed(1),x2:ee.toFixed(1),y2:V.toFixed(1),stroke:"rgba(255, 255, 255, 0.72)","stroke-width":1.1,"stroke-linecap":"round"}));st.appendChild(rt);const bt=G?["rgba(68, 128, 178, 0.85)","rgba(118, 174, 218, 0.84)","rgba(198, 228, 250, 0.8)"]:["rgba(54, 70, 88, 0.86)","rgba(104, 124, 144, 0.84)","rgba(176, 192, 208, 0.8)"];for(let ht=0;ht<14;ht++){const tt=ht/14*Math.PI*2+(ht%2?.14:-.11),ee=ot*(.85+ht*37%100/125),V=(G?13:16)+ht*5%15,E=V*.5,Mt=An("svg",{class:"info-puff-shard-poly",viewBox:"-16 -16 32 32",width:V,height:V});Mt.style.marginLeft=`${-E}px`,Mt.style.marginTop=`${-E}px`,Mt.style.setProperty("--tx",`${(Math.cos(tt)*ee).toFixed(1)}px`),Mt.style.setProperty("--ty",`${(Math.sin(tt)*ee).toFixed(1)}px`),Mt.style.setProperty("--rot",`${(ht%2?1:-1)*(90+ht*29%130)}deg`),Mt.style.setProperty("--sc",`${(.95+ht%3*.18).toFixed(2)}`);const yt=ht%2===0?3:4,Et=rr(0,0,12.5,yt,503+ht*41,.34,.28);Mt.appendChild(An("polygon",{points:za(Et),fill:bt[ht%bt.length],stroke:"rgba(255, 255, 255, 0.52)","stroke-width":1,"stroke-linejoin":"miter"})),st.appendChild(Mt)}for(let ht=0;ht<10;ht++){const tt=ht/10*Math.PI*2+.27,ee=ot*(1.2+ht%4*.24),V=document.createElement("span");V.className="info-puff-shard",V.style.setProperty("--tx",`${(Math.cos(tt)*ee).toFixed(1)}px`),V.style.setProperty("--ty",`${(Math.sin(tt)*ee).toFixed(1)}px`),V.style.setProperty("--rot",`${(tt*180/Math.PI+ht*37).toFixed(1)}deg`),ht===1||ht===6?V.style.backgroundColor="rgba(226, 206, 170, 0.88)":ht%2===0?V.style.backgroundColor=G?"rgba(198, 228, 250, 0.88)":"rgba(176, 192, 208, 0.88)":V.style.backgroundColor=G?"rgba(84, 146, 196, 0.9)":"rgba(84, 102, 122, 0.9)",st.appendChild(V)}for(let ht=0;ht<6;ht++){const tt=ht/6*Math.PI*2+.21,ee=document.createElement("span");ee.className="info-puff-tick",ee.style.setProperty("--tx",`${(Math.cos(tt)*ot*1.48).toFixed(1)}px`),ee.style.setProperty("--ty",`${(Math.sin(tt)*ot*1.48).toFixed(1)}px`),ee.style.setProperty("--ang",`${(tt*180/Math.PI).toFixed(1)}deg`),st.appendChild(ee)}e.appendChild(st),window.setTimeout(()=>{st.remove()},300)}let g=null;const x=document.createElement("div");x.className="info-modal-backdrop",x.style.display="none";const _=document.createElement("div");_.className="info-modal",_.setAttribute("role","dialog"),_.setAttribute("aria-modal","true");const v=document.createElement("button");v.type="button",v.className="info-modal-close",v.setAttribute("aria-label","Close");const d=An("svg",{viewBox:"-24 -24 48 48",width:46,height:46});d.appendChild(An("polygon",{points:za(rr(0,0,20,7,777,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"})),d.appendChild(An("path",{d:"M-6.5,-6.5 L6.5,6.5 M6.5,-6.5 L-6.5,6.5",stroke:"#141414","stroke-width":3.2,"stroke-linecap":"round"})),v.appendChild(d);const m=document.createElement("div");m.className="info-modal-header";const A=document.createElement("div");A.className="info-modal-badges";const C=document.createElement("h2");C.className="info-modal-title",m.appendChild(A),m.appendChild(C);const w=document.createElement("div");w.className="info-modal-body";const P=document.createElement("p");P.className="info-modal-text";const R=document.createElement("div");R.className="info-modal-photos";const z=document.createElement("div");z.className="info-modal-links",w.appendChild(P),w.appendChild(R),w.appendChild(z),_.appendChild(v),_.appendChild(m),_.appendChild(w),x.appendChild(_),i.appendChild(x);function L(){return g===null?!1:(g=null,x.classList.remove("is-open"),x.style.display="none",!0)}function b(N){const B=l.get(N);if(!B)return!1;g=N,C.textContent=B.name,A.innerHTML="";for(let K=0;K<B.badges.length;K++){const W=An("svg",{viewBox:"-22 -22 44 44",width:38,height:38});W.appendChild(An("polygon",{points:za(rr(0,0,18.5,7,B.seed+131+K*19,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"}));const rt=xu(B.badges[K]);rt.setAttribute("transform","scale(1.12)"),W.appendChild(rt),A.appendChild(W)}const G=B.details||{};P.textContent=G.text||"",P.style.display=G.text?"":"none",R.innerHTML="";const ot=Array.isArray(G.photos)?G.photos:[];R.style.display=ot.length?"":"none";for(const K of ot){const W=document.createElement("img");W.src=typeof K=="string"?K:K.src,W.alt=typeof K=="string"?B.name:K.alt||B.name,W.loading="lazy",R.appendChild(W)}z.innerHTML="";const st=Array.isArray(G.links)?G.links:[];z.style.display=st.length?"":"none";for(const K of st){const W=document.createElement("a");W.className="info-modal-link",W.href=K.url||K.href||"#",W.target="_blank",W.rel="noopener noreferrer",W.textContent=K.label||K.url,z.appendChild(W)}return x.style.display="flex",x.classList.remove("is-open"),_.offsetWidth,x.classList.add("is-open"),!0}v.addEventListener("click",N=>{N.stopPropagation(),L()}),x.addEventListener("pointerdown",N=>{N.stopPropagation()}),x.addEventListener("click",N=>{N.stopPropagation(),N.target===x&&L()}),_.addEventListener("click",N=>{N.stopPropagation()}),window.addEventListener("keydown",N=>{N.key==="Escape"&&g!==null&&L()});function S({id:N,name:B,anchorPos:G=null,anchorPts:ot=null,poleData:st=null,avoidPts:K=[],badges:W=[],details:rt=null,variant:_t="building",showInMapMode:dt=!0,initiallyOpen:bt=!0,maxDistance:ht=160,seed:tt=17,onMore:ee=null}){if(!N||l.has(N))return l.get(N);const V=_t==="lift",E=V?t?30:34:c,yt=E+(V?14:u),Et=yt*2,Nt=document.createElement("div");Nt.className=V?"info-bubble info-bubble-lift":"info-bubble",Nt.dataset.bubbleId=N,Nt.style.display="none",Nt.style.width=`${Et}px`,Nt.style.height=`${Et}px`,Nt.style.marginLeft=`${-yt}px`,Nt.style.marginTop=`${-yt}px`;const qt=An("svg",{class:"info-bubble-svg",viewBox:`0 0 ${Et} ${Et}`,width:Et,height:Et}),Gt=rr(yt,yt,E,9,tt,.08,.085),I=za(Gt),T=vS(Gt,yt+E*.21),{pts:H,cx:O,cy:at}=MS(T,.78,.72,1.2),D=za(H),it=An("g",{class:"info-bubble-body"});V?(it.appendChild(An("polygon",{points:I,fill:"rgba(68, 128, 178, 0.52)"})),it.appendChild(An("polygon",{points:I,fill:"rgba(195, 228, 250, 0.14)"}))):(it.appendChild(An("polygon",{points:I,fill:"rgba(22, 31, 42, 0.78)"})),it.appendChild(An("polygon",{points:I,fill:"url(#info-slate-grain)","fill-opacity":.34})));const mt=wS(B,V?t?7:8:t?8:10),pt=mt.reduce((Se,Rn)=>Math.max(Se,Rn.length),0),Ht=V?t?9.8:11:t?14.5:17;let wt=Ht;V?pt>=10?wt=Ht*.78:(pt>=8||mt.length>=3)&&(wt=Ht*.86):pt>=12?wt=Ht*.76:(pt>=9||mt.length>=3)&&(wt=Ht*.86);const oe=wt*1.12,Le=yt-E*.21-(mt.length-1)*oe*.5,ce=An("text",{class:"info-bubble-title",x:yt,y:Le,"text-anchor":"middle","dominant-baseline":"central","font-size":wt});for(let Se=0;Se<mt.length;Se++){const Rn=An("tspan",{x:yt,dy:Se===0?0:oe});Rn.textContent=mt[Se],ce.appendChild(Rn)}it.appendChild(ce),qt.appendChild(it);const se=An("g",{class:"info-bubble-more",role:"button",tabindex:"0","aria-label":`${B}: More`});se.appendChild(An("polygon",{points:D,transform:V?"translate(0, 1.6)":"translate(0, 2.2)",fill:V?"rgba(14, 34, 56, 0.34)":"rgba(6, 12, 20, 0.48)"})),se.appendChild(An("polygon",{class:"info-bubble-more-bg",points:D,fill:V?"rgba(255, 255, 255, 0.22)":"rgba(56, 78, 98, 0.9)",stroke:V?"none":"rgba(255, 255, 255, 0.36)","stroke-width":V?0:1.25,"stroke-linejoin":"round"}));const fe=An("text",{class:"info-bubble-more-label",x:O,y:at,"text-anchor":"middle","dominant-baseline":"central","font-size":V?t?7.5:8.5:t?10:11.5});fe.textContent="More",se.appendChild(fe),qt.appendChild(se),qt.appendChild(An("polygon",{class:"info-bubble-outline",points:I,fill:"none",stroke:V?"none":"rgba(255, 255, 255, 0.62)","stroke-width":V?0:2.2,"stroke-linejoin":"round"}));const Ee=V?t?13:15.5:t?18:21.5,q=W.length>1?Ee*.84:Ee,Zt=V?W.length>1?.78:.92:W.length>1?1.02:1.22;for(let Se=0;Se<W.length;Se++){const Rn=(V?-Math.PI*.78:-Math.PI*.77)+Se*.48,Wn=yt+Math.cos(Rn)*(E*(V?1.03:.94)),un=yt+Math.sin(Rn)*(E*(V?1.03:.94)),Ni=An("g",{class:"info-bubble-badge",transform:`translate(${Wn.toFixed(1)}, ${un.toFixed(1)})`}),ti=rr(0,0,q,7,tt+97+Se*29,.09,.08);Ni.appendChild(An("polygon",{points:za(ti),fill:"url(#info-wood-badge)",stroke:"none"}));const Ln=xu(W[Se]);Ln.setAttribute("transform",`scale(${Zt})`),Ni.appendChild(Ln),qt.appendChild(Ni)}Nt.appendChild(qt),e.appendChild(Nt);const vt=An("g",{class:"info-bubble-stem-group"});vt.style.display="none";const Xt=An("line",{class:"info-bubble-stem",stroke:V?"rgba(225, 242, 255, 0.55)":"rgba(255, 255, 255, 0.68)","stroke-width":V?1.6:2,"stroke-linecap":"round"}),ae=An("circle",{class:"info-bubble-stem-dot",r:V?2.8:3.6,fill:V?"rgba(225, 242, 255, 0.78)":"rgba(255, 255, 255, 0.88)",stroke:V?"rgba(30, 68, 108, 0.35)":"rgba(28, 45, 58, 0.45)","stroke-width":1.2});vt.appendChild(Xt),vt.appendChild(ae),n.appendChild(vt);let te=null;if(dt&&W.length>0){const Se=t?8:9,Rn=Se*1.45,Wn=Math.ceil(Se*2+Rn*Math.max(0,W.length-1)+6),un=Math.ceil(Se*2+6);te=document.createElement("button"),te.type="button",te.className="info-map-badge",te.dataset.bubbleId=N,te.setAttribute("aria-label",B),te.style.display="none",te.style.width=`${Wn}px`,te.style.height=`${un}px`,te.style.marginLeft=`${-Wn*.5}px`,te.style.marginTop=`${-un*.5}px`;const Ni=An("svg",{viewBox:`0 0 ${Wn} ${un}`,width:Wn,height:un}),ti=Wn*.5-Rn*(W.length-1)*.5;for(let Ln=0;Ln<W.length;Ln++){const ei=An("g",{transform:`translate(${(ti+Ln*Rn).toFixed(1)}, ${(un*.5).toFixed(1)})`});ei.appendChild(An("polygon",{points:za(rr(0,0,Se,7,tt+157+Ln*29,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"}));const _i=xu(W[Ln]);_i.setAttribute("transform","scale(0.54)"),ei.appendChild(_i),Ni.appendChild(ei)}te.appendChild(Ni),e.appendChild(te)}const De=Array.isArray(st)&&st.length>0?st.map(Se=>({base:Se.base instanceof y?Se.base.clone():new y(...Se.base),top:Se.top instanceof y?Se.top.clone():new y(...Se.top),segments:(Se.segments||[]).map(([Rn,Wn,un])=>({a:Rn instanceof y?Rn.clone():new y(...Rn),b:Wn instanceof y?Wn.clone():new y(...Wn),r:un||.13}))})):null,on=De?De.map(Se=>Se.top.clone()):Array.isArray(ot)&&ot.length>0?ot.map(Se=>Se instanceof y?Se.clone():new y(...Se)):null,mn=G instanceof y?G.clone():Array.isArray(G)?new y(...G):on?on[0].clone():new y,Xe={id:N,name:B,variant:_t,radius:E,badges:[...W],details:rt,seed:tt,anchorPos:mn,anchorPts:on,poleData:De,avoidPts:K.map(Se=>Se instanceof y?Se.clone():new y(...Se)),maxDistance:ht,el:Nt,mapBadgeEl:te,stemGroup:vt,stemLine:Xt,stemDot:ae,polyLocalPts:Gt.map(Se=>({x:Se.x-yt,y:Se.y-yt})),isOpen:!!bt,visible:!1,mapBadgeVisible:!1,hasPos:!1,slotIdx:-1,activePoleIdx:-1,preferredPoleIdx:-1,offX:0,offY:0,curX:0,curY:0,lastRenderX:-9999,lastRenderY:-9999,lastMapX:-9999,lastMapY:-9999,lastAnchorX:-9999,lastAnchorY:-9999,lastStemX1:-9999,lastStemY1:-9999,onMore:ee},Ge=Se=>{Se.stopPropagation(),b(N),typeof Xe.onMore=="function"&&Xe.onMore(Xe)};return se.addEventListener("pointerdown",Se=>{Se.stopPropagation()}),se.addEventListener("click",Ge),te&&(te.addEventListener("pointerdown",Se=>{Se.stopPropagation()}),te.addEventListener("click",Ge)),Nt.addEventListener("pointerdown",Se=>{Se.stopPropagation()}),Nt.addEventListener("click",Se=>{Se.stopPropagation(),Q(N,!0)}),l.set(N,Xe),Xe}function U(N,B){N.visible!==B&&(N.visible=B,N.el.style.display=B?"block":"none",N.stemGroup.style.display=B?"":"none")}function Y(N,B){!N.mapBadgeEl||N.mapBadgeVisible===B||(N.mapBadgeVisible=B,N.mapBadgeEl.style.display=B?"block":"none")}function Z(N){const B=l.get(N);return B?(B.isOpen||(B.isOpen=!0,B.hasPos=!1,B.slotIdx=-1,B.activePoleIdx=-1,B.el.classList.remove("is-opening"),B.el.offsetWidth,B.el.classList.add("is-opening")),!0):!1}function Q(N,B=!0){const G=l.get(N);if(!G||!G.isOpen)return!1;G.isOpen=!1,G.el.classList.remove("is-opening");const ot=G.curX,st=G.curY,K=G.hasPos;return U(G,!1),B&&K&&f(ot,st,{isLift:G.variant==="lift",puffRadius:G.radius}),!0}function nt(N,{hidden:B=!1,mapMode:G=!1,dt:ot=1/60}={}){var bt,ht;N.updateMatrixWorld();const st=window.innerWidth,K=window.innerHeight,W=st*.5,rt=K*.5,_t=1-Math.exp(-7*Math.min(Math.max(ot,.001),.05));gu.copy(N.position);let dt=0;for(const tt of l.values()){if(B){U(tt,!1),Y(tt,!1);continue}if(G){if(U(tt,!1),!tt.mapBadgeEl)continue;if(yi.copy(tt.anchorPos).project(N),yi.z<-1||yi.z>1){Y(tt,!1);continue}const fe=(yi.x*.5+.5)*st,Ee=(-yi.y*.5+.5)*K;if(fe<-40||fe>st+40||Ee<-40||Ee>K+40){Y(tt,!1);continue}Y(tt,!0),(Math.abs(fe-tt.lastMapX)>.04||Math.abs(Ee-tt.lastMapY)>.04)&&(tt.lastMapX=fe,tt.lastMapY=Ee,tt.mapBadgeEl.style.transform=`translate3d(${fe.toFixed(2)}px, ${Ee.toFixed(2)}px, 0)`);continue}if(Y(tt,!1),!tt.isOpen){U(tt,!1);continue}let ee=0,V=0,E=0,Mt=0,yt=0,Et=0,Nt=0;if(tt.anchorPts&&tt.anchorPts.length>0){let fe=-1,Ee=1/0,q=1/0,Zt=0,vt=0;const Xt=tt.preferredPoleIdx>=0?tt.preferredPoleIdx:tt.activePoleIdx;for(let mn=0;mn<tt.anchorPts.length;mn++){const Xe=tt.anchorPts[mn],Ge=gu.distanceTo(Xe);if(Ge>tt.maxDistance||(yi.copy(Xe).project(N),yi.z<-1||yi.z>1))continue;const Se=(yi.x*.5+.5)*st,Rn=(-yi.y*.5+.5)*K;if(Se<24||Se>st-24||Rn<76||Rn>K-24)continue;const Wn=Ge*1.4+Math.hypot(Se-W,Rn-rt)*.015+(mn===tt.preferredPoleIdx?-1e3:mn===Xt?-5.5:0);Wn<Ee&&(Ee=Wn,fe=mn,q=Ge,Zt=Se,vt=Rn)}if(tt.preferredPoleIdx=-1,fe<0){tt.hasPos=!1,tt.slotIdx=-1,tt.activePoleIdx=-1,U(tt,!1);continue}const ae=tt.anchorPts[fe];tt.activePoleIdx!==fe&&(tt.activePoleIdx=fe,tt.hasPos=!1,tt.slotIdx=-1),tt.anchorPos.copy(ae),ee=q,V=Zt,E=vt;const te=(ht=(bt=tt.poleData)==null?void 0:bt[fe])==null?void 0:ht.base;te?ar.copy(te).project(N):ar.set(ae.x,ae.y-1.2,ae.z).project(N);const De=(ar.x*.5+.5)*st,on=(-ar.y*.5+.5)*K;Mt=Math.min(V,De)-16,yt=Math.max(V,De)+16,Et=Math.min(E-12,on)-10,Nt=Math.max(E,on)+12}else{if(ee=gu.distanceTo(tt.anchorPos),ee>tt.maxDistance){tt.hasPos=!1,tt.slotIdx=-1,U(tt,!1);continue}if(yi.copy(tt.anchorPos).project(N),yi.z<-1||yi.z>1){U(tt,!1);continue}if(V=(yi.x*.5+.5)*st,E=(-yi.y*.5+.5)*K,V<-120||V>st+120||E<-120||E>K+120){U(tt,!1);continue}Mt=V-18,yt=V+18,Et=E-14,Nt=E+14;const fe=tt.avoidPts;for(let Ee=0;Ee<fe.length;Ee++)if(yi.copy(fe[Ee]).project(N),yi.z>=-1&&yi.z<=1){const q=(yi.x*.5+.5)*st,Zt=(-yi.y*.5+.5)*K;q<Mt&&(Mt=q),q>yt&&(yt=q),Zt<Et&&(Et=Zt),Zt>Nt&&(Nt=Zt)}}const qt=tt.radius,Gt={minX:Mt,maxX:yt,minY:Et,maxY:Nt},I=qt+(tt.variant==="lift"?12:24),T=(Mt+yt)*.5,H=(Et+Nt)*.5;Hi[0].x=T,Hi[0].y=Et-I-14,Hi[1].x=yt+I,Hi[1].y=Et-qt*.65,Hi[2].x=Mt-I,Hi[2].y=Et-qt*.65,Hi[3].x=yt+I+14,Hi[3].y=H-qt*.15,Hi[4].x=Mt-I-14,Hi[4].y=H-qt*.15,Hi[5].x=yt+I,Hi[5].y=Et-I-26,Hi[6].x=Mt-I,Hi[6].y=Et-I-26,Hi[7].x=T+(T<W?qt*1.4:-qt*1.4),Hi[7].y=Et-I-36,Hi[8].x=yt+I,Hi[8].y=Nt+I,Hi[9].x=Mt-I,Hi[9].y=Nt+I;let O=Hi[0].x,at=Hi[0].y,D=0,it=1/0;for(let fe=0;fe<Hi.length;fe++){const Ee=bS(Hi[fe].x,Hi[fe].y,qt,Gt,V,E,st,K,tt.slotIdx===fe,Nl,dt);Ee.score<it&&(it=Ee.score,O=Ee.x,at=Ee.y,D=fe)}tt.slotIdx=D;const mt=O-V,pt=at-E;tt.hasPos?(tt.offX+=(mt-tt.offX)*_t,tt.offY+=(pt-tt.offY)*_t):(tt.offX=mt,tt.offY=pt,tt.hasPos=!0),tt.curX=V+tt.offX,tt.curY=E+tt.offY,dt<Nl.length&&(Nl[dt].x=tt.curX,Nl[dt].y=tt.curY,Nl[dt].r=qt,dt++),U(tt,!0),(Math.abs(tt.curX-tt.lastRenderX)>.04||Math.abs(tt.curY-tt.lastRenderY)>.04)&&(tt.lastRenderX=tt.curX,tt.lastRenderY=tt.curY,tt.el.style.transform=`translate3d(${tt.curX.toFixed(2)}px, ${tt.curY.toFixed(2)}px, 0)`);const Ht=V-tt.curX,wt=E-tt.curY,oe=yS(0,0,Ht,wt,tt.polyLocalPts),ye=tt.curX+oe.x,Le=tt.curY+oe.y;(Math.abs(ye-tt.lastStemX1)>.05||Math.abs(Le-tt.lastStemY1)>.05||Math.abs(V-tt.lastAnchorX)>.05||Math.abs(E-tt.lastAnchorY)>.05)&&(tt.lastStemX1=ye,tt.lastStemY1=Le,tt.lastAnchorX=V,tt.lastAnchorY=E,tt.stemLine.setAttribute("x1",ye.toFixed(2)),tt.stemLine.setAttribute("y1",Le.toFixed(2)),tt.stemLine.setAttribute("x2",V.toFixed(2)),tt.stemLine.setAttribute("y2",E.toFixed(2)),tt.stemDot.setAttribute("cx",V.toFixed(2)),tt.stemDot.setAttribute("cy",E.toFixed(2)));const se=(ee>tt.maxDistance*.88?Math.max(.18,1-(ee-tt.maxDistance*.88)/(tt.maxDistance*.12)):1).toFixed(2);tt.el.style.opacity!==se&&(tt.el.style.opacity=se,tt.stemGroup.style.opacity=se)}}function j(N,B,G,ot=42){const st=window.innerWidth,K=window.innerHeight;Gp.set(N/st*2-1,-(B/K)*2+1),Vp.setFromCamera(Gp,G);let W=null,rt=-1,_t=1/0,dt=null,bt=ot;for(const ht of l.values())if(!ht.isOpen)if(ht.poleData&&ht.poleData.length>0)for(let tt=0;tt<ht.poleData.length;tt++){const ee=ht.poleData[tt];if(G.position.distanceTo(ee.top)>ht.maxDistance)continue;const V=ee.segments;for(let E=0;E<V.length;E++){const Mt=V[E];if(Vp.ray.distanceSqToSegment(Mt.a,Mt.b,Hp,gS)<=Mt.r*Mt.r){const Et=G.position.distanceTo(Hp);Et<_t&&(_t=Et,W=ht.id,rt=tt)}}}else if(ht.anchorPts&&ht.anchorPts.length>0)for(let tt=0;tt<ht.anchorPts.length;tt++){const ee=ht.anchorPts[tt];if(G.position.distanceTo(ee)>ht.maxDistance||(yi.copy(ee).project(G),yi.z<-1||yi.z>1))continue;const V=(yi.x*.5+.5)*st,E=(-yi.y*.5+.5)*K;ar.set(ee.x,ee.y-1.2,ee.z).project(G);const Mt=(ar.x*.5+.5)*st,yt=(-ar.y*.5+.5)*K,Et=SS(N,B,V,E,Mt,yt);Et<bt&&(bt=Et,dt=ht.id,rt=tt)}else{if(yi.copy(ht.anchorPos).project(G),yi.z<-1||yi.z>1||G.position.distanceTo(ht.anchorPos)>ht.maxDistance)continue;const tt=(yi.x*.5+.5)*st,ee=(-yi.y*.5+.5)*K,V=Math.hypot(N-tt,B-ee);V<bt&&(bt=V,dt=ht.id)}if(W!==null){const ht=l.get(W);return ht&&rt>=0&&(ht.preferredPoleIdx=rt),W}return dt}function lt(N){const B=l.get(N);return B?{id:B.id,name:B.name,variant:B.variant,badges:[...B.badges],isOpen:B.isOpen,visible:B.visible,mapBadgeVisible:B.mapBadgeVisible,activePoleIdx:B.activePoleIdx,screenX:B.curX,screenY:B.curY,anchorX:B.lastAnchorX,anchorY:B.lastAnchorY}:null}function X(){return Array.from(l.keys()).map(N=>lt(N))}return{registerBubble:S,open:Z,dismiss:Q,openModal:b,closeModal:L,isModalOpen:()=>g!==null,update:nt,pickBuildingAtClientXY:j,getBubbleState:lt,list:X}}const TS=676125,AS=54148575e-1,ff=10,_u=6378137,Xp=1/298.257223563,df=Xp*(2-Xp),kc=df/(1-df),qp=.9996,CS=5e5,PS=21*Math.PI/180;function RS(i,t){const e=TS+i*ff,n=AS-t*ff,s=e-CS,a=n/qp,r=df,l=r*r,c=l*r,u=a/(_u*(1-r/4-3*l/64-5*c/256)),f=Math.sqrt(1-r),g=(1-f)/(1+f),x=g*g,_=x*g,v=x*x,d=u+(3*g/2-27*_/32)*Math.sin(2*u)+(21*x/16-55*v/32)*Math.sin(4*u)+151*_/96*Math.sin(6*u)+1097*v/512*Math.sin(8*u),m=Math.sin(d),A=Math.cos(d),C=Math.tan(d),w=_u/Math.sqrt(1-r*m*m),P=C*C,R=kc*A*A,z=_u*(1-r)/Math.pow(1-r*m*m,1.5),L=s/(w*qp),b=L*L,S=b*L,U=b*b,Y=U*L,Z=U*b,Q=d-w*C/z*(b/2-(5+3*P+10*R-4*R*R-9*kc)*U/24+(61+90*P+298*R+45*P*P-252*kc-3*R*R)*Z/720),nt=PS+(L-(1+2*P+R)*S/6+(5-2*R+28*P-3*R*R+8*kc+24*P*P)*Y/120)/A;return{lat:Q*180/Math.PI,lon:nt*180/Math.PI}}const LS=["map_mode","mx","mz","md","ma"],B0=["mode","west","cx","cy","cz","tx","ty","tz","yaw","pitch"],O0=new Set(["mount","top","seat","center","north","west","fly","orbit"]),k0=new Set(["high","mid","low"]);function V0({x:i,z:t,dist:e,azimDeg:n},s=window.location.href){const o=new URL(s);for(const a of B0)o.searchParams.delete(a);return o.searchParams.set("map_mode","1"),o.searchParams.set("mx",i.toFixed(1)),o.searchParams.set("mz",t.toFixed(1)),o.searchParams.set("md",e.toFixed(1)),o.searchParams.set("ma",n.toFixed(1)),o.toString()}function Yp(i,t=window.location.href){const e=new URL(t);for(const s of LS)e.searchParams.delete(s);for(const s of B0)e.searchParams.delete(s);const n=O0.has(i==null?void 0:i.mode)?i.mode:"mount";return e.searchParams.set("mode",n),e.searchParams.set("cx",i.cx.toFixed(2)),e.searchParams.set("cy",i.cy.toFixed(2)),e.searchParams.set("cz",i.cz.toFixed(2)),n==="fly"?(e.searchParams.set("yaw",i.yaw.toFixed(2)),e.searchParams.set("pitch",i.pitch.toFixed(2))):n!=="mount"&&(e.searchParams.set("tx",i.tx.toFixed(2)),e.searchParams.set("ty",i.ty.toFixed(2)),e.searchParams.set("tz",i.tz.toFixed(2)),n==="west"&&k0.has(i.west)&&e.searchParams.set("west",i.west)),e.toString()}function Na(i,t){const e=i.get(t);if(!e)return null;const n=Number(e);return Number.isFinite(n)?n:null}function IS(i){if(!i)return null;const t=i.get("mode");if(!t||!O0.has(t))return null;const e=Na(i,"cx"),n=Na(i,"cy"),s=Na(i,"cz");if(e===null||n===null||s===null)return null;if(t==="fly"){const u=Na(i,"yaw"),f=Na(i,"pitch");return u===null||f===null?null:{mode:t,cx:e,cy:n,cz:s,yaw:u*Math.PI/180,pitch:f*Math.PI/180}}if(t==="mount")return{mode:t,cx:e,cy:n,cz:s};const o=Na(i,"tx"),a=Na(i,"ty"),r=Na(i,"tz");if(o===null||a===null||r===null)return null;const l=i.get("west"),c=k0.has(l)?l:"high";return{mode:t,west:c,cx:e,cy:n,cz:s,tx:o,ty:a,tz:r}}function DS(i){if(!i)return null;const t=i.get("mx"),e=i.get("mz"),n=i.get("md"),s=i.get("ma");if(!t||!e||!n||!s)return null;const o=Number(t),a=Number(e),r=Number(n),l=Number(s);return!Number.isFinite(o)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(l)?null:{x:o,z:a,dist:r,azimRad:l*Math.PI/180}}function G0({x:i,z:t,dist:e,compassDeg:n}){const{lat:s,lon:o}=RS(i,t),a=Math.max(80,Math.round(e*ff)),r=(-n%360+360)%360;return`https://www.google.com/maps/@${s.toFixed(6)},${o.toFixed(6)},${a}a,35y,${r.toFixed(1)}h,1t/data=!3m1!1e3`}async function H0(i){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",t.style.pointerEvents="none",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return t.remove(),e}catch{return!1}}function US({menuEl:i,shareBtn:t,gmapsBtn:e,getMapState:n,onCopyShareUrl:s}){if(!i||!t||!e)return{openAt:()=>{},close:()=>{},isOpen:()=>!1};const o=t.querySelector(".map-ctx-share-status");let a=null,r=0;function l(){r&&(window.clearTimeout(r),r=0),i.classList.remove("is-open"),t.classList.remove("is-copied"),o&&(o.textContent=""),a=null}function c(f,g,x){r&&(window.clearTimeout(r),r=0),t.classList.remove("is-copied"),o&&(o.textContent="");const _=n();a=x?{x:x.x,z:x.z}:{x:_.x,z:_.z},i.classList.add("is-open");const v=Math.max(i.offsetWidth||200,196),d=Math.max(i.offsetHeight||88,84),m=Math.min(f,window.innerWidth-v-8),A=Math.min(g,window.innerHeight-d-8);i.style.left=`${Math.max(8,m)}px`,i.style.top=`${Math.max(8,A)}px`}function u(){const f=n();return{x:a?a.x:f.x,z:a?a.z:f.z,dist:f.dist,azimDeg:f.azimDeg,compassDeg:f.compassDeg}}return t.addEventListener("pointerdown",f=>f.stopPropagation()),t.addEventListener("click",async f=>{f.stopPropagation();const g=V0(u());await H0(g),s==null||s(g),t.classList.add("is-copied"),o&&(o.textContent="Copied"),r&&window.clearTimeout(r),r=window.setTimeout(()=>{r=0,l()},650)}),e.addEventListener("pointerdown",f=>f.stopPropagation()),e.addEventListener("click",f=>{f.stopPropagation();const g=G0(u());l(),e.blur(),window.open(g,"_blank","noopener,noreferrer")}),window.addEventListener("pointerdown",f=>{i.classList.contains("is-open")&&!i.contains(f.target)&&l()}),window.addEventListener("keydown",f=>{f.key==="Escape"&&i.classList.contains("is-open")&&l()}),{openAt:c,close:l,isOpen:()=>i.classList.contains("is-open")}}const ca=6,Wl=21,Kc=14.5,Vc=ue.degToRad(48.857),zS=23.39,NS=30,vu=ue.degToRad(-12.7),FS=-14.2,pf=new y(.38,.62,.68).normalize(),W0=new Ut,X0=new Ut,q0=new Ut,Y0=new Ut,Z0=new Ut,j0=new Ut,K0=new Ut,$0=new Ut,Q0=new Ut,J0=new Ut,tm=new Ut,em=new Ut,nm=new Ut,im=new Ut,sm=new Ut,om=new Ut,am=new Ut,rm=new Ut,lm=new Ut,cm=new Ut,hm=new Ut,um=new Ut,Ba=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#6c7c9c",hemiInt:.68,fillCol:"#6d82ab",fillInt:.22,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8a4a",sunInt:1.25,hemiSky:"#9f96b8",hemiGnd:"#bda3a6",hemiInt:.82,fillCol:"#c7a9ab",fillInt:.3,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffe2d1",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffb36e",sunInt:1.95,hemiSky:"#bdc0d9",hemiGnd:"#d9cbc4",hemiInt:.96,fillCol:"#dfd0c7",fillInt:.34,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff5ee",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.62,dynShadowInt:.66,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe4c2",sunInt:2.65,hemiSky:"#b4d0ee",hemiGnd:"#dce4ed",hemiInt:1.12,fillCol:"#ccdcf0",fillInt:.38,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff9ef",sunInt:3,hemiSky:"#b6d3f0",hemiGnd:"#e4ebf2",hemiInt:1.2,fillCol:"#d0dff0",fillInt:.42,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.72,dynShadowInt:.76,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#fff1db",sunInt:2.85,hemiSky:"#b8d1eb",hemiGnd:"#dfe6ee",hemiInt:1.14,fillCol:"#cfddf0",fillInt:.4,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffbf7",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb86c",sunInt:2.35,hemiSky:"#b8b6d1",hemiGnd:"#d8c6be",hemiInt:.98,fillCol:"#dfc6b8",fillInt:.36,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffefe1",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.62,dynShadowInt:.66,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff8445",sunInt:1.25,hemiSky:"#9c93b4",hemiGnd:"#b89fa3",hemiInt:.82,fillCol:"#c4a4a6",fillInt:.3,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffe0d4",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#687899",hemiInt:.68,fillCol:"#6980ab",fillInt:.22,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],Gc=new y,tl=new y,gn={hours:Kc,formatted:"14:30",sunDir:new y,lightDir:new y,sunAltitudeDeg:23.9,sunColor:new Ut,sunIntensity:2.8,hemiSkyColor:new Ut,hemiGroundColor:new Ut,hemiIntensity:.96,fillColor:new Ut,fillIntensity:.34,zenithColor:new Ut,horizonColor:new Ut,sunGlowColor:new Ut,fogColor:new Ut,mistColor:new Ut,snowColor:new Ut,trailTint:new Ut,mistOpacity:.34,staticShadowStrength:.7,dynamicShadowIntensity:.74,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function fm(i){const t=ue.clamp(i,ca,Wl);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function dm(i,t=new y){const e=i*60+FS+4*(zS-NS),n=ue.degToRad(e/4-180),s=Math.sin(Vc)*Math.sin(vu)+Math.cos(Vc)*Math.cos(vu)*Math.cos(n),o=Math.asin(ue.clamp(s,-1,1)),a=Math.max(1e-5,Math.cos(o)),r=(Math.sin(vu)-Math.sin(o)*Math.sin(Vc))/(a*Math.cos(Vc));let l=Math.acos(ue.clamp(r,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(a*Math.sin(l),Math.sin(o),-a*Math.cos(l)).normalize(),t}const pm=new Ut("#5a6b44");function Ji(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function mf(i,t=0){const e=ue.clamp(i,ca,Wl);let n=0;for(let x=0;x<Ba.length-1;x++)e>=Ba[x].h&&(n=x);const s=Math.min(Ba.length-1,n+1),o=Ba[n],a=Ba[s],r=n===s?0:(e-o.h)/Math.max(1e-4,a.h-o.h),l=r*r*(3-2*r);dm(e,Gc),gn.hours=e,gn.formatted=fm(e),gn.sunDir.copy(Gc),gn.sunAltitudeDeg=ue.radToDeg(Math.asin(ue.clamp(Gc.y,-1,1)));const c=ue.lerp(o.moonMix,a.moonMix,l);tl.copy(Gc),tl.y<.05&&(tl.y=.05,tl.normalize()),tl.lerp(pf,c).normalize(),gn.lightDir.copy(tl),Ji(gn.sunColor,W0,X0,o.sunCol,a.sunCol,l),Ji(gn.hemiSkyColor,q0,Y0,o.hemiSky,a.hemiSky,l),Ji(gn.hemiGroundColor,Z0,j0,o.hemiGnd,a.hemiGnd,l),t>0&&gn.hemiGroundColor.lerp(pm,Math.min(1,t)*.65),Ji(gn.fillColor,K0,$0,o.fillCol,a.fillCol,l),Ji(gn.zenithColor,Q0,J0,o.zenCol,a.zenCol,l),Ji(gn.horizonColor,tm,em,o.horCol,a.horCol,l),Ji(gn.sunGlowColor,nm,im,o.glowCol,a.glowCol,l),Ji(gn.fogColor,sm,om,o.fogCol,a.fogCol,l),Ji(gn.mistColor,am,rm,o.mistCol,a.mistCol,l),Ji(gn.snowColor,lm,cm,o.snowCol,a.snowCol,l),Ji(gn.trailTint,hm,um,o.trailTint,a.trailTint,l),gn.sunIntensity=ue.lerp(o.sunInt,a.sunInt,l),gn.hemiIntensity=ue.lerp(o.hemiInt,a.hemiInt,l),gn.fillIntensity=ue.lerp(o.fillInt,a.fillInt,l),gn.mistOpacity=ue.lerp(o.mistOpacity,a.mistOpacity,l);const u=Math.min(1,Math.max(0,t)),f=ue.lerp(o.staticShadow,a.staticShadow,l),g=ue.lerp(o.dynShadowInt,a.dynShadowInt,l);return gn.staticShadowStrength=ue.lerp(f,Math.min(.92,f+.16),u),gn.dynamicShadowIntensity=ue.lerp(g,Math.min(.95,g+.16),u),gn.dynamicShadowRadius=ue.lerp(o.dynRadius,a.dynRadius,l),gn.starAlpha=ue.lerp(o.starAlpha,a.starAlpha,l),gn.windowEmissive=ue.lerp(o.winEmissive,a.winEmissive,l),gn.exposure=ue.lerp(o.exposure,a.exposure,l),gn}const Mu=new y,el=new y;function BS(i,t=0){const e=(i%1+1)%1;if(e<=.75)return mf(ca+e/.75*(Wl-ca),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=Ba[Ba.length-1],a=Ba[0];dm(ca,Mu),el.copy(Mu),el.y<.05&&(el.y=.05,el.normalize()),el.lerp(pf,a.moonMix).normalize(),gn.hours=ca,gn.formatted=fm(ca),gn.sunDir.copy(Mu),gn.lightDir.copy(pf).lerp(el,s).normalize(),gn.sunAltitudeDeg=ue.radToDeg(Math.asin(ue.clamp(gn.sunDir.y,-1,1))),Ji(gn.sunColor,W0,X0,o.sunCol,a.sunCol,s),Ji(gn.hemiSkyColor,q0,Y0,o.hemiSky,a.hemiSky,s),Ji(gn.hemiGroundColor,Z0,j0,o.hemiGnd,a.hemiGnd,s),t>0&&gn.hemiGroundColor.lerp(pm,Math.min(1,t)*.65),Ji(gn.fillColor,K0,$0,o.fillCol,a.fillCol,s),Ji(gn.zenithColor,Q0,J0,o.zenCol,a.zenCol,s),Ji(gn.horizonColor,tm,em,o.horCol,a.horCol,s),Ji(gn.sunGlowColor,nm,im,o.glowCol,a.glowCol,s),Ji(gn.fogColor,sm,om,o.fogCol,a.fogCol,s),Ji(gn.mistColor,am,rm,o.mistCol,a.mistCol,s),Ji(gn.snowColor,lm,cm,o.snowCol,a.snowCol,s),Ji(gn.trailTint,hm,um,o.trailTint,a.trailTint,s),gn.sunIntensity=ue.lerp(o.sunInt,a.sunInt,s),gn.hemiIntensity=ue.lerp(o.hemiInt,a.hemiInt,s),gn.fillIntensity=ue.lerp(o.fillInt,a.fillInt,s),gn.mistOpacity=ue.lerp(o.mistOpacity,a.mistOpacity,s);const r=Math.min(1,Math.max(0,t)),l=ue.lerp(o.staticShadow,a.staticShadow,s),c=ue.lerp(o.dynShadowInt,a.dynShadowInt,s);return gn.staticShadowStrength=ue.lerp(l,Math.min(.92,l+.16),r),gn.dynamicShadowIntensity=ue.lerp(c,Math.min(.95,c+.16),r),gn.dynamicShadowRadius=ue.lerp(o.dynRadius,a.dynRadius,s),gn.starAlpha=ue.lerp(o.starAlpha,a.starAlpha,s),gn.windowEmissive=ue.lerp(o.winEmissive,a.winEmissive,s),gn.exposure=ue.lerp(o.exposure,a.exposure,s),gn}async function Hc(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function OS(){var br,xl;const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=i.get("map_mode"),n=i.has("map_mode")&&e!=="0"&&e!=="false"||window.location.hash.includes("map_mode");let s=n?DS(i):null,o=n?null:IS(i);const a=(i.get("rivers")||"flat").toLowerCase(),r=a==="nowater"||a==="off"?a:"flat",l=i.get("perf")==="1",c=document.getElementById("app"),u=new Dy({antialias:!t,powerPreference:"high-performance"});u.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),u.setSize(window.innerWidth,window.innerHeight),u.toneMapping=Qp,u.toneMappingExposure=1.02,u.shadowMap.enabled=!n,u.shadowMap.type=Zo,c.appendChild(u.domElement);const f=l?pS(u):null,g=Ww({renderer:u,isMobile:t}),x=68e-5,_=18e-5,v=new w0;v.fog=new Tf("#d2e2f2",x);const d=new mo(42,window.innerWidth/window.innerHeight,.5,4e3);let m=Kc;const A=mf(m),C=A.lightDir.clone(),w=jy(A.sunDir);v.add(w);const P=new tp("#ffefd6",A.sunIntensity);P.position.copy(C).multiplyScalar(300),P.castShadow=!n;const R=t?512:1024;P.shadow.mapSize.set(R,R),P.shadow.camera.near=25,P.shadow.camera.far=520,P.shadow.camera.left=-185,P.shadow.camera.right=185,P.shadow.camera.top=185,P.shadow.camera.bottom=-185,P.shadow.bias=-4e-4,P.shadow.normalBias=.008,P.shadow.radius=A.dynamicShadowRadius*1.75,P.shadow.blurSamples=t?6:8,P.shadow.intensity=n?0:A.dynamicShadowIntensity,v.add(P),v.add(P.target);const z=new Wx("#7caee5","#b0c7de",A.hemiIntensity);v.add(z);const L=new tp("#b0cce9",A.fillIntensity);L.position.set(220,120,-210),v.add(L);const b=kw({renderer:u,scene:v,sun:P,sunDir:C,isMobile:t}),S=new Hx,U=k=>`./assets/${k}`,Y=n?15:16;let Z=0;const Q=k=>Promise.resolve(k).then(Dt=>{var ge;return(ge=window.__loader)==null||ge.progress(++Z/Y),Dt}),[nt,j,lt,X,N,B,G,ot,st,K,W,rt,_t,dt,bt,ht]=await Promise.all([Q(fetch(U("sim_meta.json")).then(k=>k.json())),Q(Hc(U("terrain_hi_u16.bin"),Uint16Array)),Q(Hc(U("horizon_lo.bin"),Float32Array)),Q(Hc(U("horizon_lo_idx.bin"),Uint32Array)),Q(fetch(U("trees_chunks.json")).then(k=>k.json())),Q(Hc(U("trees_chunks_u16.bin"),Uint16Array)),Q(fetch(U("lifts_sim.json")).then(k=>k.json())),n?Promise.resolve(null):Q(fetch(U("ski_graph.json")).then(k=>k.json())),Q(fetch(U("landmarks.json")).then(k=>k.json())),Q(fetch(U("paths__fused/routes.json")).then(k=>k.json())),Q(S.loadAsync(U("terrain_normal_3m.png"))),Q(S.loadAsync(U("terrain_surface_3m.png"))),Q(S.loadAsync(U("terrain_road_3m.png"))),Q(S.loadAsync(U("terrain_stream_sdf.png")).catch(()=>null)),Q(S.loadAsync(U("terrain_summer_3m.jpg"))),Q(fetch(U("streams.json")).then(k=>k.json()).catch(()=>null))]),{width_u:tt,height_u:ee,rows:V,cols:E,z_min_u:Mt,z_max_u:yt}=nt.terrain,Et=new Float32Array(V*E),Nt=yt-Mt;for(let k=0;k<Et.length;k++)Et[k]=Mt+j[k]/65535*Nt;const qt=new y(nt.summit_top_3[0],0,nt.summit_top_3[2]),Gt=ue.degToRad(26),I=ue.degToRad(60),T=ue.degToRad(40),H=ue.degToRad(60),O=qt.clone(),at=qt.clone().add(new y(120,194,-144));d.position.copy(at);const D=new zy(d,u.domElement),it={...D.mouseButtons},mt={...D.touches};D.target.copy(O),D.enableDamping=!0,D.dampingFactor=.06,D.enablePan=!1,D.screenSpacePanning=!1,D.zoomToCursor=!1,D.minDistance=85,D.maxDistance=460,D.minPolarAngle=Gt,D.maxPolarAngle=I,D.update();const pt=new Gs(0,0,0,"YXZ");function Ht(k,Dt){const ge=k.x-qt.x,Ft=k.y-qt.y,Yt=k.z-qt.z,xe=Math.max(1e-4,Math.hypot(ge,Ft,Yt)),an=Math.acos(ue.clamp(Ft/xe,-1,1)),Ve=ue.clamp((an-Gt)/(I-Gt),0,1),Mn=ue.lerp(T,H,Ve),$e=Math.atan2(ge,Yt),Pe=-(Math.PI*.5-Mn);return pt.set(Pe,$e,0,"YXZ"),Dt.setFromEuler(pt)}Ht(d.position,d.quaternion);const wt=t?2:1,oe=Math.floor((V-1)/wt)+1,ye=Math.floor((E-1)/wt)+1,Le=ht?eS(ht,tt,ee):null,ce=ht&&Le&&r!=="off"?nS({streamsData:ht,streamField:Le,terrainHiY:Et,rows:V,cols:E,mRows:oe,mCols:ye,meshStep:wt,widthU:tt,heightU:ee,isMobile:t}):null,se=(k,Dt)=>{const ge=Math.max(0,Math.min(1,k/tt+.5))*(ye-1),Ft=Math.max(0,Math.min(1,Dt/ee+.5))*(oe-1),Yt=Math.min(ye-2,Math.floor(ge)),xe=Math.min(oe-2,Math.floor(Ft));if(ce&&ce.isSwappedCell(xe,Yt)){const Hn=ce.sampleValleyY(xe,Yt,ge,Ft);if(Hn!==null)return Hn}const an=ge-Yt,Ve=Ft-xe,Mn=Math.min(E-1,Yt*wt),$e=Math.min(E-1,(Yt+1)*wt),Pe=Math.min(V-1,xe*wt),Vi=Math.min(V-1,(xe+1)*wt),Fe=Et[Pe*E+Mn],Fn=Et[Vi*E+Mn],zn=Et[Vi*E+$e],Zi=Et[Pe*E+$e];return an+Ve<=1?Fe+an*(Zi-Fe)+Ve*(Fn-Fe):zn+(1-an)*(Fn-zn)+(1-Ve)*(Zi-zn)},fe=(k,Dt,ge)=>{const Ft=t?.9:.6,Yt=se(k-Ft,Dt),xe=se(k+Ft,Dt),an=se(k,Dt-Ft),Ve=se(k,Dt+Ft);return ge.set(Yt-xe,2*Ft,an-Ve).normalize()},Ee=Ky(W,rt,_t,bt,C,{useValleyNormalBlend:!!(ce&&ce.swappedCount>0),streamTex:r==="flat"?dt:null}),q=fS({terrainHiY:Et,rows:V,cols:E,mRows:oe,mCols:ye,meshStep:wt,widthU:tt,heightU:ee,terrMat:Ee,springCarve:ce});v.add(q.group);const Zt=ht&&r==="flat"?aS(ht,se,{snowMixUniform:Ee.userData.snowMixUniform}):null;Zt!=null&&Zt.mesh&&v.add(Zt.mesh);const vt=nt.horizon.n_verts,Xt=new Float32Array(vt*3),ae=new Float32Array(vt*3),te=new Float32Array(vt*3),De=new Ut("#eef4fb"),on=new Ut("#395047"),mn=new Ut("#4f7039"),Xe=new Ut("#28402d"),Ge=new Ut;for(let k=0;k<vt;k++){const Dt=k*4;Xt[k*3+0]=lt[Dt+0],Xt[k*3+1]=lt[Dt+1],Xt[k*3+2]=lt[Dt+2];const ge=lt[Dt+3],Ft=Math.min(1,Math.max(0,(lt[Dt+1]-10)/48));Ge.copy(De).lerp(on,ge*(.78-.28*Ft)),ae[k*3+0]=Ge.r,ae[k*3+1]=Ge.g,ae[k*3+2]=Ge.b,Ge.copy(mn).lerp(Xe,Math.min(1,ge*1.15)),te[k*3+0]=Ge.r,te[k*3+1]=Ge.g,te[k*3+2]=Ge.b}const Se=new ai;Se.setAttribute("position",new Ze(Xt,3)),Se.setAttribute("color",new Ze(ae,3)),Se.setAttribute("aSummerColor",new Ze(te,3)),Se.setIndex(new Ze(X,1)),Se.computeVertexNormals();const Rn=$y(),Wn=new sn(Se,Rn);Wn.receiveShadow=!0,v.add(Wn);const un=Uw({chunksMeta:N,treesU16:B,isMobile:t,enableExpSnowStrip:fu});v.add(un.group);const Ni=tw(),ti=ew(),Ln=sw(G,Ni,se,ti,{sampleTerrainNormal:fe,snowMixUniform:Ee.userData.snowMixUniform,sunDirUniform:Ee.userData.sunDirUniform,enableExpPoleShader:fu});v.add(Ln.group);const ei=ww(st,Ni,se,Ee.userData.snowMixUniform,{enableExpHutBreak:fu});v.add(ei.group);const _i=tS({mapRoutesData:K,sampleTerrainY:se,horizonMesh:Wn});v.add(_i.group);const wi=ES({container:document.body,isMobile:t}),Fi=(st.huts||[]).find(k=>Number(k.osm_id)===194251368||k.kind==="center_station_house");if(Fi){const[k,Dt,ge]=Fi.pos,Ft=(Fi.length_u||1.9)*.55,Yt=(Fi.width_u||.96)*.55,xe=(Fi.height_u||.64)+.25,an=Fi.yaw||0,Ve=Math.cos(an),Mn=Math.sin(an),$e=[[k,Dt+xe,ge]];for(const Pe of[-1,1])for(const Vi of[-1,1]){const Fe=Pe*Ft,Fn=Vi*Yt,zn=k+Fe*Ve+Fn*Mn,Zi=ge-Fe*Mn+Fn*Ve;$e.push([zn,Dt,Zi],[zn,Dt+xe,Zi])}for(const Pe of G)if(Pe.id===1||Pe.id===8){const Vi=(br=Pe.pylons)==null?void 0:br[0];Vi!=null&&Vi.pos&&$e.push(Vi.pos,[Vi.pos[0],Vi.pos[1]+1.1,Vi.pos[2]])}wi.registerBubble({id:"center_ticket_house",name:"Каса «Центр»",anchorPos:[k,Dt+xe*.85,ge],avoidPts:$e,badges:["skipass"],details:{text:"Нащо тобі ще одна каса?"},initiallyOpen:!0,maxDistance:21.5,seed:194251368})}for(const k of G){if(k.type!=="t-bar"&&k.type!=="chair_lift")continue;const Dt=k.type==="chair_lift",ge=(xl=Ln.liftPolesById)==null?void 0:xl.get(k.id);if(!ge||ge.length===0)continue;const Ft=Dt?"Крісельний витяг":k.name.replace(/^Бугель\s*/i,"").replace(/\s*\([^)]*\)\s*/g,"").replace(/["«»]/g,"").trim();wi.registerBubble({id:`lift_${k.id}`,name:Ft,variant:"lift",poleData:ge,badges:[],showInMapMode:!1,details:{text:k.name},initiallyOpen:!0,maxDistance:28,seed:700+k.id*37})}b.attachToScene(v,{skipObjects:[w,Wn,_i.group,un.group],spruceMat:un.treeMat});let ts=ot,Ii=null,Si=null,vn=null,fn=null,ri=null,Mi=[],F=[],ft=!1,Lt=null;const kt=new y,ut=new Ut;let Me=0,we="winter",re="winter",Ie=!1,Qe=0;const cn=2.2,dn=9;let Bn=0,Xn=Kc,yn=null,pi=!1,En=n,Je=!1,ni=null,On=n?"map":"mount",mi="high",hi=null,$=!1,gt=!1;const It=Zy({timeMinH:ca,timeMaxH:Wl,getCurrentTimeH:()=>m,getFollowingDog:()=>$,getFollowedSkierId:()=>hi,onSelectViewMode:(k,Dt)=>xr(k,Dt),onTimeChange:(k,Dt)=>je(k,{immediateBake:Dt}),onToggleDof:()=>xn(!Je),onFollowDog:()=>ga(),onSwitchSeason:()=>ml(),onToggleLowGraphics:()=>wo(!pi),onResetMapView:()=>Uo({immediate:!1}),onRotateMap:k=>Hs(k)});It.setLowGraphicsActive(En);function ve(k){const Dt=!!k;vn&&(vn.group.visible=Dt),fn&&(fn.group.visible=Dt&&we==="winter"),Ii&&(Ii.mesh.visible=Dt&&we==="winter"),Si&&(Si.points.visible=Dt),ri&&(ri.group.visible=Dt)}async function Te(){if(!ft)return Lt||(Lt=(async()=>{ts||(ts=await fetch(U("ski_graph.json")).then(k=>k.json())),Ii=fw(t,se),v.add(Ii.mesh),Si=mw(t),v.add(Si.points),vn=lw(Ln,ts,se,fe,Ii,t,Si,st,ti,un.treeObstacles,{onHitTree:un.stripTreeSnow,onHitHut:ei.hideHut,onHitPole:Ln.markPoleBlack}),v.add(vn.group),fn=Tw({skiGraph:ts,liftsData:G,landmarksData:st,treeObstacles:un.treeObstacles,sampleTerrainY:se,sampleTerrainNormal:fe,sprayController:Si}),v.add(fn.group),ri=cw(tt,ee,t),v.add(ri.group),b.attachToScene(vn.group),b.attachToScene(fn.group),Mi=vn.pickableMeshes,F=fn.pickableMeshes,ft=!0,we==="summer"&&vn.setSeason("summer"),ve(!gt),je(m,{skipForestBake:!0})})(),Lt)}n||await Te();function me(){return yn||(yn=Pw({summerImg:bt.image,surfaceImg:rt.image,roadImg:_t.image,landmarksData:st,streamField:Le,widthU:tt,heightU:ee,sampleTerrainY:se,sampleTerrainNormal:fe,isMobile:t}),b.attachToMaterial(yn.shrubMat,{normalBias:.02,depthBias:-15e-5}),v.add(yn.group),yn)}function Ke(k){const Dt=ue.clamp(k,0,1),ge=1-Dt;Ee.userData.snowMixUniform.value=ge,un.treeMat.userData.treeSnowUniform.value=ge,un.treeMat.userData.treeScaleUniform.value=1+.1*Dt,Rn.userData.summerTUniform.value=Dt;const Ft=ue.smoothstep(Dt,0,.55);ri&&ri.setSnowOpacity(1-Ft);const Yt=ge>.35;if(ei.setSnowVisible(Yt),Ln.setSnowVisible(Yt),yn||Dt>.74){const xe=me(),an=ue.smoothstep(Dt,.74,1);xe.setGrowth(an)}}function je(k,{immediateBake:Dt=!1,skipForestBake:ge=!1,todOverride:Ft=null}={}){m=ue.clamp(k,ca,Wl);const Yt=Ft||mf(m,Bn);P.color.copy(Yt.sunColor),P.intensity=Yt.sunIntensity,P.shadow.radius=Yt.dynamicShadowRadius*1.75,P.shadow.intensity=En?0:Yt.dynamicShadowIntensity,z.color.copy(Yt.hemiSkyColor),z.groundColor.copy(Yt.hemiGroundColor),z.intensity=Yt.hemiIntensity,L.color.copy(Yt.fillColor),L.intensity=Yt.fillIntensity,u.toneMappingExposure=Yt.exposure,v.fog.color.copy(Yt.fogColor),document.body.style.background=`#${Yt.fogColor.getHexString()}`;const xe=w.material.uniforms;xe.uZenith.value.copy(Yt.zenithColor),xe.uHorizon.value.copy(Yt.horizonColor),xe.uSunGlow.value.copy(Yt.sunGlowColor),xe.uStarAlpha.value=Yt.starAlpha,xe.uSunDir.value.copy(Yt.sunDir);const an=ue.clamp((Yt.sunIntensity*.24+Yt.hemiIntensity*.55)/1.28,.36,1);ut.copy(Yt.snowColor).multiplyScalar(an),ri&&ri.setTimeColors(Yt.mistColor,Yt.snowColor,Yt.mistOpacity),Ii&&Ii.setTimeColors(Yt.fogColor,Yt.trailTint),Ln.setTimeColors(Yt.fogColor,Yt.trailTint,Yt.sunIntensity),Si&&Si.setTimeColors(Yt.fogColor,ut),ei.setTimeColors(Yt.fogColor,ut),Zt&&Zt.setLighting(Yt.fogColor,ut),ei.setNightGlow(Yt.windowEmissive),vn&&vn.setNightGlow(Yt.windowEmissive),b.setStaticShadowStrength(En?0:Yt.staticShadowStrength),It.setTimeDisplay(m,Yt.formatted),b.setSunDirection(Yt.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Ee}),!(ge||En)&&(Dt?(Me&&(cancelAnimationFrame(Me),Me=0),b.setSunDirection(Yt.lightDir,{forestCtrl:un,skyDome:null,terrainMat:Ee})):(kt.copy(Yt.lightDir),Me||(Me=requestAnimationFrame(()=>{Me=0,b.setSunDirection(kt,{forestCtrl:un,skyDome:null,terrainMat:Ee})}))))}je(Kc,{immediateBake:!0});const hn=new y,en=new y;function xn(k){Je=!!k,Je||(ni=null),It.setDofActive(Je)}function rn(k){hi!==null&&hi!==k&&vn.defocusTempSleigher(hi),hi=k}function ii(k,Dt){const ge=vn.getSkierStatus(Dt);return k!=null&&k.name?`Following ${ge}`:`Following #${Dt+1} - ${ge}`}let In=null;const Ue=new y,_n=at.clone(),nn=O.clone(),He=new nh,Tn=new Pn,Dn=new y(0,1,0),Zn=new y,Jn=new y,Ds=new y,Di=new y(0,1,0);let Ki=360;function Hs(k){!gt||jn!=="none"||!Number.isFinite(k)||Math.abs(k)<1e-6||(Ds.subVectors(d.position,D.target),Ds.applyAxisAngle(Di,k),d.position.copy(D.target).add(Ds),d.lookAt(D.target),D.update(),Us())}function Io(k,Dt){const ge=_i.bounds;k.set(ge.centerX,ge.centerY,ge.centerZ);const Ft=ue.degToRad(d.fov),Yt=Math.max(1e-4,Math.tan(Ft*.5)),xe=Math.max(1e-4,Yt*d.aspect),an=ge.spanW*.5*1.15/xe,Ve=ge.spanH*.5*1.24/Yt,Mn=Math.max(an,Ve)+Math.max(0,ge.maxY-ge.centerY);return He.set(Mn,Oc,ih),Dt.setFromSpherical(He).add(k),Mn}function Do(k){var ge,Ft;const Dt=t||!!((Ft=(ge=window.matchMedia)==null?void 0:ge.call(window,"(pointer: coarse)"))!=null&&Ft.matches);D.enableDamping=!Dt,D.enableRotate=!1,D.enablePan=!0,D.enableZoom=!0,D.screenSpacePanning=!1,D.zoomToCursor=!0,D.mouseButtons.LEFT=Va.PAN,D.mouseButtons.RIGHT=Va.PAN,D.touches.ONE=Oa.PAN,D.touches.TWO=Oa.DOLLY_PAN,D.minPolarAngle=Oc,D.maxPolarAngle=Oc,D.minAzimuthAngle=-1/0,D.maxAzimuthAngle=1/0,D.minDistance=42,D.maxDistance=Math.max(k*1.75,520)}function $i(){D.enableDamping=!0,D.enableRotate=!0,D.enableZoom=!0,D.screenSpacePanning=!1,D.zoomToCursor=!1,D.minAzimuthAngle=-1/0,D.maxAzimuthAngle=1/0,D.mouseButtons.LEFT=it.LEFT,D.mouseButtons.MIDDLE=it.MIDDLE,D.mouseButtons.RIGHT=it.RIGHT,D.touches.ONE=mt.ONE,D.touches.TWO=mt.TWO}let is=ue.radToDeg(ih);function Us(){Zn.set(1,0,0).applyQuaternion(d.quaternion),Jn.set(0,1,0).applyQuaternion(d.quaternion);const k=ue.radToDeg(Math.atan2(-Zn.z,-Jn.z));is=k,It.setCompassAngle(k)}function js(){const k=d.position.distanceTo(D.target),Dt=ue.radToDeg(Math.atan2(d.position.x-D.target.x,d.position.z-D.target.z));return{x:D.target.x,z:D.target.z,dist:k,azimDeg:Dt,compassDeg:is}}function Ks(){return kn?{mode:"fly",cx:d.position.x,cy:d.position.y,cz:d.position.z,yaw:ue.radToDeg(cs),pitch:ue.radToDeg(Wi)}:In!==null?{mode:On||"mount",west:mi,cx:d.position.x,cy:d.position.y,cz:d.position.z,tx:D.target.x,ty:D.target.y,tz:D.target.z}:hi!==null||$?{mode:"orbit",cx:d.position.x,cy:d.position.y,cz:d.position.z,tx:D.target.x,ty:D.target.y,tz:D.target.z}:{mode:"mount",cx:d.position.x,cy:d.position.y,cz:d.position.z}}function Uo({immediate:k=!1}={}){It.closeMenus(),kn&&es(),On==="mount"&&jn!=="to_mount"&&(_n.copy(d.position),nn.copy(qt)),rn(null),$=!1,In=null,ni=null,It.setFollowPillVisible(!1),gt=!0,_r({skipForestBake:!0}),It.setMapModeActive(!0),_i.setVisible(!0),ve(!1),v.fog.density=_,u.domElement.style.cursor="grab",Ki=Io(bi,gs);let Dt=Ki;if(k&&s){const ge=s;s=null;const Ft=_i.bounds,Yt=45;bi.set(ue.clamp(ge.x,Ft.minX-Yt,Ft.maxX+Yt),Ft.centerY,ue.clamp(ge.z,Ft.minZ-Yt,Ft.maxZ+Yt)),Dt=ue.clamp(ge.dist,42,Math.max(Ki*1.75,520)),He.set(Dt,Oc,ge.azimRad),gs.setFromSpherical(He).add(bi)}Tn.lookAt(gs,bi,Dn),Un.setFromRotationMatrix(Tn),k?(jn="none",D.target.copy(bi),d.position.copy(gs),d.quaternion.copy(Un),Do(Ki),D.update(),Us(),_i.update(d,Dt,Ki,!0)):($i(),D.enablePan=!1,D.zoomToCursor=!1,jn="to_map",so=0,No=.85,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion)),Mo("map",!k)}function zo(){gt&&(Js.close(),gt=!1,It.setMapModeActive(!1),_i.setVisible(!1),v.fog.density=x,$i(),_r(),ft&&ve(!0))}let jn="none",so=0,No=.7;const Fo=new y,_o=new y,gs=new y,bi=new y,vo=new Oi,Un=new Oi;let Ae=0,kn=!1,cs=0,Wi=0;const qi=new Set,xs=new Gs(0,0,0,"YXZ"),ki=new y,tn=new y,Es=new y,Ts=new y,wn=new y,Nn=1,Xi=.2,ui=document.getElementById("fly-hint"),Vn=document.getElementById("fly-joy"),Gn=document.getElementById("fly-joy-knob"),oi=document.getElementById("fly-vert"),vi=document.getElementById("fly-vert-knob");let Ei=0;const Ui={jx:0,jy:0,v:0};t&&document.body.classList.add("is-fly-touch");function Kn(){t||!ui||window.matchMedia("(pointer: coarse)").matches||(ui.classList.add("is-visible"),clearTimeout(Ei),Ei=setTimeout(()=>ui.classList.remove("is-visible"),6e3))}function es(){kn=!1,D.enabled=!0,qi.clear(),Ui.jx=Ui.jy=Ui.v=0,clearTimeout(Ei),ui&&ui.classList.remove("is-visible"),document.body.classList.remove("is-flying"),u.domElement.style.cursor="",Gn&&(Gn.style.transform=""),vi&&(vi.style.transform="")}function _s(){if(It.closeMenus(),kn){Kn();return}On==="mount"&&jn!=="to_mount"&&(_n.copy(d.position),nn.copy(qt)),rn(null),$=!1,In=null,ni=null,jn="none",It.setFollowPillVisible(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),xs.setFromQuaternion(d.quaternion,"YXZ"),cs=xs.y,Wi=xs.x,Ts.set(0,0,0),kn=!0,D.enabled=!1,document.body.classList.add("is-flying"),u.domElement.style.cursor="grab",Mo("fly"),Kn()}function vs(k){Wi=ue.clamp(Wi,-1.48,1.48),xs.set(Wi,cs,0,"YXZ"),d.quaternion.setFromEuler(xs),ki.set(0,0,-1).applyQuaternion(d.quaternion),tn.set(1,0,0).applyQuaternion(d.quaternion);let Dt=(qi.has("KeyD")?1:0)-(qi.has("KeyA")?1:0)+Ui.jx,ge=(qi.has("KeyW")?1:0)-(qi.has("KeyS")?1:0)-Ui.jy,Ft=(qi.has("Space")?1:0)-(qi.has("ShiftLeft")||qi.has("ShiftRight")?1:0)+Ui.v;const Yt=Math.hypot(Dt,ge);Yt>1&&(Dt/=Yt,ge/=Yt),Ft=ue.clamp(Ft,-1,1),Es.set(0,0,0).addScaledVector(ki,ge).addScaledVector(tn,Dt),Es.y+=Ft;const xe=se(d.position.x,d.position.z),an=Math.hypot(d.position.x-qt.x,d.position.y-30,d.position.z-qt.z),Ve=Math.min(an,Math.max(0,d.position.y-xe)*3+4),Mn=ue.clamp(2.5+.2*Ve,2.5,90);wn.subVectors(Es,Ts);const $e=wn.length();if($e>1e-6){const Vi=1/(Es.length()>Ts.length()+1e-4?Nn:Xi);Ts.addScaledVector(wn,Math.min(1,Vi*k/$e))}d.position.addScaledVector(Ts,Mn*k),d.position.y=ue.clamp(d.position.y,xe+.8,420),D.target.copy(d.position).addScaledVector(ki,30)}window.addEventListener("keydown",k=>{!kn||k.metaKey||k.altKey||k.ctrlKey||["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight"].includes(k.code)&&(k.preventDefault(),qi.add(k.code))}),window.addEventListener("keyup",k=>qi.delete(k.code)),window.addEventListener("blur",()=>qi.clear());let zs=null,Ns=0,$s=0;u.domElement.addEventListener("pointerdown",k=>{if(!(!kn||zs!==null||k.pointerType==="mouse"&&k.button!==0)){zs=k.pointerId,Ns=k.clientX,$s=k.clientY;try{u.domElement.setPointerCapture(k.pointerId)}catch{}u.domElement.style.cursor="grabbing"}}),u.domElement.addEventListener("pointermove",k=>{if(!kn||k.pointerId!==zs)return;const Dt=t?.005:.0035;cs-=(k.clientX-Ns)*Dt,Wi-=(k.clientY-$s)*Dt,Ns=k.clientX,$s=k.clientY});const oo=k=>{k.pointerId===zs&&(zs=null,kn&&(u.domElement.style.cursor="grab"))};u.domElement.addEventListener("pointerup",oo),u.domElement.addEventListener("pointercancel",oo);function gr(k,Dt,ge,Ft){if(!k)return;let Yt=null;const xe=Ve=>{const Mn=k.getBoundingClientRect();ge(Ve.clientX-(Mn.left+Mn.width/2),Ve.clientY-(Mn.top+Mn.height/2),Mn)};k.addEventListener("pointerdown",Ve=>{Yt===null&&(Yt=Ve.pointerId,k.setPointerCapture(Ve.pointerId),k.classList.add("is-dragging"),Ve.stopPropagation(),xe(Ve))}),k.addEventListener("pointermove",Ve=>{Ve.pointerId===Yt&&xe(Ve)});const an=Ve=>{Ve.pointerId===Yt&&(Yt=null,k.classList.remove("is-dragging"),Dt.style.transform="",Ft())};k.addEventListener("pointerup",an),k.addEventListener("pointercancel",an)}gr(Vn,Gn,(k,Dt,ge)=>{const Ft=ge.width/2-23,Yt=Math.hypot(k,Dt),xe=Yt>Ft?Ft/Yt:1;k*=xe,Dt*=xe,Gn.style.transform=`translate(${k}px, ${Dt}px)`,Ui.jx=k/Ft,Ui.jy=Dt/Ft},()=>{Ui.jx=0,Ui.jy=0}),gr(oi,vi,(k,Dt,ge)=>{const Ft=ge.height/2-19;Dt=ue.clamp(Dt,-Ft,Ft),vi.style.transform=`translate(0, ${Dt}px)`,Ui.v=-Dt/Ft},()=>{Ui.v=0});function Mo(k,Dt=!0){k!=="fly"&&kn&&es(),On=k,It.updateModeUI(k,mi,Dt)}function pl(k){const Dt=vn.getActivePeople();if(Dt.length===0)return-1;const ge=[],Ft=[];for(let xe=0;xe<Dt.length;xe++)Dt[xe].id!==k&&(Ft.push(Dt[xe].id),(Dt[xe].state==="SKIING"||Dt[xe].state==="RIDING")&&ge.push(Dt[xe].id));const Yt=ge.length>0?ge:Ft;return Yt.length===0?Dt[0].id:Yt[Math.floor(Math.random()*Yt.length)]}function ma(k){const Dt=vn.getActivePeople()[k];if(!Dt)return;kn&&es(),On==="mount"&&jn!=="to_mount"&&(_n.copy(d.position),nn.copy(qt)),In=null,$=!1,ni=null,rn(k),Ue.copy(Dt.pos),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=2.6,D.maxDistance=48,D.minPolarAngle=ue.degToRad(15),D.maxPolarAngle=ue.degToRad(82),jn="to_follow",so=0,No=.72,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion),bi.set(Dt.pos.x,Dt.pos.y+.25,Dt.pos.z);const ge=-Math.sin(Dt.yaw),Ft=-Math.cos(Dt.yaw),Yt=9.5,xe=ue.degToRad(62),an=Yt*Math.sin(xe),Ve=Yt*Math.cos(xe);gs.set(bi.x+(ge*.85-Ft*.52)*an,Math.max(se(bi.x,bi.z)+2.5,bi.y+Ve),bi.z+(Ft*.85+ge*.52)*an),It.setFollowStatus(ii(Dt,k)),It.setFollowPillVisible(!0),Mo("follow")}async function ga(){if(we==="summer")return;gt&&zo(),kn&&es(),ft||await Te(),On==="mount"&&jn!=="to_mount"&&(_n.copy(d.position),nn.copy(qt)),In=null,rn(null),ni=null,$=!0,Ue.copy(fn.pos),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=1.6,D.maxDistance=42,D.minPolarAngle=ue.degToRad(15),D.maxPolarAngle=ue.degToRad(82),jn="to_follow_dog",so=0,No=.72,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion),bi.set(fn.pos.x,fn.pos.y+.16,fn.pos.z);const k=-Math.sin(fn.yaw),Dt=-Math.cos(fn.yaw),ge=6.2,Ft=ue.degToRad(62),Yt=ge*Math.sin(Ft),xe=ge*Math.cos(Ft);gs.set(bi.x+(k*.85-Dt*.52)*Yt,Math.max(se(bi.x,bi.z)+1.8,bi.y+xe),bi.z+(Dt*.85+k*.52)*Yt),It.setFollowStatus(`Following Dog - ${fn.getStatusText()}`),It.setFollowPillVisible(!0),Mo("follow")}function ao(k,Dt,ge,Ft,Yt,xe,an,Ve){On==="mount"&&jn!=="to_mount"&&(_n.copy(d.position),nn.copy(qt)),rn(null),$=!1,ni=null,In=new y(ge,Ft,Yt),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=4.5,D.maxDistance=120,D.minPolarAngle=ue.degToRad(18),D.maxPolarAngle=ue.degToRad(82),jn="to_inspect",so=0,No=.72,Fo.copy(d.position),_o.copy(D.target),bi.copy(In),gs.set(ge+xe,Math.max(se(ge+xe,Yt+Ve)+2,Ft+an),Yt+Ve),It.setFollowPillVisible(!1),Mo(k)}function yo(k=!1){gt&&(zo(),k=!0);const Dt=kn;It.setFollowPillVisible(!1),Mo("mount"),!(!k&&!Dt&&hi===null&&!$&&In===null&&jn==="none")&&(rn(null),$=!1,In=null,ni=null,D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=85,D.maxDistance=460,D.minPolarAngle=Gt,D.maxPolarAngle=I,jn="to_mount",so=0,No=.65,Fo.copy(d.position),_o.copy(D.target),vo.copy(d.quaternion),gs.copy(_n),bi.copy(qt),Ht(_n,Un))}async function xr(k,Dt="high"){var Ft,Yt;if(It.closeMenus(),k==="map"){Uo();return}const ge=gt;if(gt&&zo(),ft||await Te(),k==="mount")yo(ge);else if(k==="top"){const xe=se(-82,56);ao("top","Summit Huts & 50m Radio Tower",-82,xe+1.2,56,14,10,-14)}else if(k==="seat"){const xe=((Ft=st.mid_station)==null?void 0:Ft.platform_pos)||((Yt=st.bridge)==null?void 0:Yt.p1)||[51,13.1,96.3],an=se(xe[0]+1.5,xe[2]+1);ao("seat","Chairlift Spring, Bridge & 12-та станція",xe[0]+1,an+.5,xe[2]+1,9,7,-10)}else if(k==="center"){const xe=se(30.5,35.5);ao("center","Center Бугель Base Huts",30.5,xe+.5,35.5,11,7.5,-11)}else if(k==="north"){const xe=se(-24.5,-47.5);ao("north","North Бугель Base Huts",-24.5,xe+.5,-47.5,10,7,-11)}else if(k==="west")if(mi=Dt==="mid"||Dt==="low"?Dt:"high",mi==="mid"){const xe=se(-149.2,-80.4);ao("west","Mid West Бугель",-149.2,xe+.5,-80.4,11,8,-12)}else if(mi==="low"){const xe=se(-131.6,-128.3);ao("west","Low West Бугель",-131.6,xe+.5,-128.3,11,8,-12)}else{const xe=se(-122,-49.5);ao("west","High West Бугель",-122,xe+.5,-49.5,11,8,-12)}else if(k==="fly")_s();else if(k==="follow"){const xe=pl(hi);xe>=0&&ma(xe)}}function ml(){Ie||(re=we==="winter"?"summer":"winter",Xn=m,Ie=!0,Qe=0,re==="summer"?(me(),we="summer",Ln.setSeason("summer"),vn&&vn.setSeason("summer"),ei.setSeason("summer"),fn&&(fn.group.visible=!1),Ii&&(Ii.mesh.visible=!1),It.setDogButtonVisible(!1),($||hi!==null)&&yo()):hi!==null&&yo(),It.setSeasonLabel(re==="summer"?"Switch to Winter":"Switch to Summer"))}function _r({skipForestBake:k=!1}={}){En=pi||gt,u.shadowMap.enabled=!En,P.castShadow=!En,It.setLowGraphicsActive(En),je(m,{immediateBake:!En&&!k,skipForestBake:En||k})}function wo(k){pi=!!k,_r()}D.addEventListener("start",()=>{jn!=="none"&&(jn==="to_map"&&gt&&Do(Ki),jn="none")});const Yi=new Uf,As=new ln,zi=new y;function vr(k,Dt,ge=28){if(!ft||gt)return null;const Ft=u.domElement.getBoundingClientRect(),Yt=k-Ft.left,xe=Dt-Ft.top;if(As.set(Yt/Ft.width*2-1,-(xe/Ft.height)*2+1),Yi.setFromCamera(As,d),we==="winter"&&!Ie&&Yi.intersectObjects(F,!1).length>0)return{type:"dog"};const an=Yi.intersectObjects(Mi,!1);if(an.length>0&&an[0].instanceId!==void 0){const Pe=vn.resolveSkierId(an[0].object,an[0].instanceId);if(Pe>=0)return{type:"skier",id:Pe}}let Ve=null,Mn=1/0;if(we==="winter"&&!Ie&&(zi.set(fn.pos.x,fn.pos.y+.14,fn.pos.z).project(d),zi.z>=-1&&zi.z<=1)){const Pe=(zi.x*.5+.5)*Ft.width,Vi=(-zi.y*.5+.5)*Ft.height,Fe=Math.hypot(Pe-Yt,Vi-xe);Fe<=ge&&(Mn=Fe+zi.z*2,Ve={type:"dog"})}const $e=vn.getActivePeople();for(let Pe=0;Pe<$e.length;Pe++){const Vi=$e[Pe].pos;if(zi.set(Vi.x,Vi.y+.22,Vi.z).project(d),zi.z<-1||zi.z>1)continue;const Fe=(zi.x*.5+.5)*Ft.width,Fn=(-zi.y*.5+.5)*Ft.height,zn=Math.hypot(Fe-Yt,Fn-xe);if(zn<=ge){const Zi=zn+zi.z*2;Zi<Mn&&(Mn=Zi,Ve={type:"skier",id:Pe})}}return Ve}function Cs(k,Dt){const ge=u.domElement.getBoundingClientRect(),Ft=k-ge.left,Yt=Dt-ge.top;As.set(Ft/ge.width*2-1,-(Yt/ge.height)*2+1),Yi.setFromCamera(As,d);const xe=[...q.getVisibleMeshes(),ei.group,Ln.group];for(let $e=0;$e<un.chunks.length;$e++){const Pe=un.chunks[$e];Pe.mesh.visible&&Yi.ray.intersectsBox(Pe.bounds)&&xe.push(Pe.mesh)}const Ve=Yi.intersectObjects(xe,!0).find($e=>!$e.object.isPoints);if(Ve)return Ve.point.clone();const Mn=Yi.intersectObject(Wn,!1);return Mn.length>0?Mn[0].point.clone():null}let Qs=null;const Js=US({menuEl:document.getElementById("map-ctx-menu"),shareBtn:document.getElementById("map-ctx-share"),gmapsBtn:document.getElementById("map-ctx-gmaps"),getMapState:js,onCopyShareUrl:k=>{Qs=k}}),Ws=document.getElementById("ctx-menu"),ro=document.getElementById("ctx-share"),Bo=ro==null?void 0:ro.querySelector(".map-ctx-share-status"),lo=document.getElementById("ctx-summon-sleigher");let xa=null,to=0;const So=()=>{to&&(window.clearTimeout(to),to=0),Ws&&Ws.classList.remove("is-open"),ro&&ro.classList.remove("is-copied"),Bo&&(Bo.textContent=""),xa=null};Ws&&ro&&(u.domElement.addEventListener("contextmenu",k=>{if(gt)return;k.preventDefault();const Dt=Ma&&Math.hypot(k.clientX-_a,k.clientY-va)>6;if(Ma=!1,Dt)return;Js.close(),It.closeMenus(),to&&(window.clearTimeout(to),to=0),ro.classList.remove("is-copied"),Bo&&(Bo.textContent="");let ge=null;if(we==="winter"&&ft){const Ve=u.domElement.getBoundingClientRect(),Mn=k.clientX-Ve.left,$e=k.clientY-Ve.top;As.set(Mn/Ve.width*2-1,-($e/Ve.height)*2+1),Yi.setFromCamera(As,d);const Pe=Yi.intersectObjects(q.getVisibleMeshes(),!1);Pe.length>0&&(ge=Pe[0].point.clone())}xa=ge,lo&&(lo.style.display=ge?"":"none"),Ws.classList.add("is-open");const Ft=Math.max(Ws.offsetWidth||180,170),Yt=Math.max(Ws.offsetHeight||82,46),xe=Math.min(k.clientX,window.innerWidth-Ft-8),an=Math.min(k.clientY,window.innerHeight-Yt-8);Ws.style.left=`${Math.max(8,xe)}px`,Ws.style.top=`${Math.max(8,an)}px`}),ro.addEventListener("pointerdown",k=>k.stopPropagation()),ro.addEventListener("click",async k=>{k.stopPropagation();const Dt=Yp(Ks());await H0(Dt),Qs=Dt,ro.classList.add("is-copied"),Bo&&(Bo.textContent="Copied"),to&&window.clearTimeout(to),to=window.setTimeout(()=>{to=0,So()},650)}),lo&&(lo.addEventListener("pointerdown",k=>k.stopPropagation()),lo.addEventListener("click",k=>{k.stopPropagation();const Dt=xa;if(So(),lo.blur(),!Dt||we!=="winter"||!vn)return;const ge=vn.summonSleigherAt(Dt.x,Dt.z);ge>=0&&ma(ge)})),window.addEventListener("pointerdown",k=>{Ws.classList.contains("is-open")&&!Ws.contains(k.target)&&So()}),window.addEventListener("keydown",k=>{k.key==="Escape"&&So()}));let Mr=0,co=0,Ya=0,_a=0,va=0,gl=!1,Ma=!1;u.domElement.addEventListener("pointerdown",k=>{Mr=k.clientX,co=k.clientY,Ya=performance.now(),gl=!0,k.button===2&&(_a=k.clientX,va=k.clientY,Ma=!0)}),u.domElement.addEventListener("contextmenu",k=>{if(!gt)return;k.preventDefault();const Dt=Ma&&Math.hypot(k.clientX-_a,k.clientY-va)>6;if(Ma=!1,Dt)return;So(),It.closeMenus();const ge=u.domElement.getBoundingClientRect(),Ft=k.clientX-ge.left,Yt=k.clientY-ge.top;As.set(Ft/ge.width*2-1,-(Yt/ge.height)*2+1),Yi.setFromCamera(As,d);const xe=Yi.intersectObjects([...q.getVisibleMeshes(),Wn],!1),an=xe.length>0?xe[0].point:D.target;Js.openAt(k.clientX,k.clientY,an)}),u.domElement.addEventListener("pointermove",k=>{if(t||gl)return;if(gt){u.domElement.style.cursor="grab";return}const Dt=vr(k.clientX,k.clientY,20),ge=Dt?null:wi.pickBuildingAtClientXY(k.clientX,k.clientY,d,36);u.domElement.style.cursor=Dt||ge?"pointer":"grab"}),u.domElement.addEventListener("pointerup",k=>{gl=!1,k.button===2&&(Ma=!1);const Dt=Math.hypot(k.clientX-Mr,k.clientY-co),ge=performance.now()-Ya;if(Dt>6||ge>260||k.button===2||gt)return;const Ft=vr(k.clientX,k.clientY,28);if((Ft==null?void 0:Ft.type)==="dog")ga();else if((Ft==null?void 0:Ft.type)==="skier")ma(Ft.id);else{const Yt=wi.pickBuildingAtClientXY(k.clientX,k.clientY,d,44);if(Yt)wi.open(Yt);else if(Je&&hi===null&&!$){const xe=Cs(k.clientX,k.clientY);xe&&(ni=xe,It.triggerFocusPing(k.clientX,k.clientY))}}});let Oo=!1,bo=!1,Qo=0,ya=0;const Fs=(k,Dt)=>Math.atan2(Dt.clientY-k.clientY,Dt.clientX-k.clientX),Ms=k=>Math.atan2(Math.sin(k),Math.cos(k));u.domElement.addEventListener("touchstart",k=>{gt&&(D.enableDamping=!1),gt&&jn==="none"&&k.touches.length===2?(Oo=!0,bo=!1,Qo=Fs(k.touches[0],k.touches[1]),ya=0):(Oo=!1,bo=!1)},{passive:!0}),u.domElement.addEventListener("touchmove",k=>{if(!Oo||!gt||jn!=="none"||k.touches.length!==2){Oo=!1,bo=!1;return}const Dt=Fs(k.touches[0],k.touches[1]),ge=Ms(Dt-Qo);Qo=Dt,bo?Hs(ge):(ya+=ge,Math.abs(ya)>.04&&(bo=!0,Hs(ya)))},{passive:!0});const yr=k=>{k.touches.length<2&&(Oo=!1,bo=!1)};u.domElement.addEventListener("touchend",yr,{passive:!0}),u.domElement.addEventListener("touchcancel",yr,{passive:!0}),window.addEventListener("resize",()=>{if(d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),u.setSize(window.innerWidth,window.innerHeight),g.setSize(window.innerWidth,window.innerHeight),It.repositionThumb(),gt){const k=new y,Dt=new y;Ki=Io(Dt,k),D.maxDistance=Math.max(Ki*1.75,520),_i.update(d,d.position.distanceTo(D.target),Ki,!0)}});function Za(k,Dt,ge,Ft,Yt,xe){jn="none",rn(null),$=!1,ni=null,It.setFollowPillVisible(!1),D.target.set(k,Dt,ge);const an=new nh(Ft,ue.degToRad(Yt),ue.degToRad(xe)),Ve=new y().setFromSpherical(an);d.position.copy(D.target).add(Ve),D.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:d,controls:D,nTrees:un.totalTrees,forestInfo:{totalTrees:un.totalTrees,baseTrees:un.baseTrees,extraTrees:un.extraTrees,chunkCount:un.chunks.length},get nRoutes(){return ts?ts.routes.length:0},nLifts:G.length,setLiftActive:Ln.setLiftActive,switchSeason:ml,getSeason:()=>we,getShrubCount:()=>(yn==null?void 0:yn.totalShrubs)??0,get nSkiers(){return vn?vn.skiers.length:0},landmarks:st,enterFollowMode:ma,enterFollowDogMode:ga,isMapMode:()=>gt,isSimInitialized:()=>ft,resetMapView:()=>Uo({immediate:!1}),getCullingStats:()=>ss.getStats(),getShadowStats:()=>b.getStats(),getTerrainStats:()=>q.stats,getTerrainLodStats:()=>q.getLodStats(),getTreeLodStats:()=>un.getLodStats(),getMacroDofState:()=>g.getState(),getPerfSnapshot:()=>f?f.snapshot({riversMode:r,mapMode:gt,valleyStats:q.stats,terrainLod:q.getLodStats(),treeLod:un.getLodStats(),cullingStats:ss.getStats()}):null,resetPerfSamples:()=>{f&&f.reset()},...l?{__perfRefs:{scene:v,renderer:u,terrainCtrl:q,streamsWater:Zt,forestCtrl:un,get shrubsCtrl(){return yn}}}:{},setDofEnabled:xn,isDofEnabled:()=>Je,setLowGraphics:wo,isLowGraphics:()=>En,isUserLowGraphics:()=>pi,infoBubbles:wi,rotateMapByAzimuth:Hs,getMapShareUrl:()=>V0(js()),getViewShareUrl:()=>Yp(Ks()),getMapGoogleMapsUrl:()=>G0(js()),getLastCopiedShareUrl:()=>Qs,getCustomFocusPoint:()=>ni?ni.toArray():null,setTimeOfDay:k=>je(k,{immediateBake:!0}),getTimeOfDay:()=>m,setSunDirection:(k,Dt,ge)=>b.setSunDirection(new y(k,Dt,ge),{forestCtrl:un,skyDome:w,terrainMat:Ee}),getDogState:()=>fn?fn.getStateSummary():null,getDogScreenPos:()=>{if(!fn)return null;const k=new y(fn.pos.x,fn.pos.y+.14,fn.pos.z).project(d),Dt=u.domElement.getBoundingClientRect();return{x:Dt.left+(k.x*.5+.5)*Dt.width,y:Dt.top+(-k.y*.5+.5)*Dt.height,ndcZ:k.z}},enterInspectLandmark:ao,returnToMountView:yo,selectViewMode:xr,getActiveMode:()=>On,focusPoint:Za,getSkierSummary:k=>{if(!vn)return null;const Dt=vn.getActivePeople()[k];return Dt?{id:Dt.id,isAero:Dt.isAero,state:Dt.state,yaw:Dt.yaw,skiPitch:Dt.skiPitch}:null},findSkierByFilter:k=>{var Dt;return vn?((Dt=vn.getActivePeople().find(k))==null?void 0:Dt.id)??-1:-1},getMountAngles:()=>{const k=d.position.x-qt.x,Dt=d.position.y-qt.y,ge=d.position.z-qt.z,Ft=Math.hypot(k,Dt,ge)||1,Yt=ue.radToDeg(Math.acos(ue.clamp(Dt/Ft,-1,1))),xe=new y(0,0,-1).applyQuaternion(d.quaternion),an=ue.radToDeg(Math.acos(ue.clamp(-xe.y,-1,1)));return{target:D.target.toArray(),camPos:d.position.toArray(),orbitPolarDeg:Yt,lookFromVertDeg:an}},getFollowedSkierId:()=>hi,getSkierScreenPos:k=>{if(!vn)return null;const Dt=vn.getActivePeople()[k];if(!Dt)return null;const ge=new y(Dt.pos.x,Dt.pos.y+.22,Dt.pos.z).project(d),Ft=u.domElement.getBoundingClientRect();return{x:Ft.left+(ge.x*.5+.5)*Ft.width,y:Ft.top+(-ge.y*.5+.5)*Ft.height,ndcZ:ge.z}},getVisibleSkiers:()=>{if(!vn)return[];const k=u.domElement.getBoundingClientRect(),Dt=[],ge=vn.getActivePeople();for(let Ft=0;Ft<ge.length;Ft++){const Yt=ge[Ft],xe=new y(Yt.pos.x,Yt.pos.y+.22,Yt.pos.z).project(d);xe.z>=-1&&xe.z<=1&&Math.abs(xe.x)<=.85&&Math.abs(xe.y)<=.85&&Dt.push({id:Ft,x:k.left+(xe.x*.5+.5)*k.width,y:k.top+(-xe.y*.5+.5)*k.height,dist:d.position.distanceTo(Yt.pos)})}return Dt.sort((Ft,Yt)=>Ft.dist-Yt.dist),Dt}};const ss=iw({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),ys=new y,ws=new y;let ja=performance.now(),Bs=0,wr=ja;function Sr(k){requestAnimationFrame(Sr);const Dt=f?performance.now():0,ge=k-ja,Ft=Math.min(.05,ge/1e3);ja=k,Bs++;const Yt=k-wr;Yt>=1e3&&(It.setFpsText(`${Math.round(Bs*1e3/Yt)} fps`),Bs=0,wr=k);const xe=f?performance.now():0,an=gt&&d.position.distanceTo(D.target)>210;if(ss.updateFromCamera(d),q.updateVisibility(ss,{forceLow:an}),un.updateVisibility(ss,{forceLow:an}),yn&&yn.group.visible&&yn.updateVisibility(ss),f&&f.record("cullForest",performance.now()-xe),Ie){Qe+=Ft;const Fe=Math.min(1,Qe/cn),Fn=Fe*Fe*(3-2*Fe);Bn=re==="summer"?Fn:1-Fn,Ke(Bn);const zn=Fe*dn%1,Zi=BS(zn,Bn);je(Zi.hours,{skipForestBake:!0,todOverride:Zi}),Fe>=1&&(Ie=!1,Bn=re==="summer"?1:0,Ke(Bn),re==="winter"&&(we="winter",Ln.setSeason("winter"),vn&&vn.setSeason("winter"),ei.setSeason("winter"),fn&&(fn.group.visible=!gt),Ii&&(Ii.mesh.visible=!gt),It.setDogButtonVisible(!0)),je(Xn,{immediateBake:!0}))}if(!gt&&ft){ti.userData.timeUniform.value=k*.001;const Fe=f?performance.now():0;Ln.advanceLifts(Ft);let Fn=f?performance.now()-Fe:0;const zn=f?performance.now():0;vn.updateSkiers(Ft,k*.001,d.position,ss,hi),f&&f.record("skiers",performance.now()-zn);const Zi=f?performance.now():0;we==="winter"&&(fn.update(Ft,k*.001,vn.skiers,d.position),Ii.update(k*.001),Si.update(k*.001,u.domElement.height)),f&&f.record("dogTrailsSpray",performance.now()-Zi);const Hn=f?performance.now():0;ei.updateLandmarks(k*.001),f&&f.record("landmarks",performance.now()-Hn);const _l=f?performance.now():0;Ln.updateCarrierVisuals(ss),f&&(Fn+=performance.now()-_l,f.record("lifts",Fn));const hh=f?performance.now():0;ri.updateAtmosphere(Ft),f&&f.record("atmosphere",performance.now()-hh)}const Ve=f?performance.now():0;if(kn)vs(Ft);else if(jn!=="none"){so+=Ft;const Fe=Math.min(1,so/No),Fn=1-Math.pow(1-Fe,3);if(jn==="to_follow"&&hi!==null&&vn){const zn=vn.getActivePeople()[hi];zn&&(ys.subVectors(zn.pos,Ue),bi.add(ys),gs.add(ys),Ue.copy(zn.pos))}else jn==="to_follow_dog"&&$&&fn&&(ys.subVectors(fn.pos,Ue),bi.add(ys),gs.add(ys),Ue.copy(fn.pos));D.target.lerpVectors(_o,bi,Fn),d.position.lerpVectors(Fo,gs,Fn),jn==="to_mount"||jn==="to_map"?d.quaternion.slerpQuaternions(vo,Un,Fn):D.update(),Fe>=1&&(jn==="to_mount"?(D.target.copy(qt),D.update(),Ht(d.position,d.quaternion)):jn==="to_map"&&(Do(Ki),D.update()),jn="none")}else if(gt){D.update();const Fe=_i.bounds,Fn=45,zn=ue.clamp(D.target.x,Fe.minX-Fn,Fe.maxX+Fn),Zi=ue.clamp(D.target.z,Fe.minZ-Fn,Fe.maxZ+Fn);(zn!==D.target.x||Zi!==D.target.z)&&(d.position.x+=zn-D.target.x,d.position.z+=Zi-D.target.z,D.target.x=zn,D.target.z=Zi),D.target.y!==Fe.centerY&&(d.position.y+=Fe.centerY-D.target.y,D.target.y=Fe.centerY)}else if(hi!==null&&vn){const Fe=vn.getActivePeople()[hi];if(!Fe)yo();else{ws.set(Fe.pos.x,Fe.pos.y+.25,Fe.pos.z),ys.subVectors(ws,D.target),D.target.addScaledVector(ys,Math.min(1,Ft*12)),d.position.addScaledVector(ys,Math.min(1,Ft*12)),Ue.copy(Fe.pos),D.update();const Fn=se(d.position.x,d.position.z);d.position.y<Fn+1.1&&(d.position.y=Fn+1.1,d.lookAt(D.target)),k-Ae>180&&(Ae=k,It.setFollowStatus(ii(Fe,hi)))}}else if($){ws.set(fn.pos.x,fn.pos.y+.16,fn.pos.z),ys.subVectors(ws,D.target),D.target.addScaledVector(ys,Math.min(1,Ft*12)),d.position.addScaledVector(ys,Math.min(1,Ft*12)),Ue.copy(fn.pos),D.update();const Fe=se(d.position.x,d.position.z);d.position.y<Fe+1&&(d.position.y=Fe+1,d.lookAt(D.target)),k-Ae>180&&(Ae=k,It.setFollowStatus(`Following Dog - ${fn.getStatusText()}`))}else if(In!==null){D.target.copy(In),D.update();const Fe=se(d.position.x,d.position.z);d.position.y<Fe+1.5&&(d.position.y=Fe+1.5,d.lookAt(D.target))}else{D.target.copy(qt),D.update();const Fe=se(d.position.x,d.position.z);d.position.y<Fe+2.5&&(d.position.y=Fe+2.5),Ht(d.position,d.quaternion)}f&&f.record("controls",performance.now()-Ve);const Mn=f?performance.now():0;gt&&(Us(),_i.update(d,d.position.distanceTo(D.target),Ki)),f&&f.record("mapOverlay",performance.now()-Mn);const $e=f?performance.now():0;if(!En&&!gt&&b.updateDynamicShadow(d,D.target),f&&f.record("shadowUpdate",performance.now()-$e),hi!==null&&vn){const Fe=vn.getActivePeople()[hi];Fe?ws.set(Fe.pos.x,Fe.pos.y+.25,Fe.pos.z):ws.copy(D.target)}else $&&fn?ws.set(fn.pos.x,fn.pos.y+.16,fn.pos.z):ni!==null?ws.copy(ni):In!==null?ws.copy(D.target):kn?ws.copy(d.position).addScaledVector(ki,20):ws.set(qt.x,38,qt.z);hn.set(0,0,-1).applyQuaternion(d.quaternion);const Pe=Math.max(d.near+.1,en.subVectors(ws,d.position).dot(hn));wi.update(d,{mapMode:gt,dt:Ft});const Vi=f?performance.now():0;if(f&&f.beginGpuFrame(),g.render(v,d,{active:Je&&!gt,focusDist:Pe,isDog:$,dt:Ft}),f){f.endGpuFrame();const Fe=performance.now();f.record("renderCpu",Fe-Vi),f.record("totalCpu",Fe-Dt),ge>0&&f.record("frameInterval",ge)}}if(n)Uo({immediate:!0});else if(o){const k=o;o=null,k.mode==="fly"?(d.position.set(k.cx,k.cy,k.cz),xs.set(k.pitch,k.yaw,0,"YXZ"),d.quaternion.setFromEuler(xs),_s()):k.mode==="mount"?(d.position.set(k.cx,k.cy,k.cz),D.target.copy(qt),D.update(),Ht(d.position,d.quaternion)):(k.mode==="west"&&(mi=k.west),In=new y(k.tx,k.ty,k.tz),D.target.copy(In),d.position.set(k.cx,k.cy,k.cz),D.enablePan=!1,D.zoomToCursor=!1,D.minDistance=4.5,D.maxDistance=120,D.minPolarAngle=ue.degToRad(18),D.maxPolarAngle=ue.degToRad(82),D.update(),Mo(k.mode==="orbit"?"mount":k.mode,!1))}requestAnimationFrame(Sr),requestAnimationFrame(()=>requestAnimationFrame(()=>{var k;return(k=window.__loader)==null?void 0:k.finish()}))}OS().catch(i=>{var t;console.error("Trostian 3D init failed:",i),(t=window.__loader)==null||t.finish()});

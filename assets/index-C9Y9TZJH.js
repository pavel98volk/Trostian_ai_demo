(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yu="174",$r={ROTATE:0,DOLLY:1,PAN:2},Kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gm=0,Jf=1,_m=2,Zu=1,fp=2,xa=3,Fo=0,io=1,Io=2,Xa=0,mr=1,fr=2,Qf=3,td=4,dp=5,va=100,xm=101,vm=102,Mm=103,ym=104,Sm=200,pp=201,wm=202,bm=203,Vc=204,Dl=205,Em=206,Tm=207,Am=208,Cm=209,Pm=210,Rm=211,Lm=212,Im=213,Dm=214,nu=0,iu=1,su=2,el=3,ou=4,au=5,ru=6,lu=7,mp=0,Um=1,zm=2,qa=0,Nm=1,Fm=2,Bm=3,gp=4,Om=5,Vm=6,Gm=7,_p=300,nl=301,il=302,cu=303,hu=304,Xc=306,Ma=1e3,no=1001,uu=1002,Ds=1003,Hm=1004,Jl=1005,Is=1006,ph=1007,Wa=1008,Xo=1009,xp=1010,vp=1011,Ul=1012,Ku=1013,Ya=1014,na=1015,ll=1016,ju=1017,$u=1018,sl=1020,Mp=35902,yp=1021,Sp=1022,So=1023,wp=1024,bp=1025,gr=1026,ol=1027,qc=1028,Ju=1029,Ep=1030,Qu=1031,tf=1033,Dc=33776,Uc=33777,zc=33778,Nc=33779,fu=35840,du=35841,pu=35842,mu=35843,gu=36196,_u=37492,xu=37496,vu=37808,Mu=37809,yu=37810,Su=37811,wu=37812,bu=37813,Eu=37814,Tu=37815,Au=37816,Cu=37817,Pu=37818,Ru=37819,Lu=37820,Iu=37821,Fc=36492,Du=36494,Uu=36495,Tp=36283,zu=36284,Nu=36285,Fu=36286,km=3200,Ap=3201,Cp=0,Pp=1,Do="",Ls="srgb",al="srgb-linear",Gc="linear",Ai="srgb",Tr=7680,ed=519,Wm=512,Xm=513,qm=514,Rp=515,Ym=516,Zm=517,Km=518,jm=519,Bu=35044,Mo=35048,nd="300 es",ya=2e3,Hc=2001;class _r{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const Hs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let id=1234567;const Ll=Math.PI/180,zl=180/Math.PI;function Sa(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hs[i&255]+Hs[i>>8&255]+Hs[i>>16&255]+Hs[i>>24&255]+"-"+Hs[t&255]+Hs[t>>8&255]+"-"+Hs[t>>16&15|64]+Hs[t>>24&255]+"-"+Hs[e&63|128]+Hs[e>>8&255]+"-"+Hs[e>>16&255]+Hs[e>>24&255]+Hs[n&255]+Hs[n>>8&255]+Hs[n>>16&255]+Hs[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function ef(i,t){return(i%t+t)%t}function $m(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jm(i,t,e){return i!==t?(e-i)/(t-i):0}function Il(i,t,e){return(1-e)*i+e*t}function Qm(i,t,e,n){return Il(i,t,1-Math.exp(-e*n))}function tg(i,t=1){return t-Math.abs(ef(i,t*2)-t)}function eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ig(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sg(i,t){return i+Math.random()*(t-i)}function og(i){return i*(.5-Math.random())}function ag(i){i!==void 0&&(id=i);let t=id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rg(i){return i*Ll}function lg(i){return i*zl}function cg(i){return(i&i-1)===0&&i!==0}function hg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ug(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fg(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),c=a(e/2),u=o((t+n)/2),f=a((t+n)/2),d=o((t-n)/2),m=a((t-n)/2),g=o((n-t)/2),M=a((n-t)/2);switch(s){case"XYX":i.set(r*f,c*d,c*m,r*u);break;case"YZY":i.set(c*m,r*f,c*d,r*u);break;case"ZXZ":i.set(c*d,c*m,r*f,r*u);break;case"XZX":i.set(r*f,c*M,c*g,r*u);break;case"YXY":i.set(c*g,r*f,c*M,r*u);break;case"ZYZ":i.set(c*M,c*g,r*f,r*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ue={DEG2RAD:Ll,RAD2DEG:zl,generateUUID:Sa,clamp:Hn,euclideanModulo:ef,mapLinear:$m,inverseLerp:Jm,lerp:Il,damp:Qm,pingpong:tg,smoothstep:eg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:og,seededRandom:ag,degToRad:rg,radToDeg:lg,isPowerOfTwo:cg,ceilPowerOfTwo:hg,floorPowerOfTwo:ug,setQuaternionFromProperEuler:fg,normalize:bi,denormalize:Wo};class nn{constructor(t=0,e=0){nn.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Hn(this.x,t.x,e.x),this.y=Hn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Hn(this.x,t,e),this.y=Hn(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(t,e,n,s,o,a,r,c,u){On.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,u)}set(t,e,n,s,o,a,r,c,u){const f=this.elements;return f[0]=t,f[1]=s,f[2]=r,f[3]=e,f[4]=o,f[5]=c,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],c=n[6],u=n[1],f=n[4],d=n[7],m=n[2],g=n[5],M=n[8],S=s[0],_=s[3],p=s[6],T=s[1],P=s[4],y=s[7],U=s[2],I=s[5],D=s[8];return o[0]=a*S+r*T+c*U,o[3]=a*_+r*P+c*I,o[6]=a*p+r*y+c*D,o[1]=u*S+f*T+d*U,o[4]=u*_+f*P+d*I,o[7]=u*p+f*y+d*D,o[2]=m*S+g*T+M*U,o[5]=m*_+g*P+M*I,o[8]=m*p+g*y+M*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],u=t[7],f=t[8];return e*a*f-e*r*u-n*o*f+n*r*c+s*o*u-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],u=t[7],f=t[8],d=f*a-r*u,m=r*c-f*o,g=u*o-a*c,M=e*d+n*m+s*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=d*S,t[1]=(s*u-f*n)*S,t[2]=(r*n-s*a)*S,t[3]=m*S,t[4]=(f*e-s*c)*S,t[5]=(s*o-r*e)*S,t[6]=g*S,t[7]=(n*c-u*e)*S,t[8]=(a*e-n*o)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const c=Math.cos(o),u=Math.sin(o);return this.set(n*c,n*u,-n*(c*a+u*r)+a+t,-s*u,s*c,-s*(-u*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(mh.makeScale(t,e)),this}rotate(t){return this.premultiply(mh.makeRotation(-t)),this}translate(t,e){return this.premultiply(mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mh=new On;function Lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dg(){const i=Nl("canvas");return i.style.display="block",i}const sd={};function hr(i){i in sd||(sd[i]=!0,console.warn(i))}function pg(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function mg(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const od=new On().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new On().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){const i={enabled:!0,workingColorSpace:al,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ai&&(s.r=wa(s.r),s.g=wa(s.g),s.b=wa(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ai&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Do?Gc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[al]:{primaries:t,whitePoint:n,transfer:Gc,toXYZ:od,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ls},outputColorSpaceConfig:{drawingBufferColorSpace:Ls}},[Ls]:{primaries:t,whitePoint:n,transfer:Ai,toXYZ:od,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ls}}}),i}const hi=_g();function wa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ar;class xg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ar===void 0&&(Ar=Nl("canvas")),Ar.width=t.width,Ar.height=t.height;const n=Ar.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ar}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Nl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=wa(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wa(e[n]/255)*255):e[n]=wa(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vg=0;class nf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Sa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(gh(s[a].image)):o.push(gh(s[a]))}else o=gh(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mg=0;class Us extends _r{constructor(t=Us.DEFAULT_IMAGE,e=Us.DEFAULT_MAPPING,n=no,s=no,o=Is,a=Wa,r=So,c=Xo,u=Us.DEFAULT_ANISOTROPY,f=Do){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Sa(),this.name="",this.source=new nf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=r,this.internalFormat=null,this.type=c,this.offset=new nn(0,0),this.repeat=new nn(1,1),this.center=new nn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new On,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case no:t.x=t.x<0?0:1;break;case uu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case no:t.y=t.y<0?0:1;break;case uu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Us.DEFAULT_IMAGE=null;Us.DEFAULT_MAPPING=_p;Us.DEFAULT_ANISOTROPY=1;class Si{constructor(t=0,e=0,n=0,s=1){Si.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,u=c[0],f=c[4],d=c[8],m=c[1],g=c[5],M=c[9],S=c[2],_=c[6],p=c[10];if(Math.abs(f-m)<.01&&Math.abs(d-S)<.01&&Math.abs(M-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(d+S)<.1&&Math.abs(M+_)<.1&&Math.abs(u+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(u+1)/2,y=(g+1)/2,U=(p+1)/2,I=(f+m)/4,D=(d+S)/4,L=(M+_)/4;return P>y&&P>U?P<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(P),s=I/n,o=D/n):y>U?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=I/s,o=L/s):U<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),n=D/o,s=L/o),this.set(n,s,o,e),this}let T=Math.sqrt((_-M)*(_-M)+(d-S)*(d-S)+(m-f)*(m-f));return Math.abs(T)<.001&&(T=1),this.x=(_-M)/T,this.y=(d-S)/T,this.z=(m-f)/T,this.w=Math.acos((u+g+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Hn(this.x,t.x,e.x),this.y=Hn(this.y,t.y,e.y),this.z=Hn(this.z,t.z,e.z),this.w=Hn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Hn(this.x,t,e),this.y=Hn(this.y,t,e),this.z=Hn(this.z,t,e),this.w=Hn(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yg extends _r{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Si(0,0,t,e),this.scissorTest=!1,this.viewport=new Si(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Is,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Us(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ba extends yg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ip extends Us{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ds,this.minFilter=Ds,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sg extends Us{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ds,this.minFilter=Ds,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let c=n[s+0],u=n[s+1],f=n[s+2],d=n[s+3];const m=o[a+0],g=o[a+1],M=o[a+2],S=o[a+3];if(r===0){t[e+0]=c,t[e+1]=u,t[e+2]=f,t[e+3]=d;return}if(r===1){t[e+0]=m,t[e+1]=g,t[e+2]=M,t[e+3]=S;return}if(d!==S||c!==m||u!==g||f!==M){let _=1-r;const p=c*m+u*g+f*M+d*S,T=p>=0?1:-1,P=1-p*p;if(P>Number.EPSILON){const U=Math.sqrt(P),I=Math.atan2(U,p*T);_=Math.sin(_*I)/U,r=Math.sin(r*I)/U}const y=r*T;if(c=c*_+m*y,u=u*_+g*y,f=f*_+M*y,d=d*_+S*y,_===1-r){const U=1/Math.sqrt(c*c+u*u+f*f+d*d);c*=U,u*=U,f*=U,d*=U}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],c=n[s+1],u=n[s+2],f=n[s+3],d=o[a],m=o[a+1],g=o[a+2],M=o[a+3];return t[e]=r*M+f*d+c*g-u*m,t[e+1]=c*M+f*m+u*d-r*g,t[e+2]=u*M+f*g+r*m-c*d,t[e+3]=f*M-r*d-c*m-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,c=Math.sin,u=r(n/2),f=r(s/2),d=r(o/2),m=c(n/2),g=c(s/2),M=c(o/2);switch(a){case"XYZ":this._x=m*f*d+u*g*M,this._y=u*g*d-m*f*M,this._z=u*f*M+m*g*d,this._w=u*f*d-m*g*M;break;case"YXZ":this._x=m*f*d+u*g*M,this._y=u*g*d-m*f*M,this._z=u*f*M-m*g*d,this._w=u*f*d+m*g*M;break;case"ZXY":this._x=m*f*d-u*g*M,this._y=u*g*d+m*f*M,this._z=u*f*M+m*g*d,this._w=u*f*d-m*g*M;break;case"ZYX":this._x=m*f*d-u*g*M,this._y=u*g*d+m*f*M,this._z=u*f*M-m*g*d,this._w=u*f*d+m*g*M;break;case"YZX":this._x=m*f*d+u*g*M,this._y=u*g*d+m*f*M,this._z=u*f*M-m*g*d,this._w=u*f*d-m*g*M;break;case"XZY":this._x=m*f*d-u*g*M,this._y=u*g*d-m*f*M,this._z=u*f*M+m*g*d,this._w=u*f*d+m*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],c=e[9],u=e[2],f=e[6],d=e[10],m=n+r+d;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(f-c)*g,this._y=(o-u)*g,this._z=(a-s)*g}else if(n>r&&n>d){const g=2*Math.sqrt(1+n-r-d);this._w=(f-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(o+u)/g}else if(r>d){const g=2*Math.sqrt(1+r-n-d);this._w=(o-u)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+f)/g}else{const g=2*Math.sqrt(1+d-n-r);this._w=(a-s)/g,this._x=(o+u)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+a*r+s*u-o*c,this._y=s*f+a*c+o*r-n*u,this._z=o*f+a*u+n*c-s*r,this._w=a*f-n*r-s*c-o*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const c=1-r*r;if(c<=Number.EPSILON){const g=1-e;return this._w=g*a+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*o+e*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,r),d=Math.sin((1-e)*f)/u,m=Math.sin(e*f)/u;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=o*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{constructor(t=0,e=0,n=0){v.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,c=t.w,u=2*(a*s-r*n),f=2*(r*e-o*s),d=2*(o*n-a*e);return this.x=e+c*u+a*d-r*f,this.y=n+c*f+r*u-o*d,this.z=s+c*d+o*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Hn(this.x,t.x,e.x),this.y=Hn(this.y,t.y,e.y),this.z=Hn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Hn(this.x,t,e),this.y=Hn(this.y,t,e),this.z=Hn(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,c=e.z;return this.x=s*c-o*r,this.y=o*a-n*c,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _h.copy(this).projectOnVector(t),this.sub(_h)}reflect(t){return this.sub(_h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _h=new v,rd=new Di;class qo{constructor(t=new v(1/0,1/0,1/0),e=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Go.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Go.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Go.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Go):Go.fromBufferAttribute(o,a),Go.applyMatrix4(t.matrixWorld),this.expandByPoint(Go);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Go),Go.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vl),tc.subVectors(this.max,vl),Cr.subVectors(t.a,vl),Pr.subVectors(t.b,vl),Rr.subVectors(t.c,vl),Na.subVectors(Pr,Cr),Fa.subVectors(Rr,Pr),er.subVectors(Cr,Rr);let e=[0,-Na.z,Na.y,0,-Fa.z,Fa.y,0,-er.z,er.y,Na.z,0,-Na.x,Fa.z,0,-Fa.x,er.z,0,-er.x,-Na.y,Na.x,0,-Fa.y,Fa.x,0,-er.y,er.x,0];return!xh(e,Cr,Pr,Rr,tc)||(e=[1,0,0,0,1,0,0,0,1],!xh(e,Cr,Pr,Rr,tc))?!1:(ec.crossVectors(Na,Fa),e=[ec.x,ec.y,ec.z],xh(e,Cr,Pr,Rr,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Go).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Go).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const da=[new v,new v,new v,new v,new v,new v,new v,new v],Go=new v,Ql=new qo,Cr=new v,Pr=new v,Rr=new v,Na=new v,Fa=new v,er=new v,vl=new v,tc=new v,ec=new v,nr=new v;function xh(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){nr.fromArray(i,o);const r=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=t.dot(nr),u=e.dot(nr),f=n.dot(nr);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>r)return!1}return!0}const wg=new qo,Ml=new v,vh=new v;class Yo{constructor(t=new v,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wg.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ml.subVectors(t,this.center);const e=Ml.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ml,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ml.copy(t.center).add(vh)),this.expandByPoint(Ml.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pa=new v,Mh=new v,nc=new v,Ba=new v,yh=new v,ic=new v,Sh=new v;class Yc{constructor(t=new v,e=new v(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pa)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pa.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pa.copy(this.origin).addScaledVector(this.direction,e),pa.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(Mh);const o=t.distanceTo(e)*.5,a=-this.direction.dot(nc),r=Ba.dot(this.direction),c=-Ba.dot(nc),u=Ba.lengthSq(),f=Math.abs(1-a*a);let d,m,g,M;if(f>0)if(d=a*c-r,m=a*r-c,M=o*f,d>=0)if(m>=-M)if(m<=M){const S=1/f;d*=S,m*=S,g=d*(d+a*m+2*r)+m*(a*d+m+2*c)+u}else m=o,d=Math.max(0,-(a*m+r)),g=-d*d+m*(m+2*c)+u;else m=-o,d=Math.max(0,-(a*m+r)),g=-d*d+m*(m+2*c)+u;else m<=-M?(d=Math.max(0,-(-a*o+r)),m=d>0?-o:Math.min(Math.max(-o,-c),o),g=-d*d+m*(m+2*c)+u):m<=M?(d=0,m=Math.min(Math.max(-o,-c),o),g=m*(m+2*c)+u):(d=Math.max(0,-(a*o+r)),m=d>0?o:Math.min(Math.max(-o,-c),o),g=-d*d+m*(m+2*c)+u);else m=a>0?-o:o,d=Math.max(0,-(a*m+r)),g=-d*d+m*(m+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mh).addScaledVector(nc,m),g}intersectSphere(t,e){pa.subVectors(t.center,this.origin);const n=pa.dot(this.direction),s=pa.dot(pa)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,c;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(o=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(o=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),d>=0?(r=(t.min.z-m.z)*d,c=(t.max.z-m.z)*d):(r=(t.max.z-m.z)*d,c=(t.min.z-m.z)*d),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pa)!==null}intersectTriangle(t,e,n,s,o){yh.subVectors(e,t),ic.subVectors(n,t),Sh.crossVectors(yh,ic);let a=this.direction.dot(Sh),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ba.subVectors(this.origin,t);const c=r*this.direction.dot(ic.crossVectors(Ba,ic));if(c<0)return null;const u=r*this.direction.dot(yh.cross(Ba));if(u<0||c+u>a)return null;const f=-r*Ba.dot(Sh);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(t,e,n,s,o,a,r,c,u,f,d,m,g,M,S,_){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,u,f,d,m,g,M,S,_)}set(t,e,n,s,o,a,r,c,u,f,d,m,g,M,S,_){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=c,p[2]=u,p[6]=f,p[10]=d,p[14]=m,p[3]=g,p[7]=M,p[11]=S,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),o=1/Lr.setFromMatrixColumn(t,1).length(),a=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(s),u=Math.sin(s),f=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const m=a*f,g=a*d,M=r*f,S=r*d;e[0]=c*f,e[4]=-c*d,e[8]=u,e[1]=g+M*u,e[5]=m-S*u,e[9]=-r*c,e[2]=S-m*u,e[6]=M+g*u,e[10]=a*c}else if(t.order==="YXZ"){const m=c*f,g=c*d,M=u*f,S=u*d;e[0]=m+S*r,e[4]=M*r-g,e[8]=a*u,e[1]=a*d,e[5]=a*f,e[9]=-r,e[2]=g*r-M,e[6]=S+m*r,e[10]=a*c}else if(t.order==="ZXY"){const m=c*f,g=c*d,M=u*f,S=u*d;e[0]=m-S*r,e[4]=-a*d,e[8]=M+g*r,e[1]=g+M*r,e[5]=a*f,e[9]=S-m*r,e[2]=-a*u,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const m=a*f,g=a*d,M=r*f,S=r*d;e[0]=c*f,e[4]=M*u-g,e[8]=m*u+S,e[1]=c*d,e[5]=S*u+m,e[9]=g*u-M,e[2]=-u,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const m=a*c,g=a*u,M=r*c,S=r*u;e[0]=c*f,e[4]=S-m*d,e[8]=M*d+g,e[1]=d,e[5]=a*f,e[9]=-r*f,e[2]=-u*f,e[6]=g*d+M,e[10]=m-S*d}else if(t.order==="XZY"){const m=a*c,g=a*u,M=r*c,S=r*u;e[0]=c*f,e[4]=-d,e[8]=u*f,e[1]=m*d+S,e[5]=a*f,e[9]=g*d-M,e[2]=M*d-g,e[6]=r*f,e[10]=S*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Eg)}lookAt(t,e,n){const s=this.elements;return xo.subVectors(t,e),xo.lengthSq()===0&&(xo.z=1),xo.normalize(),Oa.crossVectors(n,xo),Oa.lengthSq()===0&&(Math.abs(n.z)===1?xo.x+=1e-4:xo.z+=1e-4,xo.normalize(),Oa.crossVectors(n,xo)),Oa.normalize(),sc.crossVectors(xo,Oa),s[0]=Oa.x,s[4]=sc.x,s[8]=xo.x,s[1]=Oa.y,s[5]=sc.y,s[9]=xo.y,s[2]=Oa.z,s[6]=sc.z,s[10]=xo.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],c=n[8],u=n[12],f=n[1],d=n[5],m=n[9],g=n[13],M=n[2],S=n[6],_=n[10],p=n[14],T=n[3],P=n[7],y=n[11],U=n[15],I=s[0],D=s[4],L=s[8],A=s[12],w=s[1],N=s[5],W=s[9],G=s[13],K=s[2],et=s[6],q=s[10],vt=s[14],X=s[3],ht=s[7],Et=s[11],Nt=s[15];return o[0]=a*I+r*w+c*K+u*X,o[4]=a*D+r*N+c*et+u*ht,o[8]=a*L+r*W+c*q+u*Et,o[12]=a*A+r*G+c*vt+u*Nt,o[1]=f*I+d*w+m*K+g*X,o[5]=f*D+d*N+m*et+g*ht,o[9]=f*L+d*W+m*q+g*Et,o[13]=f*A+d*G+m*vt+g*Nt,o[2]=M*I+S*w+_*K+p*X,o[6]=M*D+S*N+_*et+p*ht,o[10]=M*L+S*W+_*q+p*Et,o[14]=M*A+S*G+_*vt+p*Nt,o[3]=T*I+P*w+y*K+U*X,o[7]=T*D+P*N+y*et+U*ht,o[11]=T*L+P*W+y*q+U*Et,o[15]=T*A+P*G+y*vt+U*Nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],c=t[9],u=t[13],f=t[2],d=t[6],m=t[10],g=t[14],M=t[3],S=t[7],_=t[11],p=t[15];return M*(+o*c*d-s*u*d-o*r*m+n*u*m+s*r*g-n*c*g)+S*(+e*c*g-e*u*m+o*a*m-s*a*g+s*u*f-o*c*f)+_*(+e*u*d-e*r*g-o*a*d+n*a*g+o*r*f-n*u*f)+p*(-s*r*f-e*c*d+e*r*m+s*a*d-n*a*m+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],u=t[7],f=t[8],d=t[9],m=t[10],g=t[11],M=t[12],S=t[13],_=t[14],p=t[15],T=d*_*u-S*m*u+S*c*g-r*_*g-d*c*p+r*m*p,P=M*m*u-f*_*u-M*c*g+a*_*g+f*c*p-a*m*p,y=f*S*u-M*d*u+M*r*g-a*S*g-f*r*p+a*d*p,U=M*d*c-f*S*c-M*r*m+a*S*m+f*r*_-a*d*_,I=e*T+n*P+s*y+o*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/I;return t[0]=T*D,t[1]=(S*m*o-d*_*o-S*s*g+n*_*g+d*s*p-n*m*p)*D,t[2]=(r*_*o-S*c*o+S*s*u-n*_*u-r*s*p+n*c*p)*D,t[3]=(d*c*o-r*m*o-d*s*u+n*m*u+r*s*g-n*c*g)*D,t[4]=P*D,t[5]=(f*_*o-M*m*o+M*s*g-e*_*g-f*s*p+e*m*p)*D,t[6]=(M*c*o-a*_*o-M*s*u+e*_*u+a*s*p-e*c*p)*D,t[7]=(a*m*o-f*c*o+f*s*u-e*m*u-a*s*g+e*c*g)*D,t[8]=y*D,t[9]=(M*d*o-f*S*o-M*n*g+e*S*g+f*n*p-e*d*p)*D,t[10]=(a*S*o-M*r*o+M*n*u-e*S*u-a*n*p+e*r*p)*D,t[11]=(f*r*o-a*d*o-f*n*u+e*d*u+a*n*g-e*r*g)*D,t[12]=U*D,t[13]=(f*S*s-M*d*s+M*n*m-e*S*m-f*n*_+e*d*_)*D,t[14]=(M*r*s-a*S*s-M*n*c+e*S*c+a*n*_-e*r*_)*D,t[15]=(a*d*s-f*r*s+f*n*c-e*d*c-a*n*m+e*r*m)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,c=t.z,u=o*a,f=o*r;return this.set(u*a+n,u*r-s*c,u*c+s*r,0,u*r+s*c,f*r+n,f*c-s*a,0,u*c-s*r,f*c+s*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,c=e._w,u=o+o,f=a+a,d=r+r,m=o*u,g=o*f,M=o*d,S=a*f,_=a*d,p=r*d,T=c*u,P=c*f,y=c*d,U=n.x,I=n.y,D=n.z;return s[0]=(1-(S+p))*U,s[1]=(g+y)*U,s[2]=(M-P)*U,s[3]=0,s[4]=(g-y)*I,s[5]=(1-(m+p))*I,s[6]=(_+T)*I,s[7]=0,s[8]=(M+P)*D,s[9]=(_-T)*D,s[10]=(1-(m+S))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Lr.set(s[0],s[1],s[2]).length();const a=Lr.set(s[4],s[5],s[6]).length(),r=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ho.copy(this);const u=1/o,f=1/a,d=1/r;return Ho.elements[0]*=u,Ho.elements[1]*=u,Ho.elements[2]*=u,Ho.elements[4]*=f,Ho.elements[5]*=f,Ho.elements[6]*=f,Ho.elements[8]*=d,Ho.elements[9]*=d,Ho.elements[10]*=d,e.setFromRotationMatrix(Ho),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=ya){const c=this.elements,u=2*o/(e-t),f=2*o/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s);let g,M;if(r===ya)g=-(a+o)/(a-o),M=-2*a*o/(a-o);else if(r===Hc)g=-a/(a-o),M=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=ya){const c=this.elements,u=1/(e-t),f=1/(n-s),d=1/(a-o),m=(e+t)*u,g=(n+s)*f;let M,S;if(r===ya)M=(a+o)*d,S=-2*d;else if(r===Hc)M=o*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=S,c[14]=-M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Lr=new v,Ho=new Sn,bg=new v(0,0,0),Eg=new v(1,1,1),Oa=new v,sc=new v,xo=new v,ld=new Sn,cd=new Di;class Xs{constructor(t=0,e=0,n=0,s=Xs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],c=s[1],u=s[5],f=s[9],d=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,g));break;case"XZY":this._z=Math.asin(-Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cd.setFromEuler(this),this.setFromQuaternion(cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xs.DEFAULT_ORDER="XYZ";class sf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tg=0;const hd=new v,Ir=new Di,ma=new Sn,oc=new v,yl=new v,Ag=new v,Cg=new Di,ud=new v(1,0,0),fd=new v(0,1,0),dd=new v(0,0,1),pd={type:"added"},Pg={type:"removed"},Dr={type:"childadded",child:null},wh={type:"childremoved",child:null};class ss extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ss.DEFAULT_UP.clone();const t=new v,e=new Xs,n=new Di,s=new v(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Sn},normalMatrix:{value:new On}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=ss.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ss.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(ud,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return hd.copy(t).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ud,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oc.copy(t):oc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(yl,oc,this.up):ma.lookAt(oc,yl,this.up),this.quaternion.setFromRotationMatrix(ma),s&&(ma.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(ma),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pg),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,t,Ag),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const d=c[u];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,u=this.material.length;c<u;c++)r.push(o(t.materials,this.material[c]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(o(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),u=a(t.textures),f=a(t.images),d=a(t.shapes),m=a(t.skeletons),g=a(t.animations),M=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=s,n;function a(r){const c=[];for(const u in r){const f=r[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ss.DEFAULT_UP=new v(0,1,0);ss.DEFAULT_MATRIX_AUTO_UPDATE=!0;ss.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ko=new v,ga=new v,bh=new v,_a=new v,Ur=new v,zr=new v,md=new v,Eh=new v,Th=new v,Ah=new v,Ch=new Si,Ph=new Si,Rh=new Si;class Uo{constructor(t=new v,e=new v,n=new v){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ko.subVectors(t,e),s.cross(ko);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ko.subVectors(s,e),ga.subVectors(n,e),bh.subVectors(t,e);const a=ko.dot(ko),r=ko.dot(ga),c=ko.dot(bh),u=ga.dot(ga),f=ga.dot(bh),d=a*u-r*r;if(d===0)return o.set(0,0,0),null;const m=1/d,g=(u*c-r*f)*m,M=(a*f-r*c)*m;return o.set(1-g-M,M,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(t,e,n,s,o,a,r,c){return this.getBarycoord(t,e,n,s,_a)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,_a.x),c.addScaledVector(a,_a.y),c.addScaledVector(r,_a.z),c)}static getInterpolatedAttribute(t,e,n,s,o,a){return Ch.setScalar(0),Ph.setScalar(0),Rh.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,o.x),a.addScaledVector(Ph,o.y),a.addScaledVector(Rh,o.z),a}static isFrontFacing(t,e,n,s){return ko.subVectors(n,e),ga.subVectors(t,e),ko.cross(ga).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ko.subVectors(this.c,this.b),ga.subVectors(this.a,this.b),ko.cross(ga).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Uo.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Uo.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Uo.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Uo.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Uo.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Ur.subVectors(s,n),zr.subVectors(o,n),Eh.subVectors(t,n);const c=Ur.dot(Eh),u=zr.dot(Eh);if(c<=0&&u<=0)return e.copy(n);Th.subVectors(t,s);const f=Ur.dot(Th),d=zr.dot(Th);if(f>=0&&d<=f)return e.copy(s);const m=c*d-f*u;if(m<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Ur,a);Ah.subVectors(t,o);const g=Ur.dot(Ah),M=zr.dot(Ah);if(M>=0&&g<=M)return e.copy(o);const S=g*u-c*M;if(S<=0&&u>=0&&M<=0)return r=u/(u-M),e.copy(n).addScaledVector(zr,r);const _=f*M-g*d;if(_<=0&&d-f>=0&&g-M>=0)return md.subVectors(o,s),r=(d-f)/(d-f+(g-M)),e.copy(s).addScaledVector(md,r);const p=1/(_+S+m);return a=S*p,r=m*p,e.copy(n).addScaledVector(Ur,a).addScaledVector(zr,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Va={h:0,s:0,l:0},ac={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ls){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,hi.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=hi.workingColorSpace){return this.r=t,this.g=e,this.b=n,hi.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=hi.workingColorSpace){if(t=ef(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Lh(a,o,t+1/3),this.g=Lh(a,o,t),this.b=Lh(a,o,t-1/3)}return hi.toWorkingColorSpace(this,s),this}setStyle(t,e=Ls){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ls){const n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ls){return hi.fromWorkingColorSpace(ks.copy(this),t),Math.round(Hn(ks.r*255,0,255))*65536+Math.round(Hn(ks.g*255,0,255))*256+Math.round(Hn(ks.b*255,0,255))}getHexString(t=Ls){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=hi.workingColorSpace){hi.fromWorkingColorSpace(ks.copy(this),e);const n=ks.r,s=ks.g,o=ks.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let c,u;const f=(r+a)/2;if(r===a)c=0,u=0;else{const d=a-r;switch(u=f<=.5?d/(a+r):d/(2-a-r),a){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=hi.workingColorSpace){return hi.fromWorkingColorSpace(ks.copy(this),e),t.r=ks.r,t.g=ks.g,t.b=ks.b,t}getStyle(t=Ls){hi.fromWorkingColorSpace(ks.copy(this),t);const e=ks.r,n=ks.g,s=ks.b;return t!==Ls?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Va),this.setHSL(Va.h+t,Va.s+e,Va.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Va),t.getHSL(ac);const n=Il(Va.h,ac.h,e),s=Il(Va.s,ac.s,e),o=Il(Va.l,ac.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ks=new xt;xt.NAMES=Dp;let Rg=0;class Za extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Sa(),this.name="",this.type="Material",this.blending=mr,this.side=Fo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Dl,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Fo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==va&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==el&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ed&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ea extends Za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ls=new v,rc=new nn;let Lg=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=na,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rc.fromBufferAttribute(this,e),rc.applyMatrix3(t),this.setXY(e,rc.x,rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix3(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix4(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyNormalMatrix(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.transformDirection(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wo(e,this.array)),e}setX(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wo(e,this.array)),e}setY(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wo(e,this.array)),e}setW(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),n=bi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),n=bi(n,this.array),s=bi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),n=bi(n,this.array),s=bi(s,this.array),o=bi(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bu&&(t.usage=this.usage),t}}class Up extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zp extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ui extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ig=0;const Po=new Sn,Ih=new ss,Nr=new v,vo=new qo,Sl=new qo,bs=new v;class ti extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?zp:Up)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new On().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Po.makeRotationFromQuaternion(t),this.applyMatrix4(Po),this}rotateX(t){return Po.makeRotationX(t),this.applyMatrix4(Po),this}rotateY(t){return Po.makeRotationY(t),this.applyMatrix4(Po),this}rotateZ(t){return Po.makeRotationZ(t),this.applyMatrix4(Po),this}translate(t,e,n){return Po.makeTranslation(t,e,n),this.applyMatrix4(Po),this}scale(t,e,n){return Po.makeScale(t,e,n),this.applyMatrix4(Po),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ui(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(bs.addVectors(this.boundingBox.min,vo.min),this.boundingBox.expandByPoint(bs),bs.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(bs)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(t){const n=this.boundingSphere.center;if(vo.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Sl.setFromBufferAttribute(r),this.morphTargetsRelative?(bs.addVectors(vo.min,Sl.min),vo.expandByPoint(bs),bs.addVectors(vo.max,Sl.max),vo.expandByPoint(bs)):(vo.expandByPoint(Sl.min),vo.expandByPoint(Sl.max))}vo.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)bs.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(bs));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],c=this.morphTargetsRelative;for(let u=0,f=r.count;u<f;u++)bs.fromBufferAttribute(r,u),c&&(Nr.fromBufferAttribute(t,u),bs.add(Nr)),s=Math.max(s,n.distanceToSquared(bs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let L=0;L<n.count;L++)r[L]=new v,c[L]=new v;const u=new v,f=new v,d=new v,m=new nn,g=new nn,M=new nn,S=new v,_=new v;function p(L,A,w){u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),m.fromBufferAttribute(o,L),g.fromBufferAttribute(o,A),M.fromBufferAttribute(o,w),f.sub(u),d.sub(u),g.sub(m),M.sub(m);const N=1/(g.x*M.y-M.x*g.y);isFinite(N)&&(S.copy(f).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(N),_.copy(d).multiplyScalar(g.x).addScaledVector(f,-M.x).multiplyScalar(N),r[L].add(S),r[A].add(S),r[w].add(S),c[L].add(_),c[A].add(_),c[w].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,A=T.length;L<A;++L){const w=T[L],N=w.start,W=w.count;for(let G=N,K=N+W;G<K;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const P=new v,y=new v,U=new v,I=new v;function D(L){U.fromBufferAttribute(s,L),I.copy(U);const A=r[L];P.copy(A),P.sub(U.multiplyScalar(U.dot(A))).normalize(),y.crossVectors(I,A);const N=y.dot(c[L])<0?-1:1;a.setXYZW(L,P.x,P.y,P.z,N)}for(let L=0,A=T.length;L<A;++L){const w=T[L],N=w.start,W=w.count;for(let G=N,K=N+W;G<K;G+=3)D(t.getX(G+0)),D(t.getX(G+1)),D(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);const s=new v,o=new v,a=new v,r=new v,c=new v,u=new v,f=new v,d=new v;if(t)for(let m=0,g=t.count;m<g;m+=3){const M=t.getX(m+0),S=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,S),a.fromBufferAttribute(e,_),f.subVectors(a,o),d.subVectors(s,o),f.cross(d),r.fromBufferAttribute(n,M),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),r.add(f),c.add(f),u.add(f),n.setXYZ(M,r.x,r.y,r.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,o),d.subVectors(s,o),f.cross(d),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bs.fromBufferAttribute(t,e),bs.normalize(),t.setXYZ(e,bs.x,bs.y,bs.z)}toNonIndexed(){function t(r,c){const u=r.array,f=r.itemSize,d=r.normalized,m=new u.constructor(c.length*f);let g=0,M=0;for(let S=0,_=c.length;S<_;S++){r.isInterleavedBufferAttribute?g=c[S]*r.data.stride+r.offset:g=c[S]*f;for(let p=0;p<f;p++)m[M++]=u[g++]}return new qe(m,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ti,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],u=t(c,n);e.setAttribute(r,u)}const o=this.morphAttributes;for(const r in o){const c=[],u=o[r];for(let f=0,d=u.length;f<d;f++){const m=u[f],g=t(m,n);c.push(g)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const u=a[r];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const u=n[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let d=0,m=u.length;d<m;d++){const g=u[d];f.push(g.toJSON(t.data))}f.length>0&&(s[c]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const u in s){const f=s[u];this.setAttribute(u,f.clone(e))}const o=t.morphAttributes;for(const u in o){const f=[],d=o[u];for(let m=0,g=d.length;m<g;m++)f.push(d[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let u=0,f=a.length;u<f;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gd=new Sn,ir=new Yc,lc=new Yo,_d=new v,cc=new v,hc=new v,uc=new v,Dh=new v,fc=new v,xd=new v,dc=new v;class Je extends ss{constructor(t=new ti,e=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){fc.set(0,0,0);for(let c=0,u=o.length;c<u;c++){const f=r[c],d=o[c];f!==0&&(Dh.fromBufferAttribute(d,t),a?fc.addScaledVector(Dh,f):fc.addScaledVector(Dh.sub(e),f))}e.add(fc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(o),ir.copy(t.ray).recast(t.near),!(lc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(lc,_d)===null||ir.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(gd.copy(o).invert(),ir.copy(t.ray).applyMatrix4(gd),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,u=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,m=o.groups,g=o.drawRange;if(r!==null)if(Array.isArray(a))for(let M=0,S=m.length;M<S;M++){const _=m[M],p=a[_.materialIndex],T=Math.max(_.start,g.start),P=Math.min(r.count,Math.min(_.start+_.count,g.start+g.count));for(let y=T,U=P;y<U;y+=3){const I=r.getX(y),D=r.getX(y+1),L=r.getX(y+2);s=pc(this,p,t,n,u,f,d,I,D,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const M=Math.max(0,g.start),S=Math.min(r.count,g.start+g.count);for(let _=M,p=S;_<p;_+=3){const T=r.getX(_),P=r.getX(_+1),y=r.getX(_+2);s=pc(this,a,t,n,u,f,d,T,P,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let M=0,S=m.length;M<S;M++){const _=m[M],p=a[_.materialIndex],T=Math.max(_.start,g.start),P=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let y=T,U=P;y<U;y+=3){const I=y,D=y+1,L=y+2;s=pc(this,p,t,n,u,f,d,I,D,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const M=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let _=M,p=S;_<p;_+=3){const T=_,P=_+1,y=_+2;s=pc(this,a,t,n,u,f,d,T,P,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function Dg(i,t,e,n,s,o,a,r){let c;if(t.side===io?c=n.intersectTriangle(a,o,s,!0,r):c=n.intersectTriangle(s,o,a,t.side===Fo,r),c===null)return null;dc.copy(r),dc.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(dc);return u<e.near||u>e.far?null:{distance:u,point:dc.clone(),object:i}}function pc(i,t,e,n,s,o,a,r,c,u){i.getVertexPosition(r,cc),i.getVertexPosition(c,hc),i.getVertexPosition(u,uc);const f=Dg(i,t,e,n,cc,hc,uc,xd);if(f){const d=new v;Uo.getBarycoord(xd,cc,hc,uc,d),s&&(f.uv=Uo.getInterpolatedAttribute(s,r,c,u,d,new nn)),o&&(f.uv1=Uo.getInterpolatedAttribute(o,r,c,u,d,new nn)),a&&(f.normal=Uo.getInterpolatedAttribute(a,r,c,u,d,new v),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const m={a:r,b:c,c:u,normal:new v,materialIndex:0};Uo.getNormal(cc,hc,uc,m.normal),f.face=m,f.barycoord=d}return f}class Be extends ti{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const c=[],u=[],f=[],d=[];let m=0,g=0;M("z","y","x",-1,-1,n,e,t,a,o,0),M("z","y","x",1,-1,n,e,-t,a,o,1),M("x","z","y",1,1,t,n,e,s,a,2),M("x","z","y",1,-1,t,n,-e,s,a,3),M("x","y","z",1,-1,t,e,n,s,o,4),M("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new ui(u,3)),this.setAttribute("normal",new ui(f,3)),this.setAttribute("uv",new ui(d,2));function M(S,_,p,T,P,y,U,I,D,L,A){const w=y/D,N=U/L,W=y/2,G=U/2,K=I/2,et=D+1,q=L+1;let vt=0,X=0;const ht=new v;for(let Et=0;Et<q;Et++){const Nt=Et*N-G;for(let se=0;se<et;se++){const _e=se*w-W;ht[S]=_e*T,ht[_]=Nt*P,ht[p]=K,u.push(ht.x,ht.y,ht.z),ht[S]=0,ht[_]=0,ht[p]=I>0?1:-1,f.push(ht.x,ht.y,ht.z),d.push(se/D),d.push(1-Et/L),vt+=1}}for(let Et=0;Et<L;Et++)for(let Nt=0;Nt<D;Nt++){const se=m+Nt+et*Et,_e=m+Nt+et*(Et+1),Mt=m+(Nt+1)+et*(Et+1),oe=m+(Nt+1)+et*Et;c.push(se,_e,oe),c.push(_e,Mt,oe),X+=6}r.addGroup(g,X,A),g+=X,m+=vt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rl(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function eo(i){const t={};for(let e=0;e<i.length;e++){const n=rl(i[e]);for(const s in n)t[s]=n[s]}return t}function Ug(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Np(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hi.workingColorSpace}const Fp={clone:rl,merge:eo};var zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zs extends Za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rl(t.uniforms),this.uniformsGroups=Ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bp extends ss{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=ya}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ga=new v,vd=new nn,Md=new nn;class yo extends Bp{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ga.x,Ga.y).multiplyScalar(-t/Ga.z),Ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ga.x,Ga.y).multiplyScalar(-t/Ga.z)}getViewSize(t,e){return this.getViewBounds(t,vd,Md),e.subVectors(Md,vd)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;o+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fr=-90,Br=1;class Fg extends ss{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yo(Fr,Br,t,e);s.layers=this.layers,this.add(s);const o=new yo(Fr,Br,t,e);o.layers=this.layers,this.add(o);const a=new yo(Fr,Br,t,e);a.layers=this.layers,this.add(a);const r=new yo(Fr,Br,t,e);r.layers=this.layers,this.add(r);const c=new yo(Fr,Br,t,e);c.layers=this.layers,this.add(c);const u=new yo(Fr,Br,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,c]=e;for(const u of e)this.remove(u);if(t===ya)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,u,f]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,m,g),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}}class Op extends Us{constructor(t,e,n,s,o,a,r,c,u,f){t=t!==void 0?t:[],e=e!==void 0?e:nl,super(t,e,n,s,o,a,r,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bg extends ba{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Op(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Is}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),o=new zs({name:"CubemapFromEquirect",uniforms:rl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:io,blending:Xa});o.uniforms.tEquirect.value=e;const a=new Je(s,o),r=e.minFilter;return e.minFilter===Wa&&(e.minFilter=Is),new Fg(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class Ts extends ss{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Og={type:"move"};class Uh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(const S of t.hand.values()){const _=e.getJointPose(S,n),p=this._getHandJoint(u,S);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],m=f.position.distanceTo(d.position),g=.02,M=.005;u.inputState.pinching&&m>g+M?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=g-M&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=o!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ts;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class of{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new of(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vp extends ss{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=Sa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const to=new v;class kc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix4(t),this.setXYZ(e,to.x,to.y,to.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyNormalMatrix(t),this.setXYZ(e,to.x,to.y,to.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.transformDirection(t),this.setXYZ(e,to.x,to.y,to.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bi(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=bi(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=bi(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=bi(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=bi(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wo(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wo(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wo(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wo(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=bi(e,this.array),n=bi(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=bi(e,this.array),n=bi(n,this.array),s=bi(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=bi(e,this.array),n=bi(n,this.array),s=bi(s,this.array),o=bi(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gp extends Za{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Or;const wl=new v,Vr=new v,Gr=new v,Hr=new nn,bl=new nn,Hp=new Sn,mc=new v,El=new v,gc=new v,yd=new nn,zh=new nn,Sd=new nn;class Gg extends ss{constructor(t=new Gp){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new ti;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vg(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new kc(n,3,0,!1)),Or.setAttribute("uv",new kc(n,2,3,!1))}this.geometry=Or,this.material=t,this.center=new nn(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),Hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Gr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const a=this.center;_c(mc.set(-.5,-.5,0),Gr,a,Vr,s,o),_c(El.set(.5,-.5,0),Gr,a,Vr,s,o),_c(gc.set(.5,.5,0),Gr,a,Vr,s,o),yd.set(0,0),zh.set(1,0),Sd.set(1,1);let r=t.ray.intersectTriangle(mc,El,gc,!1,wl);if(r===null&&(_c(El.set(-.5,.5,0),Gr,a,Vr,s,o),zh.set(0,1),r=t.ray.intersectTriangle(mc,gc,El,!1,wl),r===null))return;const c=t.ray.origin.distanceTo(wl);c<t.near||c>t.far||e.push({distance:c,point:wl.clone(),uv:Uo.getInterpolation(wl,mc,El,gc,yd,zh,Sd,new nn),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _c(i,t,e,n,s,o){Hr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bl.x=o*Hr.x-s*Hr.y,bl.y=s*Hr.x+o*Hr.y):bl.copy(Hr),i.copy(t),i.x+=bl.x,i.y+=bl.y,i.applyMatrix4(Hp)}class Ou extends Us{constructor(t=null,e=1,n=1,s,o,a,r,c,u=Ds,f=Ds,d,m){super(null,a,r,c,u,f,s,o,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const kr=new Sn,wd=new Sn,xc=[],bd=new qo,Hg=new Sn,Tl=new Je,Al=new Yo;class ii extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),bd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(bd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Al.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Al)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Tl.geometry=this.geometry,Tl.material=this.material,Tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(n),t.ray.intersectsSphere(Al)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,kr),wd.multiplyMatrices(n,kr),Tl.matrixWorld=wd,Tl.raycast(t,xc);for(let a=0,r=xc.length;a<r;a++){const c=xc[a];c.instanceId=o,c.object=this,e.push(c)}xc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ou(new Float32Array(s*this.count),s,this.count,qc,na));const o=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const r=this.geometry.morphTargetsRelative?1:1-a,c=s*t;o[c]=r,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Nh=new v,kg=new v,Wg=new On;class Ha{constructor(t=new v(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Nh.subVectors(n,e).cross(kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wg.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new Yo,vc=new v;class Qr{constructor(t=new Ha,e=new Ha,n=new Ha,s=new Ha,o=new Ha,a=new Ha){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ya){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],c=s[3],u=s[4],f=s[5],d=s[6],m=s[7],g=s[8],M=s[9],S=s[10],_=s[11],p=s[12],T=s[13],P=s[14],y=s[15];if(n[0].setComponents(c-o,m-u,_-g,y-p).normalize(),n[1].setComponents(c+o,m+u,_+g,y+p).normalize(),n[2].setComponents(c+a,m+f,_+M,y+T).normalize(),n[3].setComponents(c-a,m-f,_-M,y-T).normalize(),n[4].setComponents(c-r,m-d,_-S,y-P).normalize(),e===ya)n[5].setComponents(c+r,m+d,_+S,y+P).normalize();else if(e===Hc)n[5].setComponents(r,d,S,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vc.x=s.normal.x>0?t.max.x:t.min.x,vc.y=s.normal.y>0?t.max.y:t.min.y,vc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kp extends Za{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ed=new Sn,Vu=new Yc,Mc=new Yo,yc=new v;class Wp extends ss{constructor(t=new ti,e=new kp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=o,t.ray.intersectsSphere(Mc)===!1)return;Ed.copy(s).invert(),Vu.copy(t.ray).applyMatrix4(Ed);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,u=n.index,d=n.attributes.position;if(u!==null){const m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=m,S=g;M<S;M++){const _=u.getX(M);yc.fromBufferAttribute(d,_),Td(yc,_,c,s,t,e,this)}}else{const m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=m,S=g;M<S;M++)yc.fromBufferAttribute(d,M),Td(yc,M,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Td(i,t,e,n,s,o,a){const r=Vu.distanceSqToPoint(i);if(r<e){const c=new v;Vu.closestPointToPoint(i,c),c.applyMatrix4(n);const u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;o.push({distance:u,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Wc extends Us{constructor(t,e,n,s,o,a,r,c,u){super(t,e,n,s,o,a,r,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class af extends Us{constructor(t,e,n,s,o,a,r,c,u,f=gr){if(f!==gr&&f!==ol)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===gr&&(n=Ya),n===void 0&&f===ol&&(n=sl),super(null,s,o,a,r,c,f,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Ds,this.minFilter=c!==void 0?c:Ds,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xg{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,c=o-1,u;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),u=n[s]-a,u<0)r=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(o-1);const f=n[s],m=n[s+1]-f,g=(a-f)/m;return(s+g)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),c=e||(a.isVector2?new nn:new v);return c.copy(r).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new v,s=[],o=[],a=[],r=new v,c=new Sn;for(let g=0;g<=t;g++){const M=g/t;s[g]=this.getTangentAt(M,new v)}o[0]=new v,a[0]=new v;let u=Number.MAX_VALUE;const f=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),m<=u&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let g=1;g<=t;g++){if(o[g]=o[g-1].clone(),a[g]=a[g-1].clone(),r.crossVectors(s[g-1],s[g]),r.length()>Number.EPSILON){r.normalize();const M=Math.acos(Hn(s[g-1].dot(s[g]),-1,1));o[g].applyMatrix4(c.makeRotationAxis(r,M))}a[g].crossVectors(s[g],o[g])}if(e===!0){let g=Math.acos(Hn(o[0].dot(o[t]),-1,1));g/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(g=-g);for(let M=1;M<=t;M++)o[M].applyMatrix4(c.makeRotationAxis(s[M],g*M)),a[M].crossVectors(s[M],o[M])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function rf(){let i=0,t=0,e=0,n=0;function s(o,a,r,c){i=o,t=r,e=-3*o+3*a-2*r-c,n=2*o-2*a+r+c}return{initCatmullRom:function(o,a,r,c,u){s(a,r,u*(r-o),u*(c-a))},initNonuniformCatmullRom:function(o,a,r,c,u,f,d){let m=(a-o)/u-(r-o)/(u+f)+(r-a)/f,g=(r-a)/f-(c-a)/(f+d)+(c-r)/d;m*=f,g*=f,s(a,r,m,g)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Sc=new v,Fh=new rf,Bh=new rf,Oh=new rf;class qg extends Xg{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new v){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:c===0&&r===o-1&&(r=o-2,c=1);let u,f;this.closed||r>0?u=s[(r-1)%o]:(Sc.subVectors(s[0],s[1]).add(s[0]),u=Sc);const d=s[r%o],m=s[(r+1)%o];if(this.closed||r+2<o?f=s[(r+2)%o]:(Sc.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let M=Math.pow(u.distanceToSquared(d),g),S=Math.pow(d.distanceToSquared(m),g),_=Math.pow(m.distanceToSquared(f),g);S<1e-4&&(S=1),M<1e-4&&(M=S),_<1e-4&&(_=S),Fh.initNonuniformCatmullRom(u.x,d.x,m.x,f.x,M,S,_),Bh.initNonuniformCatmullRom(u.y,d.y,m.y,f.y,M,S,_),Oh.initNonuniformCatmullRom(u.z,d.z,m.z,f.z,M,S,_)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(u.x,d.x,m.x,f.x,this.tension),Bh.initCatmullRom(u.y,d.y,m.y,f.y,this.tension),Oh.initCatmullRom(u.z,d.z,m.z,f.z,this.tension));return n.set(Fh.calc(c),Bh.calc(c),Oh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new v().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class lf extends ti{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],c=[],u=new v,f=new nn;a.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=e;d++,m+=3){const g=n+d/e*s;u.x=t*Math.cos(g),u.y=t*Math.sin(g),a.push(u.x,u.y,u.z),r.push(0,0,1),f.x=(a[m]/t+1)/2,f.y=(a[m+1]/t+1)/2,c.push(f.x,f.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ui(a,3)),this.setAttribute("normal",new ui(r,3)),this.setAttribute("uv",new ui(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ei extends ti{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const u=this;s=Math.floor(s),o=Math.floor(o);const f=[],d=[],m=[],g=[];let M=0;const S=[],_=n/2;let p=0;T(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new ui(d,3)),this.setAttribute("normal",new ui(m,3)),this.setAttribute("uv",new ui(g,2));function T(){const y=new v,U=new v;let I=0;const D=(e-t)/n;for(let L=0;L<=o;L++){const A=[],w=L/o,N=w*(e-t)+t;for(let W=0;W<=s;W++){const G=W/s,K=G*c+r,et=Math.sin(K),q=Math.cos(K);U.x=N*et,U.y=-w*n+_,U.z=N*q,d.push(U.x,U.y,U.z),y.set(et,D,q).normalize(),m.push(y.x,y.y,y.z),g.push(G,1-w),A.push(M++)}S.push(A)}for(let L=0;L<s;L++)for(let A=0;A<o;A++){const w=S[A][L],N=S[A+1][L],W=S[A+1][L+1],G=S[A][L+1];(t>0||A!==0)&&(f.push(w,N,G),I+=3),(e>0||A!==o-1)&&(f.push(N,W,G),I+=3)}u.addGroup(p,I,0),p+=I}function P(y){const U=M,I=new nn,D=new v;let L=0;const A=y===!0?t:e,w=y===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,_*w,0),m.push(0,w,0),g.push(.5,.5),M++;const N=M;for(let W=0;W<=s;W++){const K=W/s*c+r,et=Math.cos(K),q=Math.sin(K);D.x=A*q,D.y=_*w,D.z=A*et,d.push(D.x,D.y,D.z),m.push(0,w,0),I.x=et*.5+.5,I.y=q*.5*w+.5,g.push(I.x,I.y),M++}for(let W=0;W<s;W++){const G=U+W,K=N+W;y===!0?f.push(K,K+1,G):f.push(K+1,K,G),L+=3}u.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lo extends Ei{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Lo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zc extends ti{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),u(n),f(),this.setAttribute("position",new ui(o,3)),this.setAttribute("normal",new ui(o.slice(),3)),this.setAttribute("uv",new ui(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(T){const P=new v,y=new v,U=new v;for(let I=0;I<e.length;I+=3)g(e[I+0],P),g(e[I+1],y),g(e[I+2],U),c(P,y,U,T)}function c(T,P,y,U){const I=U+1,D=[];for(let L=0;L<=I;L++){D[L]=[];const A=T.clone().lerp(y,L/I),w=P.clone().lerp(y,L/I),N=I-L;for(let W=0;W<=N;W++)W===0&&L===I?D[L][W]=A:D[L][W]=A.clone().lerp(w,W/N)}for(let L=0;L<I;L++)for(let A=0;A<2*(I-L)-1;A++){const w=Math.floor(A/2);A%2===0?(m(D[L][w+1]),m(D[L+1][w]),m(D[L][w])):(m(D[L][w+1]),m(D[L+1][w+1]),m(D[L+1][w]))}}function u(T){const P=new v;for(let y=0;y<o.length;y+=3)P.x=o[y+0],P.y=o[y+1],P.z=o[y+2],P.normalize().multiplyScalar(T),o[y+0]=P.x,o[y+1]=P.y,o[y+2]=P.z}function f(){const T=new v;for(let P=0;P<o.length;P+=3){T.x=o[P+0],T.y=o[P+1],T.z=o[P+2];const y=_(T)/2/Math.PI+.5,U=p(T)/Math.PI+.5;a.push(y,1-U)}M(),d()}function d(){for(let T=0;T<a.length;T+=6){const P=a[T+0],y=a[T+2],U=a[T+4],I=Math.max(P,y,U),D=Math.min(P,y,U);I>.9&&D<.1&&(P<.2&&(a[T+0]+=1),y<.2&&(a[T+2]+=1),U<.2&&(a[T+4]+=1))}}function m(T){o.push(T.x,T.y,T.z)}function g(T,P){const y=T*3;P.x=t[y+0],P.y=t[y+1],P.z=t[y+2]}function M(){const T=new v,P=new v,y=new v,U=new v,I=new nn,D=new nn,L=new nn;for(let A=0,w=0;A<o.length;A+=9,w+=6){T.set(o[A+0],o[A+1],o[A+2]),P.set(o[A+3],o[A+4],o[A+5]),y.set(o[A+6],o[A+7],o[A+8]),I.set(a[w+0],a[w+1]),D.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),U.copy(T).add(P).add(y).divideScalar(3);const N=_(U);S(I,w+0,T,N),S(D,w+2,P,N),S(L,w+4,y,N)}}function S(T,P,y,U){U<0&&T.x===1&&(a[P]=T.x-1),y.x===0&&y.z===0&&(a[P]=U/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.vertices,t.indices,t.radius,t.details)}}class No extends Zc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new No(t.radius,t.detail)}}class cf extends Zc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cf(t.radius,t.detail)}}class cl extends ti{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),c=Math.floor(s),u=r+1,f=c+1,d=t/r,m=e/c,g=[],M=[],S=[],_=[];for(let p=0;p<f;p++){const T=p*m-a;for(let P=0;P<u;P++){const y=P*d-o;M.push(y,-T,0),S.push(0,0,1),_.push(P/r),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<r;T++){const P=T+u*p,y=T+u*(p+1),U=T+1+u*(p+1),I=T+1+u*p;g.push(P,y,I),g.push(y,U,I)}this.setIndex(g),this.setAttribute("position",new ui(M,3)),this.setAttribute("normal",new ui(S,3)),this.setAttribute("uv",new ui(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fl extends ti{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let u=0;const f=[],d=new v,m=new v,g=[],M=[],S=[],_=[];for(let p=0;p<=n;p++){const T=[],P=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){const I=U/e;d.x=-t*Math.cos(s+I*o)*Math.sin(a+P*r),d.y=t*Math.cos(a+P*r),d.z=t*Math.sin(s+I*o)*Math.sin(a+P*r),M.push(d.x,d.y,d.z),m.copy(d).normalize(),S.push(m.x,m.y,m.z),_.push(I+y,1-P),T.push(u++)}f.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){const P=f[p][T+1],y=f[p][T],U=f[p+1][T],I=f[p+1][T+1];(p!==0||a>0)&&g.push(P,y,I),(p!==n-1||c<Math.PI)&&g.push(y,U,I)}this.setIndex(g),this.setAttribute("position",new ui(M,3)),this.setAttribute("normal",new ui(S,3)),this.setAttribute("uv",new ui(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hf extends ti{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],c=[],u=[],f=new v,d=new v,m=new v;for(let g=0;g<=n;g++)for(let M=0;M<=s;M++){const S=M/s*o,_=g/n*Math.PI*2;d.x=(t+e*Math.cos(_))*Math.cos(S),d.y=(t+e*Math.cos(_))*Math.sin(S),d.z=e*Math.sin(_),r.push(d.x,d.y,d.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),m.subVectors(d,f).normalize(),c.push(m.x,m.y,m.z),u.push(M/s),u.push(g/n)}for(let g=1;g<=n;g++)for(let M=1;M<=s;M++){const S=(s+1)*g+M-1,_=(s+1)*(g-1)+M-1,p=(s+1)*(g-1)+M,T=(s+1)*g+M;a.push(S,_,T),a.push(_,p,T)}this.setIndex(a),this.setAttribute("position",new ui(r,3)),this.setAttribute("normal",new ui(c,3)),this.setAttribute("uv",new ui(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Gn extends Za{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cp,this.normalScale=new nn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xp extends Za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yg extends Za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ad={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Zg{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,c;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){r++,o===!1&&s.onStart!==void 0&&s.onStart(f,a,r),o=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){const d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,m=u.length;d<m;d+=2){const g=u[d],M=u[d+1];if(g.global&&(g.lastIndex=0),g.test(f))return M}return null}}}const Kg=new Zg;class uf{constructor(t){this.manager=t!==void 0?t:Kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}uf.DEFAULT_MATERIAL_NAME="__DEFAULT";class jg extends uf{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=Ad.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Nl("img");function c(){f(),Ad.add(t,this),e&&e(this),o.manager.itemEnd(t)}function u(d){f(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function f(){r.removeEventListener("load",c,!1),r.removeEventListener("error",u,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class $g extends uf{constructor(t){super(t)}load(t,e,n,s){const o=new Us,a=new jg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class ff extends ss{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jg extends ff{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ss.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vh=new Sn,Cd=new v,Pd=new v;class qp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nn(512,512),this.map=null,this.mapPass=null,this.matrix=new Sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new nn(1,1),this._viewportCount=1,this._viewports=[new Si(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rd=new Sn,Cl=new v,Gh=new v;class Qg extends qp{constructor(){super(new yo(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nn(4,2),this._viewportCount=6,this._viewports=[new Si(2,1,1,1),new Si(0,1,1,1),new Si(3,1,1,1),new Si(1,1,1,1),new Si(3,0,1,1),new Si(1,0,1,1)],this._cubeDirections=[new v(1,0,0),new v(-1,0,0),new v(0,0,1),new v(0,0,-1),new v(0,1,0),new v(0,-1,0)],this._cubeUps=[new v(0,1,0),new v(0,1,0),new v(0,1,0),new v(0,1,0),new v(0,0,1),new v(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Cl.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cl),Gh.copy(n.position),Gh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gh),n.updateMatrixWorld(),s.makeTranslation(-Cl.x,-Cl.y,-Cl.z),Rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd)}}class t_ extends ff{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kc extends Bp{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,a=o+u*this.view.width,r-=f*this.view.offsetY,c=r-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class e_ extends qp{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ld extends ff{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ss.DEFAULT_UP),this.updateMatrix(),this.target=new ss,this.shadow=new e_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class n_ extends ti{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class i_ extends yo{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Id=new Sn;class s_{constructor(t,e,n=0,s=1/0){this.ray=new Yc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(Dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Gu(t[s],this,n,e);return n.sort(Dd),n}}function Dd(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let a=0,r=o.length;a<r;a++)Gu(o[a],t,e,!0)}}class Hu{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Hn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class o_ extends _r{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Ud(i,t,e,n){const s=a_(n);switch(e){case yp:return i*t;case wp:return i*t;case bp:return i*t*2;case qc:return i*t/s.components*s.byteLength;case Ju:return i*t/s.components*s.byteLength;case Ep:return i*t*2/s.components*s.byteLength;case Qu:return i*t*2/s.components*s.byteLength;case Sp:return i*t*3/s.components*s.byteLength;case So:return i*t*4/s.components*s.byteLength;case tf:return i*t*4/s.components*s.byteLength;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zc:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case du:case mu:return Math.max(i,16)*Math.max(t,8)/4;case fu:case pu:return Math.max(i,8)*Math.max(t,8)/2;case gu:case _u:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Su:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Au:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ru:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Iu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Du:case Uu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tp:case zu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nu:case Fu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a_(i){switch(i){case Xo:case xp:return{byteLength:1,components:1};case Ul:case vp:case ll:return{byteLength:2,components:1};case ju:case $u:return{byteLength:2,components:4};case Ya:case Ku:case na:return{byteLength:4,components:1};case Mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yp(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function r_(i){const t=new WeakMap;function e(r,c){const u=r.array,f=r.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),r.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(u instanceof Uint16Array)r.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,c,u){const f=c.array,d=c.updateRanges;if(i.bindBuffer(u,r),d.length===0)i.bufferSubData(u,0,f);else{d.sort((g,M)=>g.start-M.start);let m=0;for(let g=1;g<d.length;g++){const M=d[m],S=d[g];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++m,d[m]=S)}d.length=m+1;for(let g=0,M=d.length;g<M;g++){const S=d[g];i.bufferSubData(u,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(i.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=t.get(r);(!f||f.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const u=t.get(r);if(u===void 0)t.set(r,e(r,c));else if(u.version<r.version){if(u.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,r,c),u.version=r.version}}return{get:s,remove:o,update:a}}var l_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,h_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p_=`#ifdef USE_AOMAP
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
#endif`,m_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,S_=`#ifdef USE_BUMPMAP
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
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L_=`#define PI 3.141592653589793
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
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B_="gl_FragColor = linearToOutputTexel( gl_FragColor );",O_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K_=`#ifdef USE_GRADIENTMAP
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
}`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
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
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ox=`PhysicalMaterial material;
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
#endif`,ax=`struct PhysicalMaterial {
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
}`,rx=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_x=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`#ifdef USE_MORPHTARGETS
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
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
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
}`,Ev=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Bn={alphahash_fragment:l_,alphahash_pars_fragment:c_,alphamap_fragment:h_,alphamap_pars_fragment:u_,alphatest_fragment:f_,alphatest_pars_fragment:d_,aomap_fragment:p_,aomap_pars_fragment:m_,batching_pars_vertex:g_,batching_vertex:__,begin_vertex:x_,beginnormal_vertex:v_,bsdfs:M_,iridescence_fragment:y_,bumpmap_pars_fragment:S_,clipping_planes_fragment:w_,clipping_planes_pars_fragment:b_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:T_,color_fragment:A_,color_pars_fragment:C_,color_pars_vertex:P_,color_vertex:R_,common:L_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:D_,displacementmap_pars_vertex:U_,displacementmap_vertex:z_,emissivemap_fragment:N_,emissivemap_pars_fragment:F_,colorspace_fragment:B_,colorspace_pars_fragment:O_,envmap_fragment:V_,envmap_common_pars_fragment:G_,envmap_pars_fragment:H_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:tx,envmap_vertex:W_,fog_vertex:X_,fog_pars_vertex:q_,fog_fragment:Y_,fog_pars_fragment:Z_,gradientmap_pars_fragment:K_,lightmap_pars_fragment:j_,lights_lambert_fragment:$_,lights_lambert_pars_fragment:J_,lights_pars_begin:Q_,lights_toon_fragment:ex,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:ox,lights_physical_pars_fragment:ax,lights_fragment_begin:rx,lights_fragment_maps:lx,lights_fragment_end:cx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:_x,metalnessmap_fragment:xx,metalnessmap_pars_fragment:vx,morphinstance_vertex:Mx,morphcolor_vertex:yx,morphnormal_vertex:Sx,morphtarget_pars_vertex:wx,morphtarget_vertex:bx,normal_fragment_begin:Ex,normal_fragment_maps:Tx,normal_pars_fragment:Ax,normal_pars_vertex:Cx,normal_vertex:Px,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Ux,opaque_fragment:zx,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:Bx,dithering_fragment:Ox,dithering_pars_fragment:Vx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:Kx,skinnormal_vertex:jx,specularmap_fragment:$x,specularmap_pars_fragment:Jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:ov,worldpos_vertex:av,background_vert:rv,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:_v,equirect_frag:xv,linedashed_vert:vv,linedashed_frag:Mv,meshbasic_vert:yv,meshbasic_frag:Sv,meshlambert_vert:wv,meshlambert_frag:bv,meshmatcap_vert:Ev,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Cv,meshphong_vert:Pv,meshphong_frag:Rv,meshphysical_vert:Lv,meshphysical_frag:Iv,meshtoon_vert:Dv,meshtoon_frag:Uv,points_vert:zv,points_frag:Nv,shadow_vert:Fv,shadow_frag:Bv,sprite_vert:Ov,sprite_frag:Vv},He={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new On},alphaMap:{value:null},alphaMapTransform:{value:new On},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new On}},envmap:{envMap:{value:null},envMapRotation:{value:new On},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new On}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new On}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new On},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new On},normalScale:{value:new nn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new On},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new On}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new On}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new On}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new On},alphaTest:{value:0},uvTransform:{value:new On}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new nn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new On},alphaMap:{value:null},alphaMapTransform:{value:new On},alphaTest:{value:0}}},ta={basic:{uniforms:eo([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Bn.meshbasic_vert,fragmentShader:Bn.meshbasic_frag},lambert:{uniforms:eo([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new xt(0)}}]),vertexShader:Bn.meshlambert_vert,fragmentShader:Bn.meshlambert_frag},phong:{uniforms:eo([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Bn.meshphong_vert,fragmentShader:Bn.meshphong_frag},standard:{uniforms:eo([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bn.meshphysical_vert,fragmentShader:Bn.meshphysical_frag},toon:{uniforms:eo([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new xt(0)}}]),vertexShader:Bn.meshtoon_vert,fragmentShader:Bn.meshtoon_frag},matcap:{uniforms:eo([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Bn.meshmatcap_vert,fragmentShader:Bn.meshmatcap_frag},points:{uniforms:eo([He.points,He.fog]),vertexShader:Bn.points_vert,fragmentShader:Bn.points_frag},dashed:{uniforms:eo([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bn.linedashed_vert,fragmentShader:Bn.linedashed_frag},depth:{uniforms:eo([He.common,He.displacementmap]),vertexShader:Bn.depth_vert,fragmentShader:Bn.depth_frag},normal:{uniforms:eo([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Bn.meshnormal_vert,fragmentShader:Bn.meshnormal_frag},sprite:{uniforms:eo([He.sprite,He.fog]),vertexShader:Bn.sprite_vert,fragmentShader:Bn.sprite_frag},background:{uniforms:{uvTransform:{value:new On},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bn.background_vert,fragmentShader:Bn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new On}},vertexShader:Bn.backgroundCube_vert,fragmentShader:Bn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bn.cube_vert,fragmentShader:Bn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bn.equirect_vert,fragmentShader:Bn.equirect_frag},distanceRGBA:{uniforms:eo([He.common,He.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bn.distanceRGBA_vert,fragmentShader:Bn.distanceRGBA_frag},shadow:{uniforms:eo([He.lights,He.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Bn.shadow_vert,fragmentShader:Bn.shadow_frag}};ta.physical={uniforms:eo([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new On},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new On},clearcoatNormalScale:{value:new nn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new On},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new On},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new On},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new On},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new On},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new On},transmissionSamplerSize:{value:new nn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new On},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new On},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new On},anisotropyVector:{value:new nn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new On}}]),vertexShader:Bn.meshphysical_vert,fragmentShader:Bn.meshphysical_frag};const wc={r:0,b:0,g:0},or=new Xs,Gv=new Sn;function Hv(i,t,e,n,s,o,a){const r=new xt(0);let c=o===!0?0:1,u,f,d=null,m=0,g=null;function M(P){let y=P.isScene===!0?P.background:null;return y&&y.isTexture&&(y=(P.backgroundBlurriness>0?e:t).get(y)),y}function S(P){let y=!1;const U=M(P);U===null?p(r,c):U&&U.isColor&&(p(U,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,y){const U=M(y);U&&(U.isCubeTexture||U.mapping===Xc)?(f===void 0&&(f=new Je(new Be(1,1,1),new zs({name:"BackgroundCubeMaterial",uniforms:rl(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),or.copy(y.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),f.material.uniforms.envMap.value=U,f.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(or)),f.material.toneMapped=hi.getTransfer(U.colorSpace)!==Ai,(d!==U||m!==U.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,d=U,m=U.version,g=i.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null)):U&&U.isTexture&&(u===void 0&&(u=new Je(new cl(2,2),new zs({name:"BackgroundMaterial",uniforms:rl(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:Fo,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=U,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=hi.getTransfer(U.colorSpace)!==Ai,U.matrixAutoUpdate===!0&&U.updateMatrix(),u.material.uniforms.uvTransform.value.copy(U.matrix),(d!==U||m!==U.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,d=U,m=U.version,g=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null))}function p(P,y){P.getRGB(wc,Np(i)),n.buffers.color.setClear(wc.r,wc.g,wc.b,y,a)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return r},setClearColor:function(P,y=1){r.set(P),c=y,p(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,p(r,c)},render:S,addToRenderList:_,dispose:T}}function kv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let o=s,a=!1;function r(w,N,W,G,K){let et=!1;const q=d(G,W,N);o!==q&&(o=q,u(o.object)),et=g(w,G,W,K),et&&M(w,G,W,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,y(w,N,W,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function d(w,N,W){const G=W.wireframe===!0;let K=n[w.id];K===void 0&&(K={},n[w.id]=K);let et=K[N.id];et===void 0&&(et={},K[N.id]=et);let q=et[G];return q===void 0&&(q=m(c()),et[G]=q),q}function m(w){const N=[],W=[],G=[];for(let K=0;K<e;K++)N[K]=0,W[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:G,object:w,attributes:{},index:null}}function g(w,N,W,G){const K=o.attributes,et=N.attributes;let q=0;const vt=W.getAttributes();for(const X in vt)if(vt[X].location>=0){const Et=K[X];let Nt=et[X];if(Nt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),Et===void 0||Et.attribute!==Nt||Nt&&Et.data!==Nt.data)return!0;q++}return o.attributesNum!==q||o.index!==G}function M(w,N,W,G){const K={},et=N.attributes;let q=0;const vt=W.getAttributes();for(const X in vt)if(vt[X].location>=0){let Et=et[X];Et===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor));const Nt={};Nt.attribute=Et,Et&&Et.data&&(Nt.data=Et.data),K[X]=Nt,q++}o.attributes=K,o.attributesNum=q,o.index=G}function S(){const w=o.newAttributes;for(let N=0,W=w.length;N<W;N++)w[N]=0}function _(w){p(w,0)}function p(w,N){const W=o.newAttributes,G=o.enabledAttributes,K=o.attributeDivisors;W[w]=1,G[w]===0&&(i.enableVertexAttribArray(w),G[w]=1),K[w]!==N&&(i.vertexAttribDivisor(w,N),K[w]=N)}function T(){const w=o.newAttributes,N=o.enabledAttributes;for(let W=0,G=N.length;W<G;W++)N[W]!==w[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function P(w,N,W,G,K,et,q){q===!0?i.vertexAttribIPointer(w,N,W,K,et):i.vertexAttribPointer(w,N,W,G,K,et)}function y(w,N,W,G){S();const K=G.attributes,et=W.getAttributes(),q=N.defaultAttributeValues;for(const vt in et){const X=et[vt];if(X.location>=0){let ht=K[vt];if(ht===void 0&&(vt==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),vt==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),ht!==void 0){const Et=ht.normalized,Nt=ht.itemSize,se=t.get(ht);if(se===void 0)continue;const _e=se.buffer,Mt=se.type,oe=se.bytesPerElement,de=Mt===i.INT||Mt===i.UNSIGNED_INT||ht.gpuType===Ku;if(ht.isInterleavedBufferAttribute){const me=ht.data,Kt=me.stride,xe=ht.offset;if(me.isInstancedInterleavedBuffer){for(let pe=0;pe<X.locationSize;pe++)p(X.location+pe,me.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let pe=0;pe<X.locationSize;pe++)_(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let pe=0;pe<X.locationSize;pe++)P(X.location+pe,Nt/X.locationSize,Mt,Et,Kt*oe,(xe+Nt/X.locationSize*pe)*oe,de)}else{if(ht.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)p(X.location+me,ht.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let me=0;me<X.locationSize;me++)_(X.location+me);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let me=0;me<X.locationSize;me++)P(X.location+me,Nt/X.locationSize,Mt,Et,Nt*oe,Nt/X.locationSize*me*oe,de)}}else if(q!==void 0){const Et=q[vt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(X.location,Et);break;case 3:i.vertexAttrib3fv(X.location,Et);break;case 4:i.vertexAttrib4fv(X.location,Et);break;default:i.vertexAttrib1fv(X.location,Et)}}}}T()}function U(){L();for(const w in n){const N=n[w];for(const W in N){const G=N[W];for(const K in G)f(G[K].object),delete G[K];delete N[W]}delete n[w]}}function I(w){if(n[w.id]===void 0)return;const N=n[w.id];for(const W in N){const G=N[W];for(const K in G)f(G[K].object),delete G[K];delete N[W]}delete n[w.id]}function D(w){for(const N in n){const W=n[N];if(W[w.id]===void 0)continue;const G=W[w.id];for(const K in G)f(G[K].object),delete G[K];delete W[w.id]}}function L(){A(),a=!0,o!==s&&(o=s,u(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:L,resetDefaultState:A,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:S,enableAttribute:_,disableUnusedAttributes:T}}function Wv(i,t,e){let n;function s(u){n=u}function o(u,f){i.drawArrays(n,u,f),e.update(f,n,1)}function a(u,f,d){d!==0&&(i.drawArraysInstanced(n,u,f,d),e.update(f,n,d))}function r(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,d);let g=0;for(let M=0;M<d;M++)g+=f[M];e.update(g,n,1)}function c(u,f,d,m){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<u.length;M++)a(u[M],f[M],m[M]);else{g.multiDrawArraysInstancedWEBGL(n,u,0,f,0,m,0,d);let M=0;for(let S=0;S<d;S++)M+=f[S]*m[S];e.update(M,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function Xv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==So&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(D){const L=D===ll&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Xo&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==na&&!L)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=M>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:g,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:y,vertexTextures:U,maxSamples:I}}function qv(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new Ha,r=new On,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const g=d.length!==0||m||n!==0||s;return s=m,n=d.length,g},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,m){e=f(d,m,0)},this.setState=function(d,m,g){const M=d.clippingPlanes,S=d.clipIntersection,_=d.clipShadows,p=i.get(d);if(!s||M===null||M.length===0||o&&!_)o?f(null):u();else{const T=o?0:n,P=T*4;let y=p.clippingState||null;c.value=y,y=f(M,m,P,g);for(let U=0;U!==P;++U)y[U]=e[U];p.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,m,g,M){const S=d!==null?d.length:0;let _=null;if(S!==0){if(_=c.value,M!==!0||_===null){const p=g+S*4,T=m.matrixWorldInverse;r.getNormalMatrix(T),(_===null||_.length<p)&&(_=new Float32Array(p));for(let P=0,y=g;P!==S;++P,y+=4)a.copy(d[P]).applyMatrix4(T,r),a.normal.toArray(_,y),_[y+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}function Yv(i){let t=new WeakMap;function e(a,r){return r===cu?a.mapping=nl:r===hu&&(a.mapping=il),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===cu||r===hu)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new Bg(c.height);return u.fromEquirectangularTexture(i,a),t.set(a,u),a.addEventListener("dispose",s),e(u.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const jr=4,zd=[.125,.215,.35,.446,.526,.582],dr=20,Hh=new Kc,Nd=new xt;let kh=null,Wh=0,Xh=0,qh=!1;const ur=(1+Math.sqrt(5))/2,Wr=1/ur,Fd=[new v(-ur,Wr,0),new v(ur,Wr,0),new v(-Wr,0,ur),new v(Wr,0,ur),new v(0,ur,-Wr),new v(0,ur,Wr),new v(-1,1,-1),new v(1,1,-1),new v(-1,1,1),new v(1,1,1)],Zv=new v;class Bd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=Zv}=o;kh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,r),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kh,Wh,Xh),this._renderer.xr.enabled=qh,t.scissorTest=!1,bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nl||t.mapping===il?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Is,minFilter:Is,generateMipmaps:!1,type:ll,format:So,colorSpace:al,depthBuffer:!1},s=Od(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(o)),this._blurMaterial=jv(o,t,e)}return s}_compileMaterial(t){const e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,Hh)}_sceneToCubeUV(t,e,n,s,o){const c=new yo(90,1,e,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,g=d.toneMapping;d.getClearColor(Nd),d.toneMapping=qa,d.autoClear=!1;const M=new ea({name:"PMREM.Background",side:io,depthWrite:!1,depthTest:!1}),S=new Je(new Be,M);let _=!1;const p=t.background;p?p.isColor&&(M.color.copy(p),t.background=null,_=!0):(M.color.copy(Nd),_=!0);for(let T=0;T<6;T++){const P=T%3;P===0?(c.up.set(0,u[T],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+f[T],o.y,o.z)):P===1?(c.up.set(0,0,u[T]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+f[T],o.z)):(c.up.set(0,u[T],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+f[T]));const y=this._cubeSize;bc(s,P*y,T>2?y:0,y,y),d.setRenderTarget(s),_&&d.render(S,c),d.render(t,c)}S.geometry.dispose(),S.material.dispose(),d.toneMapping=g,d.autoClear=m,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===nl||t.mapping===il;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const c=this._cubeSize;bc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Hh)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Fd[(s-o-1)%Fd.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new Je(this._lodPlanes[s],u),m=u.uniforms,g=this._sizeLods[n]-1,M=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*dr-1),S=o/M,_=isFinite(o)?1+Math.floor(f*S):dr;_>dr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${dr}`);const p=[];let T=0;for(let D=0;D<dr;++D){const L=D/S,A=Math.exp(-L*L/2);p.push(A),D===0?T+=A:D<_&&(T+=2*A)}for(let D=0;D<p.length;D++)p[D]=p[D]/T;m.envMap.value=t.texture,m.samples.value=_,m.weights.value=p,m.latitudinal.value=a==="latitudinal",r&&(m.poleAxis.value=r);const{_lodMax:P}=this;m.dTheta.value=M,m.mipInt.value=P-n;const y=this._sizeLods[s],U=3*y*(s>P-jr?s-P+jr:0),I=4*(this._cubeSize-y);bc(e,U,I,3*y,2*y),c.setRenderTarget(e),c.render(d,Hh)}}function Kv(i){const t=[],e=[],n=[];let s=i;const o=i-jr+1+zd.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let c=1/r;a>i-jr?c=zd[a-i+jr-1]:a===0&&(c=0),n.push(c);const u=1/(r-2),f=-u,d=1+u,m=[f,f,d,f,d,d,f,f,d,d,f,d],g=6,M=6,S=3,_=2,p=1,T=new Float32Array(S*M*g),P=new Float32Array(_*M*g),y=new Float32Array(p*M*g);for(let I=0;I<g;I++){const D=I%3*2/3-1,L=I>2?0:-1,A=[D,L,0,D+2/3,L,0,D+2/3,L+1,0,D,L,0,D+2/3,L+1,0,D,L+1,0];T.set(A,S*M*I),P.set(m,_*M*I);const w=[I,I,I,I,I,I];y.set(w,p*M*I)}const U=new ti;U.setAttribute("position",new qe(T,S)),U.setAttribute("uv",new qe(P,_)),U.setAttribute("faceIndex",new qe(y,p)),t.push(U),s>jr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Od(i,t,e){const n=new ba(i,t,e);return n.texture.mapping=Xc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jv(i,t,e){const n=new Float32Array(dr),s=new v(0,1,0);return new zs({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:df(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Vd(){return new zs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Gd(){return new zs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function df(){return`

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
	`}function $v(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,u=c===cu||c===hu,f=c===nl||c===il;if(u||f){let d=t.get(r);const m=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==m)return e===null&&(e=new Bd(i)),d=u?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const g=r.image;return u&&g&&g.height>0||f&&g&&s(g)?(e===null&&(e=new Bd(i)),d=u?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function s(r){let c=0;const u=6;for(let f=0;f<u;f++)r[f]!==void 0&&c++;return c===u}function o(r){const c=r.target;c.removeEventListener("dispose",o);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,t,e,n){const s={},o=new WeakMap;function a(d){const m=d.target;m.index!==null&&t.remove(m.index);for(const M in m.attributes)t.remove(m.attributes[M]);m.removeEventListener("dispose",a),delete s[m.id];const g=o.get(m);g&&(t.remove(g),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function r(d,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function c(d){const m=d.attributes;for(const g in m)t.update(m[g],i.ARRAY_BUFFER)}function u(d){const m=[],g=d.index,M=d.attributes.position;let S=0;if(g!==null){const T=g.array;S=g.version;for(let P=0,y=T.length;P<y;P+=3){const U=T[P+0],I=T[P+1],D=T[P+2];m.push(U,I,I,D,D,U)}}else if(M!==void 0){const T=M.array;S=M.version;for(let P=0,y=T.length/3-1;P<y;P+=3){const U=P+0,I=P+1,D=P+2;m.push(U,I,I,D,D,U)}}else return;const _=new(Lp(m)?zp:Up)(m,1);_.version=S;const p=o.get(d);p&&t.remove(p),o.set(d,_)}function f(d){const m=o.get(d);if(m){const g=d.index;g!==null&&m.version<g.version&&u(d)}else u(d);return o.get(d)}return{get:r,update:c,getWireframeAttribute:f}}function tM(i,t,e){let n;function s(m){n=m}let o,a;function r(m){o=m.type,a=m.bytesPerElement}function c(m,g){i.drawElements(n,g,o,m*a),e.update(g,n,1)}function u(m,g,M){M!==0&&(i.drawElementsInstanced(n,g,o,m*a,M),e.update(g,n,M))}function f(m,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,m,0,M);let _=0;for(let p=0;p<M;p++)_+=g[p];e.update(_,n,1)}function d(m,g,M,S){if(M===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<m.length;p++)u(m[p]/a,g[p],S[p]);else{_.multiDrawElementsInstancedWEBGL(n,g,0,o,m,0,S,0,M);let p=0;for(let T=0;T<M;T++)p+=g[T]*S[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function eM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nM(i,t,e){const n=new WeakMap,s=new Si;function o(a,r,c){const u=a.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=f!==void 0?f.length:0;let m=n.get(r);if(m===void 0||m.count!==d){let w=function(){L.dispose(),n.delete(r),r.removeEventListener("dispose",w)};var g=w;m!==void 0&&m.texture.dispose();const M=r.morphAttributes.position!==void 0,S=r.morphAttributes.normal!==void 0,_=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],T=r.morphAttributes.normal||[],P=r.morphAttributes.color||[];let y=0;M===!0&&(y=1),S===!0&&(y=2),_===!0&&(y=3);let U=r.attributes.position.count*y,I=1;U>t.maxTextureSize&&(I=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const D=new Float32Array(U*I*4*d),L=new Ip(D,U,I,d);L.type=na,L.needsUpdate=!0;const A=y*4;for(let N=0;N<d;N++){const W=p[N],G=T[N],K=P[N],et=U*I*4*N;for(let q=0;q<W.count;q++){const vt=q*A;M===!0&&(s.fromBufferAttribute(W,q),D[et+vt+0]=s.x,D[et+vt+1]=s.y,D[et+vt+2]=s.z,D[et+vt+3]=0),S===!0&&(s.fromBufferAttribute(G,q),D[et+vt+4]=s.x,D[et+vt+5]=s.y,D[et+vt+6]=s.z,D[et+vt+7]=0),_===!0&&(s.fromBufferAttribute(K,q),D[et+vt+8]=s.x,D[et+vt+9]=s.y,D[et+vt+10]=s.z,D[et+vt+11]=K.itemSize===4?s.w:1)}}m={count:d,texture:L,size:new nn(U,I)},n.set(r,m),r.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let M=0;for(let _=0;_<u.length;_++)M+=u[_];const S=r.morphTargetsRelative?1:1-M;c.getUniforms().setValue(i,"morphTargetBaseInfluence",S),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:o}}function iM(i,t,e,n){let s=new WeakMap;function o(c){const u=n.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return d}function a(){s=new WeakMap}function r(c){const u=c.target;u.removeEventListener("dispose",r),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const Zp=new Us,Hd=new af(1,1),Kp=new Ip,jp=new Sg,$p=new Op,kd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function hl(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=kd[s];if(o===void 0&&(o=new Float32Array(s),kd[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function _s(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xs(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=Wd[t];e===void 0&&(e=new Int32Array(t),Wd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_s(e,t))return;i.uniform2fv(this.addr,t),xs(e,t)}}function aM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_s(e,t))return;i.uniform3fv(this.addr,t),xs(e,t)}}function rM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_s(e,t))return;i.uniform4fv(this.addr,t),xs(e,t)}}function lM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_s(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xs(e,t)}else{if(_s(e,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),xs(e,n)}}function cM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_s(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xs(e,t)}else{if(_s(e,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),xs(e,n)}}function hM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_s(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xs(e,t)}else{if(_s(e,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),xs(e,n)}}function uM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_s(e,t))return;i.uniform2iv(this.addr,t),xs(e,t)}}function dM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_s(e,t))return;i.uniform3iv(this.addr,t),xs(e,t)}}function pM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_s(e,t))return;i.uniform4iv(this.addr,t),xs(e,t)}}function mM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_s(e,t))return;i.uniform2uiv(this.addr,t),xs(e,t)}}function _M(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_s(e,t))return;i.uniform3uiv(this.addr,t),xs(e,t)}}function xM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_s(e,t))return;i.uniform4uiv(this.addr,t),xs(e,t)}}function vM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Hd.compareFunction=Rp,o=Hd):o=Zp,e.setTexture2D(t||o,s)}function MM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jp,s)}function yM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$p,s)}function SM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kp,s)}function wM(i){switch(i){case 5126:return sM;case 35664:return oM;case 35665:return aM;case 35666:return rM;case 35674:return lM;case 35675:return cM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return fM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return _M;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return SM}}function bM(i,t){i.uniform1fv(this.addr,t)}function EM(i,t){const e=hl(t,this.size,2);i.uniform2fv(this.addr,e)}function TM(i,t){const e=hl(t,this.size,3);i.uniform3fv(this.addr,e)}function AM(i,t){const e=hl(t,this.size,4);i.uniform4fv(this.addr,e)}function CM(i,t){const e=hl(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function PM(i,t){const e=hl(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function RM(i,t){const e=hl(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function LM(i,t){i.uniform1iv(this.addr,t)}function IM(i,t){i.uniform2iv(this.addr,t)}function DM(i,t){i.uniform3iv(this.addr,t)}function UM(i,t){i.uniform4iv(this.addr,t)}function zM(i,t){i.uniform1uiv(this.addr,t)}function NM(i,t){i.uniform2uiv(this.addr,t)}function FM(i,t){i.uniform3uiv(this.addr,t)}function BM(i,t){i.uniform4uiv(this.addr,t)}function OM(i,t,e){const n=this.cache,s=t.length,o=jc(e,s);_s(n,o)||(i.uniform1iv(this.addr,o),xs(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Zp,o[a])}function VM(i,t,e){const n=this.cache,s=t.length,o=jc(e,s);_s(n,o)||(i.uniform1iv(this.addr,o),xs(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jp,o[a])}function GM(i,t,e){const n=this.cache,s=t.length,o=jc(e,s);_s(n,o)||(i.uniform1iv(this.addr,o),xs(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$p,o[a])}function HM(i,t,e){const n=this.cache,s=t.length,o=jc(e,s);_s(n,o)||(i.uniform1iv(this.addr,o),xs(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kp,o[a])}function kM(i){switch(i){case 5126:return bM;case 35664:return EM;case 35665:return TM;case 35666:return AM;case 35674:return CM;case 35675:return PM;case 35676:return RM;case 5124:case 35670:return LM;case 35667:case 35671:return IM;case 35668:case 35672:return DM;case 35669:case 35673:return UM;case 5125:return zM;case 36294:return NM;case 36295:return FM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return HM}}class WM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wM(e.type)}}class XM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kM(e.type)}}class qM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const Yh=/(\w+)(\])?(\[|\.)?/g;function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function YM(i,t,e){const n=i.name,s=n.length;for(Yh.lastIndex=0;;){const o=Yh.exec(n),a=Yh.lastIndex;let r=o[1];const c=o[2]==="]",u=o[3];if(c&&(r=r|0),u===void 0||u==="["&&a+2===s){Zd(e,u===void 0?new WM(r,i,t):new XM(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new qM(r),Zd(e,d)),e=d}}}class Bc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);YM(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Kd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ZM=37297;let KM=0;function jM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const jd=new On;function $M(i){hi._getMatrix(jd,hi.workingColorSpace,i);const t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(hi.getTransfer(i)){case Gc:return[t,"LinearTransferOETF"];case Ai:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $d(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+jM(i.getShaderSource(t),a)}else return s}function JM(i,t){const e=$M(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function QM(i,t){let e;switch(t){case Nm:e="Linear";break;case Fm:e="Reinhard";break;case Bm:e="Cineon";break;case gp:e="ACESFilmic";break;case Vm:e="AgX";break;case Gm:e="Neutral";break;case Om:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ec=new v;function ty(){hi.getLuminanceCoefficients(Ec);const i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function ny(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iy(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function Rl(i){return i!==""}function Jd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(sy,ay)}const oy=new Map;function ay(i,t){let e=Bn[t];if(e===void 0){const n=oy.get(t);if(n!==void 0)e=Bn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ku(e)}const ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(ry,ly)}function ly(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ep(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function cy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xa&&(t="SHADOWMAP_TYPE_VSM"),t}function hy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nl:case il:t="ENVMAP_TYPE_CUBE";break;case Xc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case il:t="ENVMAP_MODE_REFRACTION";break}return t}function fy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mp:t="ENVMAP_BLENDING_MULTIPLY";break;case Um:t="ENVMAP_BLENDING_MIX";break;case zm:t="ENVMAP_BLENDING_ADD";break}return t}function dy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function py(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=cy(e),u=hy(e),f=uy(e),d=fy(e),m=dy(e),g=ey(e),M=ny(o),S=s.createProgram();let _,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Rl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Rl).join(`
`),p.length>0&&(p+=`
`)):(_=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),p=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qa?"#define TONE_MAPPING":"",e.toneMapping!==qa?Bn.tonemapping_pars_fragment:"",e.toneMapping!==qa?QM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bn.colorspace_pars_fragment,JM("linearToOutputTexel",e.outputColorSpace),ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rl).join(`
`)),a=ku(a),a=Jd(a,e),a=Qd(a,e),r=ku(r),r=Jd(r,e),r=Qd(r,e),a=tp(a),r=tp(r),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const P=T+_+a,y=T+p+r,U=Kd(s,s.VERTEX_SHADER,P),I=Kd(s,s.FRAGMENT_SHADER,y);s.attachShader(S,U),s.attachShader(S,I),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function D(N){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(S).trim(),G=s.getShaderInfoLog(U).trim(),K=s.getShaderInfoLog(I).trim();let et=!0,q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,U,I);else{const vt=$d(s,U,"vertex"),X=$d(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+W+`
`+vt+`
`+X)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||K==="")&&(q=!1);q&&(N.diagnostics={runnable:et,programLog:W,vertexShader:{log:G,prefix:_},fragmentShader:{log:K,prefix:p}})}s.deleteShader(U),s.deleteShader(I),L=new Bc(s,S),A=iy(s,S)}let L;this.getUniforms=function(){return L===void 0&&D(this),L};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,ZM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=KM++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=U,this.fragmentShader=I,this}let my=0;class gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _y(t),e.set(t,n)),n}}class _y{constructor(t){this.id=my++,this.code=t,this.usedTimes=0}}function xy(i,t,e,n,s,o,a){const r=new sf,c=new gy,u=new Set,f=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures;let g=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return u.add(A),A===0?"uv":`uv${A}`}function _(A,w,N,W,G){const K=W.fog,et=G.geometry,q=A.isMeshStandardMaterial?W.environment:null,vt=(A.isMeshStandardMaterial?e:t).get(A.envMap||q),X=vt&&vt.mapping===Xc?vt.image.height:null,ht=M[A.type];A.precision!==null&&(g=s.getMaxPrecision(A.precision),g!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));const Et=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Nt=Et!==void 0?Et.length:0;let se=0;et.morphAttributes.position!==void 0&&(se=1),et.morphAttributes.normal!==void 0&&(se=2),et.morphAttributes.color!==void 0&&(se=3);let _e,Mt,oe,de;if(ht){const sn=ta[ht];_e=sn.vertexShader,Mt=sn.fragmentShader}else _e=A.vertexShader,Mt=A.fragmentShader,c.update(A),oe=c.getVertexShaderID(A),de=c.getFragmentShaderID(A);const me=i.getRenderTarget(),Kt=i.state.buffers.depth.getReversed(),xe=G.isInstancedMesh===!0,pe=G.isBatchedMesh===!0,ke=!!A.map,ae=!!A.matcap,Te=!!vt,E=!!A.aoMap,Y=!!A.lightMap,zt=!!A.bumpMap,Bt=!!A.normalMap,Pt=!!A.displacementMap,kt=!!A.emissiveMap,wt=!!A.metalnessMap,C=!!A.roughnessMap,b=A.anisotropy>0,O=A.clearcoat>0,J=A.dispersion>0,ct=A.iridescence>0,ut=A.sheen>0,Lt=A.transmission>0,Q=b&&!!A.anisotropyMap,Ft=O&&!!A.clearcoatMap,ne=O&&!!A.clearcoatNormalMap,Dt=O&&!!A.clearcoatRoughnessMap,$t=ct&&!!A.iridescenceMap,Se=ct&&!!A.iridescenceThicknessMap,re=ut&&!!A.sheenColorMap,Me=ut&&!!A.sheenRoughnessMap,we=!!A.specularMap,Ie=!!A.specularColorMap,Qe=!!A.specularIntensityMap,F=Lt&&!!A.transmissionMap,Wt=Lt&&!!A.thicknessMap,St=!!A.gradientMap,Tt=!!A.alphaMap,le=A.alphaTest>0,ce=!!A.alphaHash,Ye=!!A.extensions;let vn=qa;A.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(vn=i.toneMapping);const gn={shaderID:ht,shaderType:A.type,shaderName:A.name,vertexShader:_e,fragmentShader:Mt,defines:A.defines,customVertexShaderID:oe,customFragmentShaderID:de,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:pe,batchingColor:pe&&G._colorsTexture!==null,instancing:xe,instancingColor:xe&&G.instanceColor!==null,instancingMorph:xe&&G.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:al,alphaToCoverage:!!A.alphaToCoverage,map:ke,matcap:ae,envMap:Te,envMapMode:Te&&vt.mapping,envMapCubeUVHeight:X,aoMap:E,lightMap:Y,bumpMap:zt,normalMap:Bt,displacementMap:m&&Pt,emissiveMap:kt,normalMapObjectSpace:Bt&&A.normalMapType===Pp,normalMapTangentSpace:Bt&&A.normalMapType===Cp,metalnessMap:wt,roughnessMap:C,anisotropy:b,anisotropyMap:Q,clearcoat:O,clearcoatMap:Ft,clearcoatNormalMap:ne,clearcoatRoughnessMap:Dt,dispersion:J,iridescence:ct,iridescenceMap:$t,iridescenceThicknessMap:Se,sheen:ut,sheenColorMap:re,sheenRoughnessMap:Me,specularMap:we,specularColorMap:Ie,specularIntensityMap:Qe,transmission:Lt,transmissionMap:F,thicknessMap:Wt,gradientMap:St,opaque:A.transparent===!1&&A.blending===mr&&A.alphaToCoverage===!1,alphaMap:Tt,alphaTest:le,alphaHash:ce,combine:A.combine,mapUv:ke&&S(A.map.channel),aoMapUv:E&&S(A.aoMap.channel),lightMapUv:Y&&S(A.lightMap.channel),bumpMapUv:zt&&S(A.bumpMap.channel),normalMapUv:Bt&&S(A.normalMap.channel),displacementMapUv:Pt&&S(A.displacementMap.channel),emissiveMapUv:kt&&S(A.emissiveMap.channel),metalnessMapUv:wt&&S(A.metalnessMap.channel),roughnessMapUv:C&&S(A.roughnessMap.channel),anisotropyMapUv:Q&&S(A.anisotropyMap.channel),clearcoatMapUv:Ft&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:ne&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:re&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:Me&&S(A.sheenRoughnessMap.channel),specularMapUv:we&&S(A.specularMap.channel),specularColorMapUv:Ie&&S(A.specularColorMap.channel),specularIntensityMapUv:Qe&&S(A.specularIntensityMap.channel),transmissionMapUv:F&&S(A.transmissionMap.channel),thicknessMapUv:Wt&&S(A.thicknessMap.channel),alphaMapUv:Tt&&S(A.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Bt||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!et.attributes.uv&&(ke||Tt),fog:!!K,useFog:A.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Kt,skinning:G.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:vn,decodeVideoTexture:ke&&A.map.isVideoTexture===!0&&hi.getTransfer(A.map.colorSpace)===Ai,decodeVideoTextureEmissive:kt&&A.emissiveMap.isVideoTexture===!0&&hi.getTransfer(A.emissiveMap.colorSpace)===Ai,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Io,flipSided:A.side===io,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ye&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&A.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return gn.vertexUv1s=u.has(1),gn.vertexUv2s=u.has(2),gn.vertexUv3s=u.has(3),u.clear(),gn}function p(A){const w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(const N in A.defines)w.push(N),w.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(T(w,A),P(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function T(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function P(A,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),A.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),A.push(r.mask)}function y(A){const w=M[A.type];let N;if(w){const W=ta[w];N=Fp.clone(W.uniforms)}else N=A.uniforms;return N}function U(A,w){let N;for(let W=0,G=f.length;W<G;W++){const K=f[W];if(K.cacheKey===w){N=K,++N.usedTimes;break}}return N===void 0&&(N=new py(i,w,A,o),f.push(N)),N}function I(A){if(--A.usedTimes===0){const w=f.indexOf(A);f[w]=f[f.length-1],f.pop(),A.destroy()}}function D(A){c.remove(A)}function L(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:I,releaseShaderCache:D,programs:f,dispose:L}}function vy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,c){i.get(a)[r]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function My(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ip(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(d,m,g,M,S,_){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:m,material:g,groupOrder:M,renderOrder:d.renderOrder,z:S,group:_},i[t]=p):(p.id=d.id,p.object=d,p.geometry=m,p.material=g,p.groupOrder=M,p.renderOrder=d.renderOrder,p.z=S,p.group=_),t++,p}function r(d,m,g,M,S,_){const p=a(d,m,g,M,S,_);g.transmission>0?n.push(p):g.transparent===!0?s.push(p):e.push(p)}function c(d,m,g,M,S,_){const p=a(d,m,g,M,S,_);g.transmission>0?n.unshift(p):g.transparent===!0?s.unshift(p):e.unshift(p)}function u(d,m){e.length>1&&e.sort(d||My),n.length>1&&n.sort(m||np),s.length>1&&s.sort(m||np)}function f(){for(let d=t,m=i.length;d<m;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:c,finish:f,sort:u}}function yy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new ip,i.set(n,[a])):s>=o.length?(a=new ip,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new v,color:new xt};break;case"SpotLight":e={position:new v,direction:new v,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new v,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new v,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new v,halfWidth:new v,halfHeight:new v};break}return i[t.id]=e,e}}}function wy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let by=0;function Ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ty(i){const t=new Sy,e=wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new v);const s=new v,o=new Sn,a=new Sn;function r(u){let f=0,d=0,m=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,M=0,S=0,_=0,p=0,T=0,P=0,y=0,U=0,I=0,D=0;u.sort(Ey);for(let A=0,w=u.length;A<w;A++){const N=u[A],W=N.color,G=N.intensity,K=N.distance,et=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=W.r*G,d+=W.g*G,m+=W.b*G;else if(N.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(N.sh.coefficients[q],G);D++}else if(N.isDirectionalLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const vt=N.shadow,X=e.get(N);X.shadowIntensity=vt.intensity,X.shadowBias=vt.bias,X.shadowNormalBias=vt.normalBias,X.shadowRadius=vt.radius,X.shadowMapSize=vt.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=et,n.directionalShadowMatrix[g]=N.shadow.matrix,T++}n.directional[g]=q,g++}else if(N.isSpotLight){const q=t.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(W).multiplyScalar(G),q.distance=K,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[S]=q;const vt=N.shadow;if(N.map&&(n.spotLightMap[U]=N.map,U++,vt.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[S]=vt.matrix,N.castShadow){const X=e.get(N);X.shadowIntensity=vt.intensity,X.shadowBias=vt.bias,X.shadowNormalBias=vt.normalBias,X.shadowRadius=vt.radius,X.shadowMapSize=vt.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=et,y++}S++}else if(N.isRectAreaLight){const q=t.get(N);q.color.copy(W).multiplyScalar(G),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=q,_++}else if(N.isPointLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){const vt=N.shadow,X=e.get(N);X.shadowIntensity=vt.intensity,X.shadowBias=vt.bias,X.shadowNormalBias=vt.normalBias,X.shadowRadius=vt.radius,X.shadowMapSize=vt.mapSize,X.shadowCameraNear=vt.camera.near,X.shadowCameraFar=vt.camera.far,n.pointShadow[M]=X,n.pointShadowMap[M]=et,n.pointShadowMatrix[M]=N.shadow.matrix,P++}n.point[M]=q,M++}else if(N.isHemisphereLight){const q=t.get(N);q.skyColor.copy(N.color).multiplyScalar(G),q.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[p]=q,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=m;const L=n.hash;(L.directionalLength!==g||L.pointLength!==M||L.spotLength!==S||L.rectAreaLength!==_||L.hemiLength!==p||L.numDirectionalShadows!==T||L.numPointShadows!==P||L.numSpotShadows!==y||L.numSpotMaps!==U||L.numLightProbes!==D)&&(n.directional.length=g,n.spot.length=S,n.rectArea.length=_,n.point.length=M,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=y+U-I,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,L.directionalLength=g,L.pointLength=M,L.spotLength=S,L.rectAreaLength=_,L.hemiLength=p,L.numDirectionalShadows=T,L.numPointShadows=P,L.numSpotShadows=y,L.numSpotMaps=U,L.numLightProbes=D,n.version=by++)}function c(u,f){let d=0,m=0,g=0,M=0,S=0;const _=f.matrixWorldInverse;for(let p=0,T=u.length;p<T;p++){const P=u[p];if(P.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),d++}else if(P.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),g++}else if(P.isRectAreaLight){const y=n.rectArea[M];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(_),a.identity(),o.copy(P.matrixWorld),o.premultiply(_),a.extractRotation(o),y.halfWidth.set(P.width*.5,0,0),y.halfHeight.set(0,P.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),M++}else if(P.isPointLight){const y=n.point[m];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(_),m++}else if(P.isHemisphereLight){const y=n.hemi[S];y.direction.setFromMatrixPosition(P.matrixWorld),y.direction.transformDirection(_),S++}}}return{setup:r,setupView:c,state:n}}function sp(i){const t=new Ty(i),e=[],n=[];function s(f){u.camera=f,e.length=0,n.length=0}function o(f){e.push(f)}function a(f){n.push(f)}function r(){t.setup(e)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:a}}function Ay(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new sp(i),t.set(s,[r])):o>=a.length?(r=new sp(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`;function Ry(i,t,e){let n=new Qr;const s=new nn,o=new nn,a=new Si,r=new Xp({depthPacking:Ap}),c=new Yg,u={},f=e.maxTextureSize,d={[Fo]:io,[io]:Fo,[Io]:Io},m=new zs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nn},radius:{value:4}},vertexShader:Cy,fragmentShader:Py}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const M=new ti;M.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Je(M,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let p=this.type;this.render=function(I,D,L){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;const A=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Xa),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const G=p!==xa&&this.type===xa,K=p===xa&&this.type!==xa;for(let et=0,q=I.length;et<q;et++){const vt=I[et],X=vt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",vt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ht=X.getFrameExtents();if(s.multiply(ht),o.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/ht.x),s.x=o.x*ht.x,X.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/ht.y),s.y=o.y*ht.y,X.mapSize.y=o.y)),X.map===null||G===!0||K===!0){const Nt=this.type!==xa?{minFilter:Ds,magFilter:Ds}:{};X.map!==null&&X.map.dispose(),X.map=new ba(s.x,s.y,Nt),X.map.texture.name=vt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const Et=X.getViewportCount();for(let Nt=0;Nt<Et;Nt++){const se=X.getViewport(Nt);a.set(o.x*se.x,o.y*se.y,o.x*se.z,o.y*se.w),W.viewport(a),X.updateMatrices(vt,Nt),n=X.getFrustum(),y(D,L,X.camera,vt,this.type)}X.isPointLightShadow!==!0&&this.type===xa&&T(X,L),X.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(A,w,N)};function T(I,D){const L=t.update(S);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ba(s.x,s.y)),m.uniforms.shadow_pass.value=I.map.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,L,m,S,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,L,g,S,null)}function P(I,D,L,A){let w=null;const N=L.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)w=N;else if(w=L.isPointLight===!0?c:r,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const W=w.uuid,G=D.uuid;let K=u[W];K===void 0&&(K={},u[W]=K);let et=K[G];et===void 0&&(et=w.clone(),K[G]=et,D.addEventListener("dispose",U)),w=et}if(w.visible=D.visible,w.wireframe=D.wireframe,A===xa?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:d[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const W=i.properties.get(w);W.light=L}return w}function y(I,D,L,A,w){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===xa)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,I.matrixWorld);const G=t.update(I),K=I.material;if(Array.isArray(K)){const et=G.groups;for(let q=0,vt=et.length;q<vt;q++){const X=et[q],ht=K[X.materialIndex];if(ht&&ht.visible){const Et=P(I,ht,A,w);I.onBeforeShadow(i,I,D,L,G,Et,X),i.renderBufferDirect(L,null,G,Et,I,X),I.onAfterShadow(i,I,D,L,G,Et,X)}}}else if(K.visible){const et=P(I,K,A,w);I.onBeforeShadow(i,I,D,L,G,et,null),i.renderBufferDirect(L,null,G,et,I,null),I.onAfterShadow(i,I,D,L,G,et,null)}}const W=I.children;for(let G=0,K=W.length;G<K;G++)y(W[G],D,L,A,w)}function U(I){I.target.removeEventListener("dispose",U);for(const L in u){const A=u[L],w=I.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}const Ly={[nu]:iu,[su]:ru,[ou]:lu,[el]:au,[iu]:nu,[ru]:su,[lu]:ou,[au]:el};function Iy(i,t){function e(){let F=!1;const Wt=new Si;let St=null;const Tt=new Si(0,0,0,0);return{setMask:function(le){St!==le&&!F&&(i.colorMask(le,le,le,le),St=le)},setLocked:function(le){F=le},setClear:function(le,ce,Ye,vn,gn){gn===!0&&(le*=vn,ce*=vn,Ye*=vn),Wt.set(le,ce,Ye,vn),Tt.equals(Wt)===!1&&(i.clearColor(le,ce,Ye,vn),Tt.copy(Wt))},reset:function(){F=!1,St=null,Tt.set(-1,0,0,0)}}}function n(){let F=!1,Wt=!1,St=null,Tt=null,le=null;return{setReversed:function(ce){if(Wt!==ce){const Ye=t.get("EXT_clip_control");Wt?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const vn=le;le=null,this.setClear(vn)}Wt=ce},getReversed:function(){return Wt},setTest:function(ce){ce?me(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(ce){St!==ce&&!F&&(i.depthMask(ce),St=ce)},setFunc:function(ce){if(Wt&&(ce=Ly[ce]),Tt!==ce){switch(ce){case nu:i.depthFunc(i.NEVER);break;case iu:i.depthFunc(i.ALWAYS);break;case su:i.depthFunc(i.LESS);break;case el:i.depthFunc(i.LEQUAL);break;case ou:i.depthFunc(i.EQUAL);break;case au:i.depthFunc(i.GEQUAL);break;case ru:i.depthFunc(i.GREATER);break;case lu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=ce}},setLocked:function(ce){F=ce},setClear:function(ce){le!==ce&&(Wt&&(ce=1-ce),i.clearDepth(ce),le=ce)},reset:function(){F=!1,St=null,Tt=null,le=null,Wt=!1}}}function s(){let F=!1,Wt=null,St=null,Tt=null,le=null,ce=null,Ye=null,vn=null,gn=null;return{setTest:function(sn){F||(sn?me(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(sn){Wt!==sn&&!F&&(i.stencilMask(sn),Wt=sn)},setFunc:function(sn,Yn,mi){(St!==sn||Tt!==Yn||le!==mi)&&(i.stencilFunc(sn,Yn,mi),St=sn,Tt=Yn,le=mi)},setOp:function(sn,Yn,mi){(ce!==sn||Ye!==Yn||vn!==mi)&&(i.stencilOp(sn,Yn,mi),ce=sn,Ye=Yn,vn=mi)},setLocked:function(sn){F=sn},setClear:function(sn){gn!==sn&&(i.clearStencil(sn),gn=sn)},reset:function(){F=!1,Wt=null,St=null,Tt=null,le=null,ce=null,Ye=null,vn=null,gn=null}}}const o=new e,a=new n,r=new s,c=new WeakMap,u=new WeakMap;let f={},d={},m=new WeakMap,g=[],M=null,S=!1,_=null,p=null,T=null,P=null,y=null,U=null,I=null,D=new xt(0,0,0),L=0,A=!1,w=null,N=null,W=null,G=null,K=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,vt=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=vt>=1):X.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=vt>=2);let ht=null,Et={};const Nt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),_e=new Si().fromArray(Nt),Mt=new Si().fromArray(se);function oe(F,Wt,St,Tt){const le=new Uint8Array(4),ce=i.createTexture();i.bindTexture(F,ce),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<St;Ye++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Wt+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ce}const de={};de[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),me(i.DEPTH_TEST),a.setFunc(el),zt(!1),Bt(Jf),me(i.CULL_FACE),E(Xa);function me(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Kt(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function xe(F,Wt){return d[F]!==Wt?(i.bindFramebuffer(F,Wt),d[F]=Wt,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Wt),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function pe(F,Wt){let St=g,Tt=!1;if(F){St=m.get(Wt),St===void 0&&(St=[],m.set(Wt,St));const le=F.textures;if(St.length!==le.length||St[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ye=le.length;ce<Ye;ce++)St[ce]=i.COLOR_ATTACHMENT0+ce;St.length=le.length,Tt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(St)}function ke(F){return M!==F?(i.useProgram(F),M=F,!0):!1}const ae={[va]:i.FUNC_ADD,[xm]:i.FUNC_SUBTRACT,[vm]:i.FUNC_REVERSE_SUBTRACT};ae[Mm]=i.MIN,ae[ym]=i.MAX;const Te={[Sm]:i.ZERO,[pp]:i.ONE,[wm]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[Pm]:i.SRC_ALPHA_SATURATE,[Am]:i.DST_COLOR,[Em]:i.DST_ALPHA,[bm]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Cm]:i.ONE_MINUS_DST_COLOR,[Tm]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Lm]:i.ONE_MINUS_CONSTANT_COLOR,[Im]:i.CONSTANT_ALPHA,[Dm]:i.ONE_MINUS_CONSTANT_ALPHA};function E(F,Wt,St,Tt,le,ce,Ye,vn,gn,sn){if(F===Xa){S===!0&&(Kt(i.BLEND),S=!1);return}if(S===!1&&(me(i.BLEND),S=!0),F!==dp){if(F!==_||sn!==A){if((p!==va||y!==va)&&(i.blendEquation(i.FUNC_ADD),p=va,y=va),sn)switch(F){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,P=null,U=null,I=null,D.set(0,0,0),L=0,_=F,A=sn}return}le=le||Wt,ce=ce||St,Ye=Ye||Tt,(Wt!==p||le!==y)&&(i.blendEquationSeparate(ae[Wt],ae[le]),p=Wt,y=le),(St!==T||Tt!==P||ce!==U||Ye!==I)&&(i.blendFuncSeparate(Te[St],Te[Tt],Te[ce],Te[Ye]),T=St,P=Tt,U=ce,I=Ye),(vn.equals(D)===!1||gn!==L)&&(i.blendColor(vn.r,vn.g,vn.b,gn),D.copy(vn),L=gn),_=F,A=!1}function Y(F,Wt){F.side===Io?Kt(i.CULL_FACE):me(i.CULL_FACE);let St=F.side===io;Wt&&(St=!St),zt(St),F.blending===mr&&F.transparent===!1?E(Xa):E(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),o.setMask(F.colorWrite);const Tt=F.stencilWrite;r.setTest(Tt),Tt&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Bt(F){F!==gm?(me(i.CULL_FACE),F!==N&&(F===Jf?i.cullFace(i.BACK):F===_m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),N=F}function Pt(F){F!==W&&(q&&i.lineWidth(F),W=F)}function kt(F,Wt,St){F?(me(i.POLYGON_OFFSET_FILL),(G!==Wt||K!==St)&&(i.polygonOffset(Wt,St),G=Wt,K=St)):Kt(i.POLYGON_OFFSET_FILL)}function wt(F){F?me(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function C(F){F===void 0&&(F=i.TEXTURE0+et-1),ht!==F&&(i.activeTexture(F),ht=F)}function b(F,Wt,St){St===void 0&&(ht===null?St=i.TEXTURE0+et-1:St=ht);let Tt=Et[St];Tt===void 0&&(Tt={type:void 0,texture:void 0},Et[St]=Tt),(Tt.type!==F||Tt.texture!==Wt)&&(ht!==St&&(i.activeTexture(St),ht=St),i.bindTexture(F,Wt||de[F]),Tt.type=F,Tt.texture=Wt)}function O(){const F=Et[ht];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(F){_e.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),_e.copy(F))}function Me(F){Mt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Mt.copy(F))}function we(F,Wt){let St=u.get(Wt);St===void 0&&(St=new WeakMap,u.set(Wt,St));let Tt=St.get(F);Tt===void 0&&(Tt=i.getUniformBlockIndex(Wt,F.name),St.set(F,Tt))}function Ie(F,Wt){const Tt=u.get(Wt).get(F);c.get(Wt)!==Tt&&(i.uniformBlockBinding(Wt,Tt,F.__bindingPointIndex),c.set(Wt,Tt))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ht=null,Et={},d={},m=new WeakMap,g=[],M=null,S=!1,_=null,p=null,T=null,P=null,y=null,U=null,I=null,D=new xt(0,0,0),L=0,A=!1,w=null,N=null,W=null,G=null,K=null,_e.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:me,disable:Kt,bindFramebuffer:xe,drawBuffers:pe,useProgram:ke,setBlending:E,setMaterial:Y,setFlipSided:zt,setCullFace:Bt,setLineWidth:Pt,setPolygonOffset:kt,setScissorTest:wt,activeTexture:C,bindTexture:b,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:ct,texImage2D:$t,texImage3D:Se,updateUBOMapping:we,uniformBlockBinding:Ie,texStorage2D:ne,texStorage3D:Dt,texSubImage2D:ut,texSubImage3D:Lt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ft,scissor:re,viewport:Me,reset:Qe}}function Dy(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new nn,f=new WeakMap;let d;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,b){return g?new OffscreenCanvas(C,b):Nl("canvas")}function S(C,b,O){let J=1;const ct=wt(C);if((ct.width>O||ct.height>O)&&(J=O/Math.max(ct.width,ct.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ut=Math.floor(J*ct.width),Lt=Math.floor(J*ct.height);d===void 0&&(d=M(ut,Lt));const Q=b?M(ut,Lt):d;return Q.width=ut,Q.height=Lt,Q.getContext("2d").drawImage(C,0,0,ut,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+ut+"x"+Lt+")."),Q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function _(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(C,b,O,J,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut=b;if(b===i.RED&&(O===i.FLOAT&&(ut=i.R32F),O===i.HALF_FLOAT&&(ut=i.R16F),O===i.UNSIGNED_BYTE&&(ut=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ut=i.R8UI),O===i.UNSIGNED_SHORT&&(ut=i.R16UI),O===i.UNSIGNED_INT&&(ut=i.R32UI),O===i.BYTE&&(ut=i.R8I),O===i.SHORT&&(ut=i.R16I),O===i.INT&&(ut=i.R32I)),b===i.RG&&(O===i.FLOAT&&(ut=i.RG32F),O===i.HALF_FLOAT&&(ut=i.RG16F),O===i.UNSIGNED_BYTE&&(ut=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ut=i.RG8UI),O===i.UNSIGNED_SHORT&&(ut=i.RG16UI),O===i.UNSIGNED_INT&&(ut=i.RG32UI),O===i.BYTE&&(ut=i.RG8I),O===i.SHORT&&(ut=i.RG16I),O===i.INT&&(ut=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),O===i.UNSIGNED_INT&&(ut=i.RGB32UI),O===i.BYTE&&(ut=i.RGB8I),O===i.SHORT&&(ut=i.RGB16I),O===i.INT&&(ut=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),O===i.UNSIGNED_INT&&(ut=i.RGBA32UI),O===i.BYTE&&(ut=i.RGBA8I),O===i.SHORT&&(ut=i.RGBA16I),O===i.INT&&(ut=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),b===i.RGBA){const Lt=ct?Gc:hi.getTransfer(J);O===i.FLOAT&&(ut=i.RGBA32F),O===i.HALF_FLOAT&&(ut=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ut=Lt===Ai?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function y(C,b){let O;return C?b===null||b===Ya||b===sl?O=i.DEPTH24_STENCIL8:b===na?O=i.DEPTH32F_STENCIL8:b===Ul&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ya||b===sl?O=i.DEPTH_COMPONENT24:b===na?O=i.DEPTH_COMPONENT32F:b===Ul&&(O=i.DEPTH_COMPONENT16),O}function U(C,b){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ds&&C.minFilter!==Is?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){const b=C.target;b.removeEventListener("dispose",I),L(b),b.isVideoTexture&&f.delete(b)}function D(C){const b=C.target;b.removeEventListener("dispose",D),w(b)}function L(C){const b=n.get(C);if(b.__webglInit===void 0)return;const O=C.source,J=m.get(O);if(J){const ct=J[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&A(C),Object.keys(J).length===0&&m.delete(O)}n.remove(C)}function A(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const O=C.source,J=m.get(O);delete J[b.__cacheKey],a.memory.textures--}function w(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ct=0;ct<b.__webglFramebuffer[J].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[J][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=C.textures;for(let J=0,ct=O.length;J<ct;J++){const ut=n.get(O[J]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(O[J])}n.remove(C)}let N=0;function W(){N=0}function G(){const C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function K(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function et(C,b){const O=n.get(C);if(C.isVideoTexture&&Pt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(O,C,b);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function q(C,b){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Mt(O,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function vt(C,b){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Mt(O,C,b);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function X(C,b){const O=n.get(C);if(C.version>0&&O.__version!==C.version){oe(O,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const ht={[Ma]:i.REPEAT,[no]:i.CLAMP_TO_EDGE,[uu]:i.MIRRORED_REPEAT},Et={[Ds]:i.NEAREST,[Hm]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[Is]:i.LINEAR,[ph]:i.LINEAR_MIPMAP_NEAREST,[Wa]:i.LINEAR_MIPMAP_LINEAR},Nt={[Wm]:i.NEVER,[jm]:i.ALWAYS,[Xm]:i.LESS,[Rp]:i.LEQUAL,[qm]:i.EQUAL,[Km]:i.GEQUAL,[Ym]:i.GREATER,[Zm]:i.NOTEQUAL};function se(C,b){if(b.type===na&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Is||b.magFilter===ph||b.magFilter===Jl||b.magFilter===Wa||b.minFilter===Is||b.minFilter===ph||b.minFilter===Jl||b.minFilter===Wa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ht[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Et[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ds||b.minFilter!==Jl&&b.minFilter!==Wa||b.type===na&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(C,b){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I));const J=b.source;let ct=m.get(J);ct===void 0&&(ct={},m.set(J,ct));const ut=K(b);if(ut!==C.__cacheKey){ct[ut]===void 0&&(ct[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ct[ut].usedTimes++;const Lt=ct[C.__cacheKey];Lt!==void 0&&(ct[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&A(b)),C.__cacheKey=ut,C.__webglTexture=ct[ut].texture}return O}function Mt(C,b,O){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const ct=_e(C,b),ut=b.source;e.bindTexture(J,C.__webglTexture,i.TEXTURE0+O);const Lt=n.get(ut);if(ut.version!==Lt.__version||ct===!0){e.activeTexture(i.TEXTURE0+O);const Q=hi.getPrimaries(hi.workingColorSpace),Ft=b.colorSpace===Do?null:hi.getPrimaries(b.colorSpace),ne=b.colorSpace===Do||Q===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Dt=S(b.image,!1,s.maxTextureSize);Dt=kt(b,Dt);const $t=o.convert(b.format,b.colorSpace),Se=o.convert(b.type);let re=P(b.internalFormat,$t,Se,b.colorSpace,b.isVideoTexture);se(J,b);let Me;const we=b.mipmaps,Ie=b.isVideoTexture!==!0,Qe=Lt.__version===void 0||ct===!0,F=ut.dataReady,Wt=U(b,Dt);if(b.isDepthTexture)re=y(b.format===ol,b.type),Qe&&(Ie?e.texStorage2D(i.TEXTURE_2D,1,re,Dt.width,Dt.height):e.texImage2D(i.TEXTURE_2D,0,re,Dt.width,Dt.height,0,$t,Se,null));else if(b.isDataTexture)if(we.length>0){Ie&&Qe&&e.texStorage2D(i.TEXTURE_2D,Wt,re,we[0].width,we[0].height);for(let St=0,Tt=we.length;St<Tt;St++)Me=we[St],Ie?F&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Me.width,Me.height,$t,Se,Me.data):e.texImage2D(i.TEXTURE_2D,St,re,Me.width,Me.height,0,$t,Se,Me.data);b.generateMipmaps=!1}else Ie?(Qe&&e.texStorage2D(i.TEXTURE_2D,Wt,re,Dt.width,Dt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt.width,Dt.height,$t,Se,Dt.data)):e.texImage2D(i.TEXTURE_2D,0,re,Dt.width,Dt.height,0,$t,Se,Dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ie&&Qe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,re,we[0].width,we[0].height,Dt.depth);for(let St=0,Tt=we.length;St<Tt;St++)if(Me=we[St],b.format!==So)if($t!==null)if(Ie){if(F)if(b.layerUpdates.size>0){const le=Ud(Me.width,Me.height,b.format,b.type);for(const ce of b.layerUpdates){const Ye=Me.data.subarray(ce*le/Me.data.BYTES_PER_ELEMENT,(ce+1)*le/Me.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,ce,Me.width,Me.height,1,$t,Ye)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Me.width,Me.height,Dt.depth,$t,Me.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,re,Me.width,Me.height,Dt.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Me.width,Me.height,Dt.depth,$t,Se,Me.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,re,Me.width,Me.height,Dt.depth,0,$t,Se,Me.data)}else{Ie&&Qe&&e.texStorage2D(i.TEXTURE_2D,Wt,re,we[0].width,we[0].height);for(let St=0,Tt=we.length;St<Tt;St++)Me=we[St],b.format!==So?$t!==null?Ie?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,Me.width,Me.height,$t,Me.data):e.compressedTexImage2D(i.TEXTURE_2D,St,re,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?F&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Me.width,Me.height,$t,Se,Me.data):e.texImage2D(i.TEXTURE_2D,St,re,Me.width,Me.height,0,$t,Se,Me.data)}else if(b.isDataArrayTexture)if(Ie){if(Qe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,re,Dt.width,Dt.height,Dt.depth),F)if(b.layerUpdates.size>0){const St=Ud(Dt.width,Dt.height,b.format,b.type);for(const Tt of b.layerUpdates){const le=Dt.data.subarray(Tt*St/Dt.data.BYTES_PER_ELEMENT,(Tt+1)*St/Dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,Dt.width,Dt.height,1,$t,Se,le)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Dt.width,Dt.height,Dt.depth,$t,Se,Dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,re,Dt.width,Dt.height,Dt.depth,0,$t,Se,Dt.data);else if(b.isData3DTexture)Ie?(Qe&&e.texStorage3D(i.TEXTURE_3D,Wt,re,Dt.width,Dt.height,Dt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Dt.width,Dt.height,Dt.depth,$t,Se,Dt.data)):e.texImage3D(i.TEXTURE_3D,0,re,Dt.width,Dt.height,Dt.depth,0,$t,Se,Dt.data);else if(b.isFramebufferTexture){if(Qe)if(Ie)e.texStorage2D(i.TEXTURE_2D,Wt,re,Dt.width,Dt.height);else{let St=Dt.width,Tt=Dt.height;for(let le=0;le<Wt;le++)e.texImage2D(i.TEXTURE_2D,le,re,St,Tt,0,$t,Se,null),St>>=1,Tt>>=1}}else if(we.length>0){if(Ie&&Qe){const St=wt(we[0]);e.texStorage2D(i.TEXTURE_2D,Wt,re,St.width,St.height)}for(let St=0,Tt=we.length;St<Tt;St++)Me=we[St],Ie?F&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,$t,Se,Me):e.texImage2D(i.TEXTURE_2D,St,re,$t,Se,Me);b.generateMipmaps=!1}else if(Ie){if(Qe){const St=wt(Dt);e.texStorage2D(i.TEXTURE_2D,Wt,re,St.width,St.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,Se,Dt)}else e.texImage2D(i.TEXTURE_2D,0,re,$t,Se,Dt);_(b)&&p(J),Lt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function oe(C,b,O){if(b.image.length!==6)return;const J=_e(C,b),ct=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const ut=n.get(ct);if(ct.version!==ut.__version||J===!0){e.activeTexture(i.TEXTURE0+O);const Lt=hi.getPrimaries(hi.workingColorSpace),Q=b.colorSpace===Do?null:hi.getPrimaries(b.colorSpace),Ft=b.colorSpace===Do||Lt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const ne=b.isCompressedTexture||b.image[0].isCompressedTexture,Dt=b.image[0]&&b.image[0].isDataTexture,$t=[];for(let Tt=0;Tt<6;Tt++)!ne&&!Dt?$t[Tt]=S(b.image[Tt],!0,s.maxCubemapSize):$t[Tt]=Dt?b.image[Tt].image:b.image[Tt],$t[Tt]=kt(b,$t[Tt]);const Se=$t[0],re=o.convert(b.format,b.colorSpace),Me=o.convert(b.type),we=P(b.internalFormat,re,Me,b.colorSpace),Ie=b.isVideoTexture!==!0,Qe=ut.__version===void 0||J===!0,F=ct.dataReady;let Wt=U(b,Se);se(i.TEXTURE_CUBE_MAP,b);let St;if(ne){Ie&&Qe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,we,Se.width,Se.height);for(let Tt=0;Tt<6;Tt++){St=$t[Tt].mipmaps;for(let le=0;le<St.length;le++){const ce=St[le];b.format!==So?re!==null?Ie?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,0,0,ce.width,ce.height,re,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,we,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,0,0,ce.width,ce.height,re,Me,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le,we,ce.width,ce.height,0,re,Me,ce.data)}}}else{if(St=b.mipmaps,Ie&&Qe){St.length>0&&Wt++;const Tt=wt($t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,we,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Dt){Ie?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,$t[Tt].width,$t[Tt].height,re,Me,$t[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,we,$t[Tt].width,$t[Tt].height,0,re,Me,$t[Tt].data);for(let le=0;le<St.length;le++){const Ye=St[le].image[Tt].image;Ie?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,0,0,Ye.width,Ye.height,re,Me,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,we,Ye.width,Ye.height,0,re,Me,Ye.data)}}else{Ie?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,re,Me,$t[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,we,re,Me,$t[Tt]);for(let le=0;le<St.length;le++){const ce=St[le];Ie?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,0,0,re,Me,ce.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,le+1,we,re,Me,ce.image[Tt])}}}_(b)&&p(i.TEXTURE_CUBE_MAP),ut.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function de(C,b,O,J,ct,ut){const Lt=o.convert(O.format,O.colorSpace),Q=o.convert(O.type),Ft=P(O.internalFormat,Lt,Q,O.colorSpace),ne=n.get(b),Dt=n.get(O);if(Dt.__renderTarget=b,!ne.__hasExternalTextures){const $t=Math.max(1,b.width>>ut),Se=Math.max(1,b.height>>ut);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ut,Ft,$t,Se,b.depth,0,Lt,Q,null):e.texImage2D(ct,ut,Ft,$t,Se,0,Lt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Bt(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ct,Dt.__webglTexture,0,zt(b)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ct,Dt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const J=b.depthTexture,ct=J&&J.isDepthTexture?J.type:null,ut=y(b.stencilBuffer,ct),Lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=zt(b);Bt(b)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,ut,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ut,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ut,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,C)}else{const J=b.textures;for(let ct=0;ct<J.length;ct++){const ut=J[ct],Lt=o.convert(ut.format,ut.colorSpace),Q=o.convert(ut.type),Ft=P(ut.internalFormat,Lt,Q,ut.colorSpace),ne=zt(b);O&&Bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Ft,b.width,b.height):Bt(b)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),et(b.depthTexture,0);const ct=J.__webglTexture,ut=zt(b);if(b.depthTexture.format===gr)Bt(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(b.depthTexture.format===ol)Bt(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function xe(C){const b=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ct)};J.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=J}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Kt(b.__webglFramebuffer,C)}else if(O){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),me(b.__webglDepthbuffer[J],C,!1);else{const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),me(b.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,b,O){const J=n.get(C);b!==void 0&&de(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&xe(C)}function ke(C){const b=C.texture,O=n.get(C),J=n.get(b);C.addEventListener("dispose",D);const ct=C.textures,ut=C.isWebGLCubeRenderTarget===!0,Lt=ct.length>1;if(Lt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),ut){O.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[Q]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)O.__webglFramebuffer[Q][Ft]=i.createFramebuffer()}else O.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)O.__webglFramebuffer[Q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let Q=0,Ft=ct.length;Q<Ft;Q++){const ne=n.get(ct[Q]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Bt(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Q=0;Q<ct.length;Q++){const Ft=ct[Q];O.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Q]);const ne=o.convert(Ft.format,Ft.colorSpace),Dt=o.convert(Ft.type),$t=P(Ft.internalFormat,ne,Dt,Ft.colorSpace,C.isXRRenderTarget===!0),Se=zt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,$t,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,O.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),me(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),se(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)de(O.__webglFramebuffer[Q][Ft],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft);else de(O.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let Q=0,Ft=ct.length;Q<Ft;Q++){const ne=ct[Q],Dt=n.get(ne);e.bindTexture(i.TEXTURE_2D,Dt.__webglTexture),se(i.TEXTURE_2D,ne),de(O.__webglFramebuffer,C,ne,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,0),_(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,J.__webglTexture),se(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)de(O.__webglFramebuffer[Ft],C,b,i.COLOR_ATTACHMENT0,Q,Ft);else de(O.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Q,0);_(b)&&p(Q),e.unbindTexture()}C.depthBuffer&&xe(C)}function ae(C){const b=C.textures;for(let O=0,J=b.length;O<J;O++){const ct=b[O];if(_(ct)){const ut=T(C),Lt=n.get(ct).__webglTexture;e.bindTexture(ut,Lt),p(ut),e.unbindTexture()}}}const Te=[],E=[];function Y(C){if(C.samples>0){if(Bt(C)===!1){const b=C.textures,O=C.width,J=C.height;let ct=i.COLOR_BUFFER_BIT;const ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(C),Q=b.length>1;if(Q)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ft]);const ne=n.get(b[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,ct,i.NEAREST),c===!0&&(Te.length=0,E.length=0,Te.push(i.COLOR_ATTACHMENT0+Ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Te.push(ut),E.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ft]);const ne=n.get(b[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function zt(C){return Math.min(s.maxSamples,C.samples)}function Bt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(C){const b=a.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function kt(C,b){const O=C.colorSpace,J=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==al&&O!==Do&&(hi.getTransfer(O)===Ai?(J!==So||ct!==Xo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=et,this.setTexture2DArray=q,this.setTexture3D=vt,this.setTextureCube=X,this.rebindTextures=pe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Bt}function Uy(i,t){function e(n,s=Do){let o;const a=hi.getTransfer(s);if(n===Xo)return i.UNSIGNED_BYTE;if(n===ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xp)return i.BYTE;if(n===vp)return i.SHORT;if(n===Ul)return i.UNSIGNED_SHORT;if(n===Ku)return i.INT;if(n===Ya)return i.UNSIGNED_INT;if(n===na)return i.FLOAT;if(n===ll)return i.HALF_FLOAT;if(n===yp)return i.ALPHA;if(n===Sp)return i.RGB;if(n===So)return i.RGBA;if(n===wp)return i.LUMINANCE;if(n===bp)return i.LUMINANCE_ALPHA;if(n===gr)return i.DEPTH_COMPONENT;if(n===ol)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Ju)return i.RED_INTEGER;if(n===Ep)return i.RG;if(n===Qu)return i.RG_INTEGER;if(n===tf)return i.RGBA_INTEGER;if(n===Dc||n===Uc||n===zc||n===Nc)if(a===Ai)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Dc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Dc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fu||n===du||n===pu||n===mu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===fu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===du)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gu||n===_u||n===xu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===gu||n===_u)return a===Ai?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===xu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vu||n===Mu||n===yu||n===Su||n===wu||n===bu||n===Eu||n===Tu||n===Au||n===Cu||n===Pu||n===Ru||n===Lu||n===Iu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===vu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Su)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Au)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ru)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Iu)return a===Ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Du||n===Uu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Fc)return a===Ai?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Du)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tp||n===zu||n===Nu||n===Fu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Fc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===zu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`;class Fy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Us,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zs({vertexShader:zy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new cl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class By extends _r{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",c=1,u=null,f=null,d=null,m=null,g=null,M=null;const S=new Fy,_=e.getContextAttributes();let p=null,T=null;const P=[],y=[],U=new nn;let I=null;const D=new yo;D.viewport=new Si;const L=new yo;L.viewport=new Si;const A=[D,L],w=new i_;let N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Mt){let oe=P[Mt];return oe===void 0&&(oe=new Uh,P[Mt]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Mt){let oe=P[Mt];return oe===void 0&&(oe=new Uh,P[Mt]=oe),oe.getGripSpace()},this.getHand=function(Mt){let oe=P[Mt];return oe===void 0&&(oe=new Uh,P[Mt]=oe),oe.getHandSpace()};function G(Mt){const oe=y.indexOf(Mt.inputSource);if(oe===-1)return;const de=P[oe];de!==void 0&&(de.update(Mt.inputSource,Mt.frame,u||a),de.dispatchEvent({type:Mt.type,data:Mt.inputSource}))}function K(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",et);for(let Mt=0;Mt<P.length;Mt++){const oe=y[Mt];oe!==null&&(y[Mt]=null,P[Mt].disconnect(oe))}N=null,W=null,S.reset(),t.setRenderTarget(p),g=null,m=null,d=null,s=null,T=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Mt){o=Mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Mt){r=Mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Mt){u=Mt},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return d},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Mt){if(s=Mt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",K),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,me=null,Kt=null;_.depth&&(Kt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,de=_.stencil?ol:gr,me=_.stencil?sl:Ya);const xe={colorFormat:e.RGBA8,depthFormat:Kt,scaleFactor:o};d=new XRWebGLBinding(s,e),m=d.createProjectionLayer(xe),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),T=new ba(m.textureWidth,m.textureHeight,{format:So,type:Xo,depthTexture:new af(m.textureWidth,m.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(s,e,de),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new ba(g.framebufferWidth,g.framebufferHeight,{format:So,type:Xo,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(r),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function et(Mt){for(let oe=0;oe<Mt.removed.length;oe++){const de=Mt.removed[oe],me=y.indexOf(de);me>=0&&(y[me]=null,P[me].disconnect(de))}for(let oe=0;oe<Mt.added.length;oe++){const de=Mt.added[oe];let me=y.indexOf(de);if(me===-1){for(let xe=0;xe<P.length;xe++)if(xe>=y.length){y.push(de),me=xe;break}else if(y[xe]===null){y[xe]=de,me=xe;break}if(me===-1)break}const Kt=P[me];Kt&&Kt.connect(de)}}const q=new v,vt=new v;function X(Mt,oe,de){q.setFromMatrixPosition(oe.matrixWorld),vt.setFromMatrixPosition(de.matrixWorld);const me=q.distanceTo(vt),Kt=oe.projectionMatrix.elements,xe=de.projectionMatrix.elements,pe=Kt[14]/(Kt[10]-1),ke=Kt[14]/(Kt[10]+1),ae=(Kt[9]+1)/Kt[5],Te=(Kt[9]-1)/Kt[5],E=(Kt[8]-1)/Kt[0],Y=(xe[8]+1)/xe[0],zt=pe*E,Bt=pe*Y,Pt=me/(-E+Y),kt=Pt*-E;if(oe.matrixWorld.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.translateX(kt),Mt.translateZ(Pt),Mt.matrixWorld.compose(Mt.position,Mt.quaternion,Mt.scale),Mt.matrixWorldInverse.copy(Mt.matrixWorld).invert(),Kt[10]===-1)Mt.projectionMatrix.copy(oe.projectionMatrix),Mt.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const wt=pe+Pt,C=ke+Pt,b=zt-kt,O=Bt+(me-kt),J=ae*ke/C*wt,ct=Te*ke/C*wt;Mt.projectionMatrix.makePerspective(b,O,J,ct,wt,C),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert()}}function ht(Mt,oe){oe===null?Mt.matrixWorld.copy(Mt.matrix):Mt.matrixWorld.multiplyMatrices(oe.matrixWorld,Mt.matrix),Mt.matrixWorldInverse.copy(Mt.matrixWorld).invert()}this.updateCamera=function(Mt){if(s===null)return;let oe=Mt.near,de=Mt.far;S.texture!==null&&(S.depthNear>0&&(oe=S.depthNear),S.depthFar>0&&(de=S.depthFar)),w.near=L.near=D.near=oe,w.far=L.far=D.far=de,(N!==w.near||W!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,W=w.far),D.layers.mask=Mt.layers.mask|2,L.layers.mask=Mt.layers.mask|4,w.layers.mask=D.layers.mask|L.layers.mask;const me=Mt.parent,Kt=w.cameras;ht(w,me);for(let xe=0;xe<Kt.length;xe++)ht(Kt[xe],me);Kt.length===2?X(w,D,L):w.projectionMatrix.copy(D.projectionMatrix),Et(Mt,w,me)};function Et(Mt,oe,de){de===null?Mt.matrix.copy(oe.matrixWorld):(Mt.matrix.copy(de.matrixWorld),Mt.matrix.invert(),Mt.matrix.multiply(oe.matrixWorld)),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.updateMatrixWorld(!0),Mt.projectionMatrix.copy(oe.projectionMatrix),Mt.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Mt.isPerspectiveCamera&&(Mt.fov=zl*2*Math.atan(1/Mt.projectionMatrix.elements[5]),Mt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&g===null))return c},this.setFoveation=function(Mt){c=Mt,m!==null&&(m.fixedFoveation=Mt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Mt)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Nt=null;function se(Mt,oe){if(f=oe.getViewerPose(u||a),M=oe,f!==null){const de=f.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let me=!1;de.length!==w.cameras.length&&(w.cameras.length=0,me=!0);for(let pe=0;pe<de.length;pe++){const ke=de[pe];let ae=null;if(g!==null)ae=g.getViewport(ke);else{const E=d.getViewSubImage(m,ke);ae=E.viewport,pe===0&&(t.setRenderTargetTextures(T,E.colorTexture,m.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(T))}let Te=A[pe];Te===void 0&&(Te=new yo,Te.layers.enable(pe),Te.viewport=new Si,A[pe]=Te),Te.matrix.fromArray(ke.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ke.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ae.x,ae.y,ae.width,ae.height),pe===0&&(w.matrix.copy(Te.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),me===!0&&w.cameras.push(Te)}const Kt=s.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const pe=d.getDepthInformation(de[0]);pe&&pe.isValid&&pe.texture&&S.init(t,pe,s.renderState)}}for(let de=0;de<P.length;de++){const me=y[de],Kt=P[de];me!==null&&Kt!==void 0&&Kt.update(me,oe,u||a)}Nt&&Nt(Mt,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),M=null}const _e=new Yp;_e.setAnimationLoop(se),this.setAnimationLoop=function(Mt){Nt=Mt},this.dispose=function(){}}}const ar=new Xs,Oy=new Sn;function Vy(i,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Np(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,T,P,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(_,p):p.isMeshToonMaterial?(o(_,p),d(_,p)):p.isMeshPhongMaterial?(o(_,p),f(_,p)):p.isMeshStandardMaterial?(o(_,p),m(_,p),p.isMeshPhysicalMaterial&&g(_,p,y)):p.isMeshMatcapMaterial?(o(_,p),M(_,p)):p.isMeshDepthMaterial?o(_,p):p.isMeshDistanceMaterial?(o(_,p),S(_,p)):p.isMeshNormalMaterial?o(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&r(_,p)):p.isPointsMaterial?c(_,p,T,P):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===io&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===io&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const T=t.get(p),P=T.envMap,y=T.envMapRotation;P&&(_.envMap.value=P,ar.copy(y),ar.x*=-1,ar.y*=-1,ar.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),_.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(ar)),_.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function r(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,T,P){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*T,_.scale.value=P*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function f(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function m(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function g(_,p,T){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===io&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,p){p.matcap&&(_.matcap.value=p.matcap)}function S(_,p){const T=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gy(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,P){const y=P.program;n.uniformBlockBinding(T,y)}function u(T,P){let y=s[T.id];y===void 0&&(M(T),y=f(T),s[T.id]=y,T.addEventListener("dispose",_));const U=P.program;n.updateUBOMapping(T,U);const I=t.render.frame;o[T.id]!==I&&(m(T),o[T.id]=I)}function f(T){const P=d();T.__bindingPointIndex=P;const y=i.createBuffer(),U=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,y),y}function d(){for(let T=0;T<r;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(T){const P=s[T.id],y=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let I=0,D=y.length;I<D;I++){const L=Array.isArray(y[I])?y[I]:[y[I]];for(let A=0,w=L.length;A<w;A++){const N=L[A];if(g(N,I,A,U)===!0){const W=N.__offset,G=Array.isArray(N.value)?N.value:[N.value];let K=0;for(let et=0;et<G.length;et++){const q=G[et],vt=S(q);typeof q=="number"||typeof q=="boolean"?(N.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,W+K,N.__data)):q.isMatrix3?(N.__data[0]=q.elements[0],N.__data[1]=q.elements[1],N.__data[2]=q.elements[2],N.__data[3]=0,N.__data[4]=q.elements[3],N.__data[5]=q.elements[4],N.__data[6]=q.elements[5],N.__data[7]=0,N.__data[8]=q.elements[6],N.__data[9]=q.elements[7],N.__data[10]=q.elements[8],N.__data[11]=0):(q.toArray(N.__data,K),K+=vt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(T,P,y,U){const I=T.value,D=P+"_"+y;if(U[D]===void 0)return typeof I=="number"||typeof I=="boolean"?U[D]=I:U[D]=I.clone(),!0;{const L=U[D];if(typeof I=="number"||typeof I=="boolean"){if(L!==I)return U[D]=I,!0}else if(L.equals(I)===!1)return L.copy(I),!0}return!1}function M(T){const P=T.uniforms;let y=0;const U=16;for(let D=0,L=P.length;D<L;D++){const A=Array.isArray(P[D])?P[D]:[P[D]];for(let w=0,N=A.length;w<N;w++){const W=A[w],G=Array.isArray(W.value)?W.value:[W.value];for(let K=0,et=G.length;K<et;K++){const q=G[K],vt=S(q),X=y%U,ht=X%vt.boundary,Et=X+ht;y+=ht,Et!==0&&U-Et<vt.storage&&(y+=U-Et),W.__data=new Float32Array(vt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=vt.storage}}}const I=y%U;return I>0&&(y+=U-I),T.__size=y,T.__cache={},this}function S(T){const P={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(P.boundary=4,P.storage=4):T.isVector2?(P.boundary=8,P.storage=8):T.isVector3||T.isColor?(P.boundary=16,P.storage=12):T.isVector4?(P.boundary=16,P.storage=16):T.isMatrix3?(P.boundary=48,P.storage=48):T.isMatrix4?(P.boundary=64,P.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),P}function _(T){const P=T.target;P.removeEventListener("dispose",_);const y=a.indexOf(P.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete o[P.id]}function p(){for(const T in s)i.deleteBuffer(s[T]);a=[],s={},o={}}return{bind:c,update:u,dispose:p}}class Hy{constructor(t={}){const{canvas:e=dg(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const M=new Uint32Array(4),S=new Int32Array(4);let _=null,p=null;const T=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ls,this.toneMapping=qa,this.toneMappingExposure=1;const y=this;let U=!1,I=0,D=0,L=null,A=-1,w=null;const N=new Si,W=new Si;let G=null;const K=new xt(0);let et=0,q=e.width,vt=e.height,X=1,ht=null,Et=null;const Nt=new Si(0,0,q,vt),se=new Si(0,0,q,vt);let _e=!1;const Mt=new Qr;let oe=!1,de=!1;this.transmissionResolutionScale=1;const me=new Sn,Kt=new Sn,xe=new v,pe=new Si,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Te(){return L===null?X:1}let E=n;function Y(R,Z){return e.getContext(R,Z)}try{const R={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yu}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",ce,!1),E===null){const Z="webgl2";if(E=Y(Z,R),E===null)throw Y(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,Bt,Pt,kt,wt,C,b,O,J,ct,ut,Lt,Q,Ft,ne,Dt,$t,Se,re,Me,we,Ie,Qe,F;function Wt(){zt=new Jv(E),zt.init(),Ie=new Uy(E,zt),Bt=new Xv(E,zt,t,Ie),Pt=new Iy(E,zt),Bt.reverseDepthBuffer&&m&&Pt.buffers.depth.setReversed(!0),kt=new eM(E),wt=new vy,C=new Dy(E,zt,Pt,wt,Bt,Ie,kt),b=new Yv(y),O=new $v(y),J=new r_(E),Qe=new kv(E,J),ct=new Qv(E,J,kt,Qe),ut=new iM(E,ct,J,kt),re=new nM(E,Bt,C),Dt=new qv(wt),Lt=new xy(y,b,O,zt,Bt,Qe,Dt),Q=new Vy(y,wt),Ft=new yy,ne=new Ay(zt),Se=new Hv(y,b,O,Pt,ut,g,c),$t=new Ry(y,ut,Bt),F=new Gy(E,kt,Bt,Pt),Me=new Wv(E,zt,kt),we=new tM(E,zt,kt),kt.programs=Lt.programs,y.capabilities=Bt,y.extensions=zt,y.properties=wt,y.renderLists=Ft,y.shadowMap=$t,y.state=Pt,y.info=kt}Wt();const St=new By(y,E);this.xr=St,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(q,vt,!1))},this.getSize=function(R){return R.set(q,vt)},this.setSize=function(R,Z,mt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,vt=Z,e.width=Math.floor(R*X),e.height=Math.floor(Z*X),mt===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(q*X,vt*X).floor()},this.setDrawingBufferSize=function(R,Z,mt){q=R,vt=Z,X=mt,e.width=Math.floor(R*mt),e.height=Math.floor(Z*mt),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(Nt)},this.setViewport=function(R,Z,mt,nt){R.isVector4?Nt.set(R.x,R.y,R.z,R.w):Nt.set(R,Z,mt,nt),Pt.viewport(N.copy(Nt).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,Z,mt,nt){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,Z,mt,nt),Pt.scissor(W.copy(se).multiplyScalar(X).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(R){Pt.setScissorTest(_e=R)},this.setOpaqueSort=function(R){ht=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,mt=!0){let nt=0;if(R){let $=!1;if(L!==null){const Jt=L.texture.format;$=Jt===tf||Jt===Qu||Jt===Ju}if($){const Jt=L.texture.type,ve=Jt===Xo||Jt===Ya||Jt===Ul||Jt===sl||Jt===ju||Jt===$u,Xt=Se.getClearColor(),Ae=Se.getClearAlpha(),on=Xt.r,Ke=Xt.g,an=Xt.b;ve?(M[0]=on,M[1]=Ke,M[2]=an,M[3]=Ae,E.clearBufferuiv(E.COLOR,0,M)):(S[0]=on,S[1]=Ke,S[2]=an,S[3]=Ae,E.clearBufferiv(E.COLOR,0,S))}else nt|=E.COLOR_BUFFER_BIT}Z&&(nt|=E.DEPTH_BUFFER_BIT),mt&&(nt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",ce,!1),Se.dispose(),Ft.dispose(),ne.dispose(),wt.dispose(),b.dispose(),O.dispose(),ut.dispose(),Qe.dispose(),F.dispose(),Lt.dispose(),St.dispose(),St.removeEventListener("sessionstart",qs),St.removeEventListener("sessionend",vs),Zn.stop()};function Tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const R=kt.autoReset,Z=$t.enabled,mt=$t.autoUpdate,nt=$t.needsUpdate,$=$t.type;Wt(),kt.autoReset=R,$t.enabled=Z,$t.autoUpdate=mt,$t.needsUpdate=nt,$t.type=$}function ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ye(R){const Z=R.target;Z.removeEventListener("dispose",Ye),vn(Z)}function vn(R){gn(R),wt.remove(R)}function gn(R){const Z=wt.get(R).programs;Z!==void 0&&(Z.forEach(function(mt){Lt.releaseProgram(mt)}),R.isShaderMaterial&&Lt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,mt,nt,$,Jt){Z===null&&(Z=ke);const ve=$.isMesh&&$.matrixWorld.determinant()<0,Xt=Ms(R,Z,mt,nt,$);Pt.setMaterial(nt,ve);let Ae=mt.index,on=1;if(nt.wireframe===!0){if(Ae=ct.getWireframeAttribute(mt),Ae===void 0)return;on=2}const Ke=mt.drawRange,an=mt.attributes.position;let Un=Ke.start*on,zn=(Ke.start+Ke.count)*on;Jt!==null&&(Un=Math.max(Un,Jt.start*on),zn=Math.min(zn,(Jt.start+Jt.count)*on)),Ae!==null?(Un=Math.max(Un,0),zn=Math.min(zn,Ae.count)):an!=null&&(Un=Math.max(Un,0),zn=Math.min(zn,an.count));const En=zn-Un;if(En<0||En===1/0)return;Qe.setup($,nt,Xt,mt,Ae);let li,Nn=Me;if(Ae!==null&&(li=J.get(Ae),Nn=we,Nn.setIndex(li)),$.isMesh)nt.wireframe===!0?(Pt.setLineWidth(nt.wireframeLinewidth*Te()),Nn.setMode(E.LINES)):Nn.setMode(E.TRIANGLES);else if($.isLine){let We=nt.linewidth;We===void 0&&(We=1),Pt.setLineWidth(We*Te()),$.isLineSegments?Nn.setMode(E.LINES):$.isLineLoop?Nn.setMode(E.LINE_LOOP):Nn.setMode(E.LINE_STRIP)}else $.isPoints?Nn.setMode(E.POINTS):$.isSprite&&Nn.setMode(E.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nn.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Nn.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const We=$._multiDrawStarts,Jn=$._multiDrawCounts,An=$._multiDrawCount,_i=Ae?J.get(Ae).bytesPerElement:1,H=wt.get(nt).currentProgram.getUniforms();for(let st=0;st<An;st++)H.setValue(E,"_gl_DrawID",st),Nn.render(We[st]/_i,Jn[st])}else if($.isInstancedMesh)Nn.renderInstances(Un,En,$.count);else if(mt.isInstancedBufferGeometry){const We=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Jn=Math.min(mt.instanceCount,We);Nn.renderInstances(Un,En,Jn)}else Nn.render(Un,En)};function sn(R,Z,mt){R.transparent===!0&&R.side===Io&&R.forceSinglePass===!1?(R.side=io,R.needsUpdate=!0,Oi(R,Z,mt),R.side=Fo,R.needsUpdate=!0,Oi(R,Z,mt),R.side=Io):Oi(R,Z,mt)}this.compile=function(R,Z,mt=null){mt===null&&(mt=R),p=ne.get(mt),p.init(Z),P.push(p),mt.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),R!==mt&&R.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();const nt=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Jt=$.material;if(Jt)if(Array.isArray(Jt))for(let ve=0;ve<Jt.length;ve++){const Xt=Jt[ve];sn(Xt,mt,$),nt.add(Xt)}else sn(Jt,mt,$),nt.add(Jt)}),p=P.pop(),nt},this.compileAsync=function(R,Z,mt=null){const nt=this.compile(R,Z,mt);return new Promise($=>{function Jt(){if(nt.forEach(function(ve){wt.get(ve).currentProgram.isReady()&&nt.delete(ve)}),nt.size===0){$(R);return}setTimeout(Jt,10)}zt.get("KHR_parallel_shader_compile")!==null?Jt():setTimeout(Jt,10)})};let Yn=null;function mi(R){Yn&&Yn(R)}function qs(){Zn.stop()}function vs(){Zn.start()}const Zn=new Yp;Zn.setAnimationLoop(mi),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(R){Yn=R,St.setAnimationLoop(R),R===null?Zn.stop():Zn.start()},St.addEventListener("sessionstart",qs),St.addEventListener("sessionend",vs),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(Z),Z=St.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Z,L),p=ne.get(R,P.length),p.init(Z),P.push(p),Kt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Mt.setFromProjectionMatrix(Kt),de=this.localClippingEnabled,oe=Dt.init(this.clippingPlanes,de),_=Ft.get(R,T.length),_.init(),T.push(_),St.enabled===!0&&St.isPresenting===!0){const Jt=y.xr.getDepthSensingMesh();Jt!==null&&Vi(Jt,Z,-1/0,y.sortObjects)}Vi(R,Z,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(ht,Et),ae=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,ae&&Se.addToRenderList(_,R),this.info.render.frame++,oe===!0&&Dt.beginShadows();const mt=p.state.shadowsArray;$t.render(mt,R,Z),oe===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=_.opaque,$=_.transmissive;if(p.setupLights(),Z.isArrayCamera){const Jt=Z.cameras;if($.length>0)for(let ve=0,Xt=Jt.length;ve<Xt;ve++){const Ae=Jt[ve];ri(nt,$,R,Ae)}ae&&Se.render(R);for(let ve=0,Xt=Jt.length;ve<Xt;ve++){const Ae=Jt[ve];Pi(_,R,Ae,Ae.viewport)}}else $.length>0&&ri(nt,$,R,Z),ae&&Se.render(R),Pi(_,R,Z);L!==null&&D===0&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(y,R,Z),Qe.resetDefaultState(),A=-1,w=null,P.pop(),P.length>0?(p=P[P.length-1],oe===!0&&Dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function Vi(R,Z,mt,nt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)mt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Mt.intersectsSprite(R)){nt&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Kt);const ve=ut.update(R),Xt=R.material;Xt.visible&&_.push(R,ve,Xt,mt,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Mt.intersectsObject(R))){const ve=ut.update(R),Xt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),pe.copy(ve.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(Kt)),Array.isArray(Xt)){const Ae=ve.groups;for(let on=0,Ke=Ae.length;on<Ke;on++){const an=Ae[on],Un=Xt[an.materialIndex];Un&&Un.visible&&_.push(R,ve,Un,mt,pe.z,an)}}else Xt.visible&&_.push(R,ve,Xt,mt,pe.z,null)}}const Jt=R.children;for(let ve=0,Xt=Jt.length;ve<Xt;ve++)Vi(Jt[ve],Z,mt,nt)}function Pi(R,Z,mt,nt){const $=R.opaque,Jt=R.transmissive,ve=R.transparent;p.setupLightsView(mt),oe===!0&&Dt.setGlobalState(y.clippingPlanes,mt),nt&&Pt.viewport(N.copy(nt)),$.length>0&&gi($,Z,mt),Jt.length>0&&gi(Jt,Z,mt),ve.length>0&&gi(ve,Z,mt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function ri(R,Z,mt,nt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new ba(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ll:Xo,minFilter:Wa,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:hi.workingColorSpace}));const Jt=p.state.transmissionRenderTarget[nt.id],ve=nt.viewport||N;Jt.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);const Xt=y.getRenderTarget();y.setRenderTarget(Jt),y.getClearColor(K),et=y.getClearAlpha(),et<1&&y.setClearColor(16777215,.5),y.clear(),ae&&Se.render(mt);const Ae=y.toneMapping;y.toneMapping=qa;const on=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),oe===!0&&Dt.setGlobalState(y.clippingPlanes,nt),gi(R,mt,nt),C.updateMultisampleRenderTarget(Jt),C.updateRenderTargetMipmap(Jt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let an=0,Un=Z.length;an<Un;an++){const zn=Z[an],En=zn.object,li=zn.geometry,Nn=zn.material,We=zn.group;if(Nn.side===Io&&En.layers.test(nt.layers)){const Jn=Nn.side;Nn.side=io,Nn.needsUpdate=!0,Bi(En,mt,nt,li,Nn,We),Nn.side=Jn,Nn.needsUpdate=!0,Ke=!0}}Ke===!0&&(C.updateMultisampleRenderTarget(Jt),C.updateRenderTargetMipmap(Jt))}y.setRenderTarget(Xt),y.setClearColor(K,et),on!==void 0&&(nt.viewport=on),y.toneMapping=Ae}function gi(R,Z,mt){const nt=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,Jt=R.length;$<Jt;$++){const ve=R[$],Xt=ve.object,Ae=ve.geometry,on=nt===null?ve.material:nt,Ke=ve.group;Xt.layers.test(mt.layers)&&Bi(Xt,Z,mt,Ae,on,Ke)}}function Bi(R,Z,mt,nt,$,Jt){R.onBeforeRender(y,Z,mt,nt,$,Jt),R.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(y,Z,mt,nt,R,Jt),$.transparent===!0&&$.side===Io&&$.forceSinglePass===!1?($.side=io,$.needsUpdate=!0,y.renderBufferDirect(mt,Z,nt,$,R,Jt),$.side=Fo,$.needsUpdate=!0,y.renderBufferDirect(mt,Z,nt,$,R,Jt),$.side=Io):y.renderBufferDirect(mt,Z,nt,$,R,Jt),R.onAfterRender(y,Z,mt,nt,$,Jt)}function Oi(R,Z,mt){Z.isScene!==!0&&(Z=ke);const nt=wt.get(R),$=p.state.lights,Jt=p.state.shadowsArray,ve=$.state.version,Xt=Lt.getParameters(R,$.state,Jt,Z,mt),Ae=Lt.getProgramCacheKey(Xt);let on=nt.programs;nt.environment=R.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(R.isMeshStandardMaterial?O:b).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,on===void 0&&(R.addEventListener("dispose",Ye),on=new Map,nt.programs=on);let Ke=on.get(Ae);if(Ke!==void 0){if(nt.currentProgram===Ke&&nt.lightsStateVersion===ve)return In(R,Xt),Ke}else Xt.uniforms=Lt.getUniforms(R),R.onBeforeCompile(Xt,y),Ke=Lt.acquireProgram(Xt,Ae),on.set(Ae,Ke),nt.uniforms=Xt.uniforms;const an=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(an.clippingPlanes=Dt.uniform),In(R,Xt),nt.needsLights=Ns(R),nt.lightsStateVersion=ve,nt.needsLights&&(an.ambientLightColor.value=$.state.ambient,an.lightProbe.value=$.state.probe,an.directionalLights.value=$.state.directional,an.directionalLightShadows.value=$.state.directionalShadow,an.spotLights.value=$.state.spot,an.spotLightShadows.value=$.state.spotShadow,an.rectAreaLights.value=$.state.rectArea,an.ltc_1.value=$.state.rectAreaLTC1,an.ltc_2.value=$.state.rectAreaLTC2,an.pointLights.value=$.state.point,an.pointLightShadows.value=$.state.pointShadow,an.hemisphereLights.value=$.state.hemi,an.directionalShadowMap.value=$.state.directionalShadowMap,an.directionalShadowMatrix.value=$.state.directionalShadowMatrix,an.spotShadowMap.value=$.state.spotShadowMap,an.spotLightMatrix.value=$.state.spotLightMatrix,an.spotLightMap.value=$.state.spotLightMap,an.pointShadowMap.value=$.state.pointShadowMap,an.pointShadowMatrix.value=$.state.pointShadowMatrix),nt.currentProgram=Ke,nt.uniformsList=null,Ke}function Kn(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=Bc.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function In(R,Z){const mt=wt.get(R);mt.outputColorSpace=Z.outputColorSpace,mt.batching=Z.batching,mt.batchingColor=Z.batchingColor,mt.instancing=Z.instancing,mt.instancingColor=Z.instancingColor,mt.instancingMorph=Z.instancingMorph,mt.skinning=Z.skinning,mt.morphTargets=Z.morphTargets,mt.morphNormals=Z.morphNormals,mt.morphColors=Z.morphColors,mt.morphTargetsCount=Z.morphTargetsCount,mt.numClippingPlanes=Z.numClippingPlanes,mt.numIntersection=Z.numClipIntersection,mt.vertexAlphas=Z.vertexAlphas,mt.vertexTangents=Z.vertexTangents,mt.toneMapping=Z.toneMapping}function Ms(R,Z,mt,nt,$){Z.isScene!==!0&&(Z=ke),C.resetTextureUnits();const Jt=Z.fog,ve=nt.isMeshStandardMaterial?Z.environment:null,Xt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:al,Ae=(nt.isMeshStandardMaterial?O:b).get(nt.envMap||ve),on=nt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ke=!!mt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),an=!!mt.morphAttributes.position,Un=!!mt.morphAttributes.normal,zn=!!mt.morphAttributes.color;let En=qa;nt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(En=y.toneMapping);const li=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Nn=li!==void 0?li.length:0,We=wt.get(nt),Jn=p.state.lights;if(oe===!0&&(de===!0||R!==w)){const qt=R===w&&nt.id===A;Dt.setState(nt,R,qt)}let An=!1;nt.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Jn.state.version||We.outputColorSpace!==Xt||$.isBatchedMesh&&We.batching===!1||!$.isBatchedMesh&&We.batching===!0||$.isBatchedMesh&&We.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&We.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&We.instancing===!1||!$.isInstancedMesh&&We.instancing===!0||$.isSkinnedMesh&&We.skinning===!1||!$.isSkinnedMesh&&We.skinning===!0||$.isInstancedMesh&&We.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&We.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&We.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&We.instancingMorph===!1&&$.morphTexture!==null||We.envMap!==Ae||nt.fog===!0&&We.fog!==Jt||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Dt.numPlanes||We.numIntersection!==Dt.numIntersection)||We.vertexAlphas!==on||We.vertexTangents!==Ke||We.morphTargets!==an||We.morphNormals!==Un||We.morphColors!==zn||We.toneMapping!==En||We.morphTargetsCount!==Nn)&&(An=!0):(An=!0,We.__version=nt.version);let _i=We.currentProgram;An===!0&&(_i=Oi(nt,Z,$));let H=!1,st=!1,Qt=!1;const Ot=_i.getUniforms(),fe=We.uniforms;if(Pt.useProgram(_i.program)&&(H=!0,st=!0,Qt=!0),nt.id!==A&&(A=nt.id,st=!0),H||w!==R){Pt.buffers.depth.getReversed()?(me.copy(R.projectionMatrix),mg(me),gg(me),Ot.setValue(E,"projectionMatrix",me)):Ot.setValue(E,"projectionMatrix",R.projectionMatrix),Ot.setValue(E,"viewMatrix",R.matrixWorldInverse);const Xe=Ot.map.cameraPosition;Xe!==void 0&&Xe.setValue(E,xe.setFromMatrixPosition(R.matrixWorld)),Bt.logarithmicDepthBuffer&&Ot.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ot.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,st=!0,Qt=!0)}if($.isSkinnedMesh){Ot.setOptional(E,$,"bindMatrix"),Ot.setOptional(E,$,"bindMatrixInverse");const qt=$.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Ot.setValue(E,"boneTexture",qt.boneTexture,C))}$.isBatchedMesh&&(Ot.setOptional(E,$,"batchingTexture"),Ot.setValue(E,"batchingTexture",$._matricesTexture,C),Ot.setOptional(E,$,"batchingIdTexture"),Ot.setValue(E,"batchingIdTexture",$._indirectTexture,C),Ot.setOptional(E,$,"batchingColorTexture"),$._colorsTexture!==null&&Ot.setValue(E,"batchingColorTexture",$._colorsTexture,C));const Re=mt.morphAttributes;if((Re.position!==void 0||Re.normal!==void 0||Re.color!==void 0)&&re.update($,mt,_i),(st||We.receiveShadow!==$.receiveShadow)&&(We.receiveShadow=$.receiveShadow,Ot.setValue(E,"receiveShadow",$.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(fe.envMap.value=Ae,fe.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Z.environment!==null&&(fe.envMapIntensity.value=Z.environmentIntensity),st&&(Ot.setValue(E,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&As(fe,Qt),Jt&&nt.fog===!0&&Q.refreshFogUniforms(fe,Jt),Q.refreshMaterialUniforms(fe,nt,X,vt,p.state.transmissionRenderTarget[R.id]),Bc.upload(E,Kn(We),fe,C)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Bc.upload(E,Kn(We),fe,C),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ot.setValue(E,"center",$.center),Ot.setValue(E,"modelViewMatrix",$.modelViewMatrix),Ot.setValue(E,"normalMatrix",$.normalMatrix),Ot.setValue(E,"modelMatrix",$.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const qt=nt.uniformsGroups;for(let Xe=0,je=qt.length;Xe<je;Xe++){const Oe=qt[Xe];F.update(Oe,_i),F.bind(Oe,_i)}}return _i}function As(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Ns(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,Z,mt){wt.get(R.texture).__webglTexture=Z,wt.get(R.depthTexture).__webglTexture=mt;const nt=wt.get(R);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=mt===void 0,nt.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){const mt=wt.get(R);mt.__webglFramebuffer=Z,mt.__useDefaultFramebuffer=Z===void 0};const Ui=E.createFramebuffer();this.setRenderTarget=function(R,Z=0,mt=0){L=R,I=Z,D=mt;let nt=!0,$=null,Jt=!1,ve=!1;if(R){const Ae=wt.get(R);if(Ae.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(E.FRAMEBUFFER,null),nt=!1;else if(Ae.__webglFramebuffer===void 0)C.setupRenderTarget(R);else if(Ae.__hasExternalTextures)C.rebindTextures(R,wt.get(R.texture).__webglTexture,wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const an=R.depthTexture;if(Ae.__boundDepthTexture!==an){if(an!==null&&wt.has(an)&&(R.width!==an.image.width||R.height!==an.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(R)}}const on=R.texture;(on.isData3DTexture||on.isDataArrayTexture||on.isCompressedArrayTexture)&&(ve=!0);const Ke=wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[Z])?$=Ke[Z][mt]:$=Ke[Z],Jt=!0):R.samples>0&&C.useMultisampledRTT(R)===!1?$=wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?$=Ke[mt]:$=Ke,N.copy(R.viewport),W.copy(R.scissor),G=R.scissorTest}else N.copy(Nt).multiplyScalar(X).floor(),W.copy(se).multiplyScalar(X).floor(),G=_e;if(mt!==0&&($=Ui),Pt.bindFramebuffer(E.FRAMEBUFFER,$)&&nt&&Pt.drawBuffers(R,$),Pt.viewport(N),Pt.scissor(W),Pt.setScissorTest(G),Jt){const Ae=wt.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae.__webglTexture,mt)}else if(ve){const Ae=wt.get(R.texture),on=Z;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ae.__webglTexture,mt,on)}else if(R!==null&&mt!==0){const Ae=wt.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ae.__webglTexture,mt)}A=-1},this.readRenderTargetPixels=function(R,Z,mt,nt,$,Jt,ve){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Xt=Xt[ve]),Xt){Pt.bindFramebuffer(E.FRAMEBUFFER,Xt);try{const Ae=R.texture,on=Ae.format,Ke=Ae.type;if(!Bt.textureFormatReadable(on)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-nt&&mt>=0&&mt<=R.height-$&&E.readPixels(Z,mt,nt,$,Ie.convert(on),Ie.convert(Ke),Jt)}finally{const Ae=L!==null?wt.get(L).__webglFramebuffer:null;Pt.bindFramebuffer(E.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(R,Z,mt,nt,$,Jt,ve){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Xt=Xt[ve]),Xt){const Ae=R.texture,on=Ae.format,Ke=Ae.type;if(!Bt.textureFormatReadable(on))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-nt&&mt>=0&&mt<=R.height-$){Pt.bindFramebuffer(E.FRAMEBUFFER,Xt);const an=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,an),E.bufferData(E.PIXEL_PACK_BUFFER,Jt.byteLength,E.STREAM_READ),E.readPixels(Z,mt,nt,$,Ie.convert(on),Ie.convert(Ke),0);const Un=L!==null?wt.get(L).__webglFramebuffer:null;Pt.bindFramebuffer(E.FRAMEBUFFER,Un);const zn=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await pg(E,zn,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,an),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Jt),E.deleteBuffer(an),E.deleteSync(zn),Jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,mt=0){R.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);const nt=Math.pow(2,-mt),$=Math.floor(R.image.width*nt),Jt=Math.floor(R.image.height*nt),ve=Z!==null?Z.x:0,Xt=Z!==null?Z.y:0;C.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,mt,0,0,ve,Xt,$,Jt),Pt.unbindTexture()};const ys=E.createFramebuffer(),zi=E.createFramebuffer();this.copyTextureToTexture=function(R,Z,mt=null,nt=null,$=0,Jt=null){R.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,R=arguments[1],Z=arguments[2],Jt=arguments[3]||0,mt=null),Jt===null&&($!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Jt=$,$=0):Jt=0);let ve,Xt,Ae,on,Ke,an,Un,zn,En;const li=R.isCompressedTexture?R.mipmaps[Jt]:R.image;if(mt!==null)ve=mt.max.x-mt.min.x,Xt=mt.max.y-mt.min.y,Ae=mt.isBox3?mt.max.z-mt.min.z:1,on=mt.min.x,Ke=mt.min.y,an=mt.isBox3?mt.min.z:0;else{const Re=Math.pow(2,-$);ve=Math.floor(li.width*Re),Xt=Math.floor(li.height*Re),R.isDataArrayTexture?Ae=li.depth:R.isData3DTexture?Ae=Math.floor(li.depth*Re):Ae=1,on=0,Ke=0,an=0}nt!==null?(Un=nt.x,zn=nt.y,En=nt.z):(Un=0,zn=0,En=0);const Nn=Ie.convert(Z.format),We=Ie.convert(Z.type);let Jn;Z.isData3DTexture?(C.setTexture3D(Z,0),Jn=E.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(C.setTexture2DArray(Z,0),Jn=E.TEXTURE_2D_ARRAY):(C.setTexture2D(Z,0),Jn=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,Z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,Z.unpackAlignment);const An=E.getParameter(E.UNPACK_ROW_LENGTH),_i=E.getParameter(E.UNPACK_IMAGE_HEIGHT),H=E.getParameter(E.UNPACK_SKIP_PIXELS),st=E.getParameter(E.UNPACK_SKIP_ROWS),Qt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,li.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,li.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,on),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ke),E.pixelStorei(E.UNPACK_SKIP_IMAGES,an);const Ot=R.isDataArrayTexture||R.isData3DTexture,fe=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){const Re=wt.get(R),qt=wt.get(Z),Xe=wt.get(Re.__renderTarget),je=wt.get(qt.__renderTarget);Pt.bindFramebuffer(E.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Pt.bindFramebuffer(E.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Oe=0;Oe<Ae;Oe++)Ot&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,wt.get(R).__webglTexture,$,an+Oe),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,wt.get(Z).__webglTexture,Jt,En+Oe)),E.blitFramebuffer(on,Ke,ve,Xt,Un,zn,ve,Xt,E.DEPTH_BUFFER_BIT,E.NEAREST);Pt.bindFramebuffer(E.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||wt.has(R)){const Re=wt.get(R),qt=wt.get(Z);Pt.bindFramebuffer(E.READ_FRAMEBUFFER,ys),Pt.bindFramebuffer(E.DRAW_FRAMEBUFFER,zi);for(let Xe=0;Xe<Ae;Xe++)Ot?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.__webglTexture,$,an+Xe):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Re.__webglTexture,$),fe?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,qt.__webglTexture,Jt,En+Xe):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,qt.__webglTexture,Jt),$!==0?E.blitFramebuffer(on,Ke,ve,Xt,Un,zn,ve,Xt,E.COLOR_BUFFER_BIT,E.NEAREST):fe?E.copyTexSubImage3D(Jn,Jt,Un,zn,En+Xe,on,Ke,ve,Xt):E.copyTexSubImage2D(Jn,Jt,Un,zn,on,Ke,ve,Xt);Pt.bindFramebuffer(E.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else fe?R.isDataTexture||R.isData3DTexture?E.texSubImage3D(Jn,Jt,Un,zn,En,ve,Xt,Ae,Nn,We,li.data):Z.isCompressedArrayTexture?E.compressedTexSubImage3D(Jn,Jt,Un,zn,En,ve,Xt,Ae,Nn,li.data):E.texSubImage3D(Jn,Jt,Un,zn,En,ve,Xt,Ae,Nn,We,li):R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Jt,Un,zn,ve,Xt,Nn,We,li.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Jt,Un,zn,li.width,li.height,Nn,li.data):E.texSubImage2D(E.TEXTURE_2D,Jt,Un,zn,ve,Xt,Nn,We,li);E.pixelStorei(E.UNPACK_ROW_LENGTH,An),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,_i),E.pixelStorei(E.UNPACK_SKIP_PIXELS,H),E.pixelStorei(E.UNPACK_SKIP_ROWS,st),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Qt),Jt===0&&Z.generateMipmaps&&E.generateMipmap(Jn),Pt.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,mt=null,nt=null,$=0){return R.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,nt=arguments[1]||null,R=arguments[2],Z=arguments[3],$=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,mt,nt,$)},this.initRenderTarget=function(R){wt.get(R).__webglFramebuffer===void 0&&C.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){I=0,D=0,L=null,Pt.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=hi._getDrawingBufferColorSpace(t),e.unpackColorSpace=hi._getUnpackColorSpace()}}const op={type:"change"},pf={type:"start"},Jp={type:"end"},Tc=new Yc,ap=new Ha,ky=Math.cos(70*ue.DEG2RAD),ms=new v,uo=2*Math.PI,Ci={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zh=1e-6;class Wy extends o_{constructor(t,e=null){super(t,e),this.state=Ci.NONE,this.enabled=!0,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$r.ROTATE,MIDDLE:$r.DOLLY,RIGHT:$r.PAN},this.touches={ONE:Kr.ROTATE,TWO:Kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new Di,this._lastTargetPosition=new v,this._quat=new Di().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hu,this._sphericalDelta=new Hu,this._scale=1,this._panOffset=new v,this._rotateStart=new nn,this._rotateEnd=new nn,this._rotateDelta=new nn,this._panStart=new nn,this._panEnd=new nn,this._panDelta=new nn,this._dollyStart=new nn,this._dollyEnd=new nn,this._dollyDelta=new nn,this._dollyDirection=new v,this._mouse=new nn,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qy.bind(this),this._onPointerDown=Xy.bind(this),this._onPointerUp=Yy.bind(this),this._onContextMenu=t1.bind(this),this._onMouseWheel=jy.bind(this),this._onKeyDown=$y.bind(this),this._onTouchStart=Jy.bind(this),this._onTouchMove=Qy.bind(this),this._onMouseDown=Zy.bind(this),this._onMouseMove=Ky.bind(this),this._interceptControlDown=e1.bind(this),this._interceptControlUp=n1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(op),this.update(),this.state=Ci.NONE}update(t=null){const e=this.object.position;ms.copy(e).sub(this.target),ms.applyQuaternion(this._quat),this._spherical.setFromVector3(ms),this.autoRotate&&this.state===Ci.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=uo:n>Math.PI&&(n-=uo),s<-Math.PI?s+=uo:s>Math.PI&&(s-=uo),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(ms.setFromSpherical(this._spherical),ms.applyQuaternion(this._quatInverse),e.copy(this.target).add(ms),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=ms.length();a=this._clampDistance(r*this._scale);const c=r-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const r=new v(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const u=new v(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(r),this.object.updateMatrixWorld(),a=ms.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<ky?this.object.lookAt(this.target):(ap.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(ap,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zh||this._lastTargetPosition.distanceToSquared(this.target)>Zh?(this.dispatchEvent(op),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?uo/60*this.autoRotateSpeed*t:uo/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ms.setFromMatrixColumn(e,0),ms.multiplyScalar(-t),this._panOffset.add(ms)}_panUp(t,e){this.screenSpacePanning===!0?ms.setFromMatrixColumn(e,1):(ms.setFromMatrixColumn(e,0),ms.crossVectors(this.object.up,ms)),ms.multiplyScalar(t),this._panOffset.add(ms)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ms.copy(s).sub(this.target);let o=ms.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,a=n.width,r=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(uo*this._rotateDelta.x/e.clientHeight),this._rotateUp(uo*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-uo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(uo*this._rotateDelta.x/e.clientHeight),this._rotateUp(uo*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nn,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Xy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function qy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jp),this.state=Ci.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ci.DOLLY;break;case $r.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ci.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ci.ROTATE}break;case $r.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ci.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ci.PAN}break;default:this.state=Ci.NONE}this.state!==Ci.NONE&&this.dispatchEvent(pf)}function Ky(i){switch(this.state){case Ci.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ci.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ci.NONE||(i.preventDefault(),this.dispatchEvent(pf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jp))}function $y(i){this.enabled!==!1&&this._handleKeyDown(i)}function Jy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Kr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ci.TOUCH_ROTATE;break;case Kr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ci.TOUCH_PAN;break;default:this.state=Ci.NONE}break;case 2:switch(this.touches.TWO){case Kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ci.TOUCH_DOLLY_PAN;break;case Kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ci.TOUCH_DOLLY_ROTATE;break;default:this.state=Ci.NONE}break;default:this.state=Ci.NONE}this.state!==Ci.NONE&&this.dispatchEvent(pf)}function Qy(i){switch(this._trackPointer(i),this.state){case Ci.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ci.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ci.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ci.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ci.NONE}}function t1(i){this.enabled!==!1&&i.preventDefault()}function e1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function i1(i){const t=new Fl(2200,32,24),e=new zs({side:io,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new xt("#2e61ad")},uHorizon:{value:new xt("#d2e2f2")},uSunGlow:{value:new xt("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new Je(t,e)}function rp(i,t,e,n,s,o={}){var f,d;i.colorSpace=Do,i.wrapS=no,i.wrapT=no,t.colorSpace=Do,t.wrapS=no,t.wrapT=no,e&&(e.colorSpace=Do,e.wrapS=no,e.wrapT=no),n&&(n.colorSpace=Ls,n.wrapS=no,n.wrapT=no);const a=((f=o.sharedUniforms)==null?void 0:f.sunDirUniform)||{value:s.clone().normalize()},r=((d=o.sharedUniforms)==null?void 0:d.snowMixUniform)||{value:1},c=o.surfUvTransform||new Si(1,1,0,0),u=new Gn({color:16777215,normalMap:i,normalMapType:Pp,normalScale:new nn(1,1),roughness:.58,metalness:.02});return u.userData.sunDirUniform=a,u.userData.snowMixUniform=r,u.customProgramCacheKey=()=>"snow_terrain_season_v2",u.onBeforeCompile=m=>{m.uniforms.uSurfaceMap={value:t},m.uniforms.uRoadMap={value:e},m.uniforms.uSummerMap={value:n},m.uniforms.uSunDir=a,m.uniforms.uSnowMix=r,m.uniforms.uSurfUvTransform={value:c},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec4 uSurfUvTransform;
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSurfUv = uv * uSurfUvTransform.xy + uSurfUvTransform.zw;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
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
        vec3 winterCol = vec3(0.0);

        if (snowCoverage > 0.001) {
          float tireRut = exp(-pow((roadDistM - 1.1) / 0.52, 2.0)) * roadActive;
          float roadCenter = exp(-pow(roadDistM / 0.62, 2.0)) * roadActive;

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
          winterRough = mix(winterRough, 0.78, surf.g * 0.4);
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
        #include <dithering_fragment>`)},u}function s1(){const i={value:0},t=new Gn({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function o1(i=!1){const t={value:1},e={value:1},n=new Gn({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:Fo});return n.userData.treeSnowUniform=t,n.userData.treeScaleUniform=e,n.customProgramCacheKey=()=>i?"spruce_season_exp_v1":"spruce_season_v1",n.onBeforeCompile=s=>{s.uniforms.uTreeSnow=t,s.uniforms.uTreeScale=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},n}function a1(i=null){const t=i||{value:1},e=new Gn({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function r1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let u=0;u<650;u++){const f=a()*256,d=a()*256,m=1+a()*5,g=4+a()*24;a()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):a()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(f,d,m,g),s.fillRect(f,d,m,g)}const r=new Wc(t);r.wrapS=Ma,r.wrapT=Ma,r.colorSpace=Ls;const c=new Wc(n);return c.wrapS=Ma,c.wrapT=Ma,new Gn({map:r,roughnessMap:c,roughness:.72,metalness:.38})}function l1(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64),s=n.data,o=Math.PI*2;for(let u=0;u<64;u++){const f=u/64*o;for(let d=0;d<64;d++){const m=d/64*o,g=Math.sin(m*2+Math.sin(f*2)*1.1),M=Math.cos(m*3-f*2+.7),S=Math.sin(f*4+Math.cos(m*2)*1.3),_=.72+.14*g+.08*M+.06*S,p=Math.max(0,Math.min(255,Math.round(_*255))),T=(u*64+d)*4;s[T]=p,s[T+1]=p,s[T+2]=p,s[T+3]=255}}e.putImageData(n,0,0);const a=new Wc(t);a.wrapS=Ma,a.wrapT=Ma,a.colorSpace=Do,a.magFilter=Is,a.minFilter=Is;const r={value:0},c=new ea({color:16777215,transparent:!0,opacity:.62,depthWrite:!1,side:Fo,fog:!0});return c.userData.timeUniform=r,c.customProgramCacheKey=()=>"ghost_spectral_v1",c.onBeforeCompile=u=>{u.uniforms.uGhostTex={value:a},u.uniforms.uGhostTime=r,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
        vGhostViewDir = normalize(-(viewMatrix * gWorldPos).xyz);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`)},c}function c1({sunDirUniform:i=null,snowMixUniform:t=null}={}){return new zs({uniforms:{uSunDir:i||{value:new v(.5,.7,.5).normalize()},uSunIntensity:{value:1.4},uSnowMix:t||{value:1},uFogColor:{value:new xt("#d2e2f2")},uFogDensity:{value:68e-5},uTint:{value:new xt("#ffffff")}},vertexShader:`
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
    `,transparent:!0,blending:mr,depthTest:!0,depthWrite:!1,side:Fo,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const Mn=new Sn().makeScale(0,0,0);function h1({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new Qr,o=new Qr,a=new Qr,r=new Sn,c=new Sn,u=new v,f=new Yo,d={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function m(y){y.updateMatrixWorld(),y.matrixWorldInverse.copy(y.matrixWorld).invert(),u.setFromMatrixPosition(y.matrixWorld);const U=(I,D,L)=>{const A=Math.min(D,y.fov+I),w=y.near*Math.tan(ue.degToRad(.5*A))/y.zoom,N=2*w,W=y.aspect*N,G=-.5*W;r.makePerspective(G,G+W,w,w-N,y.near,y.far),c.multiplyMatrices(r,y.matrixWorldInverse),L.setFromProjectionMatrix(c)};U(i,135,s),U(t,145,o),U(e,162,a),d.skiersVisible=0,d.skiersCulled=0,d.skiersTrailOnly=0,d.carriersVisible=0,d.carriersCulled=0,d.wheelsVisible=0,d.wheelsCulled=0,d.treeChunksVisible=0,d.treeChunksCulled=0,d.treesVisible=0,d.treesCulled=0}function g(y,U=.6){return f.set(y,U),s.intersectsSphere(f)}function M(y,U=1.2){return f.set(y,U),o.intersectsSphere(f)}function S(y){return s.intersectsBox(y)}function _(y){return a.intersectsBox(y)||y.distanceToPoint(u)<=n}function p(y,U=1.4){return f.set(y,U),a.intersectsSphere(f)||T(y,n+U)}function T(y,U){const I=y.x-u.x,D=y.y-u.y,L=y.z-u.z;return I*I+D*D+L*L<=U*U}function P(){return{...d}}return{camPos:u,stats:d,updateFromCamera:m,isInVisualView:g,isInTrailView:M,isBoxInVisualView:S,isBoxInForestView:_,isInForestView:p,isWithinDist:T,getStats:P}}const Wu={CENTER_1:!1,CENTER_2:!0};function lp(i,t,e,n,s,o,a,r){const c=t.pos[0]-e.x*o,u=t.pos[2]-e.z*o,f=t.pos[0]-e.x*a,d=t.pos[2]-e.z*a,m=s+.18,g=c-n.x*m,M=u-n.z*m,S=c+n.x*m,_=u+n.z*m,p=f-n.x*m,T=d-n.z*m,P=f+n.x*m,y=d+n.z*m,U=r?r(g,M):t.pos[1],I=r?r(S,_):t.pos[1],D=r?r(p,T):t.pos[1],L=r?r(P,y):t.pos[1],A=Math.min(U,I)-.02,w=.5*(D+L)+.36,N=Math.min(D,L)-.26,W=[g,A,M],G=[S,A,_],K=[p,w,T],et=[P,w,y],q=[p,N,T],vt=[P,N,y],X=new Float32Array([...W,...G,...et,...W,...et,...K,...q,...K,...et,...q,...et,...vt,...W,...K,...q,...G,...vt,...et,...W,...vt,...G,...W,...q,...vt]),ht=new ti;return ht.setAttribute("position",new qe(X,3)),ht.setAttribute("uv",new qe(new Float32Array(48),2)),ht.computeVertexNormals(),i.push(ht),{topStationPos:new v(t.pos[0],t.pos[1],t.pos[2]),tVec:e.clone(),rightVec:n.clone(),startOffsetU:o,endOffsetU:a,halfW:m,yStart:A,yEndTop:w}}function Ws(i){let t=0,e=0;for(const f of i)t+=f.attributes.position.count,e+=f.index?f.index.count:f.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),a=new Uint32Array(e);let r=0,c=0;for(const f of i){const d=f.attributes.position.array,m=f.attributes.normal.array,g=f.attributes.uv?f.attributes.uv.array:null,M=f.attributes.position.count;if(n.set(d,r*3),s.set(m,r*3),g&&o.set(g,r*2),f.index){const S=f.index.array;for(let _=0;_<S.length;_++)a[c+_]=S[_]+r;c+=S.length}else{for(let S=0;S<M;S++)a[c+S]=r+S;c+=M}r+=M}const u=new ti;return u.setAttribute("position",new qe(n,3)),u.setAttribute("normal",new qe(s,3)),u.setAttribute("uv",new qe(o,2)),u.setIndex(new qe(a,1)),u}function Ti(i,t,e,n,s,o=6){const a=new v().subVectors(e,t),r=a.length();if(r<1e-4)return;const c=new Ei(s,n,r,o),u=new v().addVectors(t,e).multiplyScalar(.5),f=new Di().setFromUnitVectors(new v(0,1,0),a.clone().normalize()),d=new Sn().compose(u,f,new v(1,1,1));c.applyMatrix4(d),i.push(c)}function Ro(i,t,e,n,s,o,a,r,c=0){const u=new Be(o,a,r);c!==0&&u.rotateZ(c),u.translate(e,n,s),u.applyMatrix4(t),i.push(u)}function Kh(i,t,e,n,s,o){const a=new v().subVectors(e,t),r=a.length();if(r<1e-4)return;const c=a.normalize(),u=o.clone().addScaledVector(c,-o.dot(c));u.lengthSq()<1e-6&&u.set(0,0,1),u.normalize();const f=new v().crossVectors(c,u).normalize();u.crossVectors(f,c).normalize();const d=new v().addVectors(t,e).multiplyScalar(.5),m=new Sn().makeBasis(f,c,u);m.setPosition(d);const g=new Be(n,r,s);g.applyMatrix4(m),i.push(g)}function jh(i,t,e,n,s,o,a,r,c,u=!0){const f=t-o.x*a,d=e-o.z*a,m=t+o.x*a,g=e+o.z*a,M=t-o.x*r,S=e-o.z*r,_=t+o.x*r,p=e+o.z*r,T=c?c(M,S):n,P=c?c(_,p):n,y=new v(f,s,d),U=new v(m,s,g),I=new v(M,T-.32,S),D=new v(_,P-.32,p);if(Ti(i,I,y,.056,.042,4),Ti(i,D,U,.056,.042,4),Ti(i,y,U,.044,.044,4),u){const L=y.clone().lerp(U,.28),A=U.clone().lerp(y,.28),w=y.clone().lerp(I,Math.min(.45,.26/Math.max(.4,y.y-I.y))),N=U.clone().lerp(D,Math.min(.45,.26/Math.max(.4,U.y-D.y)));Ti(i,w,L,.02,.02,4),Ti(i,N,A,.02,.02,4)}return{lTop:y,rTop:U}}function u1(i,t,e,n=null,s={}){const{sampleTerrainNormal:o=null,snowMixUniform:a=null,sunDirUniform:r=null,centerConfig:c=Wu}=s,u=new Set([2,3,4,6]),f=.55,d=4.55,m=3.65,g=1.6,M=.7,S=new Ts,_=[],p=[],T=[],P=[],y=[],U=[],I=[],D=[],L=[],A=[],w=[],N=[],W=[],G=[],K=[],et=new Gn({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),q=new Gn({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),vt=new Gn({color:4482634,roughness:.64,metalness:.28,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),X=new Gn({color:9740186,roughness:.5,metalness:.48,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),ht=new Gn({color:2500910,roughness:.55,metalness:.65}),Et=new Gn({color:3356477,roughness:.65,metalness:.45}),Nt=24,se={value:Array.from({length:Nt},()=>new nn(99999,99999))},_e={value:0};if(s!=null&&s.enableExpPoleShader){const H=(st,Qt)=>{const Ot=st.onBeforeCompile;st.customProgramCacheKey=()=>`pole_black_${Qt}_v1`,st.onBeforeCompile=(fe,Re)=>{Ot&&Ot(fe,Re),fe.uniforms.uBlackPoles=se,fe.uniforms.uBlackPoleCount=_e,fe.vertexShader=fe.vertexShader.replace("#include <common>",`#include <common>
            varying vec2 vPoleWorldXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vec4 poleWPos = vec4(transformed, 1.0);
            #ifdef USE_INSTANCING
              poleWPos = instanceMatrix * poleWPos;
            #endif
            vPoleWorldXZ = (modelMatrix * poleWPos).xz;`),fe.fragmentShader=fe.fragmentShader.replace("#include <common>",`#include <common>
            uniform vec2 uBlackPoles[${Nt}];
            uniform int uBlackPoleCount;
            varying vec2 vPoleWorldXZ;`).replace("#include <color_fragment>",`#include <color_fragment>
            for (int i = 0; i < ${Nt}; i++) {
              if (i >= uBlackPoleCount) break;
              if (distance(vPoleWorldXZ, uBlackPoles[i]) < 0.72) {
                diffuseColor.rgb = vec3(0.015, 0.015, 0.02);
                break;
              }
            }`)}};H(et,"blue"),H(q,"red"),H(vt,"green"),H(X,"silver"),H(Et,"wheel")}function Mt(H,st){if(!(s!=null&&s.enableExpPoleShader))return;const Qt=_e.value;for(let Ot=0;Ot<Qt;Ot++){const fe=se.value[Ot];if((fe.x-H)*(fe.x-H)+(fe.y-st)*(fe.y-st)<.09)return}Qt<Nt&&(se.value[Qt].set(H,st),_e.value=Qt+1)}const oe=new Gn({color:15231511,roughness:.48,metalness:.12}),de=new Gn({color:16777215,roughness:.46,metalness:.24}),me=new Gn({color:5520426,roughness:.86,metalness:.03}),Kt=new Gn({color:15857404,roughness:.62,metalness:.02}),xe={value:1},pe=new Gn({color:13216126,roughness:.84,metalness:.02,flatShading:!0});pe.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",pe.onBeforeCompile=H=>{H.uniforms.uRampSnow=xe,H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)};const ke=[],ae=new v(0,1,0),Te=new Sn,E=new Sn;for(const H of i){const st=H.type==="chair_lift",Qt=H.type==="rope_tow",Ot=H.style==="tilted_green",fe=H.id===1?!c.CENTER_1:H.id===8?!c.CENTER_2:!!H.inactive,Re=H.id===4,qt=!st&&!Qt&&u.has(H.id),Xe=Re?w:_,je=Re?w:y,Oe=Re?N:U,$e=Re?w:D,Cn=Re?K:W,tn=st?1.85:Qt?.25:1.5,kn=st?.27:Qt?.15:Ot?.21:.22,Ze=st?.085:.062,dn=st?.055:.04,en=H.pylons.map(ei=>({...ei,pos:[...ei.pos]}));let ze=0;if(qt&&en.length>=2){const ei=en[1].pos[0]-en[0].pos[0],Ve=en[1].pos[2]-en[0].pos[2],Wn=Math.hypot(ei,Ve)||1,Ki=ei/Wn,Qn=Ve/Wn;en[0].pos[0]-=Ki*f,en[0].pos[2]-=Qn*f,e&&(en[0].pos[1]=e(en[0].pos[0],en[0].pos[2])),ze=f}const Ne=[],rn=[],Gi=[];let xn=null,Fn=null,ts=null,wi=null,Ys=null;for(let ei=0;ei<en.length;ei++){const Ve=en[ei],Wn=st&&!!Ve.is_mid_station,Ki=st&&ei===en.length-1,Qn=!st&&!Qt,os=Qn&&!!Ve.is_station,Bs=Wn?.88:Ki?tn*.5*1.16:Qt?ei===0?.25:.24:Ot?os?ei===0?H.id===8?.6:1:.95:Ve.is_entry?H.id===8?1.08*.8:1.08:tn*.9:os?qt?tn/1.5*.7:tn/1.5:Qn?tn*.9:tn,Ss=Qt&&e?e(Ve.pos[0],Ve.pos[2]):Ve.pos[1],Pn=new v(Ve.pos[0],Ss+Bs,Ve.pos[2]);st&&Gi.push(new v(Pn.x,Pn.y+.035,Pn.z));const ji=Math.max(0,ei-1),hs=Math.min(en.length-1,ei+1),wn=new v(en[hs].pos[0]-en[ji].pos[0],0,en[hs].pos[2]-en[ji].pos[2]).normalize(),fi=new v(-wn.z,0,wn.x),Li=Pn.clone().addScaledVector(fi,-kn),ws=Pn.clone().addScaledVector(fi,kn);if(ei===0&&(Fn=wn.clone(),ts=fi.clone()),ei===en.length-1&&(wi=wn.clone(),Ys=fi.clone()),st){const Xn=Wn?Ze*.5:Ze,Dn=Wn?dn*.5:dn,vi=new v(Ve.pos[0],Ve.pos[1]-.18,Ve.pos[2]),$i=Pn.clone().add(new v(0,-.14,0));Ti(_,vi,$i,Xn,Dn*1.04,6);const Mi=Pn.clone().add(new v(0,.03,0));Ti(p,$i,Mi,Dn*1.08,Dn*1.04,6),Ti(p,Li,ws,Wn?.024:.03,Wn?.024:.03,5);const ao=Pn.clone().add(new v(0,Wn?-.28:-.35,0)),si=Wn?.015:.019;Ti(p,ao,Li.clone().lerp(Pn,.25),si,si,4),Ti(p,ao,ws.clone().lerp(Pn,.25),si,si,4)}else if(Ot&&Ve.is_station){const Xn=e?e(Ve.pos[0],Ve.pos[2]):Ve.pos[1],Dn=new v(Ve.pos[0],Xn-.32,Ve.pos[2]),vi=new v(Ve.pos[0],Pn.y-.1,Ve.pos[2]);Kh(T,Dn,vi,.14,.14,wn),Te.makeBasis(fi.clone().negate(),ae,wn),E.makeTranslation(Ve.pos[0],Pn.y-.17,Ve.pos[2]);const $i=E.clone().multiply(Te);Ro(T,$i,0,0,0,.26,.16,.28),H.id===8&&ei===en.length-1&&(xn=lp(I,Ve,wn,fi,kn,g,M,e))}else if(Ot){const vi=Ve.pos[0]+fi.x*.21,$i=Ve.pos[2]+fi.z*.21,Mi=e?e(vi,$i):Ve.pos[1],ao=new v(vi,Mi-.3,$i),si=new v(Ve.pos[0]+fi.x*-.11,Pn.y-.03,Ve.pos[2]+fi.z*-.11);Kh(T,ao,si,.095,.125,wn),Te.makeBasis(fi.clone().negate(),ae,wn),E.makeTranslation(vi,Mi+.02,$i),Ro(D,E.clone().multiply(Te),0,0,0,.14,.12,.16);const Ks=kn+.055,ro=Pn.clone().addScaledVector(fi,-Ks),us=Pn.clone().addScaledVector(fi,Ks);Kh(P,ro,us,.052,.064,wn),E.makeTranslation(si.x,Pn.y+.025,si.z),Ro(P,E.clone().multiply(Te),0,0,0,.15,.048,.088)}else if(!Qt&&Ve.is_station){const Xn=Pn.y+.06,Dn=.24,vi=kn+.13,$i=vi+.12,Mi=jh(Xe,Ve.pos[0]+wn.x*Dn,Ve.pos[2]+wn.z*Dn,Ve.pos[1],Xn,fi,vi,$i,e,!1),ao=jh(Xe,Ve.pos[0]-wn.x*Dn,Ve.pos[2]-wn.z*Dn,Ve.pos[1],Xn,fi,vi,$i,e,!1);Ti(Xe,Mi.lTop,ao.lTop,.04,.04,4),Ti(Xe,Mi.rTop,ao.rTop,.04,.04,4),Te.makeBasis(fi.clone().negate(),ae,wn),E.makeTranslation(Ve.pos[0],Xn+.03,Ve.pos[2]);const si=E.clone().multiply(Te),Ks=.44,ro=vi*1.48,us=Dn*2+.3,Eo=Math.cos(Ks)*ro*.5,js=Math.sin(Ks)*ro*.5;Ro(je,si,-Eo,js,0,ro,.028,us,Ks),Ro(je,si,Eo,js,0,ro,.028,us,-Ks),Ro(Oe,si,-Eo,js+.036,0,ro*1.04,.052,us+.03,Ks),Ro(Oe,si,Eo,js+.036,0,ro*1.04,.052,us+.03,-Ks),Ro(Oe,si,0,js*2+.044,0,.09,.048,us+.03,0),H.id===3&&ei===en.length-1&&(xn=lp(I,Ve,wn,fi,kn,d,m,e))}else if(Qt){Te.makeBasis(fi.clone().negate(),ae,wn),E.makeTranslation(Ve.pos[0],Ss,Ve.pos[2]);const Xn=E.clone().multiply(Te);ei===0?(Ro(_,Xn,0,.04,.02,.22,.2,.26),Ro(D,Xn,0,.146,.02,.23,.015,.27),Ro(_,Xn,0,.05,.16,.13,.2,.12)):Ro(_,Xn,0,.035,-.02,.19,.18,.22),Ti(P,new v(Ve.pos[0],Ss+.08,Ve.pos[2]),new v(Ve.pos[0],Pn.y-.012,Ve.pos[2]),.028,.024,6)}else{const Xn=(kn+.12)*1.2,Dn=Xn+.12*1.2;jh(Xe,Ve.pos[0],Ve.pos[2],Ve.pos[1],Pn.y,fi,Xn,Dn,e,!0)}if(Ve.is_station&&Ot)G.push({liftIdx:ke.length,pos:new v(Pn.x,Pn.y-.04,Pn.z),radius:kn*.98,wasVisible:!0});else if(Ve.is_station&&Qt)G.push({liftIdx:ke.length,pos:new v(Pn.x,Pn.y-.012,Pn.z),radius:kn*.96,wasVisible:!0});else if(Ve.is_station)Cn.push({liftIdx:ke.length,pos:new v(Pn.x,Pn.y-.07,Pn.z),radius:kn*.95,wasVisible:!0});else if(Wn){const Dn=Pn.y+.02,vi=.05,$i=Dn+vi,Mi=$i+.036,ao=new Di().setFromUnitVectors(new v(1,0,0),fi);for(const si of[Li,ws]){const Ks=new v(si.x-wn.x*.3,Mi,si.z-wn.z*.3),ro=new v(si.x+wn.x*.3,Mi,si.z+wn.z*.3),us=new v(si.x,Pn.y,si.z),Eo=new v(si.x,Mi,si.z);Ti(p,Ks,ro,.017,.017,5),Ti(p,us,Eo,.016,.016,4),Ti(p,us,new v(si.x-wn.x*.2,Mi,si.z-wn.z*.2),.012,.012,4),Ti(p,us,new v(si.x+wn.x*.2,Mi,si.z+wn.z*.2),.012,.012,4);for(let js=-2;js<=2;js++){const ia=js*.15,sa=new Ei(vi,vi,.028,10);sa.rotateZ(Math.PI*.5),sa.applyQuaternion(ao),sa.translate(si.x+wn.x*ia,$i,si.z+wn.z*ia),D.push(sa)}}Ne.push(new v(ws.x-wn.x*.3,Dn,ws.z-wn.z*.3)),Ne.push(new v(ws.x+wn.x*.3,Dn,ws.z+wn.z*.3)),rn.push(new v(Li.x-wn.x*.3,Dn,Li.z-wn.z*.3)),rn.push(new v(Li.x+wn.x*.3,Dn,Li.z+wn.z*.3))}else for(const Xn of[Li,ws]){const Dn=new Ei(.055,.055,.03,10);Dn.rotateZ(Math.PI*.5);const vi=new Di().setFromUnitVectors(new v(1,0,0),fi);Dn.applyQuaternion(vi),Dn.translate(Xn.x,st||Qt?Xn.y:Xn.y-.04,Xn.z),$e.push(Dn)}if(!Wn){const Xn=st?.02:Qt?0:-.02,Dn=Ot?Li:ws,vi=Ot?ws:Li;Ne.push(Dn.clone().add(new v(0,Xn,0))),rn.push(vi.clone().add(new v(0,Xn,0)))}}const xi=(ei,Ve=.013,Wn=L,Ki=!1)=>{const Qn=[];let os=0;const Bs=[0];for(let Ss=0;Ss<ei.length-1;Ss++){const Pn=ei[Ss],ji=ei[Ss+1],hs=Pn.distanceTo(ji),wn=4;for(let fi=0;fi<wn;fi++){const Li=fi/wn,ws=(fi+1)/wn,Xn=new v().lerpVectors(Pn,ji,Li),Dn=new v().lerpVectors(Pn,ji,ws),vi=Ki||hs<1.5?0:.14*Math.min(hs/10,1.4),$i=vi*Math.sin(Math.PI*Li),Mi=vi*Math.sin(Math.PI*ws);Xn.y-=$i,Dn.y-=Mi,Ti(Wn,Xn,Dn,Ve,Ve,4),Qn.length===0&&Qn.push(Xn.clone()),os+=Xn.distanceTo(Dn),Qn.push(Dn.clone()),Bs.push(os)}}return{samples:Qn,cumLens:Bs,totalLen:os}},so=st?.013/1.5:Qt?.0085:.013,Hi=st?A:Re?w:L,Ni=xi(Ne,so,Hi,Qt),Cs=xi(rn.slice().reverse(),so,Hi,Qt);if(st&&Gi.length>=2)for(let Wn=0;Wn<Gi.length-1;Wn++){const Ki=Gi[Wn],Qn=Gi[Wn+1],os=Ki.distanceTo(Qn),Bs=os<1.5?0:.24*Math.min(os/10,1.4);for(let Ss=0;Ss<6;Ss++){const Pn=Ss/6,ji=(Ss+1)/6,hs=new v().lerpVectors(Ki,Qn,Pn),wn=new v().lerpVectors(Ki,Qn,ji);hs.y-=Bs*Math.sin(Math.PI*Pn),wn.y-=Bs*Math.sin(Math.PI*ji),Ti(A,hs,wn,.013,.013,4)}}const es=new qo;for(const ei of Ni.samples)es.expandByPoint(ei);for(const ei of Cs.samples)es.expandByPoint(ei);es.expandByScalar(st?4:1.8);const Ri=st?2.55:Qt?1.15:1.65*1.5*1.5,fo=Math.max(4,Math.floor(Ni.totalLen/Ri)),po=!st,Zo=Qt,wo=po&&Ne.length>0&&rn.length>0?Ne[Ne.length-1].clone().add(rn[rn.length-1]).multiplyScalar(.5):null,Ko=po&&Ne.length>0&&rn.length>0?Ne[0].clone().add(rn[0]).multiplyScalar(.5):null,Zs=po?Math.PI*kn:0,bo=po?Math.PI*kn:0,oo=po?Ni.totalLen+Zs+Cs.totalLen+bo:0,Fs=st?.62:Qt?.38:.72;ke.push({id:H.id,name:H.name,type:H.type,style:H.style||null,isChair:st,isBabyLift:Zo,isClosedLoop:po,isGhost:Re,isInactive:fe,isReversed:Ot,active:!fe,activeSpeedU:Fs,poleH:tn,crossHalf:kn,upCable:Ni,downCable:Cs,topTurnCenter:wo,topTurnFwd:wi,topTurnRight:Ys,topArcLen:Zs,botTurnCenter:Ko,botTurnFwd:Fn,botTurnRight:ts,botArcLen:bo,loopLen:oo,loopDist:po&&Ot?.29*(oo/(fo*2)):0,bounds:es,nCarriers:fo,speedU:fe?0:Fs,phase:Ot?.29/fo:0,carriers:[],midStation:H.mid_station||null,botExtendU:ze,exitRamp:xn,rampStartOffsetU:H.id===3?d:H.id===8?g:0})}const Y=new Je(Ws(_),et);if(Y.castShadow=!0,Y.receiveShadow=!0,S.add(Y),p.length>0){const H=new Je(Ws(p),q);H.castShadow=!0,H.receiveShadow=!0,S.add(H)}if(T.length>0){const H=new Je(Ws(T),vt);H.castShadow=!0,H.receiveShadow=!0,S.add(H)}if(P.length>0){const H=new Je(Ws(P),X);H.castShadow=!0,H.receiveShadow=!0,S.add(H)}if(y.length>0){const H=new Je(Ws(y),me);H.castShadow=!0,H.receiveShadow=!0,S.add(H)}let zt=null;if(U.length>0&&(zt=new Je(Ws(U),Kt),zt.castShadow=!0,zt.receiveShadow=!0,S.add(zt)),I.length>0){const H=new Je(Ws(I),pe);H.castShadow=!0,H.receiveShadow=!0,S.add(H)}const Bt=new Je(Ws(D),Et);Bt.castShadow=!0,S.add(Bt);const Pt=[new Ei(1,1,.045,10),new Be(1.92,.024,.14),new Be(.14,.024,1.92),new Ei(.24,.24,.075,8)],kt=Ws(Pt),wt=new ii(kt,Et,Math.max(1,W.length));wt.count=W.length,S.add(wt);const C=new ii(kt,X,Math.max(1,G.length));C.count=G.length,S.add(C);const b=n||et;if(w.length>0){const H=new Je(Ws(w),b);S.add(H)}let O=null;N.length>0&&(O=new Je(Ws(N),b),S.add(O));const J=new ii(kt,b,Math.max(1,K.length));if(J.count=K.length,S.add(J),L.length>0){const H=new Je(Ws(L),ht);S.add(H)}if(A.length>0){const H=new Je(Ws(A),ht);H.castShadow=!0,S.add(H)}let ct=0,ut=0,Lt=0,Q=0;for(const H of ke)H.isChair?Q+=H.nCarriers*2:H.isBabyLift?Lt+=H.nCarriers*2:H.isGhost?ut+=H.nCarriers*2:ct+=H.nCarriers*2;const Ft=new Gn({color:9410206,roughness:.58,metalness:.08}),ne=[],Dt=new Ei(.014,.015,.026,6);Dt.translate(0,.012,0),ne.push(Dt);const $t=new Ei(.01,.011,.185,6);$t.translate(0,.105,0),ne.push($t);const Se=new Ei(.013,.014,.024,6);Se.translate(0,.195,0),ne.push(Se);const re=new ii(Ws(ne),Ft,Math.max(1,Lt));re.count=Lt,re.castShadow=!0;const Me=new Ei(.0085,.0085,1,4);Me.translate(0,.5,0);const we=new ii(Me,Et,Math.max(1,ct));we.count=ct;const Ie=new ii(Me,b,Math.max(1,ut));Ie.count=ut;const Qe=new Ei(.0145,.0145,1,5);Qe.translate(0,.5,0);const F=new ii(Qe,oe,Math.max(1,ct));F.count=ct;const Wt=new ii(Qe,b,Math.max(1,ut));Wt.count=ut;const St=new Ei(.015,.015,.3,5);St.rotateZ(Math.PI*.5);const Tt=new ii(St,Et,Math.max(1,ct));Tt.count=ct;const le=new ii(St,b,Math.max(1,ut));le.count=ut;const ce=[];Ti(ce,new v(0,0,-.045),new v(0,0,.045),.015,.015,5),Ti(ce,new v(0,-.025,0),new v(0,-.004,0),.022,.022,6);const Ye=[new v(0,-.008,0),new v(-.088,-.042,0),new v(-.088,-.125,0),new v(.104,-.235,0),new v(.104,-.575,0),new v(.075,-.6,0),new v(-.082,-.6,0)];for(let H=0;H<Ye.length-1;H++)Ti(ce,Ye[H],Ye[H+1],.0115,.0115,5);Ti(ce,new v(-.088,-.575,.062),new v(-.088,-.495,.062),.008,.008,4),Ti(ce,new v(-.088,-.495,.062),new v(-.088,-.495,-.064),.008,.008,4),Ti(ce,new v(-.088,-.575,-.064),new v(-.088,-.415,-.064),.008,.008,4),Ti(ce,new v(.088,-.575,-.064),new v(.088,-.415,-.064),.008,.008,4),Ti(ce,new v(-.088,-.415,-.064),new v(.088,-.415,-.064),.008,.008,4);const vn=new Be(.165,.026,.132);vn.translate(0,-.574,0),ce.push(vn);for(const H of[-.528,-.492,-.456,-.424]){const st=new Be(.16,.022,.018);st.translate(0,H,-.062),ce.push(st)}const gn=new ii(Ws(ce),de,Q);gn.castShadow=!1;const sn=[],Yn=new Be(.05,.04,.09);Yn.translate(0,-.01,0),sn.push(Yn);const mi=[new v(0,-.01,0),new v(-.088,-.08,0),new v(.104,-.235,0),new v(.104,-.575,0)];for(let H=0;H<mi.length-1;H++)Ti(sn,mi[H],mi[H+1],.02,.02,4);const qs=new Be(.175,.036,.145);qs.translate(0,-.574,0),sn.push(qs);const vs=new Be(.175,.145,.03);vs.translate(0,-.482,-.06),sn.push(vs);const Zn=new ea({colorWrite:!1,depthWrite:!1}),Vi=new ii(Ws(sn),Zn,Q);Vi.castShadow=!0,Vi.receiveShadow=!1;const Pi=(H,st)=>{gn.setMatrixAt(H,st),Vi.setMatrixAt(H,st)},ri=()=>{gn.instanceMatrix.needsUpdate=!0,Vi.instanceMatrix.needsUpdate=!0},gi=[new xt("#c9a83f"),new xt("#3c6ca2"),new xt("#b14340")];for(let H=0;H<Q;H++)gn.setColorAt(H,gi[H%3]);gn.instanceColor&&(gn.instanceColor.needsUpdate=!0),S.add(we,F,Tt,Ie,Wt,le,re,gn,Vi);for(const H of[wt,C,J,we,F,Tt,Ie,Wt,le,re,gn,Vi])H.frustumCulled=!1;let Bi=0,Oi=0,Kn=0,In=0;function Ms(H,st){const Qt=H.loopLen,Ot=((st.baseLoopS+H.loopDist)%Qt+Qt)%Qt,fe=H.upCable.totalLen,Re=fe+H.topArcLen,qt=Re+H.downCable.totalLen;st.loopS=Ot,Ot<fe?(st.side="up",st.segU=Ot/Math.max(1e-5,fe)):Ot<Re?(st.side="top_turn",st.segU=(Ot-fe)/Math.max(1e-5,H.topArcLen)):Ot<qt?(st.side="down",st.segU=(Ot-Re)/Math.max(1e-5,H.downCable.totalLen)):(st.side="bot_turn",st.segU=(Ot-qt)/Math.max(1e-5,H.botArcLen))}for(const H of ke)if(H.isClosedLoop){const st=H.nCarriers*2;for(let Qt=0;Qt<st;Qt++){const Ot={baseLoopS:Qt/st*H.loopLen,loopS:0,segU:0,baseU:0,side:"up",curLagU:0,riderS:0,guideRider:null,isGuiding:!1,anim:null,instIdx:H.isBabyLift?Kn++:H.isGhost?Oi++:Bi++,riders:[],isOccupied:!1,barPos:new v,barYaw:0,wasVisible:!0};Ms(H,Ot),Ot.baseU=Ot.side==="up"?Ot.segU:0,H.carriers.push(Ot)}}else for(let st=0;st<H.nCarriers;st++)H.carriers.push({baseU:st/H.nCarriers,side:"up",instIdx:H.isChair?In++:H.isGhost?Oi++:Bi++,riders:[],isOccupied:!1,barPos:new v,barYaw:0,wasVisible:!0}),H.carriers.push({baseU:H.style==="tilted_green"?(st+.41)/H.nCarriers%1:st/H.nCarriers,side:"down",instIdx:H.isChair?In++:H.isGhost?Oi++:Bi++,riders:[],isOccupied:!1,barPos:new v,barYaw:0,wasVisible:!0});{const H=[];for(const st of ke)if(!(st.isChair||st.isBabyLift||st.isGhost||st.isInactive))for(const Qt of st.carriers)H.push(Qt);if(H.length>0){const st=Math.max(1,Math.round(H.length*.03));for(let Qt=0;Qt<st;Qt++){const Ot=Qt+Math.floor(Math.random()*(H.length-Qt)),fe=H[Ot];H[Ot]=H[Qt],fe.isBroken=!0,fe.brokenType=Math.random()<.5?"no_stem_stick":"no_stick"}}}function As(H,st,Qt,Ot){const fe=Math.max(0,Math.min(H.totalLen,st)),Re=H.cumLens;let qt=0,Xe=Re.length-1;for(;qt+1<Xe;){const $e=qt+Xe>>1;Re[$e]<=fe?qt=$e:Xe=$e}const je=Math.max(Re[Xe]-Re[qt],1e-5),Oe=(fe-Re[qt])/je;Qt.lerpVectors(H.samples[qt],H.samples[Xe],Oe),Ot.subVectors(H.samples[Xe],H.samples[qt]).normalize()}function Ns(H,st,Qt,Ot){const fe=(st%1+1)%1*H.totalLen;As(H,fe,Qt,Ot)}function Ui(H,st,Qt){const Ot=e?e(st,Qt):0,fe=H.exitRamp;if(!fe)return Ot;const Re=st-fe.topStationPos.x,qt=Qt-fe.topStationPos.z,Xe=-(Re*fe.tVec.x+qt*fe.tVec.z),je=Re*fe.rightVec.x+qt*fe.rightVec.z,Oe=(fe.startOffsetU-Xe)/Math.max(1e-4,fe.startOffsetU-fe.endOffsetU);return Oe>=0&&Oe<=1&&Math.abs(je)<=fe.halfW?Math.max(Ot,fe.yStart+(fe.yEndTop-fe.yStart)*Oe):Ot}function ys(H,st,Qt,Ot){const fe=H.exitRamp;if(!fe)return;const Re=fe.startOffsetU-(fe.startOffsetU-fe.endOffsetU)*.42,qt=(H.isReversed?-1:1)*H.crossHalf*.92,Xe=fe.topStationPos.x-fe.tVec.x*Re+fe.rightVec.x*qt,je=fe.topStationPos.z-fe.tVec.z*Re+fe.rightVec.z*qt,Oe=fe.yStart+(fe.yEndTop-fe.yStart)*.42+.025;st.anim={type:"ramp_throw",t:0,fallDur:.36,retractDur:1,startPos:Qt.clone(),landPos:new v(Xe,Oe,je),startYaw:Ot}}function zi(H,st,Qt){H.anim={type:"guide_retract",t:0,dur:.4,startPos:st.clone(),startYaw:Qt}}let R=null;{const H=Ze=>{const dn=Math.max(0,Math.min(1,Ze));return dn*dn*(3-2*dn)},st=[],Qt=[],Ot=[],fe=[],Re=[],qt=[],Xe=[],je=[],Oe=new v,$e=new v,Cn=new v(0,1,0),tn=.252;let kn=0;for(const Ze of ke){if(Ze.isChair||Ze.type==="rope_tow"||Ze.isGhost||Ze.isInactive)continue;const dn=Ze.isReversed?.042:-.042,en=Ze.upCable.totalLen,ze=Ze.id===3?1.75:Ze.id===1||Ze.id===5?.95:Ze.id===8?.8:.55+(Ze.botExtendU||0),Ne=en-(Ze.rampStartOffsetU>0?Ze.rampStartOffsetU+.45:1);if(Ne<=ze+.5)continue;const rn=Math.max(2,Math.ceil((Ne-ze)/.65));for(let Gi=0;Gi<=rn;Gi++){const xn=ze+(Ne-ze)*Gi/rn;Ns(Ze.upCable,xn/Math.max(en,1e-4),Oe,$e);const Fn=Math.hypot($e.x,$e.z)||1,ts=$e.x/Fn,wi=$e.z/Fn,Ys=-wi,xi=ts,so=H((xn-ze)/.75)*H((Ne-xn)/.75);for(let Hi=0;Hi<3;Hi++){const Ni=Hi*.5,Cs=dn+(Ni-.5)*2*tn,es=Oe.x+Ys*Cs,Ri=Oe.z+xi*Cs,fo=(e?e(es,Ri):Oe.y)+.015;o?o(es,Ri,Cn):Cn.set(0,1,0),st.push(es,fo,Ri),Qt.push(Cn.x,Cn.y,Cn.z),Ot.push(Ni,xn),fe.push(xn),Re.push(so),qt.push(ts,0,wi),Xe.push(Ys,0,xi)}if(Gi<rn){const Hi=kn+Gi*3,Ni=Hi+3;je.push(Hi,Hi+1,Ni+1,Hi,Ni+1,Ni),je.push(Hi+1,Hi+2,Ni+2,Hi+1,Ni+2,Ni+1)}}kn+=(rn+1)*3}if(je.length>0){const Ze=new ti;Ze.setAttribute("position",new ui(st,3)),Ze.setAttribute("normal",new ui(Qt,3)),Ze.setAttribute("uv",new ui(Ot,2)),Ze.setAttribute("aAlong",new ui(fe,1)),Ze.setAttribute("aFade",new ui(Re,1)),Ze.setAttribute("aTangent",new ui(qt,3)),Ze.setAttribute("aRight",new ui(Xe,3)),Ze.setIndex(je),R=c1({sunDirUniform:r,snowMixUniform:a});const dn=new Je(Ze,R);dn.name="TbarCompactedTracks",dn.renderOrder=-1,dn.frustumCulled=!1,S.add(dn)}}const Z=new v,mt=new v,nt=new v,$=new v,Jt=new v,ve=new Di,Xt=new v(1,1,1),Ae=new Sn,on=new v(0,1,0);{let H=!1,st=!1,Qt=!1,Ot=!1,fe=!1,Re=!1,qt=!1;for(let Xe=0;Xe<ke.length;Xe++){const je=ke[Xe];if(je.active)continue;for(const $e of je.carriers){if(je.isInactive&&je.type==="t-bar"){$e.wasVisible=!0,zn(je,$e,Z,mt),Ot=!0;continue}$e.wasVisible=!1,je.isChair?(Pi($e.instIdx,Mn),qt=!0):je.isBabyLift?(re.setMatrixAt($e.instIdx,Mn),Re=!0):je.isGhost?(Ie.setMatrixAt($e.instIdx,Mn),Wt.setMatrixAt($e.instIdx,Mn),le.setMatrixAt($e.instIdx,Mn),fe=!0):(we.setMatrixAt($e.instIdx,Mn),F.setMatrixAt($e.instIdx,Mn),Tt.setMatrixAt($e.instIdx,Mn),Ot=!0)}const Oe=($e,Cn)=>{let tn=!1;for(let kn=0;kn<$e.length;kn++){const Ze=$e[kn];Ze.liftIdx===Xe&&(ve.setFromAxisAngle(on,0),Xt.set(Ze.radius,1,Ze.radius),Ae.compose(Ze.pos,ve,Xt),Cn.setMatrixAt(kn,Ae),tn=!0)}return tn};Oe(W,wt)&&(H=!0),Oe(G,C)&&(st=!0),Oe(K,J)&&(Qt=!0)}H&&(wt.instanceMatrix.needsUpdate=!0),st&&(C.instanceMatrix.needsUpdate=!0),Qt&&(J.instanceMatrix.needsUpdate=!0),Ot&&(we.instanceMatrix.needsUpdate=!0,F.instanceMatrix.needsUpdate=!0,Tt.instanceMatrix.needsUpdate=!0),fe&&(Ie.instanceMatrix.needsUpdate=!0,Wt.instanceMatrix.needsUpdate=!0,le.instanceMatrix.needsUpdate=!0),Re&&(re.instanceMatrix.needsUpdate=!0),qt&&ri()}const Ke=H=>{const st=Math.max(0,Math.min(1,H));return st*st*(3-2*st)},an=(H,st,Qt)=>{let Ot=(st-H+Math.PI)%(Math.PI*2);return Ot<0&&(Ot+=Math.PI*2),H+(Ot-Math.PI)*Qt};function Un(H,st,Qt,Ot){var dn,en;if(H.isChair){const ze=Math.atan2(Ot.x,Ot.z);return ve.setFromAxisAngle(on,ze),Xt.set(1,1,1),Ae.compose(Qt,ve,Xt),Pi(st.instIdx,Ae),"chair"}if(H.isBabyLift){if(st.isOccupied?Jt.subVectors(st.barPos,Qt):Jt.set(0,0,0),Jt.lengthSq()>1e-6)Jt.normalize();else{const ze=Math.hypot(Ot.x,Ot.z)||1,Ne=Ot.x/ze,rn=Ot.z/ze,Gi=-rn,xn=Ne;Jt.set(Gi*.94-Ne*.22,-.18,xn*.94-rn*.22).normalize()}return ve.setFromUnitVectors(on,Jt),Xt.set(1,1,1),Ae.compose(Qt,ve,Xt),re.setMatrixAt(st.instIdx,Ae),"babyStick"}const fe=Math.atan2(Ot.x,Ot.z);let Re,qt=.18,Xe=.55;if(st.isOccupied)nt.copy(st.barPos),Re=st.barYaw,qt=.28,Xe=st.isGuiding?.65:.4;else if(((dn=st.anim)==null?void 0:dn.type)==="ramp_throw"){const ze=st.anim;if(ze.t<ze.fallDur){const Ne=Math.max(0,ze.t/ze.fallDur),rn=1-(1-Ne)*(1-Ne);nt.x=ze.startPos.x+(ze.landPos.x-ze.startPos.x)*rn,nt.z=ze.startPos.z+(ze.landPos.z-ze.startPos.z)*rn,nt.y=ze.startPos.y+(ze.landPos.y-ze.startPos.y)*(Ne*Ne)+Math.sin(Ne*Math.PI)*.06,nt.y=Math.max(nt.y,Ui(H,nt.x,nt.z)+.025),Re=ze.startYaw+Math.sin(Ne*Math.PI*.5)*.35,qt=.28}else{const Ne=Math.min(1,(ze.t-ze.fallDur)/ze.retractDur),rn=Ke(Ne),Gi=Qt.x,xn=Qt.y-.32,Fn=Qt.z,ts=Math.sin(Ne*Math.PI*2.5)*(1-Ne)*Ne*.06;nt.x=ze.landPos.x+(Gi-ze.landPos.x)*rn-Ot.x*ts,nt.y=ze.landPos.y+(xn-ze.landPos.y)*rn,nt.z=ze.landPos.z+(Fn-ze.landPos.z)*rn-Ot.z*ts,nt.y=Math.max(nt.y,Ui(H,nt.x,nt.z)+.025),Re=an(ze.startYaw+.35,fe,rn),qt=.28+(.18-.28)*rn}Xe=.55}else if(((en=st.anim)==null?void 0:en.type)==="guide_retract"){const ze=st.anim,Ne=Math.min(1,ze.t/ze.dur),rn=Ke(Ne);nt.set(ze.startPos.x+(Qt.x-ze.startPos.x)*rn,ze.startPos.y+(Qt.y-.32-ze.startPos.y)*rn,ze.startPos.z+(Qt.z-ze.startPos.z)*rn),Re=an(ze.startYaw,fe,rn),qt=.28+(.18-.28)*rn,Xe=.6}else st.isBroken&&st.brokenType==="no_stem_stick"?(nt.set(Qt.x,Qt.y-.24,Qt.z),Re=fe):(nt.set(Qt.x,Qt.y-.32,Qt.z),Re=fe);Jt.subVectors(Qt,nt);const je=Math.max(.05,Jt.length());Jt.multiplyScalar(1/je);const Oe=st.isBroken&&st.brokenType==="no_stem_stick",$e=Oe?0:Math.min(qt,je*Xe),Cn=Math.max(.02,je-$e);ve.setFromUnitVectors(on,Jt);const tn=H.isGhost?Ie:we,kn=H.isGhost?Wt:F,Ze=H.isGhost?le:Tt;return Oe?kn.setMatrixAt(st.instIdx,Mn):(Xt.set(1,$e,1),Ae.compose(nt,ve,Xt),kn.setMatrixAt(st.instIdx,Ae)),$.copy(nt).addScaledVector(Jt,$e),Xt.set(1,Cn,1),Ae.compose($,ve,Xt),tn.setMatrixAt(st.instIdx,Ae),st.isBroken?Ze.setMatrixAt(st.instIdx,Mn):(ve.setFromAxisAngle(on,Re),Xt.set(1,1,1),Ae.compose(nt,ve,Xt),Ze.setMatrixAt(st.instIdx,Ae)),H.isGhost?"ghostTbar":"tbar"}function zn(H,st,Qt,Ot){return An(H,st,Qt,Ot),Un(H,st,Qt,Ot)}function En(H){for(const st of ke)if(!(!st.active||st.speedU===0))if(st.isClosedLoop){st.loopDist+=H*st.speedU,st.phase=st.loopDist/st.upCable.totalLen%1;for(const Qt of st.carriers)if(Ms(st,Qt),Qt.anim){Qt.anim.t+=H;const Ot=Qt.anim.type==="ramp_throw"?Qt.anim.fallDur+Qt.anim.retractDur:Qt.anim.dur;Qt.anim.t>=Ot&&(Qt.anim=null)}}else st.phase=(st.phase+H*st.speedU/st.upCable.totalLen)%1}function li(H,st,{hideCarriers:Qt=!0}={}){const Ot=ke.find(Oe=>Oe.id===H);if(!Ot)return!1;const fe=!!st;if(Ot.active===fe&&(fe||!Qt))return fe;Ot.active=fe,Ot.speedU=fe?Ot.activeSpeedU:0;let Re=!1,qt=!1,Xe=!1,je=!1;for(const Oe of Ot.carriers)if(fe)Oe.wasVisible=!1;else if(Oe.isOccupied=!1,Oe.riders.length=0,Oe.anim=null,Oe.guideRider=null,Oe.isGuiding=!1,Oe.curLagU=0,Qt)Oe.wasVisible=!1,Ot.isChair?(Pi(Oe.instIdx,Mn),Re=!0):Ot.isBabyLift?(re.setMatrixAt(Oe.instIdx,Mn),je=!0):Ot.isGhost?(Ie.setMatrixAt(Oe.instIdx,Mn),Wt.setMatrixAt(Oe.instIdx,Mn),le.setMatrixAt(Oe.instIdx,Mn),Xe=!0):(we.setMatrixAt(Oe.instIdx,Mn),F.setMatrixAt(Oe.instIdx,Mn),Tt.setMatrixAt(Oe.instIdx,Mn),qt=!0);else{Oe.wasVisible=!0;const $e=zn(Ot,Oe,Z,mt);$e==="chair"?Re=!0:$e==="babyStick"?je=!0:$e==="ghostTbar"?Xe=!0:qt=!0}return Re&&ri(),qt&&(we.instanceMatrix.needsUpdate=!0,F.instanceMatrix.needsUpdate=!0,Tt.instanceMatrix.needsUpdate=!0),Xe&&(Ie.instanceMatrix.needsUpdate=!0,Wt.instanceMatrix.needsUpdate=!0,le.instanceMatrix.needsUpdate=!0),je&&(re.instanceMatrix.needsUpdate=!0),fe}function Nn(H){const st=!!H;zt&&(zt.visible=st),O&&(O.visible=st),xe.value=st?1:0}function We(H){const st=H==="summer";for(const Qt of ke)Qt.isInactive||(Qt.type==="t-bar"||Qt.type==="rope_tow")&&(st?li(Qt.id,!1,{hideCarriers:!1}):li(Qt.id,!0))}function Jn(H=null){let st=!1,Qt=!1,Ot=!1,fe=!1,Re=!1,qt=!1,Xe=!1,je=0,Oe=0;const $e=(Ze,dn)=>{Ze.isChair?(Pi(dn.instIdx,Mn),st=!0):Ze.isBabyLift?(re.setMatrixAt(dn.instIdx,Mn),fe=!0):Ze.isGhost?(Ie.setMatrixAt(dn.instIdx,Mn),Wt.setMatrixAt(dn.instIdx,Mn),le.setMatrixAt(dn.instIdx,Mn),Ot=!0):(we.setMatrixAt(dn.instIdx,Mn),F.setMatrixAt(dn.instIdx,Mn),Tt.setMatrixAt(dn.instIdx,Mn),Qt=!0)};for(const Ze of ke){if(!Ze.active){if(Ze.isChair||Ze.isGhost)for(const en of Ze.carriers)en.wasVisible&&(Ze.isChair?je++:Oe++);continue}if(!(!H||(Ze.isChair?H.isBoxInForestView(Ze.bounds):H.isBoxInVisualView(Ze.bounds)))){for(const en of Ze.carriers)en.wasVisible&&($e(Ze,en),en.wasVisible=!1),H&&H.stats.carriersCulled++;continue}for(const en of Ze.carriers){if(An(Ze,en,Z,mt),!(!H||(Ze.isChair?H.isInForestView(Z,2.5):H.isInVisualView(Z,2.2)))){en.wasVisible&&($e(Ze,en),en.wasVisible=!1),H&&H.stats.carriersCulled++;continue}en.wasVisible=!0,Ze.isChair?je++:Ze.isGhost&&Oe++,H&&H.stats.carriersVisible++;const Ne=Un(Ze,en,Z,mt);Ne==="chair"?st=!0:Ne==="babyStick"?fe=!0:Ne==="ghostTbar"?Ot=!0:Qt=!0}}const Cn=je>0;gn.visible=Cn,Vi.visible=Cn;const tn=Oe>0;Ie.visible=tn,Wt.visible=tn,le.visible=tn;const kn=(Ze,dn)=>{let en=!1;for(let ze=0;ze<Ze.length;ze++){const Ne=Ze[ze],rn=ke[Ne.liftIdx];if(!rn||!rn.active)continue;if(!(!H||H.isInVisualView(Ne.pos,1))){Ne.wasVisible&&(dn.setMatrixAt(ze,Mn),en=!0,Ne.wasVisible=!1),H&&H.stats.wheelsCulled++;continue}Ne.wasVisible=!0,H&&H.stats.wheelsVisible++;const xn=rn.isClosedLoop?(rn.isReversed?-1:1)*rn.loopDist/rn.crossHalf:(rn.isReversed?-1:1)*rn.phase*rn.upCable.totalLen/Ne.radius;ve.setFromAxisAngle(on,xn),Xt.set(Ne.radius,1,Ne.radius),Ae.compose(Ne.pos,ve,Xt),dn.setMatrixAt(ze,Ae),en=!0}return en};Re=kn(W,wt),qt=kn(G,C),Xe=kn(K,J),Re&&(wt.instanceMatrix.needsUpdate=!0),qt&&(C.instanceMatrix.needsUpdate=!0),Xe&&(J.instanceMatrix.needsUpdate=!0),Qt&&(we.instanceMatrix.needsUpdate=!0,F.instanceMatrix.needsUpdate=!0,Tt.instanceMatrix.needsUpdate=!0),Ot&&(Ie.instanceMatrix.needsUpdate=!0,Wt.instanceMatrix.needsUpdate=!0,le.instanceMatrix.needsUpdate=!0),fe&&(re.instanceMatrix.needsUpdate=!0),st&&ri()}function An(H,st,Qt,Ot){if(!H.isClosedLoop){const Re=(st.baseU+H.phase)%1,qt=st.side==="up"?H.upCable:H.downCable;return Ns(qt,Re,Qt,Ot),Re}Ms(H,st);const fe=H.upCable.totalLen;if(st.side==="up")As(H.upCable,st.loopS,Qt,Ot);else if(st.side==="top_turn"){const Re=st.segU*Math.PI,qt=Math.cos(Re),Xe=Math.sin(Re),je=H.isReversed?-1:1,Oe=H.crossHalf,$e=H.topTurnCenter,Cn=H.topTurnRight,tn=H.topTurnFwd;Qt.set($e.x+(qt*je*Cn.x+Xe*tn.x)*Oe,$e.y,$e.z+(qt*je*Cn.z+Xe*tn.z)*Oe),Ot.set(-Xe*je*Cn.x+qt*tn.x,0,-Xe*je*Cn.z+qt*tn.z).normalize()}else if(st.side==="down")As(H.downCable,st.loopS-fe-H.topArcLen,Qt,Ot);else{const Re=st.segU*Math.PI,qt=Math.cos(Re),Xe=Math.sin(Re),je=H.isReversed?-1:1,Oe=H.crossHalf,$e=H.botTurnCenter,Cn=H.botTurnRight,tn=H.botTurnFwd;Qt.set($e.x+(-qt*je*Cn.x-Xe*tn.x)*Oe,$e.y,$e.z+(-qt*je*Cn.z-Xe*tn.z)*Oe),Ot.set(Xe*je*Cn.x-qt*tn.x,0,Xe*je*Cn.z-qt*tn.z).normalize()}return st.segU}function _i(H,st,Qt){R&&(H&&R.uniforms.uFogColor.value.copy(H),st&&R.uniforms.uTint.value.copy(st),typeof Qt=="number"&&(R.uniforms.uSunIntensity.value=Qt))}return{group:S,centerConfig:c,liftSimData:ke,advanceLifts:En,updateCarrierVisuals:Jn,getCarrierPoseInto:An,sampleCableInto:Ns,sampleCableDistInto:As,startRampThrow:ys,startGuideRetract:zi,setLiftActive:li,setSnowVisible:Nn,setSeason:We,setTimeColors:_i,markPoleBlack:Mt}}const $h=!0;function Zr(i,t=null,e=null,n=!1,s=!1){let o=0,a=0;for(const y of i)o+=y.geo.attributes.position.count,a+=y.geo.index?y.geo.index.count:y.geo.attributes.position.count;const r=new Float32Array(o*3),c=new Float32Array(o*3),u=s?new Float32Array(o*2):null,f=t?new Float32Array(o*3):null,d=t?new Float32Array(o*3):null,m=e?new Float32Array(o*3):null,g=e&&!n?new Float32Array(o*3):null,M=n?null:new Float32Array(o),S=n?new Float32Array(o*2):null,_=new Uint32Array(a);let p=0,T=0;for(let y=0;y<i.length;y++){const U=i[y],I=U.geo,D=I.attributes.position.count;if(r.set(I.attributes.position.array,p*3),c.set(I.attributes.normal.array,p*3),u&&I.attributes.uv&&u.set(I.attributes.uv.array,p*2),t){const L=t[y].geo;f.set(L.attributes.position.array,p*3),d.set(L.attributes.normal.array,p*3)}if(e){const L=e[y].geo;m.set(L.attributes.position.array,p*3),g&&g.set(L.attributes.normal.array,p*3)}if(S){const L=U.limb??0,A=I.attributes.position.array;for(let w=0;w<D;w++){let N=U.part;N===2&&A[w*3+1]>.343&&(N=3),S[(p+w)*2]=N,S[(p+w)*2+1]=L}}else M.fill(U.part,p,p+D);if(I.index){const L=I.index.array;for(let A=0;A<L.length;A++)_[T+A]=L[A]+p;T+=L.length}else{for(let L=0;L<D;L++)_[T+L]=p+L;T+=D}p+=D}const P=new ti;return P.setAttribute("position",new qe(r,3)),P.setAttribute("normal",new qe(c,3)),u&&P.setAttribute("uv",new qe(u,2)),f&&d&&(P.setAttribute("aSitPos",new qe(f,3)),P.setAttribute("aSitNormal",new qe(d,3))),m&&(P.setAttribute("aSquatPos",new qe(m,3)),g&&P.setAttribute("aSquatNormal",new qe(g,3))),S?P.setAttribute("aPartLimb",new qe(S,2)):P.setAttribute("aPart",new qe(M,1)),P.setIndex(new qe(_,1)),P}function pr(i,t,e){const n=new Ei(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function Ac({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=pr(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:e?.135:.13,r=new Be(o,a,o);r.rotateZ(-.14),r.rotateX(-.58),r.translate(-.07,.205,.016),n.push({geo:r,part:1});const c=new Be(o,a,o);c.rotateZ(.14),c.rotateX(-.58),c.translate(.07,.205,.016),n.push({geo:c,part:1});const u=e?.038:.036,f=e?.04:.038,d=new Be(u,.092,f);d.rotateX(Math.PI*.5-.06),d.translate(-.032,.146,.02),n.push({geo:d,part:0});const m=new Be(u,.092,f);m.rotateX(Math.PI*.5-.06),m.translate(.032,.146,.02),n.push({geo:m,part:0});const g=new Be(u,.092,f);g.rotateX(-.14),g.translate(-.032,.096,.068),n.push({geo:g,part:0});const M=new Be(u,.092,f);if(M.rotateX(-.14),M.translate(.032,.096,.068),n.push({geo:M,part:0}),i){const _=t?.25:.22,p=new Ei(t?.0055:.006,.0045,_,3,1,!0);p.rotateX(1.18),p.translate(-.084,.162,.035),n.push({geo:p,part:0});const T=new Ei(t?.0055:.006,.0045,_,3,1,!0);T.rotateX(1.18),T.translate(.084,.162,.035),n.push({geo:T,part:0})}const S=new No(.044,0);return S.translate(0,.345,-.015),n.push({geo:S,part:2}),n}function Cc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[];if(e){const S=pr(.048,.062,.155);S.rotateY(1.32),S.rotateZ(.18),S.translate(0,.132,0),n.push({geo:S,part:1});const _=new Be(.028,.135,.028);_.rotateX(-1.28),_.translate(.024,.155,.09),n.push({geo:_,part:1});const p=new Be(.028,.135,.028);p.rotateX(1.28),p.translate(-.024,.155,-.09),n.push({geo:p,part:1});const T=new Be(.038,.076,.04);T.rotateX(-.82),T.translate(.006,.08,.056),n.push({geo:T,part:0});const P=new Be(.038,.076,.04);P.rotateX(.82),P.translate(-.006,.08,-.056),n.push({geo:P,part:0});const y=new Be(.038,.076,.04);y.rotateX(.35),y.translate(.006,.04,.072),n.push({geo:y,part:0});const U=new Be(.038,.076,.04);U.rotateX(-.35),U.translate(-.006,.04,-.072),n.push({geo:U,part:0});const I=new No(.044,0);return I.translate(.015,.228,.016),n.push({geo:I,part:2}),n}const s=pr(t?.046:.048,t?.06:.064,t?.15:.16);s.rotateX(.42),s.translate(0,.148,-.004),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:.13,r=new Be(o,a,o);r.rotateZ(-.24),r.rotateX(-.92),r.translate(-.072,.146,.048),n.push({geo:r,part:1});const c=new Be(o,a,o);c.rotateZ(.24),c.rotateX(-.92),c.translate(.072,.146,.048),n.push({geo:c,part:1});const u=t?.072:.076,f=new Be(.036,u,.038);f.rotateX(-1.12),f.translate(-.032,.086,.008),n.push({geo:f,part:0});const d=new Be(.036,u,.038);d.rotateX(-1.12),d.translate(.032,.086,.008),n.push({geo:d,part:0});const m=new Be(.036,u,.038);m.rotateX(.48),m.translate(-.032,.044,.024),n.push({geo:m,part:0});const g=new Be(.036,u,.038);if(g.rotateX(.48),g.translate(.032,.044,.024),n.push({geo:g,part:0}),i){const S=t?.25:.22,_=new Ei(t?.0055:.006,.0045,S,3,1,!0);_.rotateX(.45),_.translate(-.088,.095,.082),n.push({geo:_,part:0});const p=new Ei(t?.0055:.006,.0045,S,3,1,!0);p.rotateX(.45),p.translate(.088,.095,.082),n.push({geo:p,part:0})}const M=new No(.044,0);return M.translate(0,.242,.042),n.push({geo:M,part:2}),n}function f1(){const i=new Be(.026,.012,.34);i.translate(-.034,.008,.02);const t=new Be(.026,.012,.34);t.translate(.034,.008,.02);const e=Zr([{geo:i,part:0},{geo:t,part:0}]),n=new Be(.095,.014,.35);n.translate(0,.009,0);const s=[],o=pr(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const a=new Be(.03,.13,.03);a.rotateZ(-.26),a.rotateX(-.65),a.translate(-.072,.213,.039),s.push({geo:a,part:1});const r=new Be(.03,.13,.03);r.rotateZ(.26),r.rotateX(-.65),r.translate(.072,.213,.039),s.push({geo:r,part:1});const c=new Be(.036,.076,.038);c.translate(-.032,.118,0),s.push({geo:c,part:0});const u=new Be(.036,.076,.038);u.translate(.032,.118,0),s.push({geo:u,part:0});const f=new Be(.036,.076,.038);f.translate(-.032,.048,0),s.push({geo:f,part:0});const d=new Be(.036,.076,.038);d.translate(.032,.048,0),s.push({geo:d,part:0});const m=new Ei(.006,.0045,.22,3,1,!0);m.rotateX(.22),m.translate(-.088,.115,.068),s.push({geo:m,part:0});const g=new Ei(.006,.0045,.22,3,1,!0);g.rotateX(.22),g.translate(.088,.115,.068),s.push({geo:g,part:0});const M=new No(.044,0);M.translate(0,.335,0),s.push({geo:M,part:2});const S=[],_=pr(.046,.06,.15);_.rotateX(.58),_.translate(0,.185,.03),S.push({geo:_,part:1});const p=new Be(.028,.105,.028);p.rotateZ(-.2),p.rotateX(.6),p.translate(-.068,.212,.045),S.push({geo:p,part:1});const T=new Be(.028,.105,.028);T.rotateZ(.2),T.rotateX(.6),T.translate(.068,.212,.045),S.push({geo:T,part:1});const P=new Be(.036,.072,.038);P.rotateX(-.24),P.translate(-.032,.106,-.014),S.push({geo:P,part:0});const y=new Be(.036,.072,.038);y.rotateX(-.24),y.translate(.032,.106,-.014),S.push({geo:y,part:0});const U=new Be(.036,.072,.038);U.rotateX(-.1),U.translate(-.032,.044,-.002),S.push({geo:U,part:0});const I=new Be(.036,.072,.038);I.rotateX(-.1),I.translate(.032,.044,-.002),S.push({geo:I,part:0});const D=new Ei(.0055,.0045,.25,3,1,!0);D.rotateX(Math.PI*.5+.09),D.translate(-.082,.195,-.09),S.push({geo:D,part:0});const L=new Ei(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(.082,.195,-.09),S.push({geo:L,part:0});const A=new No(.044,0);A.translate(0,.292,.095),S.push({geo:A,part:2});const w=[],N=pr(.048,.062,.155);N.rotateY(1.32),N.translate(0,.2,0),w.push({geo:N,part:1});const W=new Be(.028,.135,.028);W.rotateX(-1.12),W.translate(.024,.228,.092),w.push({geo:W,part:1});const G=new Be(.028,.135,.028);G.rotateX(1.12),G.translate(-.024,.228,-.092),w.push({geo:G,part:1});const K=new Be(.038,.076,.04);K.rotateX(-.24),K.translate(.006,.106,.062),w.push({geo:K,part:0});const et=new Be(.038,.076,.04);et.rotateX(.24),et.translate(-.006,.106,-.062),w.push({geo:et,part:0});const q=new Be(.038,.076,.04);q.rotateX(-.1),q.translate(.006,.044,.076),w.push({geo:q,part:0});const vt=new Be(.038,.076,.04);vt.rotateX(.1),vt.translate(-.006,.044,-.076),w.push({geo:vt,part:0});const X=new No(.044,0);X.translate(0,.322,.016),w.push({geo:X,part:2});const ht=(()=>{const Et=[],Nt=pr(.048,.064,.16);Nt.translate(0,.21,0),Et.push({geo:Nt,part:1,limb:0});const se=new Be(.03,.13,.03);se.rotateZ(-.12),se.translate(-.072,.205,0),Et.push({geo:se,part:1,limb:1});const _e=new Be(.03,.13,.03);_e.rotateZ(.12),_e.translate(.072,.205,0),Et.push({geo:_e,part:1,limb:2});const Mt=new Be(.036,.076,.038);Mt.translate(-.032,.118,0),Et.push({geo:Mt,part:0,limb:3});const oe=new Be(.036,.076,.038);oe.translate(.032,.118,0),Et.push({geo:oe,part:0,limb:4});const de=new Be(.036,.076,.038);de.translate(-.032,.048,0),Et.push({geo:de,part:0,limb:3});const me=new Be(.036,.076,.038);me.translate(.032,.048,0),Et.push({geo:me,part:0,limb:4});const Kt=new No(.044,0);return Kt.translate(0,.335,0),Et.push({geo:Kt,part:2,limb:0}),Zr(Et,Ac({hasPoles:!1,isAero:!1,isSnowboarder:!1}),Cc({hasPoles:!1,isAero:!1,isSnowboarder:!1}),!0)})();return{skisGeo:e,boardGeo:n,stdBodyGeo:Zr(s,Ac({hasPoles:!0,isAero:!1,isSnowboarder:!1}),Cc({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:Zr(S,Ac({hasPoles:!0,isAero:!0,isSnowboarder:!1}),Cc({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:Zr(w,Ac({hasPoles:!1,isAero:!1,isSnowboarder:!0}),Cc({hasPoles:!1,isAero:!1,isSnowboarder:!0})),pedBodyGeo:ht}}function d1(){const i=new Gn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_ped_walk_v6",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function p1(){const i=new Gn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_squat_v2",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function Zi(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Es(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function cs(i,t,e){return i+Es(t-i)*e}function m1(i,t,e,n,s=null,o=!1,a=null,r=null,c=null,u=null,f=null){var wf,bf,Ef,Tf,Af,Cf;const{liftSimData:d,getCarrierPoseInto:m,sampleCableInto:g,sampleCableDistInto:M,startRampThrow:S,startGuideRetract:_}=i,p=i.centerConfig||{CENTER_1:!0,CENTER_2:!1},T=t.routes,P=.58,y=.73,U=1.35,I=1.08,D=.85,L=1.05,A=1.1,w=.55,N=1.28,W=.88,G=1.55,K=Math.tan(ue.degToRad(53)),et=.085,q=.5,vt=.55,X=.12,ht=10;for(const x of d)x.boardOffsetU=x.isChair?0:x.isBabyLift?q:x.id===5?L:x.id===1?I:x.id===8?D:x.id===2?y+(x.botExtendU||0):x.id===3?U+(x.botExtendU||0):P+(x.botExtendU||0),x.boardU=x.isChair?0:Math.min(.1,x.boardOffsetU/Math.max(1,x.upCable.totalLen)),x.disembarkOffsetU=x.isChair?N:x.isBabyLift?vt:x.rampStartOffsetU>0?x.rampStartOffsetU+w:A,x.disembarkU=1-x.disembarkOffsetU/Math.max(1,x.upCable.totalLen),x.tbarBatch={riders:[],slots:[],soloLocked:!1};const Et=new Map(d.map(x=>[x.id,x])),Nt=Et.get(1),se=Et.get(8),_e=!!(p.CENTER_1&&Nt),Mt=!!(p.CENTER_2&&se),oe=x=>x===1?_e:x===8?Mt:x!==4&&x!==7,de=[..._e?[1]:[],...Mt?[8]:[],2,3,5,6],me=[..._e?[1]:[],...Mt?[8]:[],5,6],Kt=Nt?Nt.upCable.samples[0]:null,xe=Nt?new v().set(Nt.upCable.samples[1].x-Kt.x,0,Nt.upCable.samples[1].z-Kt.z).normalize():null,pe=xe?new v(-xe.z,0,xe.x).normalize():null,ke=Nt&&Kt&&pe?new v().copy(Kt).addScaledVector(pe,-Nt.crossHalf):null,ae=(x,V)=>{const _t=ke.x+xe.x*x+pe.x*V,k=ke.z+xe.z*x+pe.z*V;return new v(_t,e(_t,k),k)},Te=Et.get(5),E=Te?Te.upCable.samples[0]:null,Y=Te?new v().subVectors(Te.upCable.samples[1],E).normalize():null,zt=Y?new v(-Y.z,0,Y.x).normalize():null,Bt=Et.get(2),Pt=Bt?Bt.upCable.samples[0]:null,kt=Bt?new v().subVectors(Bt.upCable.samples[1],Pt).normalize():null,wt=kt?new v(-kt.z,0,kt.x).normalize():null,C=Et.get(3),b=C?C.upCable.samples[0]:null,O=C?new v().subVectors(C.upCable.samples[1],b).normalize():null,J=O?new v(-O.z,0,O.x).normalize():null,ct=C?C.upCable.samples:null,ut=ct?ct[ct.length-1]:null,Lt=ct?ct[ct.length-2]:null,Q=ut&&Lt?new v(ut.x-Lt.x,0,ut.z-Lt.z).normalize():null,Ft=Q?new v(-Q.z,0,Q.x).normalize():null,ne=ut&&Ft?ut.x-Ft.x*C.crossHalf:0,Dt=ut&&Ft?ut.z-Ft.z*C.crossHalf:0,$t=(x,V,_t,k)=>{const at=[0];let Vt=0;for(let yt=1;yt<V.length;yt++)Vt+=V[yt-1].distanceTo(V[yt]),at.push(Vt);const pt=V.length,rt=new Float32Array(pt),gt=new Float32Array(pt);for(let yt=0;yt<pt;yt++){let Rt=0,It=0;if(yt>0){const Yt=V[yt].x-V[yt-1].x,te=V[yt].z-V[yt-1].z,Pe=Math.hypot(Yt,te);Pe>1e-5&&(Rt+=Yt/Pe,It+=te/Pe)}if(yt<pt-1){const Yt=V[yt+1].x-V[yt].x,te=V[yt+1].z-V[yt].z,Pe=Math.hypot(Yt,te);Pe>1e-5&&(Rt+=Yt/Pe,It+=te/Pe)}const he=Math.hypot(Rt,It)||1;Rt/=he,It/=he,rt[yt]=-It,gt[yt]=Rt}return{...x,pts:V,leftWidths:_t,rightWidths:k,cumLens:at,rightX:rt,rightZ:gt,totalLen:Vt}},Se=(x,V,_t,k)=>{const at=V.slice(),Vt=_t.slice(),pt=k.slice(),rt=at.length-9,gt=at[rt],yt=at[rt-1],Rt=gt.x-yt.x,It=gt.z-yt.z,he=Math.hypot(Rt,It)||1,Yt=Rt/he,te=It/he,Pe=ke.x+xe.x*Nt.boardOffsetU+pe.x*.64,Le=ke.z+xe.z*Nt.boardOffsetU+pe.z*.64,hn=-pe.x,jt=-pe.z,bt=.75*Math.hypot(Pe-gt.x,Le-gt.z),De=Vt[rt],tt=pt[rt];for(let l=1;l<=8;l++){const lt=l/8,j=lt*lt,h=j*lt,ot=2*h-3*j+1,Ut=h-2*j+lt,B=-2*h+3*j,Ct=h-j,Gt=ot*gt.x+Ut*Yt*bt+B*Pe+Ct*hn*bt,it=ot*gt.z+Ut*te*bt+B*Le+Ct*jt*bt;at[rt+l]=new v(Gt,e(Gt,it),it),Vt[rt+l]=De*(1-lt)+.24*lt,pt[rt+l]=tt*(1-lt)+.24*lt}return $t({...x,to_lift:1},at,Vt,pt)},re=(x,V,_t,k)=>{const at=V.length-9,Vt=V[at],pt=V.slice(0,at+1),rt=_t.slice(0,at+1),gt=k.slice(0,at+1),yt=[Vt.clone(),ae(.45,1.55),ae(-.95,1.25),ae(-1.85,.95),ae(-2.2,-.35),ae(-2.25,-1.75),ae(-1.45,-2.55),ae(-.25,-2.4),ae(.85,-2.05),ae(1.35,-1.75)],Rt=new qg(yt,!1,"centripetal",.35),It=26,he=rt[at],Yt=gt[at];for(let te=1;te<=It;te++){const Pe=te/It,Le=Rt.getPoint(Pe);Le.y=e(Le.x,Le.z),pt.push(Le);const hn=Math.min(1,Pe*2.5);rt.push(he*(1-hn)+.22*hn),gt.push(Yt*(1-hn)+.22*hn)}return $t({...x,to_lift:8},pt,rt,gt)},Me=(x,V,_t)=>{if(!se||x.length<4)return{pts:x,leftWidths:V,rightWidths:_t};const k=new v,at=new v;g(se.upCable,se.disembarkU,k,at),k.y=e(k.x,k.z);const Vt=new v(at.x,0,at.z).normalize(),pt=new v(-Vt.z,0,Vt.x).normalize(),rt=se.upCable.samples[se.upCable.samples.length-1],gt=se.isReversed?-1:1,yt=rt.x-pt.x*se.crossHalf*gt,Rt=rt.z-pt.z*se.crossHalf*gt;if((x[2].x-yt)*pt.x+(x[2].z-Rt)*pt.z>1){const he=(Yt,te)=>{const Pe=new v(yt+Vt.x*Yt+pt.x*te,0,Rt+Vt.z*Yt+pt.z*te);return Pe.y=e(Pe.x,Pe.z),Pe};return{pts:[k,he(-2.15,1.05),he(-1.65,1.75),...x.slice(2)],leftWidths:[.24,.24,.24,...V.slice(2)],rightWidths:[.24,.24,.24,..._t.slice(2)]}}return{pts:[k,...x.slice(2)],leftWidths:[.24,...V.slice(2)],rightWidths:[.24,..._t.slice(2)]}},we=new Map;for(const x of d)we.set(x.id,[]);let Ie=null;for(const x of T){const V=x.points.map(Vt=>new v(Vt[0],Vt[1],Vt[2])),_t=x.points.map(Vt=>Vt[3]),k=x.points.map(Vt=>Vt.length>4?Vt[4]:Vt[3]),at=[];x.is_rare_connector&&x.from_lift===1?(Ie=V.map(Vt=>Vt.clone()),at.push({fromLift:0,baseRoute:{...x,from_lift:0}}),_e&&at.push({fromLift:1,baseRoute:x}),Mt&&at.push({fromLift:8,baseRoute:{...x,from_lift:8}}),at.push({fromLift:5,baseRoute:{...x,from_lift:5}})):x.from_lift===1?(_e&&at.push({fromLift:1,baseRoute:x}),Mt&&at.push({fromLift:8,baseRoute:{...x,from_lift:8}})):at.push({fromLift:x.from_lift,baseRoute:x});for(const{fromLift:Vt,baseRoute:pt}of at){let rt=V.map(It=>It.clone()),gt=_t.slice(),yt=k.slice();const Rt=Et.get(Vt);if(pt.is_rare_connector&&Rt){const It=new v,he=new v;g(Rt.upCable,Rt.disembarkU,It,he),It.y=e(It.x,It.z);const Yt=(te,Pe)=>new v(te,e(te,Pe),Pe);if(Vt===0){const te=[Yt(-73.6,61.7),Yt(-76.5,62.9),Yt(-79.2,62.9),Yt(-81.5,61.5),Yt(-82.7,58.9),Yt(-83.5,56.4)];rt=[It,...te,...rt.slice(3)],gt=[...new Array(1+te.length).fill(.26),...gt.slice(3)],yt=[...new Array(1+te.length).fill(.26),...yt.slice(3)]}else if(Vt===8){const te=[Yt(-79.2,62.4),Yt(-81.5,60.8)];rt=[It,...te,...rt.slice(2)],gt=[.24,.24,.24,...gt.slice(2)],yt=[.24,.24,.24,...yt.slice(2)]}else rt=[It,...rt.slice(1)],gt=[.26,...gt.slice(1)],yt=[.26,...yt.slice(1)]}else if(Rt&&Rt.isChair&&rt.length>=7){const It=new v,he=new v;g(Rt.upCable,Rt.disembarkU,It,he),It.y=e(It.x,It.z);const Yt=new v(he.x,0,he.z).normalize(),te=new v(-Yt.z,0,Yt.x).normalize(),Pe=Rt.upCable.samples[Rt.upCable.samples.length-1],Le=Pe.x-te.x*Rt.crossHalf,hn=Pe.z-te.z*Rt.crossHalf,jt=(De,tt)=>{const l=new v(Le+Yt.x*De+te.x*tt,0,hn+Yt.z*De+te.z*tt);return l.y=e(l.x,l.z),l};(rt[4].x-Le)*Yt.x+(rt[4].z-hn)*Yt.z<-1?(rt=[It,jt(-1,1.45),jt(-1.45,2.15),jt(-2.3,2.3),jt(-3.1,2.25),...rt.slice(6)],gt=[.22,.22,.22,.22,.22,...gt.slice(6)],yt=[.22,.22,.22,.22,.22,...yt.slice(6)]):(rt=[It,jt(-.35,.55),jt(.4,1.15),...rt.slice(3)],gt=[.22,.22,.22,...gt.slice(3)],yt=[.22,.22,.22,...yt.slice(3)])}else if(Rt&&!Rt.isChair&&Rt.type==="t-bar"&&rt.length>=4)if(Vt===8){const It=Me(rt,gt,yt);rt=It.pts,gt=It.leftWidths,yt=It.rightWidths}else{const It=new v,he=new v;g(Rt.upCable,Rt.disembarkU,It,he),It.y=e(It.x,It.z);const Yt=new v(he.x,0,he.z).normalize(),te=new v(-Yt.z,0,Yt.x).normalize(),Pe=Rt.upCable.samples[Rt.upCable.samples.length-1],Le=Pe.x-te.x*Rt.crossHalf,hn=Pe.z-te.z*Rt.crossHalf,jt=rt[2].x-Le,bt=rt[2].z-hn,De=jt*Yt.x+bt*Yt.z,tt=jt*te.x+bt*te.z;if(pt.from_lift===3){const l=(It.x-Le)*Yt.x+(It.z-hn)*Yt.z;let lt=2;for(;lt<rt.length-2;){const h=rt[lt].x-Le,ot=rt[lt].z-hn,Ut=h*Yt.x+ot*Yt.z,B=Math.hypot(rt[lt].x-It.x,rt[lt].z-It.z);if(Ut<l-.75&&B>1.35)break;lt++}const j=(rt[lt].x-Le)*te.x+(rt[lt].z-hn)*te.z;if(Math.abs(j)<.65){const h=new v(Le+Yt.x*(l-.55)+te.x*.68,0,hn+Yt.z*(l-.55)+te.z*.68);h.y=e(h.x,h.z),rt=[It,h,...rt.slice(lt)],gt=[.24,.24,...gt.slice(lt)],yt=[.24,.24,...yt.slice(lt)]}else if(j>.65){const h=new v(Le+Yt.x*(l-.25)+te.x*1.3,0,hn+Yt.z*(l-.25)+te.z*1.3);h.y=e(h.x,h.z),rt=[It,h,...rt.slice(lt)],gt=[.24,.24,...gt.slice(lt)],yt=[.24,.24,...yt.slice(lt)]}else{const h=new v(Le+Yt.x*(l-.35)+te.x*-.72,0,hn+Yt.z*(l-.35)+te.z*-.72);h.y=e(h.x,h.z),rt=[It,h,...rt.slice(lt)],gt=[.24,.24,...gt.slice(lt)],yt=[.24,.24,...yt.slice(lt)]}}else if(pt.from_lift===6&&De>0&&tt<-.5){const l=new v(Le+Yt.x*-1.05+te.x*-.78,0,hn+Yt.z*-1.05+te.z*-.78);l.y=e(l.x,l.z),rt=[It,l,...rt.slice(2)],gt=[.24,.24,...gt.slice(2)],yt=[.24,.24,...yt.slice(2)]}else rt=[It,...rt.slice(2)],gt=[.24,...gt.slice(2)],yt=[.24,...yt.slice(2)]}else if(Vt===7&&(Rt!=null&&Rt.isBabyLift)&&rt.length>=6){const It=new v,he=new v;g(Rt.upCable,Rt.disembarkU,It,he);const Yt=new v(he.x,0,he.z).normalize(),te=new v(-Yt.z,0,Yt.x).normalize(),Pe=It.clone().addScaledVector(te,X);Pe.y=e(Pe.x,Pe.z);const Le=Pe.clone().addScaledVector(Yt,-.15).addScaledVector(te,.6);Le.y=e(Le.x,Le.z);const hn=Rt.upCable.samples[0],jt=hn.clone().addScaledVector(Yt,Rt.boardOffsetU-.08).addScaledVector(te,.45);jt.y=e(jt.x,jt.z);const bt=De=>{var j;const tt=[Pe.clone()],l=[.22],lt=[.22];for(const[h,ot,Ut,B]of De){const Ct=hn.clone().addScaledVector(Yt,h).addScaledVector(te,ot);Ct.y=e(Ct.x,Ct.z),tt.push(Ct),l.push(Ut),lt.push(B)}tt.push(jt.clone()),l.push(.22),lt.push(.22),(j=we.get(Vt))==null||j.push($t(pt,tt,l,lt))};bt([[5.75,.78,.26,.34],[4.85,1.08,.34,.45],[3.75,1.18,.38,.5],[2.65,1.12,.36,.48],[1.55,.92,.3,.4]]),bt([[5.7,1.05,.32,.4],[4.75,1.72,.52,.62],[3.65,1.98,.6,.68],[2.55,1.88,.55,.64],[1.45,1.25,.38,.45]]),bt([[5.75,1.35,.36,.45],[4.95,2.95,.55,.55],[4.05,3.02,.58,.5],[3.1,2.1,.55,.58],[2.15,1.15,.36,.48],[1.25,.82,.28,.36]]),bt([[5.75,.78,.28,.36],[4.9,1.08,.35,.45],[3.95,1.68,.48,.56],[3.05,2.42,.55,.52],[2.15,2.32,.48,.46],[1.25,1.48,.34,.4]]),rt=[Pe,Le,...rt.slice(2,rt.length-2),jt],gt=[.22,.22,...gt.slice(2,gt.length-2),.22],yt=[.22,.22,...yt.slice(2,yt.length-2),.22]}if(Te&&pt.to_lift===5&&rt.length>=6){const It=[-2.25,-1.65,-1.15,-.72],he=[1.02,1.03,1.04,Te.boardOffsetU];for(let Yt=0;Yt<4;Yt++){const te=new v().copy(E).addScaledVector(Y,he[Yt]).addScaledVector(zt,It[Yt]);te.y=e(te.x,te.z),rt[rt.length-4+Yt]=te,gt[gt.length-4+Yt]=.24,yt[yt.length-4+Yt]=.24}}if(Bt&&pt.to_lift===2&&rt.length>=6){const It=[-3.1,-2.35,-1.6,-.92],he=[1.85,1.68,1.5,Bt.boardOffsetU+.08];for(let Yt=0;Yt<4;Yt++){const te=new v().copy(Pt).addScaledVector(kt,he[Yt]).addScaledVector(wt,It[Yt]);te.y=e(te.x,te.z),rt[rt.length-4+Yt]=te,gt[gt.length-4+Yt]=.24,yt[yt.length-4+Yt]=.24}}if(C&&pt.to_lift===3&&rt.length>=7){rt=rt.slice(0,rt.length-3),gt=gt.slice(0,gt.length-3),yt=yt.slice(0,yt.length-3);const It=new v().copy(b).addScaledVector(O,C.boardOffsetU+.33).addScaledVector(J,.44);It.y=e(It.x,It.z),rt[rt.length-1]=It;for(let he=Math.max(0,rt.length-3);he<rt.length;he++)gt[he]=.22,yt[he]=.22}if(C&&Q&&pt.from_lift!==3)for(let It=0;It<rt.length;It++){const he=rt[It].x-ne,Yt=rt[It].z-Dt,te=he*Q.x+Yt*Q.z;if(te<-4.8||te>-3.45)continue;const Pe=he*Ft.x+Yt*Ft.z;if(Pe>=-.15&&Pe<=.9){const Le=ne+Q.x*te+Ft.x*.92,hn=Dt+Q.z*te+Ft.z*.92;rt[It]=new v(Le,e(Le,hn),hn),yt[It]=Math.min(yt[It],.18)}}if(Nt&&ke&&pt.to_lift===1&&rt.length>=10){const It=rt.length-9;if(_e&&Mt){const he=Se(pt,rt,gt,yt),Yt=re(pt,rt,gt,yt);he.isCenterBound=Yt.isCenterBound=!0,he.centerDecisionDist=Yt.centerDecisionDist=he.cumLens[It],he.centerRoute1=Yt.centerRoute1=he,he.centerRoute2=Yt.centerRoute2=Yt,(wf=we.get(Vt))==null||wf.push(he)}else Mt?(bf=we.get(Vt))==null||bf.push(re(pt,rt,gt,yt)):_e&&((Ef=we.get(Vt))==null||Ef.push(Se(pt,rt,gt,yt)));continue}(Tf=we.get(Vt))==null||Tf.push($t(pt,rt,gt,yt))}}const Qe=[];for(const x of d){if(x.isChair||x.type!=="t-bar"||!x.active)continue;const V=x.upCable.samples;if(!V||V.length<2)continue;const _t=V[0],k=V[V.length-1],at=k.x-_t.x,Vt=k.z-_t.z,pt=Math.hypot(at,Vt);if(pt<2)continue;const rt=at/pt,gt=Vt/pt,yt=-gt,Rt=rt,It=x.isReversed?-1:1,he=_t.x-yt*x.crossHalf*It,Yt=_t.z-Rt*x.crossHalf*It,te=k.x-yt*x.crossHalf*It,Pe=k.z-Rt*x.crossHalf*It;Qe.push({id:x.id,ax:he,az:Yt,bx:te,bz:Pe,ux:rt,uz:gt,len:pt,minX:Math.min(he,te)-1.4,maxX:Math.max(he,te)+1.4,minZ:Math.min(Yt,Pe)-1.4,maxZ:Math.max(Yt,Pe)+1.4})}const F=f1(),Wt=p1(),St=new Gn({color:16777215,roughness:.4,metalness:.14}),Tt=c||Wt,le=4,ce=o?144:288,Ye=ce+le,gn=ce-(o?3:6),sn=o?9:18,Yn=o?4:6,mi=3,qs=o?["std","snb","aero"]:["std","snb","aero","std","snb","std"],vs=new Array(Ye),Zn=new Uint8Array(Ye),Vi=new Uint8Array(Ye);let Pi=0,ri=0,gi=0,Bi=0,Oi=0,Kn=0;for(let x=0;x<Ye;x++){if(x>=ce){Vi[x]=1,Zn[x]=0,vs[x]="std",Pi++;continue}const V=x>=gn;Zn[x]=V?1:0;let _t;if(V)_t=qs[x-gn],_t==="snb"?Kn++:_t==="aero"?Oi++:Bi++;else{const k=x%12,at=x<sn&&(k===3||k===11),Vt=x>=sn+Yn+mi&&(k===3||k===7||k===11);_t=at||Vt?"snb":k===2||k===5||k===9?"aero":"std",_t==="snb"?gi++:_t==="aero"?ri++:Pi++}vs[x]=_t}const In=Pi+ri,Ms=gi,As=Bi+Oi,Ns=Kn,Ui=new ii(F.skisGeo,St,In),ys=new ii(F.boardGeo,St,Ms);Ui.castShadow=!1,ys.castShadow=!1;const zi=new ii(F.stdBodyGeo,Wt,Pi),R=new ii(F.aeroBodyGeo,Wt,ri),Z=new ii(F.snbBodyGeo,Wt,gi);for(const x of[zi,R,Z])x.castShadow=!0;const mt=new ii(F.skisGeo,Tt,Math.max(1,As));mt.count=As;const nt=new ii(F.boardGeo,Tt,Math.max(1,Ns));nt.count=Ns;const $=new ii(F.stdBodyGeo,Tt,Math.max(1,Bi));$.count=Bi;const Jt=new ii(F.aeroBodyGeo,Tt,Math.max(1,Oi));Jt.count=Oi;const ve=new ii(F.snbBodyGeo,Tt,Math.max(1,Kn));ve.count=Kn;for(const x of[mt,nt,$,Jt,ve])x.castShadow=!1,x.receiveShadow=!1;const Xt=d[0],Ae=[];if(Xt)for(let x=0;x<Xt.carriers.length;x+=5)Ae.push(Xt.carriers[x]);const on=Math.max(1,Ae.length),Ke=F.snbBodyGeo.clone(),an=new Float32Array(on).fill(1),Un=new Float32Array(on),zn=new Float32Array(on*3);Ke.setAttribute("aSit",new gs(an,1)),Ke.setAttribute("aSquat",new gs(Un,1)),Ke.setAttribute("aHelmetColor",new gs(zn,3));const En=new ii(Ke,Wt,on);En.count=Ae.length,En.castShadow=!0,En.visible=!1;const li=[new xt("#2a8c6c"),new xt("#e05a2b"),new xt("#2c6fb8"),new xt("#d9a326"),new xt("#b83b4a"),new xt("#4a7c59"),new xt("#5a5f6b")],Nn=[new xt("#2b211b"),new xt("#5c402c"),new xt("#8c6745"),new xt("#d94b38"),new xt("#2e5c94")],We=[];for(let x=0;x<Ae.length;x++){const V=Ae[x],_t=li[x%li.length],k=Nn[x*3%Nn.length];En.setColorAt(x,_t),zn[x*3]=k.r,zn[x*3+1]=k.g,zn[x*3+2]=k.b,We.push({id:x,slot:x,liftId:0,baseU:V.baseU,side:V.side,prevU:(V.baseU+((Xt==null?void 0:Xt.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new v,yaw:0,wasVisible:!0})}En.instanceColor&&(En.instanceColor.needsUpdate=!0);const Jn=o?[8,86,85,70,54,36]:[8,86,85,70,55,54,39,24,23],An=o?[12,13,28,44,45,62]:[12,13,28,43,44,60,75,76,90],_i=1,H=7,st=Jn.length+An.length+_i+H,Qt=new Set(Jn);let Ot=null,fe=null,Re=null,qt=null,Xe=null,je=null;const Oe=22;let $e=null;const Cn=48;let tn=null;const kn=38,Ze=10;let dn=null,en=null,ze=null,Ne=null,rn=null;const Gi=5;let xn=null,Fn=null;const ts={value:0};let wi=null;{const x=d1();Ot=new Float32Array(st*4),fe=new Float32Array(st*3),Re=new gs(Ot,4),F.pedBodyGeo.setAttribute("aPedAnim",Re),F.pedBodyGeo.setAttribute("aHelmetColor",new gs(fe,3)),qt=new ii(F.pedBodyGeo,x,st),qt.count=st,qt.castShadow=!0;const V=new Be(.018,.24,.018),_t=new ea({color:14876415,transparent:!0,opacity:1,blending:fr,depthWrite:!1,toneMapped:!1});$e=new ii(V,_t,Oe),$e.count=Oe,$e.castShadow=!1,$e.receiveShadow=!1,$e.frustumCulled=!1;for(let jt=0;jt<Oe;jt++)$e.setMatrixAt(jt,Mn);$e.instanceMatrix.needsUpdate=!0;const k=new Ei(.008,.006,.046,5);k.rotateX(Math.PI*.5);const at=new Gn({color:2237998,roughness:.4,metalness:.5});Fn=new ii(k,at,st),Fn.count=st,Fn.castShadow=!1,Fn.visible=!1;const Vt=new Lo(.22,.95,8,1,!0);Vt.translate(0,-.475,0),Vt.rotateX(-Math.PI*.5);const pt=new zs({uniforms:{uNight:ts},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:fr,side:Io,toneMapped:!1});wi=new ii(Vt,pt,st),wi.count=st,wi.castShadow=!1,wi.receiveShadow=!1,wi.frustumCulled=!1,wi.visible=!1;for(let jt=0;jt<st;jt++)Fn.setMatrixAt(jt,Mn),wi.setMatrixAt(jt,Mn);Fn.instanceMatrix.needsUpdate=!0,wi.instanceMatrix.needsUpdate=!0;const rt=[],gt=jt=>{const bt=jt.attributes.uv.array;for(let De=0;De<bt.length;De+=2)bt[De]=.16,bt[De+1]=.5;return jt};for(const jt of[-.042,.042]){const bt=gt(new Be(.009,.012,.26));bt.translate(jt,.008,-.01),rt.push({geo:bt,part:0,limb:0});const De=gt(new Be(.009,.012,.068));De.rotateX(-.72),De.translate(jt,.028,.138),rt.push({geo:De,part:0,limb:0});for(const tt of[-.065,.065]){const l=gt(new Be(.009,.032,.014));l.translate(jt,.028,tt),rt.push({geo:l,part:0,limb:0})}}const yt=new Be(.098,.015,.22,6,1,8);yt.translate(0,.0485,-.01),rt.push({geo:yt,part:0,limb:0});const Rt=128,It=64,he=new Uint8Array(Rt*It*4),Yt=new Uint8Array(Rt*It);for(let jt=0;jt<It;jt++){const bt=jt/(It-1),tt=Math.min(Math.abs(bt-.23),Math.abs(bt-.77))/.04,l=Math.exp(-tt*tt);for(let lt=0;lt<Rt;lt++){const j=lt/(Rt-1),h=Math.min(Math.abs(j-.333),Math.abs(j-.667)),ot=Math.min(1,h/.024),B=(.96+.04*Math.sin(j*42+bt*10))*(.94+.06*l),Ct=156*B,Gt=114*B,it=74*B,Ht=188,ee=194,ge=202,be=(jt*Rt+lt)*4;he[be]=Math.min(255,Math.round(Ht+(Ct-Ht)*ot)),he[be+1]=Math.min(255,Math.round(ee+(Gt-ee)*ot)),he[be+2]=Math.min(255,Math.round(ge+(it-ge)*ot)),he[be+3]=255,Yt[jt*Rt+lt]=Math.round(115+140*ot)}}const te=new Ou(he,Rt,It,So);te.needsUpdate=!0,te.magFilter=Is,te.minFilter=Wa,te.generateMipmaps=!0,te.colorSpace=Ls;const Pe=new Ou(Yt,Rt,It,qc);Pe.needsUpdate=!0,Pe.magFilter=Is,Pe.minFilter=Is;const Le=Zr(rt,null,null,!1,!0),hn=new Gn({map:te,displacementMap:Pe,displacementScale:.006,displacementBias:-.006,roughness:.68,metalness:.05});je=new ii(Le,hn,H),je.count=H,je.castShadow=!0,je.receiveShadow=!1;{const jt=new cf(.105,0),bt=new ea({color:16777215,transparent:!0,opacity:.94,blending:fr,depthWrite:!1,toneMapped:!1});tn=new ii(jt,bt,Cn),tn.count=Cn,tn.castShadow=!1,tn.receiveShadow=!1,tn.frustumCulled=!1;for(let At=0;At<Cn;At++)tn.setMatrixAt(At,Mn),tn.setColorAt(At,At%2===0?new xt(5.5,.55,.08):new xt(4.8,1.35,.14));tn.instanceMatrix.needsUpdate=!0,tn.instanceColor&&(tn.instanceColor.needsUpdate=!0);const De=new No(.32,0),tt=new Gn({color:16777215,roughness:.96,metalness:.02,flatShading:!0});dn=new ii(De,tt,kn),dn.count=kn,dn.castShadow=!0,dn.receiveShadow=!1,dn.frustumCulled=!1;for(let At=0;At<kn;At++)dn.setMatrixAt(At,Mn);dn.instanceMatrix.needsUpdate=!0;const l=new hf(1,.075,5,22);l.rotateX(Math.PI*.5);const lt=new ea({color:new xt(6.2,.36,.06),transparent:!0,opacity:.9,blending:fr,depthWrite:!1,toneMapped:!1});en=new Je(l,lt),en.visible=!1,en.frustumCulled=!1;const j=new No(.45,0),h=new ea({color:new xt(7.5,.42,.08),transparent:!0,opacity:.95,blending:fr,depthWrite:!1,toneMapped:!1});ze=new Je(j,h),ze.visible=!1,ze.frustumCulled=!1;const ot=new lf(1,9);ot.rotateX(-Math.PI*.5);const Ut=new ea({color:984582,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Ne=new ii(ot,Ut,Ze),Ne.count=Ze,Ne.frustumCulled=!1;for(let At=0;At<Ze;At++)Ne.setMatrixAt(At,Mn);Ne.instanceMatrix.needsUpdate=!0,rn=new t_(16717832,0,60,1.35);const B=[];for(const At of[-1,1]){const Ee=new Ei(.015,.021,.044,5);Ee.rotateZ(-At*.62),Ee.rotateX(.18),Ee.translate(At*.044,.378,.006),B.push(Ee);const ye=new Ei(.009,.015,.04,5);ye.rotateZ(-At*.16),ye.rotateX(.54),ye.translate(At*.062,.408,.024),B.push(ye);const Ge=new No(.013,0);Ge.translate(At*.066,.424,.036),B.push(Ge)}const Ct=B.map(At=>At.index?At.toNonIndexed():At);let Gt=0;for(const At of Ct)Gt+=At.attributes.position.count;const it=new Float32Array(Gt*3),Ht=new Float32Array(Gt*3);let ee=0;for(const At of Ct)it.set(At.attributes.position.array,ee),Ht.set(At.attributes.normal.array,ee),ee+=At.attributes.position.array.length,At.dispose();for(const At of B)At.dispose();const ge=new ti;ge.setAttribute("position",new qe(it,3)),ge.setAttribute("normal",new qe(Ht,3));const be=new Gn({color:15087942,roughness:.92,metalness:0});xn=new ii(ge,be,Gi),xn.count=Gi,xn.castShadow=!0,xn.receiveShadow=!1,xn.frustumCulled=!1;for(let At=0;At<Gi;At++)xn.setMatrixAt(At,Mn);xn.instanceMatrix.needsUpdate=!0}}const Ys=new Ts;Ys.add(Ui,ys,zi,R,Z,qt,je,Fn,wi,$e,...tn?[tn]:[],...dn?[dn,en,ze,Ne,rn]:[],...xn?[xn]:[],mt,nt,$,Jt,ve,En);const xi=[new xt("#e21d24"),new xt("#e21d24"),new xt("#c81922"),new xt("#f03a2f"),new xt("#ff5a1f"),new xt("#1d63dc"),new xt("#f2b705"),new xt("#239c88")],so=[new xt("#aeb7c2"),new xt("#bac2cc"),new xt("#a3acb8"),new xt("#202630"),new xt("#d9232a")],Hi=[new xt("#ff5a1f"),new xt("#1e88e5"),new xt("#fdd835"),new xt("#8e24aa"),new xt("#00acc1")],Ni=new Float32Array(Pi*3),Cs=new Float32Array(ri*3),es=new Float32Array(gi*3),Ri=new Float32Array(Pi),fo=new Float32Array(ri),po=new Float32Array(gi),Zo=new gs(Ri,1),wo=new gs(fo,1),Ko=new gs(po,1);Zo.setUsage(Mo),wo.setUsage(Mo),Ko.setUsage(Mo),F.stdBodyGeo.setAttribute("aSit",Zo),F.aeroBodyGeo.setAttribute("aSit",wo),F.snbBodyGeo.setAttribute("aSit",Ko);const Zs=new Float32Array(Pi),bo=new Float32Array(ri),oo=new Float32Array(gi),Fs=new gs(Zs,1),ei=new gs(bo,1),Ve=new gs(oo,1);Fs.setUsage(Mo),ei.setUsage(Mo),Ve.setUsage(Mo),F.stdBodyGeo.setAttribute("aSquat",Fs),F.aeroBodyGeo.setAttribute("aSquat",ei),F.snbBodyGeo.setAttribute("aSquat",Ve);const Wn=d.map(()=>[]),Ki=d.map(()=>[]),Qn=[],os=3,Bs=2,Ss=os*Bs,Pn=(()=>{const x=Array.from({length:os},()=>[]);let V=0,_t=0;return{subscribe(k){const at=Math.floor(Math.random()*os);x[at].push(k)},update(k){if(!(k<=0))for(_t+=k;_t>=Bs;){_t-=Bs;const at=x[V];V=(V+1)%os;for(let Vt=0;Vt<at.length;Vt++){const pt=at[Vt];if(pt.state!=="SKIING"||!pt.route||!pt.posInitialized||pt.standUpTimer>0||pt.resumeBlend>0||!(pt.isBaby?pt.dist>1&&pt.dist<pt.route.totalLen-1.2&&pt.lastMoveSpd>.2:pt.lastHalfW>.32&&pt.dist>4&&pt.dist<pt.route.totalLen-12&&pt.lastMoveSpd>.45))continue;n(pt.pos.x,pt.pos.z,Fe);const gt=Math.hypot(Fe.x,Fe.z),Rt=.032*(pt.isBaby?Zi(.14,.42,gt):Zi(.28,.47,gt))*pt.fallTrait;if(Rt<=0)continue;const It=1-Math.exp(-Rt*Ss);if(Math.random()<It){pt.state="FALLING",pt.fallPhase="SLIDING",pt.fallPhaseT=0,pt.fallSide=Math.abs(pt.roll)>.05?Math.sign(pt.roll):Math.random()<.5?-1:1;const he=Math.max(pt.isBaby?.25:.45,pt.lastMoveSpd);pt.fallVx=Math.sin(pt.moveYaw)*he,pt.fallVz=Math.cos(pt.moveYaw)*he,pt.fallSpinDir=(Math.random()<.5?-1:1)*(1.4+Math.random()*2.2),pt.fallStartAngle=pt.roll*.65,pt.fallLieAngle=pt.fallStartAngle,pt.squatAmt=0,pt.hasLastTrail=!1}}}}}})();function ji(x,V){if(x.isChair)return;const _t=x.tbarBatch;if(_t.riders.length>0){let k=_t.riders.length<=V.length;for(let at=0;k&&at<_t.riders.length;at++)V[at]!==_t.riders[at]&&(k=!1);k||(_t.riders.length=0,_t.slots.length=0,_t.soloLocked=!1)}if(_t.riders.length===0&&V.length>0){const k=Math.floor(Math.random()*ht)===0,at=x.id===3&&!k?-et:(x.id===2||x.id===8)&&!k?et:Math.random()<.5?-et:et;_t.riders.push(V[0]),_t.slots.push(at),_t.soloLocked=k,!k&&V.length>=2&&(_t.riders.push(V[1]),_t.slots.push(-at))}else _t.riders.length===1&&!_t.soloLocked&&V.length>=2&&(_t.riders.push(V[1]),_t.slots.push(-_t.slots[0]))}const hs={std:new Int32Array(Pi),aero:new Int32Array(ri),snb:new Int32Array(gi)},wn=new Int32Array(In),fi=new Int32Array(Ms),Li={std:new Int32Array(Bi),aero:new Int32Array(Oi),snb:new Int32Array(Kn)},ws=new Int32Array(As),Xn=new Int32Array(Ns),Dn=(x,V=!1,_t=!1)=>{if(x===7){const gt=we.get(7)||[];if(gt.length>0)return gt[Math.floor(Math.random()*gt.length)]}if(_t||x===4){const gt=we.get(4)||[];if(gt.length>0)return gt[Math.floor(Math.random()*gt.length)]}const k=(we.get(x)||[]).filter(gt=>gt.to_lift!==4&&(gt.to_mid_station||oe(gt.to_lift)));if(k.length===0)return we.get(5)[0];let at=k;if(V){const gt=k.filter(yt=>!yt.to_mid_station&&yt.to_lift!==7);gt.length>0&&(at=gt)}const Vt=at.filter(gt=>!gt.is_rare_connector),pt=at.filter(gt=>gt.is_rare_connector);if(pt.length>0&&(Vt.length===0||Math.random()<.02))return pt[Math.floor(Math.random()*pt.length)];const rt=Vt.length>0?Vt:at;if(!V&&x===0){const gt=rt.find(yt=>yt.to_mid_station);if(gt&&Math.random()<.3)return gt}return rt[Math.floor(Math.random()*rt.length)]};let vi=0,$i=0,Mi=0,ao=0,si=0,Ks=0,ro=0,us=0,Eo=0,js=0;const ia=[],sa=de.map(x=>{const V=Et.get(x);if(!V||!V.active)return[];const _t=V.carriers.filter(at=>!at.isBroken&&at.side==="up"&&at.baseU>=V.boardU+.015&&at.baseU<V.disembarkU-.015),k=Math.max(2,Math.floor(_t.length/(o?7:14)));return _t.filter((at,Vt)=>Vt%k===0).map(at=>({lid:x,car:at}))});let To=!0,ul=0;for(;To;){To=!1;for(const x of sa)ul<x.length&&(ia.push(x[ul]),To=!0);ul++}let Ea=0;function Ta(x){x.laneBias=(Math.random()*2-1)*.82,x.driftAmp=.18+Math.random()*.24,x.driftFreq=.045+Math.random()*.065,x.driftPhase=Math.random()*Math.PI*2}const Ao=d[4],oa=Ao?Ao.carriers.filter(x=>!x.isBroken&&x.side==="up"&&x.baseU>=Ao.boardU+.015):[],Os=oa.length>0?oa[Math.floor(oa.length*.5)]:null,Ka=Et.get(7),aa=Ka?Ka.carriers.filter(x=>x.side==="up"&&x.baseU>=Ka.boardU+.04&&x.baseU<=Ka.disembarkU-.08):[],mo=aa.length>=2?[aa[Math.min(1,aa.length-1)],aa[Math.min(3,aa.length-1)]]:aa,ra=[new xt("#f2b705"),new xt("#e21d24"),new xt("#239c88"),new xt("#ff5a1f")],$s=[.6,.67,.73,.8];for(let x=0;x<Ye;x++){const V=Vi[x]===1,_t=Zn[x]===1,k=vs[x],at=k==="snb",Vt=k==="aero",pt=at?.45+Math.random()*.48:Vt?.05+Math.random()*.14:.1+Math.random()*.88,rt=V?ra[(x-ce)%ra.length]:xi[x%xi.length],gt=so[x%so.length];let yt=0,Rt=0;_t?k==="snb"?(yt=us++,Rt=js++,Li.snb[yt]=x,Xn[Rt]=x):(Rt=Eo++,ws[Rt]=x,k==="aero"?(yt=ro++,Li.aero[yt]=x):(yt=Ks++,Li.std[yt]=x)):k==="snb"?(yt=Mi++,Rt=si++,hs.snb[yt]=x,fi[Rt]=x,Z.setColorAt(yt,rt),es[yt*3]=gt.r,es[yt*3+1]=gt.g,es[yt*3+2]=gt.b,ys.setColorAt(Rt,Hi[x%Hi.length])):(Rt=ao++,wn[Rt]=x,Ui.setColorAt(Rt,Vt?new xt("#d4242b"):new xt("#1a2029")),k==="aero"?(yt=$i++,hs.aero[yt]=x,R.setColorAt(yt,rt),Cs[yt*3]=gt.r,Cs[yt*3+1]=gt.g,Cs[yt*3+2]=gt.b):(yt=vi++,hs.std[yt]=x,zi.setColorAt(yt,rt),Ni[yt*3]=gt.r,Ni[yt*3+1]=gt.g,Ni[yt*3+2]=gt.b));let It,he,Yt,te,Pe,Le,hn;if(V)It=.34+Math.random()*.12,he=.25+Math.random()*.45,Yt=.72+Math.random()*.25,te=.75+Math.random()*.35,Pe=.72+Math.random()*.16,Le=.12+Math.random()*.08,hn=10*(.75+Math.random()*.5);else if(Vt)It=1.65+Math.random()*.42,he=.05+Math.random()*.25,Yt=.85+Math.random()*.3,te=.55+Math.random()*.35,Pe=.68+Math.random()*.2,Le=.03+Math.random()*.04,hn=_t?0:.4+Math.random()*.45;else if(at)It=.92+(1-pt)*.44+Math.random()*.14,he=.25+Math.random()*.75,Yt=.58+Math.random()*.36,te=.48+Math.random()*.34,Pe=1.1+Math.random()*.16,Le=.12+Math.random()*.14,hn=_t?0:.65+Math.random()*1.05;else{const l=Math.random();l<.35?(It=.85+Math.random()*.5,he=1.4+Math.random()*1.5,Yt=1.05+Math.random()*.35,te=.9+Math.random()*.45,Pe=1.16+Math.random()*.12,Le=.22+Math.random()*.14,hn=_t?0:.45+Math.random()*.95):l<.7?(It=.88+Math.random()*.52,he=.05+Math.random()*.35,Yt=.46+Math.random()*.26,te=.68+Math.random()*.38,Pe=1.12+Math.random()*.12,Le=.06+Math.random()*.08,hn=_t?0:.45+Math.random()*.95):(It=.64+Math.random()*.28,he=2.6+Math.random()*1.4,Yt=.55+Math.random()*.3,te=.38+Math.random()*.24,Pe=1.25+Math.random()*.1,Le=.15+Math.random()*.12,hn=_t?0:.8+Math.random()*1.1)}const jt={id:x,role:k,isAero:Vt,isSnowboarder:at,isGhost:_t,isBaby:V,scale:V?$s[(x-ce)%$s.length]:1,swivelTrait:pt,modelSlot:yt,gearSlot:Rt,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:It,turnHold:he,turnAgility:Yt,traverseFreq:te,maxTraverseRad:Pe,skidFactor:Le,curSpeed:It*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:at?.55+pt*.65:Vt?.1+pt*.45:.2+pt*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:at?.52+pt*.48:Vt?.5+pt*.4:.62+pt*.88,rollGain:at?.26+pt*.16:Vt?.08:.14+pt*.24,pos:new v,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,fallTrait:hn,fallPhase:"",fallPhaseT:0,fallSide:1,fallVx:0,fallVz:0,fallSpinDir:0,fallStartAngle:0,fallLieAngle:0,squatAmt:0,standUpTimer:0,standUpDur:1.15,lastHalfW:.5,lastMoveSpd:0,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,centerDecided:!1,queueSnap:!1,exitHoldPos:new v,exitTimer:0,exitSeenReturn:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new v,lastTrailWidth:at?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new v,lastTrailRight:new v,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};Ta(jt);const bt=sn+Yn+mi,De=bt+Math.min(ia.length,o?42:84),tt=gn-(o?15:34);if(V){const l=x-ce;if(l<2&&mo.length>0){const lt=mo[Math.min(l,mo.length-1)];jt.state="RIDING",jt.liftId=7,jt.carrier=lt,jt.slotOffset=X,lt.riders.push(jt)}else{const lt=Dn(7);jt.state="SKIING",jt.liftId=7,jt.route=lt,jt.dist=(l===2?.35:.72)*lt.totalLen}}else if(_t){const l=x-gn,lt=o?1:2,j=o?2:3;if(l<lt&&Os)jt.state="RIDING",jt.liftId=4,jt.carrier=Os,jt.slotOffset=l===0?-et:et,Os.curLagU=W,Os.riders.push(jt);else if(l<lt+j){const h=l-lt,ot=Dn(4,at,!0);jt.state="SKIING",jt.liftId=4,jt.route=ot,jt.dist=(h+.5)/j*ot.totalLen*.88}else jt.state="QUEUE",jt.liftId=4,jt.queueSnap=!0,Wn[4].push(jt)}else if(x<sn){const j=d[0].carriers.filter(ot=>ot.side==="up").filter((ot,Ut)=>!Qt.has(Ut)),h=j[Math.floor(x*j.length/sn)%j.length];jt.state="RIDING",jt.liftId=0,jt.carrier=h,jt.slotOffset=0,h.riders.push(jt)}else if(x<sn+Yn){const l=(we.get(0)||[]).find(lt=>lt.to_mid_station)||Dn(0,!1);jt.state="SKIING",jt.route=l,jt.dist=((x-sn)/Yn+.08)*l.totalLen*.8}else if(x<bt&&((Af=d[0])!=null&&Af.midStation))jt.state="QUEUE_MID",jt.liftId=0,jt.queueSnap=!0,Ki[0].push(jt);else if(x<De){const l=ia[Ea],lt=Math.random()<.5?-et:et;l.car.riders.length===0?(jt.slotOffset=lt,l.car.riders.push(jt),Math.floor(Math.random()*ht)!==0&&x+1<De||Ea++):(jt.slotOffset=-l.car.riders[0].slotOffset,l.car.riders.push(jt),Ea++),jt.state="RIDING",jt.liftId=l.lid,jt.carrier=l.car,l.car.curLagU=W}else if(x<tt){const l=de,lt=[0,...de],j=at?l[x%l.length]:lt[x%lt.length],h=Dn(j,at);jt.state="SKIING",jt.route=h,jt.centerDecided=!1;const ot=x*.6180339887%1*h.totalLen*.88;jt.dist=h.isCenterBound&&h.centerDecisionDist>0?Math.min(ot,h.centerDecisionDist*.95):ot}else{const l=de[x%de.length];jt.state="QUEUE",jt.liftId=l,jt.queueSnap=!0,Wn[l].push(jt)}Qn.push(jt),!jt.isGhost&&jt.fallTrait>0&&Pn.subscribe(jt)}for(const x of d)ji(x,Wn[x.id]);F.stdBodyGeo.setAttribute("aHelmetColor",new gs(Ni,3)),F.aeroBodyGeo.setAttribute("aHelmetColor",new gs(Cs,3)),F.snbBodyGeo.setAttribute("aHelmetColor",new gs(es,3));for(const x of[Ui,ys,zi,R,Z])x.instanceColor&&(x.instanceColor.needsUpdate=!0);const Bo=[];let go=null,Oo=null,Vs=0,Co=null,fs=null,lo=-93.182,Js=50.14,ja=59.15,fl=5,Aa=.34,Ca=5,Vo=64.16,Gs=null,ds=0,$a=null,co=null,Ja=null,Qa=null,z=null;const dt=new xt(4.5,6,8),ie=new xt(2.2,3.2,4.5);function Zt(x,V,_t,k,at,Vt){const pt=Math.max(0,Math.min(_t,k));let rt=0,gt=V.length-1;for(;rt+1<gt;){const It=rt+gt>>1;V[It]<=pt?rt=It:gt=It}const yt=Math.max(1e-5,V[gt]-V[rt]),Rt=Math.max(0,Math.min(1,(pt-V[rt])/yt));at.lerpVectors(x[rt],x[gt],Rt),Vt.subVectors(x[gt],x[rt]).normalize()}{const x=(l,lt)=>new v(l,e(l,lt),lt);co=new v(-72.27,e(-72.27,60.97),60.97),Xt&&(g(Xt.upCable,Xt.disembarkU,co,new v),co.y=e(co.x,co.z)),Ja=[x(-73.6,61.7),x(-76.5,62.9),x(-79.2,62.9),x(-81.5,61.5),x(-82.7,58.9),x(-83.5,56.4)];const V=Ie&&Ie.length>=17?Ie.slice(3,17).map(l=>x(l.x,l.z)):[x(-85.59,53.76),x(-90.16,51.49),x(-93.75,51),x(-99.25,46.75),x(-103.25,35.5)];Co=x(-103.25,35.5),go=[co.clone(),...Ja,...V],Oo=[0];for(let l=1;l<go.length;l++)Vs+=go[l-1].distanceTo(go[l]),Oo.push(Vs);fs=(r==null?void 0:r.radio_tower)||null,lo=fs?fs.pos[0]:-93.182,Js=fs?fs.pos[2]:50.14,ja=fs?e(lo,Js):59.15,fl=(fs==null?void 0:fs.height_u)||5,Aa=(fs==null?void 0:fs.base_half_u)||.34,Ca=fl,Vo=ja+Ca+.01,Gs=x(lo,Js+Aa+.12),ds=Vs*.5;let _t=1/0;for(let l=0;l<go.length;l++){const lt=go[l],j=(lt.x-lo)*(lt.x-lo)+(lt.z-Js)*(lt.z-Js);j<_t&&(_t=j,ds=Oo[l])}$a=Xt?Xt.downCable.samples[0]:co,Qa=x($a.x-.16,$a.z+.12);const k=Xt?Xt.upCable.samples[0]:x(150.83,128.04);z=x(k.x,k.z);const at=Math.max(8,Math.ceil(Vs/.45)),Vt=(at+1)*3,pt=new Float32Array(Vt*3),rt=new Float32Array(Vt*2),gt=new Uint16Array(at*12),yt=new v,Rt=new v,It=.34;for(let l=0;l<=at;l++){const lt=l/at*Vs;Zt(go,Oo,Vs,lt,yt,Rt);const j=Math.hypot(-Rt.z,Rt.x)||1,h=-Rt.z/j*It,ot=Rt.x/j*It,Ut=yt.x-h,B=yt.z-ot,Ct=yt.x+h,Gt=yt.z+ot,it=l*3;if(pt[it*3]=Ut,pt[it*3+1]=e(Ut,B)+.014,pt[it*3+2]=B,pt[(it+1)*3]=yt.x,pt[(it+1)*3+1]=e(yt.x,yt.z)+.016,pt[(it+1)*3+2]=yt.z,pt[(it+2)*3]=Ct,pt[(it+2)*3+1]=e(Ct,Gt)+.014,pt[(it+2)*3+2]=Gt,rt[it*2]=0,rt[it*2+1]=lt,rt[(it+1)*2]=.5,rt[(it+1)*2+1]=lt,rt[(it+2)*2]=1,rt[(it+2)*2+1]=lt,l<at){const Ht=l*12,ee=(l+1)*3;gt[Ht]=it,gt[Ht+1]=it+1,gt[Ht+2]=ee+1,gt[Ht+3]=it,gt[Ht+4]=ee+1,gt[Ht+5]=ee,gt[Ht+6]=it+1,gt[Ht+7]=it+2,gt[Ht+8]=ee+2,gt[Ht+9]=it+1,gt[Ht+10]=ee+2,gt[Ht+11]=ee+1}}const he=new ti;he.setAttribute("position",new qe(pt,3)),he.setAttribute("uv",new qe(rt,2)),he.setIndex(new qe(gt,1)),he.computeBoundingSphere();const Yt=new zs({uniforms:Fp.merge([He.fog,{uNight:ts,uTotalLen:{value:Vs}}]),vertexShader:`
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
      `,fog:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Xe=new Je(he,Yt),Xe.renderOrder=2,Ys.add(Xe);const te=Xt?Xt.carriers.filter(l=>l.side==="up"):[],Pe=Xt?Xt.carriers.filter(l=>l.side==="down"):[],Le=Jn.length,hn=An.length,jt=new Set(o?[0]:[0,1]),bt=new xt(7369850),De=[new xt("#181a20"),new xt("#1e2028"),new xt("#d9232a"),new xt("#1d63dc"),new xt("#239c88"),new xt("#e86a17"),new xt("#8b32b8"),new xt("#2a221b")],tt=new v;for(let l=0;l<st;l++){const lt=xi[(l*3+1)%xi.length].clone().lerp(bt,.1),j=De[l%De.length];qt.setColorAt(l,lt),fe[l*3]=j.r,fe[l*3+1]=j.g,fe[l*3+2]=j.b;const h=jt.has(l),ot={id:Qn.length+l,slot:l,coatColor:lt,isPedestrian:!0,isAero:!1,isSnowboarder:!1,isGhost:!1,isBaby:!1,liftId:0,carrier:null,prevU:0,state:"RIDE_UP",walkSpeed:.34+Math.random()*.08,laneOffset:(Math.random()*2-1)*.16,viewX:Co.x+(Math.random()*2-1)*.42,viewZ:Co.z+(Math.random()*2-1)*.42,pathDist:0,climbFrac:0,isDaredevil:h,willClimbTower:!1,willElectrocute:!1,electrocuteAt:0,stateTimer:0,getupPhaseT:0,walkPhase:Math.random()*Math.PI*2,walkAmp:0,climbMix:0,squatAmt:0,fallLieAngle:0,fallSide:1,fallVx:0,fallVy:0,fallVz:0,fallSpinDir:0,scale:1,sprayAccum:0,skiPitch:0,terrainRoll:0,roll:0,pos:new v,yaw:0,wasVisible:!0};if(l<_i)ot.state="WALK_OUT",ot.willClimbTower=!!fs,ot.pathDist=ds*.5,Zt(go,Oo,Vs,ot.pathDist,ot.pos,tt),ot.yaw=Math.atan2(tt.x,tt.z);else if(l<_i+Le&&te.length>0){const Ut=Math.min(te.length-1,Math.max(0,Jn[l-_i])),B=te[Ut];ot.state="RIDE_UP",ot.carrier=B,ot.prevU=(B.baseU+Xt.phase)%1,B.riders.push(ot)}else if(l<_i+Le+hn&&Pe.length>0){const Ut=Math.min(Pe.length-1,Math.max(0,An[l-_i-Le])),B=Pe[Ut];ot.state="RIDE_DOWN",ot.carrier=B,ot.prevU=(B.baseU+Xt.phase)%1,B.riders.push(ot)}else if(l-(_i+Le+hn)>=2){const Ut=l-(_i+Le+hn);ot.isSleigher=!0,ot.isCenterExpSleigher=!0,ot.isSummonedExpSleigher=!0,ot.isTempSleigher=!0,ot.tempHornSlot=Ut-2,ot.name="temp_slaigher",ot.sleighSlot=Ut,ot.scale=.78,ot.walkSpeed=.56,ot.sleighTurnSign=1,ot.sleighVx=0,ot.sleighVz=0,ot.sleighSpeed=0,ot.sleighTravelDist=0,ot.sleighOnFire=!1,ot.sleighFalling=!1,ot.sleighTopX=-76,ot.sleighTopZ=53,ot.sleighDirX=.69,ot.sleighDirZ=-.73,ot.yaw=Math.atan2(ot.sleighDirX,ot.sleighDirZ),ot.state="SLEIGH_IDLE",ot.stateTimer=0,ot.pos.set(0,-100,0)}else{const Ut=l-(_i+Le+hn);ot.isSleigher=!0,ot.sleighSlot=Ut,ot.scale=Ut===0?.75:.79,ot.walkSpeed=.52+Ut*.045,ot.sleighTopX=-89.4-Ut*.6,ot.sleighTopZ=52.4+Ut*.7,ot.sleighDirX=-.97,ot.sleighDirZ=-.242,ot.sleighRunDist=Ut===0?4.2:3.25,ot.sleighTurnSign=Ut===0?-1:1,ot.sleighBaseYaw=Math.atan2(ot.sleighDirX,ot.sleighDirZ),ot.sleighTravelDist=0,ot.sleighVx=0,ot.sleighVz=0,ot.sleighSpeed=0,ot.sleighFalling=!1,ot.state="SLEIGH_MOUNT",ot.stateTimer=.55,ot.pos.set(ot.sleighTopX,e(ot.sleighTopX,ot.sleighTopZ),ot.sleighTopZ),ot.yaw=ot.sleighBaseYaw}Bo.push(ot)}qt.instanceColor&&(qt.instanceColor.needsUpdate=!0)}const ft=[...Qn,...Bo],Ce=new v,bn=new v,ln=new v,Vn=new v,ki=new v,di=new v,fn=new v,jn=new v,ns={leftW:.5,rightW:.5,segIdx:0},Wi={leftW:.5,rightW:.5,segIdx:0},pi={segIdx:0,dist:0,t:0},as={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function Ps(x,V,_t,k,at=ns,Vt=null,pt=-1){const rt=x.cumLens,gt=rt.length-1,yt=Math.max(0,Math.min(x.totalLen,V));let Rt=0,It=gt;if(pt>=0&&pt<gt&&yt>=rt[pt]){const te=Math.min(gt-1,pt+3);let Pe=!1;for(let Le=pt;Le<=te;Le++)if(yt<=rt[Le+1]||Le===gt-1){Rt=Le,It=Le+1,Pe=!0;break}if(!Pe)for(;Rt+1<It;){const Le=Rt+It>>1;rt[Le]<=yt?Rt=Le:It=Le}}else for(;Rt+1<It;){const te=Rt+It>>1;rt[te]<=yt?Rt=te:It=te}const he=Math.max(rt[It]-rt[Rt],1e-5),Yt=(yt-rt[Rt])/he;if(_t.lerpVectors(x.pts[Rt],x.pts[It],Yt),k.subVectors(x.pts[It],x.pts[Rt]).normalize(),at.leftW=x.leftWidths[Rt]*(1-Yt)+x.leftWidths[It]*Yt,at.rightW=x.rightWidths[Rt]*(1-Yt)+x.rightWidths[It]*Yt,at.segIdx=Rt,Vt&&x.rightX){const te=x.rightX[Rt]*(1-Yt)+x.rightX[It]*Yt,Pe=x.rightZ[Rt]*(1-Yt)+x.rightZ[It]*Yt,Le=Math.hypot(te,Pe)||1;Vt.set(te/Le,0,Pe/Le)}return .5*(at.leftW+at.rightW)}function Xi(x,V,_t,k,at=pi){const Vt=x.pts,pt=x.cumLens,rt=Vt.length-2,gt=Math.max(0,Math.min(rt,k)),yt=Math.min(rt,gt+2);let Rt=gt,It=1/0,he=0;for(let te=gt;te<=yt;te++){const Pe=Vt[te].x,Le=Vt[te].z,hn=Vt[te+1].x-Pe,jt=Vt[te+1].z-Le,bt=hn*hn+jt*jt,De=bt>1e-8?Math.max(0,Math.min(1,((V-Pe)*hn+(_t-Le)*jt)/bt)):0,tt=Pe+hn*De-V,l=Le+jt*De-_t,lt=tt*tt+l*l;lt<=It&&(It=lt,Rt=te,he=De)}const Yt=pt[Rt+1]-pt[Rt];return at.segIdx=Rt,at.t=he,at.dist=pt[Rt]+he*Yt,at}function is(x,V,_t,k,at,Vt=as){const pt=Math.min(1,Math.min(_t/3.2,(V.totalLen-_t)/3.2)),rt=Zi(.08,.35,k),gt=.5*(at.rightW-at.leftW),yt=ue.clamp(x.laneBias+x.driftAmp*Math.sin(_t*x.driftFreq+x.driftPhase),-.82,.82),Rt=(gt+yt*k*.68)*rt*pt,It=Math.max(0,at.leftW-.16)*pt*rt,he=Math.max(0,at.rightW-.16)*pt*rt;return Vt.lat=ue.clamp(Rt,-It,he),Vt.maxLeft=It,Vt.maxRight=he,Vt.edgeFade=pt,Vt.narrowScale=rt,Vt}const qi=[];for(const x of(r==null?void 0:r.huts)||[]){const V=x.yaw||0,_t=Math.cos(V),k=Math.sin(V),at=x.length_u*.5+.24,Vt=x.width_u*.5+.24,pt=Math.hypot(at,Vt);if(qi.push({x:x.pos[0],z:x.pos[2],cos:_t,sin:k,halfL:at,halfW:Vt,minX:x.pos[0]-pt,maxX:x.pos[0]+pt,minZ:x.pos[2]-pt,maxZ:x.pos[2]+pt}),x.roof_style==="inverted"){const rt=x.length_u*.48+.23-.03,gt=-x.width_u*.08,yt=x.pos[0]+rt*_t+gt*k,Rt=x.pos[2]-rt*k+gt*_t,It=.23+.22,he=x.width_u*.36+.22,Yt=Math.hypot(It,he);qi.push({x:yt,z:Rt,cos:_t,sin:k,halfL:It,halfW:he,minX:yt-Yt,maxX:yt+Yt,minZ:Rt-Yt,maxZ:Rt+Yt})}}function ps(x){for(let V=0;V<qi.length;V++){const _t=qi[V];if(x.x<_t.minX||x.x>_t.maxX||x.z<_t.minZ||x.z>_t.maxZ)continue;const k=x.x-_t.x,at=x.z-_t.z,Vt=k*_t.cos-at*_t.sin,pt=k*_t.sin+at*_t.cos,rt=_t.halfL-Math.abs(Vt),gt=_t.halfW-Math.abs(pt);if(rt>0&&gt>0){let yt=Vt,Rt=pt;rt<gt?yt=Vt>=0?_t.halfL:-_t.halfL:Rt=pt>=0?_t.halfW:-_t.halfW,x.x=_t.x+yt*_t.cos+Rt*_t.sin,x.z=_t.z-yt*_t.sin+Rt*_t.cos}}}function jo(x,V,_t,k,at,Vt,pt){const rt=x+_t*at,gt=V+k*at;for(let yt=0;yt<Qe.length;yt++){const Rt=Qe[yt];if(rt<Rt.minX||rt>Rt.maxX||gt<Rt.minZ||gt>Rt.maxZ)continue;const It=rt-Rt.ax,he=gt-Rt.az,Yt=It*Rt.ux+he*Rt.uz;if(Yt<2.5||Yt>Rt.len-2.5)continue;const te=-Rt.uz,Pe=Rt.ux,Le=te*_t+Pe*k;if(Math.abs(Le)<=.25)continue;const hn=It*te+he*Pe,jt=Math.abs(hn);if(jt>=1.15)continue;const bt=(1.15-jt)*.95;let De;if(jt>=.15)De=hn>=0?1:-1;else{const l=Le>=0?pt-at:at+Vt,lt=Le>=0?at+Vt:pt-at;De=l>=lt?1:-1}const tt=De*(Le>=0?1:-1)*bt;return ue.clamp(at+tt,-Vt,pt)}return at}const Ue=new v,_n=new v,$n=new v,yi=new v,Tn=new v,yn=new v,cn=new v,Fe=new v,la=new v,Rn=new Di,Yi=new Xs(0,0,0,"YXZ"),ni=new v(1,1,1),ca=new v(1,1,1),Ln=new Sn,Rs=new Sn,Ol=new Sn,ha=new Sn,$o=new v(0,1,0),b0=new v(1,0,0),E0=new v(0,0,1),Jo=new Di,Pa=new Di,xr=new Di,Vl=new Di,ua=new v,Fi={y:0,pitch:0,terrainRoll:0};function Ra(x,V,_t,k=Fi){const at=Math.sin(_t),Vt=Math.cos(_t),pt=Vt,rt=-at,gt=e(x,V),yt=e(x+at*.16,V+Vt*.16),Rt=e(x-at*.16,V-Vt*.16),It=e(x+pt*.048,V+rt*.048),he=e(x-pt*.048,V-rt*.048);return k.pitch=Math.atan2(Rt-yt,.32),k.terrainRoll=Math.atan2(It-he,.096),k.y=Math.max(gt,.5*(yt+Rt),.5*(he+It))+.016,k}for(const x of d){if(x.midCableU=-1,x.midApproachRoute=(we.get(x.id)||[]).find(rt=>rt.to_mid_station)||null,!((Cf=x.midStation)!=null&&Cf.board_pos))continue;const[V,,_t]=x.midStation.board_pos,k=x.upCable.samples,at=x.upCable.cumLens;let Vt=1/0,pt=0;for(let rt=0;rt<k.length;rt++){const gt=k[rt].x-V,yt=k[rt].z-_t,Rt=gt*gt+yt*yt;Rt<Vt&&(Vt=Rt,pt=rt)}x.midCableU=at[pt]/Math.max(x.upCable.totalLen,1e-4)}function mf(x,V,_t){if(V===0||!x.midApproachRoute){const Vt=Math.max(.02,x.midCableU-4e-4);g(x.upCable,Vt,$n,yi);const pt=Math.hypot(yi.x,yi.z)||1,rt=yi.x/pt,gt=yi.z/pt;return _t.set($n.x,e($n.x,$n.z),$n.z),Math.atan2(rt,gt)}const k=x.midApproachRoute,at=Math.max(.5,k.totalLen-.35-(V-1)*.32);return Ps(k,at,Ce,bn),_t.set(Ce.x,e(Ce.x,Ce.z),Ce.z),Math.atan2(bn.x,bn.z)}function $c(x,V,_t){const k=x.upCable.samples[0];return Tn.subVectors(x.upCable.samples[1],k).normalize(),yn.set(-Tn.z,0,Tn.x).normalize(),_t.copy(k).addScaledVector(Tn,x.boardOffsetU).addScaledVector(yn,V),Math.atan2(Tn.x,Tn.z)}function dl(x,V,_t,k,at=null){if(!s||x.isGhost)return;if(!x.hasLastTrail){x.lastTrailPos.copy(x.pos),x.lastTrailWidth=V,x.lastTrailSlip=0,x.lastTrailAlpha=0,x.lastTrailBirth=k,x.hasLastTrail=!0,x.hasLastTrailEdge=!1;return}const Vt=x.pos.x-x.lastTrailPos.x,pt=x.pos.z-x.lastTrailPos.z,rt=Vt*Vt+pt*pt;if(rt>=.045){if(rt>3.5*3.5){x.lastTrailPos.copy(x.pos),x.lastTrailWidth=V,x.lastTrailSlip=0,x.lastTrailAlpha=0,x.lastTrailBirth=k,x.hasLastTrailEdge=!1;return}const gt=Math.atan2(Vt,pt),yt=Math.min(Math.abs(Es(x.yaw-gt)),Math.PI*.5),Rt=Math.sin(yt),It=Math.cos(yt),he=Math.abs(x.roll),Yt=x.isSnowboarder?.38:.36,te=Math.max(V,Math.min(x.isSnowboarder?.4:.38,V*It+Yt*Rt+he*.05)),Pe=Math.min(1,Rt*1.35+he*.25),Le=s.addTrailSegment(x.lastTrailPos.x,x.lastTrailPos.y,x.lastTrailPos.z,x.pos.x,x.pos.y,x.pos.z,x.lastTrailWidth,te,x.lastTrailAlpha,_t,x.lastTrailBirth,k,x.isSnowboarder,x.lastTrailSlip,Pe,x.hasLastTrailEdge?x.lastTrailLeft:null,x.hasLastTrailEdge?x.lastTrailRight:null,x.lastTrailLeft,x.lastTrailRight,at);x.lastTrailPos.copy(x.pos),x.lastTrailWidth=te,x.lastTrailSlip=Pe,x.lastTrailAlpha=_t,x.lastTrailBirth=k,x.hasLastTrailEdge=!!Le}}const gf=a?a.maxDist:0,_f=gf*gf;function xf(x,V,_t,k,at,Vt,pt=0,rt=.25){if(!a||!k||x.isGhost)return;const gt=x.pos.x-k.x,yt=x.pos.y-k.y,Rt=x.pos.z-k.z;if(gt*gt+yt*yt+Rt*Rt>_f)return;const It=pt>0?Zi(.55,1.3,at):Zi(.92,1.78,at),he=pt>0?1:Zi(.07,.22,rt),Yt=Math.pow(It,1.35)*(.12+.88*he),te=Vt+Math.abs(x.roll)*.65,Pe=pt>0?Math.max(.75,Zi(.15,.65,te)):Math.pow(Zi(.24,.78,te),1.45),Le=Yt*(.04+1.25*Pe+pt*.75);if(Le<.1)return;x.sprayAccum+=V*(26+84*Le),x.sprayAccum>10&&(x.sprayAccum=10);const hn=Math.floor(x.sprayAccum);if(hn<=0)return;x.sprayAccum-=hn;const jt=Math.sin(x.yaw),bt=Math.cos(x.yaw),De=bt,tt=-jt,l=Math.cos(x.skiPitch),lt=Math.sin(x.skiPitch),j=-l*jt,h=lt,ot=-l*bt,Ut=(x.isSnowboarder?.178:.155)*x.scale,B=Math.min(1.6,at/1.35);for(let Ct=0;Ct<hn;Ct++){const Gt=(Ct+.5)/hn,it=at*V*Gt,Ht=_t-V*Gt,ee=Ut+Math.random()*.018+it,ge=(x.isSnowboarder?(Math.random()-.5)*.075:((Ct&1)===0?-.034:.034)+(Math.random()-.5)*.018)*x.scale,be=x.pos.x+j*ee+De*ge,At=x.pos.z+ot*ee+tt*ge,Ee=e(be,At)+.008,ye=(.14+Math.random()*.14+.18*Le)*B,Ge=(Math.random()-.5)*.03,pn=j*ye+De*Ge,mn=h*ye,ci=ot*ye+tt*Ge,oi=.03+.024*Math.min(1.2,Le),ai=.26+.28*Math.min(1.2,Le),Ii=Math.min(.64,.28+.34*Le);a.emit(be,Ee,At,pn,mn,ci,oi,ai,Ii,Ht)}}function La(x,V,_t,k,at){if(!a||!k||x.isGhost||at<=.08)return;const Vt=x.pos.x-k.x,pt=x.pos.y-k.y,rt=x.pos.z-k.z;if(Vt*Vt+pt*pt+rt*rt>_f)return;const gt=Math.min(1.6,at/.95);x.sprayAccum+=V*(45+135*gt),x.sprayAccum>14&&(x.sprayAccum=14);const yt=Math.floor(x.sprayAccum);if(yt<=0)return;x.sprayAccum-=yt;const Rt=1/Math.max(at,1e-4),It=x.fallVx*Rt,he=x.fallVz*Rt,Yt=-he,te=It;for(let Pe=0;Pe<yt;Pe++){const Le=(Pe+.5)/yt,hn=_t-V*Le,jt=(Math.random()-.5)*.28*x.scale-at*V*Le,bt=(Math.random()-.5)*.28*x.scale,De=x.pos.x+It*jt+Yt*bt,tt=x.pos.z+he*jt+te*bt,l=e(De,tt)+.025+Math.random()*.03,lt=(.12+Math.random()*.22)*gt,j=(Math.random()-.5)*.28*gt,h=-It*lt+Yt*j,ot=.14+Math.random()*.24,Ut=-he*lt+te*j,B=(.055+.055*gt)*x.scale,Ct=.55+.55*gt,Gt=Math.min(.82,.36+.42*gt);a.emit(De,l,tt,h,ot,Ut,B,Ct,Gt,hn)}}let Ia="winter",Jc=!1,Gl=!1;const T0=new xt(5,2.2,.35),A0=new xt(4.2,.85,.12),Qc=4.2;let vr=0,th=!1;const Hl=new v,kl=[],Wl=[];let vf=0;const C0=new xt(2.4,.22,.04),Mf=new xt(.85,.06,.04),P0=new xt(.11,.03,.03),eh=new xt,nh=[];let pl=null,ih=null,yf=()=>-1,Sf=()=>{};{let Vt=null,pt=null;if(u&&u.length>=3){const bt=Math.floor(u.length/3);Vt=new Int32Array(7544),Vt.fill(-1),pt=new Int32Array(bt);for(let De=0;De<bt;De++){const tt=u[De*3],l=u[De*3+1],lt=Math.max(0,Math.min(91,Math.floor((tt- -180)/4))),h=Math.max(0,Math.min(81,Math.floor((l- -160)/4)))*92+lt;pt[De]=Vt[h],Vt[h]=De}}const rt=[];for(const bt of d)for(const De of bt.pylons||[])De.pos&&rt.push({x:De.pos[0],z:De.pos[2],r:De.is_station?.34:.2});const gt=(r==null?void 0:r.huts)||[],yt=new Set,Rt=[],It=new Be(1,1,1),he=new Gn({color:7030830,roughness:.88,metalness:.04}),Yt=new Gn({color:15660540,roughness:.9,metalness:.02}),te=[he,he,Yt,he,he,he],Pe=new Di,Le=new Xs(0,0,0,"YXZ"),hn=(bt,De,tt,l)=>{const lt=bt.length_u||.8,j=bt.height_u||.45,h=bt.width_u||.6,ot=new Je(It,te);ot.scale.set(lt,j,h),ot.castShadow=!0,ot.receiveShadow=!0;const Ut=e(bt.pos[0],bt.pos[2]);ot.position.set(bt.pos[0],Ut+j*.5,bt.pos[2]),ot.rotation.order="YXZ",ot.rotation.y=bt.yaw||0,ot.updateMatrixWorld(),Ys.add(ot),n(bt.pos[0],bt.pos[2],Fe);const B=.5*Math.sqrt(lt*lt+j*j+h*h),Ct=De.sleighVx*.68-tt*.42+Fe.x*.55,Gt=De.sleighVz*.68-l*.42+Fe.z*.55,it=.22+Math.min(1.15,De.sleighSpeed*.14);Rt.push({mesh:ot,L:lt,H:j,W:h,radius:B,vx:Ct,vy:it,vz:Gt,wx:-Gt/Math.max(.25,B)*1.45,wy:(Math.random()-.5)*2.2,wz:Ct/Math.max(.25,B)*1.45,dustAccum:0,settled:!1})};ih=(bt,De,tt)=>{for(let l=0;l<Rt.length;l++){const lt=Rt[l];if(lt.settled)continue;const j=lt.mesh;lt.vy-=.981*bt,j.position.x+=lt.vx*bt,j.position.y+=lt.vy*bt,j.position.z+=lt.vz*bt,Le.set(lt.wx*bt,lt.wy*bt,lt.wz*bt,"YXZ"),Pe.setFromEuler(Le),j.quaternion.premultiply(Pe).normalize(),j.updateMatrix();const h=j.matrix.elements,ot=.5*(Math.abs(h[1])+Math.abs(h[5])+Math.abs(h[9])),Ut=e(j.position.x,j.position.z);if(j.position.y<=Ut+ot+.01){j.position.y=Ut+ot,lt.vy<-.18?lt.vy=-lt.vy*.26:lt.vy=0,n(j.position.x,j.position.z,Fe),lt.vx+=Fe.x*.981*bt,lt.vz+=Fe.z*.981*bt;const B=Math.max(0,1-bt*.34);lt.vx*=B,lt.vz*=B,lt.wx+=(-lt.vz/Math.max(.25,lt.radius)*1.6-lt.wx)*Math.min(1,bt*4.5),lt.wz+=(lt.vx/Math.max(.25,lt.radius)*1.6-lt.wz)*Math.min(1,bt*4.5),lt.wy*=Math.max(0,1-bt*1.8);const Ct=Math.hypot(lt.vx,lt.vz);if(Ct>.22&&a&&j.position.distanceToSquared(tt)<14400)for(lt.dustAccum+=bt*(4+Ct*8);lt.dustAccum>=1;)lt.dustAccum-=1,a.emit(j.position.x+(Math.random()-.5)*lt.L*.7,Ut+.04,j.position.z+(Math.random()-.5)*lt.W*.7,(Math.random()-.5)*.35,.22+Math.random()*.35,(Math.random()-.5)*.35,.1+Math.random()*.08,.6+Math.random()*.5,.75,De);Ct<.04&&Math.abs(lt.vy)<.02&&Math.hypot(Fe.x,Fe.z)<.14&&(lt.settled=!0)}(Math.abs(j.position.x)>190||Math.abs(j.position.z)>170)&&(lt.settled=!0)}},pl=(bt,De,tt)=>{var Ht,ee,ge;let l=!1,lt="",j=-1,h=-1,ot=null,Ut=0,B=0;const Ct=bt.pos.x,Gt=bt.pos.z;if(Vt&&u){const be=Math.max(0,Math.floor((Ct- -180-1)/4)),At=Math.min(91,Math.floor((Ct- -180+1)/4)),Ee=Math.max(0,Math.floor((Gt- -160-1)/4)),ye=Math.min(81,Math.floor((Gt- -160+1)/4));for(let Ge=Ee;Ge<=ye;Ge++){for(let pn=be;pn<=At;pn++){let mn=Vt[Ge*92+pn];for(;mn!==-1;){const ci=u[mn*3],oi=u[mn*3+1],ai=Math.max(.14,u[mn*3+2]*.28)+.11,Ii=Ct-ci,Ji=Gt-oi,_o=Ii*Ii+Ji*Ji;if(_o<ai*ai&&_o>1e-6){const Qs=Math.sqrt(_o);Ut=Ii/Qs,B=Ji/Qs,bt.pos.x=ci+Ut*ai,bt.pos.z=oi+B*ai,l=!0,lt="tree",j=mn;break}mn=pt[mn]}if(l)break}if(l)break}}if(!l)for(let be=0;be<rt.length;be++){const At=rt[be],Ee=Ct-At.x,ye=Gt-At.z,Ge=At.r+.11,pn=Ee*Ee+ye*ye;if(pn<Ge*Ge&&pn>1e-6){const mn=Math.sqrt(pn);Ut=Ee/mn,B=ye/mn,bt.pos.x=At.x+Ut*Ge,bt.pos.z=At.z+B*Ge,l=!0,lt="pole",ot=At;break}}if(!l)for(let be=0;be<gt.length;be++){if(yt.has(be))continue;const At=gt[be],Ee=Ct-At.pos[0],ye=Gt-At.pos[2];if(Ee*Ee+ye*ye>4)continue;const Ge=Math.cos(At.yaw||0),pn=Math.sin(At.yaw||0),mn=Ee*Ge-ye*pn,ci=Ee*pn+ye*Ge,oi=(At.length_u||.8)*.5+.14,ai=(At.width_u||.6)*.5+.14;if(Math.abs(mn)<oi&&Math.abs(ci)<ai){const Ii=oi-Math.abs(mn),Ji=ai-Math.abs(ci),_o=Ii<Ji?mn>=0?1:-1:0,Qs=Ii<Ji?0:ci>=0?1:-1;Ut=_o*Ge+Qs*pn,B=-_o*pn+Qs*Ge;const Qo=Math.min(Ii,Ji)+.02;bt.pos.x+=Ut*Qo,bt.pos.z+=B*Qo,l=!0,lt="house",h=be;break}}if(!l&&bt.sleighSpeed>=5)for(let be=0;be<ft.length;be++){const At=ft[be];if(!At||At===bt||At.state==="ANNIHILATED"||At.state==="SLEIGH_ANNIHILATED"||At.state==="SLEIGH_VANISHED"||At.state==="SLEIGH_IDLE")continue;const Ee=Ct-At.pos.x,ye=Gt-At.pos.z,Ge=Ee*Ee+ye*ye;if(Ge<.3*.3&&Math.abs(At.pos.y-bt.pos.y)<.45){const pn=Math.sqrt(Math.max(1e-6,Ge));if(Ut=Ee/pn,B=ye/pn,l=!0,lt="person",At.carrier&&At.carrier.riders&&(At.carrier.riders=At.carrier.riders.filter(mn=>mn!==At),At.carrier=null),At.isPedestrian)At.state="SLEIGH_ANNIHILATED",At.sleighOnFire=!1,qt.setColorAt(At.slot,At.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0);else{const mn=Wn[At.liftId];if(mn){const ci=mn.indexOf(At);ci!==-1&&mn.splice(ci,1)}At.state="ANNIHILATED"}break}}if(!l)return!1;if(bt.pos.y=e(bt.pos.x,bt.pos.z),lt==="tree"&&j>=0?(Ht=f==null?void 0:f.onHitTree)==null||Ht.call(f,j):lt==="pole"&&ot?(ee=f==null?void 0:f.onHitPole)==null||ee.call(f,ot.x,ot.z):lt==="house"&&h>=0&&bt.sleighSpeed>=5&&(yt.add(h),(ge=f==null?void 0:f.onHitHut)==null||ge.call(f,h),hn(gt[h],bt,Ut,B)),bt.sleighSpeed>=5){if(vr=Qc,Hl.copy(bt.pos),kl.length=0,Wl.length=0,Ne){n(bt.pos.x,bt.pos.z,Fe),Jo.setFromUnitVectors($o,Fe),Pa.setFromAxisAngle($o,Math.random()*Math.PI*2),Rn.copy(Jo).multiply(Pa),cn.set(bt.pos.x,bt.pos.y+.03,bt.pos.z);const At=1.9+Math.random()*.7;ni.set(At,1,At),Ln.compose(cn,Rn,ni),Ne.setMatrixAt(vf%Ze,Ln),Ne.instanceMatrix.needsUpdate=!0,vf++,ni.set(1,1,1)}en&&ze&&(n(bt.pos.x,bt.pos.z,Fe),Jo.setFromUnitVectors($o,Fe),en.position.set(bt.pos.x,bt.pos.y+.08,bt.pos.z),en.quaternion.copy(Jo),en.scale.set(.3,.3,.3),en.visible=!0,ze.position.set(bt.pos.x,bt.pos.y+.25,bt.pos.z),ze.scale.setScalar(.5),ze.visible=!0);const be=Cn;for(let At=0;At<be;At++){const Ee=At/be*Math.PI*2+(Math.random()-.5)*.55,ye=At%3===0,Ge=ye?.8+Math.random()*2.4:2.2+Math.random()*4.8,pn=ye?4.5+Math.random()*4.2:2+Math.random()*3.8;kl.push({x:bt.pos.x,y:bt.pos.y+.14,z:bt.pos.z,vx:Math.cos(Ee)*Ge+bt.sleighVx*.18,vy:pn,vz:Math.sin(Ee)*Ge+bt.sleighVz*.18,rx:Math.random()*6,ry:Math.random()*6,scale:1.3+Math.random()*2.1}),tn&&tn.setColorAt(At,At%4===0?new xt(7.2,.45,.06):At%2===0?new xt(5.8,.12,.04):new xt(4.5,.85,.08))}tn&&tn.instanceColor&&(tn.instanceColor.needsUpdate=!0,th=!0);for(let At=0;At<kn;At++){const Ee=At<10,ye=Math.random()*Math.PI*2,Ge=Ee?.15+Math.random()*.45:.75+Math.random()*1.95;Wl.push({x:bt.pos.x+Math.cos(ye)*Ge*.25,y:bt.pos.y+(Ee?.15:.45),z:bt.pos.z+Math.sin(ye)*Ge*.25,vx:Math.cos(ye)*Ge*(Ee?.4:1.05),vy:Ee?1.5+Math.random()*1.9:2.1+Math.random()*1.8,vz:Math.sin(ye)*Ge*(Ee?.4:1.05),baseScale:Ee?1.1+Math.random()*.9:1.7+Math.random()*1.7,seed:Math.random()*6.28,heatBias:Ee?.65:Math.random()*.55})}if(La(bt,.42,De,tt,8.5),a&&bt.pos.distanceToSquared(tt)<22500)for(let At=0;At<20;At++){const Ee=At/20*Math.PI*2+(Math.random()-.5)*.2,ye=1.2+Math.random()*1.8;a.emit(bt.pos.x+Math.cos(Ee)*.25,bt.pos.y+.12,bt.pos.z+Math.sin(Ee)*.25,Math.cos(Ee)*ye,.35+Math.random()*.95,Math.sin(Ee)*ye,.24+Math.random()*.16,1.4+Math.random()*.8,.9,De)}return bt.sleighOnFire=!1,bt.sleighVx=0,bt.sleighVz=0,bt.sleighSpeed=0,bt.state="SLEIGH_ANNIHILATED",qt.setColorAt(bt.slot,bt.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0),!0}const it=bt.sleighVx*Ut+bt.sleighVz*B;return it<0&&(bt.sleighVx-=1.45*it*Ut,bt.sleighVz-=1.45*it*B),bt.sleighVx*=.62,bt.sleighVz*=.62,bt.sleighSpeed=Math.hypot(bt.sleighVx,bt.sleighVz),La(bt,.08,De,tt,Math.max(.8,bt.sleighSpeed*2)),bt.sleighSpeed>=.45&&bt.state!=="SLEIGH_STOP"&&(bt.state="SLEIGH_STOP",bt.sleighFalling=!0,bt.stateTimer=2.15,bt.fallLieAngle=0,bt.roll=0),!0};let jt=0;yf=(bt,De)=>{const tt=Bo.filter(Ut=>Ut.isSummonedExpSleigher);if(tt.length===0)return-1;let l=tt.find(Ut=>Ut.state==="SLEIGH_IDLE")||tt.find(Ut=>Ut.state==="SLEIGH_VANISHED"||Ut.state==="SLEIGH_ANNIHILATED");l||(l=tt[jt%tt.length],jt++);const lt=e(bt,De);n(bt,De,Fe);const j=Math.hypot(Fe.x,Fe.z),h=j>.04?Fe.x/j:.69,ot=j>.04?Fe.z/j:-.73;return l.sleighTopX=bt,l.sleighTopZ=De,l.pos.set(bt,lt,De),l.sleighDirX=h,l.sleighDirZ=ot,l.yaw=Math.atan2(h,ot),l.sleighVx=0,l.sleighVz=0,l.sleighSpeed=0,l.sleighTravelDist=0,l.sleighOnFire=!1,l.sleighFalling=!1,l.roll=0,l.fallLieAngle=0,l.state="SLEIGH_MOUNT",l.stateTimer=.5,qt.setColorAt(l.slot,l.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0),l.id},Sf=bt=>{const De=ft[bt];!De||!De.isTempSleigher||De.state==="SLEIGH_IDLE"||De.state==="SLEIGH_VANISHED"||De.state==="SLEIGH_ANNIHILATED"||(nh.push(De),De.sleighOnFire=!1,De.sleighVx=0,De.sleighVz=0,De.sleighSpeed=0,De.state="SLEIGH_VANISHED",qt.setColorAt(De.slot,De.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0))}}let ml=0;new v(.8,1,.8);const Da=new v,Ua=new Di,Mr=new Xs;function R0(x){ml=ue.clamp(((x||0)-1.25)/1.25,0,1),ts.value=ml;const V=Ia!=="summer"&&ml>.05;Fn.visible=V,wi.visible=V}function L0(x=null,V=-1){if(!Xt)return;let _t=!1;for(let k=0;k<We.length;k++){const at=We[k],Vt=(at.baseU+Xt.phase)%1;Vt<at.prevU&&(at.side=at.side==="up"?"down":"up"),at.prevU=Vt;const pt=at.side==="up"?Xt.upCable:Xt.downCable;if(g(pt,Vt,Ue,_n),at.pos.set(Ue.x,Ue.y-.688,Ue.z),!(at.id===V||!x||x.isInForestView(Ue,2.5))){at.wasVisible&&(En.setMatrixAt(at.slot,Mn),at.wasVisible=!1,_t=!0),x&&x.stats.skiersCulled++;continue}at.wasVisible=!0,x&&x.stats.skiersVisible++,at.yaw=Math.atan2(_n.x,_n.z),Yi.set(0,at.yaw,0,"YXZ"),Rn.setFromEuler(Yi),Ln.compose(at.pos,Rn,ni),En.setMatrixAt(at.slot,Ln),_t=!0}_t&&(En.instanceMatrix.needsUpdate=!0)}function I0(x){Ia=x==="summer"?"summer":"winter";const V=Ia==="summer";if(Ui.visible=!V,ys.visible=!V,zi.visible=!V,R.visible=!V,Z.visible=!V,mt.visible=!V,nt.visible=!V,$.visible=!V,Jt.visible=!V,ve.visible=!V,qt.visible=!V,$e.visible=!V,tn&&(tn.visible=!V),je&&(je.visible=!V),Xe&&(Xe.visible=!V),Fn.visible=!V&&ml>.05,wi.visible=!V&&ml>.05,En.visible=V,V&&Xt)for(let _t=0;_t<We.length;_t++)We[_t].wasVisible=!1,We[_t].prevU=(We[_t].baseU+Xt.phase)%1;else{for(let _t=0;_t<Qn.length;_t++)Qn[_t].wasVisible=!1;for(let _t=0;_t<Bo.length;_t++)Bo[_t].wasVisible=!1}}function D0(x,V=0,_t=null,k=null,at=-1){var bt,De;if(Ia==="summer"){L0(k,at);return}let Vt=!1,pt=!1,rt=!1,gt=!1,yt=!1,Rt=!1,It=!1,he=!1,Yt=!1,te=!1;const Pe=(tt,l)=>{if(tt.isGhost){tt.isSnowboarder?(nt.setMatrixAt(tt.gearSlot,l),It=!0):(mt.setMatrixAt(tt.gearSlot,l),Rt=!0);return}tt.isSnowboarder?(ys.setMatrixAt(tt.gearSlot,l),pt=!0):(Ui.setMatrixAt(tt.gearSlot,l),Vt=!0)},Le=(tt,l,lt,j=0)=>{if(tt.isGhost){tt.role==="snb"?(ve.setMatrixAt(tt.modelSlot,l),te=!0):tt.role==="aero"?(Jt.setMatrixAt(tt.modelSlot,l),Yt=!0):($.setMatrixAt(tt.modelSlot,l),he=!0);return}tt.role==="snb"?(Z.setMatrixAt(tt.modelSlot,l),po[tt.modelSlot]=lt,oo[tt.modelSlot]=j,yt=!0):tt.role==="aero"?(R.setMatrixAt(tt.modelSlot,l),fo[tt.modelSlot]=lt,bo[tt.modelSlot]=j,gt=!0):(zi.setMatrixAt(tt.modelSlot,l),Ri[tt.modelSlot]=lt,Zs[tt.modelSlot]=j,rt=!0)},hn=tt=>{Pe(tt,Mn),Le(tt,Mn,0,0)};for(const tt of d)for(const l of tt.carriers)l.isOccupied=!1,l.isGuiding=!1;function jt(tt,l,{fromStop:lt=!1}={}){tt.carrier=null,tt.state="SKIING",tt.route=Dn(tt.isGhost?4:l.id,tt.isSnowboarder,tt.isGhost),tt.centerDecided=!1,tt.dist=0,tt.segIdx=0,tt.slalomPhase=Math.random()*Math.PI*2,tt.carvePhase=Math.random()*Math.PI*2,tt.carveEffort=0,tt.pauseCooldown=10+Math.random()*20,tt.squatAmt=0,tt.standUpTimer=0,tt.fallLieAngle=0,tt.hasLastTrail=!1,tt.hasLastGrade=!1,Ta(tt),tt.moveYaw=tt.yaw,tt.posInitialized=!0,tt.resumeBlend=.9,lt?(tt.curSpeed=tt.desiredSpeed*.24,tt.accelStart=.18,tt.accelDuration=1.6,tt.accelTimer=1.6):(tt.curSpeed=tt.desiredSpeed*.55,tt.accelStart=.45,tt.accelDuration=1.4,tt.accelTimer=1)}for(const tt of d){if(!tt.active)continue;const l=Wn[tt.id],lt=Ki[tt.id],j=tt.midCableU;if(!(l.length===0&&lt.length===0))for(const h of tt.carriers){if(h.isBroken||h.side!=="up"||h.riders.length>0||h.guideRider)continue;const ot=m(tt,h,Ue,_n),Ut=Math.min(.08,(tt.isChair?.85:tt.isBabyLift?.35:.28)/Math.max(1,tt.upCable.totalLen));if(l.length>0&&(tt.isChair?ot<.045:ot>=tt.boardU&&ot<=tt.boardU+Ut)){if(tt.isChair){const B=l.shift();B.state="RIDING",B.liftId=tt.id,B.carrier=h,B.slotOffset=0,B.posInitialized=!1,B.hasLastTrail=!1,B.queueSnap=!1,h.riders.push(B)}else if(tt.isBabyLift){const B=l[0];$c(tt,X,cn);const Ct=Math.hypot(B.pos.x-cn.x,B.pos.z-cn.z);if(B.queueSnap||Ct<.12){const Gt=l.shift();Gt.state="RIDING",Gt.liftId=tt.id,Gt.carrier=h,Gt.slotOffset=X,Gt.posInitialized=!1,Gt.hasLastTrail=!1,Gt.queueSnap=!1,h.riders.push(Gt)}}else if(ji(tt,l),tt.tbarBatch.riders.length>0){const B=tt.tbarBatch.riders[0];$c(tt,tt.tbarBatch.slots[0],cn);const Ct=Math.hypot(B.pos.x-cn.x,B.pos.z-cn.z);if(B.queueSnap||Ct<.12){let it=1;if(tt.tbarBatch.riders.length===2&&l.length>=2){const Ht=tt.tbarBatch.riders[1];$c(tt,tt.tbarBatch.slots[1],cn);const ee=Math.hypot(Ht.pos.x-cn.x,Ht.pos.z-cn.z),ge=Ht.queueSnap||ee<.16;if(!ge&&ot<tt.boardU+Ut*.78)continue;ge&&(it=2)}for(let Ht=0;Ht<it&&l.length>0;Ht++){const ee=l.shift();ee.state="RIDING",ee.liftId=tt.id,ee.carrier=h,ee.slotOffset=tt.tbarBatch.slots[Ht],ee.posInitialized=!1,ee.hasLastTrail=!1,ee.queueSnap=!1,h.riders.push(ee)}h.curLagU=0,h.anim=null,tt.tbarBatch.riders.length=0,tt.tbarBatch.slots.length=0,tt.tbarBatch.soloLocked=!1,ji(tt,l)}}}else if(lt.length>0&&j>0&&ot>=j-6e-4&&ot<=j+.0011){const B=lt[0];mf(tt,0,cn);const Ct=Math.hypot(B.pos.x-cn.x,B.pos.z-cn.z);if(B.queueSnap||Ct<.25){const Gt=lt.shift();Gt.state="RIDING",Gt.liftId=tt.id,Gt.carrier=h,Gt.slotOffset=0,Gt.posInitialized=!1,Gt.hasLastTrail=!1,Gt.queueSnap=!1,h.riders.push(Gt)}}if(l.length===0&&lt.length===0)break}}for(const tt of d){if(!tt.active||tt.isChair||!tt.isClosedLoop)continue;const l=tt.upCable.totalLen,lt=l-tt.disembarkOffsetU;for(const j of tt.carriers){if(j.riders.length===0)continue;if(m(tt,j,Ue,_n),tt.isBabyLift){if(j.riderS=j.loopS,j.side!=="up"||j.loopS>=lt){const Ct=Math.hypot(_n.x,_n.z)||1,Gt=_n.x/Ct,it=_n.z/Ct,Ht=-it,ee=Gt,ge=Math.atan2(Gt,it);for(let be=0;be<j.riders.length;be++){const At=j.riders[be];if(!At.wasVisible||!At.posInitialized){const Ee=Ue.x+Ht*X+Gt*.035,ye=Ue.z+ee*X+it*.035;At.pos.set(Ee,e(Ee,ye)+.01,ye),At.yaw=ge,At.bodyYaw=ge}jt(At,tt),At.curSpeed=At.desiredSpeed*.65}j.riders.length=0}continue}const h=j.side==="up"||j.side==="top_turn"?j.loopS:l+tt.topArcLen,ot=Zi(tt.boardU,tt.boardU+.032,h/Math.max(1e-4,l));let Ut=W;for(let Ct=0;Ct<2;Ct++){M(tt.upCable,Math.max(0,h-Ut),$n,yi);const Gt=Math.hypot(yi.x,yi.z)||1,it=$n.x-yi.x/Gt*.055,Ht=$n.z-yi.z/Gt*.055,ee=e(it,Ht)+.19,ge=Ue.y-ee,be=Math.hypot(Ue.x-it,Ue.z-Ht);if(ge>be*K){const At=Math.max(.25,Gt-Math.max(0,yi.y)/K);Ut=Math.min(G,Ut+(ge/K-be)/At)}}Ut*=ot,j.curLagU+=(Ut-j.curLagU)*Math.min(1,x*5);const B=Math.max(0,Math.min(l,h-j.curLagU));if(j.riderS=B,B>=lt||j.side==="down"||j.side==="bot_turn"){M(tt.upCable,Math.min(B,lt),$n,yi);const Ct=Math.hypot(yi.x,yi.z)||1,Gt=yi.x/Ct,it=yi.z/Ct,Ht=-it,ee=Gt,ge=Math.atan2(Gt,it);for(let ye=0;ye<j.riders.length;ye++){const Ge=j.riders[ye];if(!Ge.wasVisible||!Ge.posInitialized){const pn=$n.x+Ht*Ge.slotOffset,mn=$n.z+ee*Ge.slotOffset;Ge.pos.set(pn,e(pn,mn)+.016,mn),Ge.yaw=ge,Ge.bodyYaw=ge}}const be=$n.x-Gt*.055,At=$n.z-it*.055,Ee=e(be,At);if(cn.set(be,Ee+.19,At),tt.rampStartOffsetU>0){for(let ye=0;ye<j.riders.length;ye++)jt(j.riders[ye],tt);j.riders.length=0,S(tt,j,cn,ge)}else{let ye=j.riders[0];if(j.riders.length>1){const oi=j.riders[0],ai=j.riders[1];ye=tt.isReversed?ai.slotOffset>oi.slotOffset?ai:oi:ai.slotOffset<oi.slotOffset?ai:oi}for(let oi=0;oi<j.riders.length;oi++){const ai=j.riders[oi];ai!==ye&&jt(ai,tt)}ye.state="EXIT_GUIDE",ye.carrier=j,ye.exitTimer=0,ye.exitSeenReturn=j.side==="down",ye.hasLastTrail=!1;const pn=-(tt.isReversed?-1:1)*(tt.crossHalf+.04),mn=$n.x+Ht*pn,ci=$n.z+ee*pn;ye.exitHoldPos.set(mn,e(mn,ci)+.016,ci),j.guideRider=ye,j.riders.length=0}}}}Pn.update(x);for(let tt=0;tt<Qn.length;tt++){const l=Qn[tt];if(l.state==="ANNIHILATED"){l.wasVisible&&(hn(l),l.wasVisible=!1);continue}const lt=l.id===at;let j=!0,h=0,ot=l.yaw,Ut=0;if(l.state==="QUEUE"){const B=d[l.liftId],Ct=Wn[l.liftId];B.isBabyLift||ji(B,Ct);const Gt=Math.max(0,Ct.indexOf(l)),it=B.upCable.samples[0];Tn.subVectors(B.upCable.samples[1],it).normalize(),yn.set(-Tn.z,0,Tn.x).normalize();let Ht=Math.atan2(Tn.x,Tn.z);const ee=B.isChair||B.isBabyLift?-1:B.tbarBatch.riders.indexOf(l);if(B.isChair)cn.copy(it).addScaledVector(Tn,-.35-Gt*.22).addScaledVector(yn,Gt%2===0?-.07:.07);else if(B.isBabyLift)if(Gt===0)cn.copy(it).addScaledVector(Tn,B.boardOffsetU).addScaledVector(yn,X);else{const Ee=B.boardOffsetU-.08-(Gt-1)*.16,ye=.38+(Gt-1)*.22;cn.copy(it).addScaledVector(Tn,Ee).addScaledVector(yn,ye),Ht=Math.atan2(Tn.x*.75-yn.x*.66,Tn.z*.75-yn.z*.66)}else if(ee>=0)cn.copy(it).addScaledVector(Tn,B.boardOffsetU).addScaledVector(yn,B.tbarBatch.slots[ee]);else{const Ee=Math.max(0,Gt-B.tbarBatch.riders.length);if(B.id===3){const ye=Math.floor(Ee/2),Ge=Ee%2,pn=B.boardOffsetU+.33+ye*.3,mn=.44+ye*.055+(Ge===0?-.1:.1);cn.copy(it).addScaledVector(Tn,pn).addScaledVector(yn,mn),Ht=ye===0?Math.atan2(-Tn.x*.62-yn.x*.78,-Tn.z*.62-yn.z*.78):Math.atan2(-Tn.x*.96-yn.x*.28,-Tn.z*.96-yn.z*.28)}else if(B.id===2){const ye=Math.floor(Ee/2),Ge=Ee%2,pn=-(.78+ye*.34),mn=B.boardOffsetU+.08+ye*.09+(Ge===0?.13:-.13);cn.copy(it).addScaledVector(Tn,mn).addScaledVector(yn,pn),Ht=ye===0?Math.atan2(Tn.x*.55+yn.x*.84,Tn.z*.55+yn.z*.84):Math.atan2(Tn.x*.22+yn.x*.97,Tn.z*.22+yn.z*.97)}else if(B.id===8){const ye=Math.floor(Ee/2),Ge=Ee%2,pn=-(.52+ye*.22),mn=B.boardOffsetU+(Ge===0?.09:-.09)-ye*.18;cn.copy(it).addScaledVector(Tn,mn).addScaledVector(yn,pn),Ht=Math.atan2(Tn.x*.84+yn.x*.54,Tn.z*.84+yn.z*.54)}else{const ye=B.id===5,Ge=ye?-1:1,pn=ye?.68:.52,mn=Math.floor(Ee/2),ci=Ee%2,oi=Ge*(pn+mn*.24),ai=B.boardOffsetU+(ci===0?.09:-.09)-mn*.025;cn.copy(it).addScaledVector(Tn,ai).addScaledVector(yn,oi),Ht=Math.atan2(Tn.x*.88-Ge*yn.x*.48,Tn.z*.88-Ge*yn.z*.48)}}const ge=cn.x-l.pos.x,be=cn.z-l.pos.z,At=Math.hypot(ge,be);if(l.queueSnap)l.pos.copy(cn),l.yaw=Ht,l.queueSnap=!1;else if(B.isChair)if(At<.012)l.pos.copy(cn),l.yaw=Ht;else{const Ee=Math.min(1,x*6);l.pos.lerp(cn,Ee),l.yaw=cs(l.yaw,Ht,Ee)}else if(At>.035){const ye=B.isBabyLift?.65:ee>=0?1.45:1.15,Ge=Math.min(At,x*ye);l.pos.x+=ge/At*Ge,l.pos.z+=be/At*Ge,ps(l.pos);const pn=Math.atan2(ge,be);l.yaw=cs(l.yaw,pn,Math.min(1,x*14))}else l.pos.x=cn.x,l.pos.z=cn.z,l.yaw=cs(l.yaw,Ht,Math.min(1,x*16));if(l.bodyYaw=l.yaw,l.roll=0,l.hasLastTrail=!1,j=lt||!k||k.isInVisualView(l.pos,1.2),j){Ra(l.pos.x,l.pos.z,l.yaw),l.pos.y=Fi.y-(1-l.scale)*.01,l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll;const Ee=B.midStation;if(Ee!=null&&Ee.platform_pos){const[ye,,Ge]=Ee.platform_pos,pn=Ee.platform_width_u||1,mn=Ee.platform_depth_u||.72,ci=Ee.platform_yaw??.29,oi=l.pos.x-ye,ai=l.pos.z-Ge,Ii=Math.cos(ci),Ji=Math.sin(ci),_o=oi*Ii-ai*Ji,Qs=oi*Ji+ai*Ii;if(Math.abs(_o)<=pn*.5+.04&&Math.abs(Qs)<=mn*.5+.04){const Qo=e(ye,Ge)+.14;Qo+.012>l.pos.y&&(l.pos.y=Qo+.012,l.skiPitch=0,l.terrainRoll=0)}}}}else if(l.state==="QUEUE_MID"){const B=d[l.liftId],Ct=Math.max(0,Ki[l.liftId].indexOf(l)),Gt=mf(B,Ct,cn);if(l.queueSnap||l.pos.distanceToSquared(cn)<1e-4)l.pos.copy(cn),l.yaw=Gt,l.queueSnap=!1;else{const it=Math.min(1,x*4.5);l.pos.lerp(cn,it),l.yaw=cs(l.yaw,Gt,it)}if(l.bodyYaw=l.yaw,l.roll=0,l.hasLastTrail=!1,j=lt||!k||k.isInVisualView(l.pos,1.2),j){Ra(l.pos.x,l.pos.z,l.yaw),l.pos.y=Fi.y,l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll;const it=B.midStation;if(it!=null&&it.platform_pos){const[Ht,,ee]=it.platform_pos,ge=it.platform_width_u||1,be=it.platform_depth_u||.72,At=it.platform_yaw??.29,Ee=l.pos.x-Ht,ye=l.pos.z-ee,Ge=Math.cos(At),pn=Math.sin(At),mn=Ee*Ge-ye*pn,ci=Ee*pn+ye*Ge;if(Math.abs(mn)<=ge*.5+.04&&Math.abs(ci)<=be*.5+.04){const oi=e(Ht,ee)+.14;oi+.012>l.pos.y&&(l.pos.y=oi+.012,l.skiPitch=0,l.terrainRoll=0)}}}}else if(l.state==="RIDING"){const B=d[l.liftId],Ct=l.carrier;if(!Ct){jt(l,B);continue}if(B.isChair)if(m(B,Ct,Ue,_n)>B.disembarkU)Ct.riders=Ct.riders.filter(it=>it!==l),l.carrier=null,l.state="SKIING",l.route=Dn(l.isGhost?4:B.id,l.isSnowboarder,l.isGhost),l.centerDecided=!1,l.dist=0,l.segIdx=0,l.slalomPhase=Math.random()*Math.PI*2,l.carvePhase=Math.random()*Math.PI*2,l.carveEffort=0,l.curSpeed=l.desiredSpeed*.25,l.pauseCooldown=10+Math.random()*20,l.squatAmt=0,l.standUpTimer=0,l.fallLieAngle=0,l.hasLastTrail=!1,l.hasLastGrade=!1,Ta(l),l.pos.set(Ue.x,e(Ue.x,Ue.z),Ue.z),l.moveYaw=Math.atan2(_n.x,_n.z),l.yaw=l.moveYaw,l.bodyYaw=l.moveYaw,l.posInitialized=!0,l.accelStart=.25,l.accelDuration=1.8,l.accelTimer=1.8,l.resumeBlend=.85,j=lt||!k||k.isInVisualView(l.pos,1.2);else if(j=lt||!k||k.isInForestView(Ue,2.5),!j)l.pos.copy(Ue),l.hasLastTrail=!1;else{Ut=1;const it=Math.atan2(_n.x,_n.z),Ht=Math.sin(it),ee=Math.cos(it);l.yaw=it,l.bodyYaw=it,ot=l.isSnowboarder?it+Math.PI*.47:it,l.skiPitch=l.isSnowboarder?.05:.18,l.terrainRoll=l.isSnowboarder?.22:0,l.roll=0,l.pos.set(Ue.x+Ht*.072,Ue.y-.635,Ue.z+ee*.072),la.set(Ue.x,Ue.y-.688,Ue.z),l.hasLastTrail=!1}else if(B.isBabyLift)if(m(B,Ct,Ue,_n),j=lt||!k||k.isInVisualView(Ue,1.8),!j)l.pos.copy(Ue),l.hasLastTrail=!1;else{const Gt=Math.hypot(_n.x,_n.z)||1,it=_n.x/Gt,Ht=_n.z/Gt,ee=-Ht,ge=it,be=Ue.x+ee*X+it*.035,At=Ue.z+ge*X+Ht*.035;l.yaw=Math.atan2(it,Ht),l.bodyYaw=l.yaw,Ra(be,At,l.yaw),l.pos.set(be,Fi.y-(1-l.scale)*.01,At),l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll,l.roll=0,Ct.isOccupied||(Ct.barPos.set(be-it*.035,l.pos.y+.16*l.scale,At-Ht*.035),Ct.barYaw=l.yaw,Ct.isOccupied=!0)}else if(M(B.upCable,Ct.riderS,$n,yi),j=lt||!k||k.isInVisualView($n,1.8),!j)l.pos.copy($n),l.hasLastTrail=!1;else{const Gt=Math.hypot(yi.x,yi.z)||1,it=yi.x/Gt,Ht=yi.z/Gt,ee=-Ht,ge=it,be=$n.x+ee*l.slotOffset,At=$n.z+ge*l.slotOffset;if(l.yaw=Math.atan2(it,Ht),l.bodyYaw=l.yaw,Ra(be,At,l.yaw),l.pos.set(be,Fi.y,At),l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll,l.roll=0,!Ct.isOccupied){const Ee=$n.x-it*.055,ye=$n.z-Ht*.055,Ge=e(Ee,ye);Ct.barPos.set(Ee,Ge+.19,ye),Ct.barYaw=l.yaw,Ct.isOccupied=!0}}}else if(l.state==="EXIT_GUIDE"){const B=d[l.liftId],Ct=l.carrier;if(!B||!B.active||!Ct||Ct.guideRider!==l){jt(l,B||d[1],{fromStop:!0});continue}l.exitTimer+=x,m(B,Ct,Ue,_n);const Gt=Math.min(1,x*3.8);l.pos.x+=(l.exitHoldPos.x-l.pos.x)*Gt,l.pos.z+=(l.exitHoldPos.z-l.pos.z)*Gt,Ct.side==="down"&&(l.exitSeenReturn=!0);const it=Ct.side==="down"?Ct.segU*B.downCable.totalLen:0,Ht=Math.atan2(Ue.x-l.pos.x,Ue.z-l.pos.z);l.yaw=cs(l.yaw,Ht,Math.min(1,x*4.5)),l.bodyYaw=cs(l.bodyYaw,Ht,Math.min(1,x*7)),l.hasLastTrail=!1,j=lt||!k||k.isInVisualView(Ue,2.2),j?(Ra(l.pos.x,l.pos.z,l.yaw),l.pos.y=Fi.y,l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll,l.roll=0):l.pos.y=e(l.pos.x,l.pos.z)+.016;const ee=Ct.side==="down"?Math.min(1,it/Math.max(.2,B.disembarkOffsetU)):0,ge=l.pos.x+Math.sin(l.bodyYaw)*.085,be=l.pos.z+Math.cos(l.bodyYaw)*.085,At=l.pos.y+.23+ee*.06,Ee=Ue.x-ge,ye=Ue.y-At,Ge=Ue.z-be,pn=Math.max(.15,Math.hypot(Ee,ye,Ge)),mn=Ee/pn,ci=ye/pn,oi=Ge/pn,ai=ge-mn*.14,Ii=be-oi*.14,Ji=Math.max(At-ci*.14,e(ai,Ii)+.05);if(Ct.barPos.set(ai,Ji,Ii),Ct.barYaw=Math.atan2(Ee,Ge),Ct.isOccupied=!0,Ct.isGuiding=!0,Ct.side==="down"&&it>=B.disembarkOffsetU-.18||l.exitSeenReturn&&Ct.side!=="down"||Ct.side==="bot_turn"||l.exitTimer>6){_(Ct,Ct.barPos,Ct.barYaw),Ct.guideRider=null,Ct.isOccupied=!1,Ct.isGuiding=!1,jt(l,B,{fromStop:!0});continue}}else if(l.state==="BRAKING"){const B=l.route,Ct=.7;l.stateTimer-=x;const Gt=Math.max(0,Math.min(1,1-l.stateTimer/Ct)),it=Zi(0,1,Gt),Ht=Math.max(.55,l.curSpeed)*.48*(1-it);l.pos.x+=Math.sin(l.moveYaw)*Ht*x,l.pos.z+=Math.cos(l.moveYaw)*Ht*x,Xi(B,l.pos.x,l.pos.z,l.segIdx,pi),l.segIdx=pi.segIdx,l.dist=Math.min(B.totalLen-.5,Math.max(l.dist,pi.dist));const ee=l.pos.x,ge=l.pos.z;j=lt||!k||k.isInVisualView(l.pos,1.2);const be=j||!k||k.isInTrailView(l.pos,1.5);if(j||be){l.yaw=cs(l.brakeStartYaw,l.brakeTargetYaw,it),l.bodyYaw=l.yaw;const At=Math.sign(Es(l.brakeTargetYaw-l.brakeStartYaw))||1;if(l.roll=-At*.34*Math.sin(Gt*Math.PI),j){Ra(ee,ge,l.yaw),l.pos.y=Fi.y,l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll,dl(l,l.isSnowboarder?.18:.14,.78,V,l.moveYaw),n(ee,ge,Fe);const Ee=Math.hypot(Fe.x,Fe.z);let ye=.85;if(Ee>.04){const Ge=Fe.x/Ee,pn=Fe.z/Ee;ye=Math.abs(Math.sin(l.yaw)*pn-Math.cos(l.yaw)*Ge)}xf(l,x,V,_t,Math.max(.55,l.curSpeed)*Math.max(.25,1-it),ye,.55)}else l.pos.y=e(ee,ge)+.016,dl(l,l.isSnowboarder?.18:.14,.78,V,l.moveYaw),k&&k.stats.skiersTrailOnly++}else l.hasLastTrail=!1;l.stateTimer<=0&&(l.state="RESTING",l.stateTimer=3+Math.random()*2.5,l.yaw=l.brakeTargetYaw,l.bodyYaw=l.yaw,l.roll=0)}else if(l.state==="RESTING")l.stateTimer-=x,j=lt||!k||k.isInVisualView(l.pos,1.2),j&&(Ra(l.pos.x,l.pos.z,l.yaw),l.pos.y=Fi.y,l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll,l.roll=0,l.bodyYaw=l.yaw+Math.sin(V*1.15+l.slalomPhase)*.18,l.isSnowboarder&&(h=-.045)),l.stateTimer<=0&&(l.state="SKIING",l.posInitialized=!0,l.moveYaw=l.preBrakeMoveYaw,l.resumeBlend=.9,l.accelStart=.12,l.accelDuration=2.6,l.accelTimer=2.6,l.pauseCooldown=28+Math.random()*26,l.hasLastTrail=!1,l.hasLastGrade=!1,l.curSpeed=l.desiredSpeed*.22,l.carveEffort=0);else if(l.state==="FALLING"){const B=l.route;if(!B){l.state="SKIING",l.fallPhase="",l.fallLieAngle=0,l.squatAmt=0;continue}if(l.fallPhaseT+=x,n(l.pos.x,l.pos.z,Fe),l.fallPhase==="SLIDING"){const Ct=Zi(0,.28,l.fallPhaseT);l.fallLieAngle=ue.lerp(l.fallStartAngle,l.fallSide*1.48,Ct);const Gt=2.55;l.fallVx+=Fe.x*Gt*x,l.fallVz+=Fe.z*Gt*x;const it=Math.hypot(l.fallVx,l.fallVz),Ht=l.fallPhaseT>4.2?(l.fallPhaseT-4.2)*1.4:0,ee=(1.38+.34*it+Ht)*x;if(it<=ee||it<.04)l.fallVx=0,l.fallVz=0;else{const Qs=(it-ee)/it;l.fallVx*=Qs,l.fallVz*=Qs}l.pos.x+=l.fallVx*x,l.pos.z+=l.fallVz*x,Xi(B,l.pos.x,l.pos.z,l.segIdx,pi),l.segIdx=pi.segIdx,l.dist=Math.min(B.totalLen-1,Math.max(0,Math.max(l.dist,pi.dist)));const ge=l.segIdx,be=pi.t,At=B.pts[ge].x+(B.pts[ge+1].x-B.pts[ge].x)*be,Ee=B.pts[ge].z+(B.pts[ge+1].z-B.pts[ge].z)*be,ye=B.rightX[ge]+(B.rightX[ge+1]-B.rightX[ge])*be,Ge=B.rightZ[ge]+(B.rightZ[ge+1]-B.rightZ[ge])*be,pn=B.leftWidths[ge]+(B.leftWidths[ge+1]-B.leftWidths[ge])*be,mn=B.rightWidths[ge]+(B.rightWidths[ge+1]-B.rightWidths[ge])*be,ci=(l.pos.x-At)*ye+(l.pos.z-Ee)*Ge,oi=-(pn+.35),ai=mn+.35;if(ci<oi||ci>ai){const Qo=ue.clamp(ci,oi,ai)-ci;l.pos.x+=ye*Qo,l.pos.z+=Ge*Qo}ps(l.pos);const Ii=Math.hypot(l.fallVx,l.fallVz),Ji=Zi(.08,.75,Ii);l.yaw=Es(l.yaw+l.fallSpinDir*Ji*x),l.bodyYaw=l.yaw,l.pos.y=e(l.pos.x,l.pos.z)+.016-(1-l.scale)*.01,j=lt||!k||k.isInVisualView(l.pos,1.4);const _o=j||!k||k.isInTrailView(l.pos,1.5);if(j||_o){const Qs=Ii>.08?Math.atan2(l.fallVx,l.fallVz):l.yaw;dl(l,.34*l.scale,.85,V,Qs),j&&Ii>.08&&La(l,x,V,_t,Ii)}else l.hasLastTrail=!1;(Ii<=.05&&l.fallPhaseT>=.4||l.fallPhaseT>=6.5)&&(l.fallVx=0,l.fallVz=0,l.fallLieAngle=l.fallSide*1.48,l.fallPhase="SQUAT_LYING",l.fallPhaseT=0,l.hasLastTrail=!1)}else if(l.fallPhase==="SQUAT_LYING")l.fallVx=0,l.fallVz=0,l.fallLieAngle=l.fallSide*1.48,l.squatAmt=Zi(1.65,2.2,l.fallPhaseT),l.pos.y=e(l.pos.x,l.pos.z)+.016-(1-l.scale)*.01,j=lt||!k||k.isInVisualView(l.pos,1.4),l.fallPhaseT>=2.2&&(l.squatAmt=1,l.fallPhase="RIGHTING",l.fallPhaseT=0);else{l.fallVx=0,l.fallVz=0,l.squatAmt=1;const Ct=Zi(0,.65,l.fallPhaseT);l.fallLieAngle=l.fallSide*1.48*(1-Ct),l.pos.y=e(l.pos.x,l.pos.z)+.016-(1-l.scale)*.01,j=lt||!k||k.isInVisualView(l.pos,1.4),l.fallPhaseT>=.65&&(l.state="SKIING",l.fallPhase="",l.fallLieAngle=0,l.squatAmt=1,l.standUpDur=1.15,l.standUpTimer=1.15,l.posInitialized=!0,l.moveYaw=l.yaw,l.curSpeed=l.desiredSpeed*.18,l.accelStart=.2,l.accelDuration=1.6,l.accelTimer=1.6,l.resumeBlend=1.2,l.pauseCooldown=14+Math.random()*18,l.hasLastTrail=!1,l.hasLastGrade=!1)}}else{if(l.standUpTimer>0?(l.standUpTimer=Math.max(0,l.standUpTimer-x),l.squatAmt=Zi(0,1,l.standUpTimer/Math.max(.01,l.standUpDur))):l.squatAmt=0,_e&&Mt&&((bt=l.route)!=null&&bt.isCenterBound)&&!l.centerDecided&&l.dist>=l.route.centerDecisionDist){l.centerDecided=!0;const qn=Wn[1].length,rs=Wn[8].length,ho=rs<qn?l.route.centerRoute2:qn<rs||Math.random()<.5?l.route.centerRoute1:l.route.centerRoute2;ho&&ho!==l.route&&(l.route=ho)}const B=l.route;if(!l.posInitialized){const qn=Ps(B,l.dist,ln,Vn,Wi,ki),rs=is(l,B,l.dist,qn,Wi,as).lat;l.curLat=rs,l.pos.set(ln.x+ki.x*rs,ln.y,ln.z+ki.z*rs),l.moveYaw=Math.atan2(Vn.x,Vn.z),l.yaw=l.moveYaw,l.bodyYaw=l.moveYaw,l.segIdx=Wi.segIdx,l.curSpeed=l.desiredSpeed*.85,l.carveEffort=0,l.hasLastGrade=!1,l.posInitialized=!0}const Ct=B.pts.length-2;for(;l.segIdx<Ct&&l.dist>=B.cumLens[l.segIdx+1];)l.segIdx++;const Gt=Math.max(0,Math.min(Ct,l.segIdx)),it=Math.max(B.cumLens[Gt+1]-B.cumLens[Gt],1e-5),Ht=Math.max(0,Math.min(1,(l.dist-B.cumLens[Gt])/it)),ee=B.leftWidths[Gt]+(B.leftWidths[Gt+1]-B.leftWidths[Gt])*Ht,ge=B.rightWidths[Gt]+(B.rightWidths[Gt+1]-B.rightWidths[Gt])*Ht,be=.5*(ee+ge),At=B.pts[Gt].x+(B.pts[Gt+1].x-B.pts[Gt].x)*Ht,Ee=B.pts[Gt].y+(B.pts[Gt+1].y-B.pts[Gt].y)*Ht,ye=B.pts[Gt].z+(B.pts[Gt+1].z-B.pts[Gt].z)*Ht,Ge=B.rightX[Gt]+(B.rightX[Gt+1]-B.rightX[Gt])*Ht,pn=B.rightZ[Gt]+(B.rightZ[Gt+1]-B.rightZ[Gt])*Ht,mn=(l.pos.x-At)*Ge+(l.pos.z-ye)*pn,ci=Math.min(1,l.dist/3.2),oi=Math.min(1,(B.totalLen-l.dist)/5.5),ai=Zi(.26,.72,be)*ci*oi,Ii=be<.28||B.totalLen-l.dist<4.5?.85:Math.min(3.1,1.45+be*.38+l.turnHold*.18),Ji=Math.min(B.totalLen,l.dist+Ii),_o=Ps(B,Ji,di,fn,ns,jn,l.segIdx),Qs=Math.min(ee,ns.leftW),Qo=Math.min(ge,ns.rightW),sh=is(l,B,Ji,_o,ns,as);let gl=sh.lat;l.avoidLiftTrack&&Ji>2.8&&B.totalLen-Ji>2.8&&be>.35&&(gl=jo(di.x,di.z,jn.x,jn.z,gl,sh.maxLeft,sh.maxRight)),l.curLat=gl;const O0=di.x+jn.x*gl,V0=di.z+jn.z*gl,G0=Math.atan2(O0-l.pos.x,V0-l.pos.z),Pf=Math.max(0,-fn.y),H0=.45+Pf*4.8,k0=Math.max(0,(H0-l.desiredSpeed)/Math.max(.45,l.desiredSpeed)),W0=Math.max(0,(l.curSpeed-l.desiredSpeed*.88)/Math.max(.4,l.desiredSpeed)),X0=l.isAero?.55:1,q0=ue.clamp((.12*l.swivelTrait+k0*.78+W0*1.15)*X0,0,1)*ai;l.carveEffort+=(q0-l.carveEffort)*Math.min(1,x*3.2);const Y0=be<.8?1.35:1,Z0=l.turnHold>1.5&&l.curSpeed<l.desiredSpeed*.56?1.65:1,K0=(.7+l.traverseFreq*1.15)*(.72+.55*l.carveEffort)*Y0*Z0;l.carvePhase+=x*K0;let yr=Math.sin(l.carvePhase);const j0=-Math.max(0,Qs-.24),$0=Math.max(0,Qo-.24),Rf=.58+Math.max(0,1.2-l.turnAgility)*.45,Xl=ue.clamp(($0-mn)/Rf,0,1),ql=ue.clamp((mn-j0)/Rf,0,1);yr>.08&&Xl<.35?(l.carvePhase+=x*(4.6+3.2*(1-Xl)),yr=Math.sin(l.carvePhase)):yr<-.08&&ql<.35&&(l.carvePhase+=x*(4.6+3.2*(1-ql)),yr=Math.sin(l.carvePhase));const Lf=yr*(1+l.turnHold)/(1+l.turnHold*Math.abs(yr)),J0=Lf>=0?Xl:ql,oh=-Lf*(l.maxTraverseRad*l.carveEffort)*J0,If=Math.atan2(fn.x,fn.z),ah=Es(G0-If),Df=Math.min(1.36,l.maxTraverseRad+.04),Q0=ue.clamp(ah+oh,Math.min(-Df,ah),Math.max(Df,ah)),tm=Es(If+Q0),rh=Es(tm-l.moveYaw),Uf=Math.abs(rh),zf=be<.3||l.dist<2.2||B.totalLen-l.dist<4.5||Xl<.15||ql<.15,Nf=2.9*l.turnAgility,Ff=zf?Math.max(Nf,4.2):Nf,Bf=Uf>.8?Math.max(Ff,5.6):Ff,em=zf?7.5:2.2+4.8*l.turnAgility,lh=ue.clamp(rh*Math.min(1,x*em),-Bf*x,Bf*x);l.moveYaw=Es(l.moveYaw+lh);const Of=Math.abs(lh)/Math.max(x,1e-4),ch=Math.sin(l.moveYaw),hh=Math.cos(l.moveYaw);l.pos.y=Ee,j=lt||!k||k.isInVisualView(l.pos,1.2);const nm=j||!k||k.isInTrailView(l.pos,1.5),im=Math.hypot(fn.x,fn.z)||1,Vf=ue.clamp((ch*fn.x+hh*fn.z)/im,-1,1),Yl=l.hasLastGrade?l.lastGrade:fn.y,sm=l.hasLastGrade?Yl<0?-Yl:0:fn.y<0?-fn.y*Math.max(0,Vf):0,uh=Yl>0?Yl:0,om=4.4*sm,am=6.5*uh,Gf=1-Math.max(0,Vf),rm=((.72+l.skidFactor*1.05)*Gf+(.14+l.skidFactor*.95)*Math.min(2.6,Of))*l.curSpeed,lm=(.34+.17*l.curSpeed)*l.curSpeed,Hf=uh>.01?l.desiredSpeed*Math.max(.24,1-Zi(.01,.2,uh)*.76):l.desiredSpeed*.62*(1-Gf*.45),cm=l.curSpeed<Hf?(Hf-l.curSpeed)*1.4:0;l.curSpeed=ue.clamp(l.curSpeed+(om+cm-am-lm-rm)*x,.2,2.4);const hm=Math.max(.25,1-Zi(.58,1.48,Uf)*.75),um=B.to_lift===3?Math.floor(Math.max(0,Wn[3].length-2)/2):0,Zl=B.to_mid_station?Math.max(B.totalLen-4.2,B.totalLen-(Ki[B.to_lift].length>0?.35+(Ki[B.to_lift].length-1)*.32:0)):B.to_lift===3?Math.max(B.totalLen-4,B.totalLen-um*.3):B.totalLen,fm=.5+.5*Zi(0,2.4,Zl-l.dist);let kf=1;if(l.accelTimer>0){l.accelTimer=Math.max(0,l.accelTimer-x);const qn=1-l.accelTimer/Math.max(.01,l.accelDuration);kf=l.accelStart+(1-l.accelStart)*Zi(0,1,qn)}const _l=l.curSpeed*hm*fm*kf;if(l.lastHalfW=be,l.lastMoveSpd=_l,l.pos.x+=ch*_l*x,l.pos.z+=hh*_l*x,Xi(B,l.pos.x,l.pos.z,l.segIdx,pi),l.segIdx=pi.segIdx,l.dist=Math.max(l.dist+_l*x*.1,Math.min(B.totalLen,pi.dist)),be<.28||mn<-ee||mn>ge){const qn=l.segIdx,rs=pi.t,ho=B.pts[qn].x+(B.pts[qn+1].x-B.pts[qn].x)*rs,fa=B.pts[qn].z+(B.pts[qn+1].z-B.pts[qn].z)*rs,tr=B.rightX[qn]+(B.rightX[qn+1]-B.rightX[qn])*rs,br=B.rightZ[qn]+(B.rightZ[qn+1]-B.rightZ[qn])*rs,dh=B.leftWidths[qn]+(B.leftWidths[qn+1]-B.leftWidths[qn])*rs,jl=B.rightWidths[qn]+(B.rightWidths[qn+1]-B.rightWidths[qn])*rs,xl=l.pos.x-ho,$l=l.pos.z-fa,za=xl*tr+$l*br,Er=-(dh+.02),jf=jl+.02;if(za<Er||za>jf){const $f=(ue.clamp(za,Er,jf)-za)*Math.min(1,x*10);l.pos.x+=tr*$f,l.pos.z+=br*$f}}ps(l.pos);const Wf=B.pts.length-1,Kl=B.pts[Wf],Xf=B.pts[Wf-1],qf=Kl.x-Xf.x,Yf=Kl.z-Xf.z,dm=Math.hypot(qf,Yf)||1,Zf=l.pos.x-Kl.x,Kf=l.pos.z-Kl.z,fh=Math.hypot(Zf,Kf),pm=(Zf*qf+Kf*Yf)/dm>-.15,mm=B.to_lift===7?l.dist>Zl-.9&&fh<.45:!B.to_mid_station&&B.to_lift!==3&&l.dist>Zl-1.6&&(fh<.95||fh<1.8&&pm);if(l.dist>=Zl||mm){if(l.hasLastTrail=!1,l.hasLastGrade=!1,l.posInitialized=!1,l.squatAmt=0,l.standUpTimer=0,l.fallLieAngle=0,B.continue_from_lift!=null&&!l.isBaby&&!l.isGhost){const rs=Dn(B.continue_from_lift,l.isSnowboarder,!1);if(rs){l.state="SKIING",l.route=rs,l.centerDecided=!1,l.dist=0,l.segIdx=0,l.posInitialized=!0,l.resumeBlend=.7,Ta(l),l.curSpeed=Math.max(l.curSpeed,l.desiredSpeed*.45);continue}}if(l.isBaby){l.state="QUEUE",l.liftId=7,l.queueSnap=!1,Wn[7].push(l);continue}if(l.isGhost){l.state="QUEUE",l.liftId=4,l.queueSnap=!1,Wn[4].push(l),ji(d[4],Wn[4]);continue}if(!l.isSnowboarder&&B.to_mid_station&&((De=d[B.to_lift])!=null&&De.midStation)){l.state="QUEUE_MID",l.liftId=B.to_lift,l.queueSnap=!1,Ki[B.to_lift].push(l);continue}let qn=B.to_lift;if(qn===4)qn=de[tt%de.length];else if(l.isSnowboarder&&qn===7)qn=me[tt%me.length];else if(l.id<sn&&!l.isSnowboarder){const ho=d[0].carriers.find(fa=>fa.side==="up"&&fa.riders.length===0);if(ho){l.state="RIDING",l.liftId=0,l.carrier=ho,l.slotOffset=0,ho.riders.push(l);continue}}l.state="QUEUE",l.liftId=qn,l.queueSnap=!1,Wn[qn].push(l),ji(d[qn],Wn[qn]);continue}const Sr=l.pos.x,wr=l.pos.z;if(l.resumeBlend>0&&(l.resumeBlend=Math.max(0,l.resumeBlend-x)),j||nm){const qn=l.isAero?.22:l.isSnowboarder?.62:.42+l.swivelTrait*.32,rs=oh*(.04+l.skidFactor*.85),ho=ue.clamp(rh*qn+rs,-.65,.65),fa=Es(l.moveYaw+ho);l.yaw=cs(l.yaw,fa,Math.min(1,x*10)),l.bodyYaw=l.isSnowboarder?l.yaw:cs(l.moveYaw,l.yaw,.58);const tr=lh/Math.max(x,1e-4),br=ue.clamp((-tr*.55-oh*.65)*l.rollGain,-.5,.5);l.roll+=(br-l.roll)*Math.min(1,x*9);const dh=Math.abs(Es(l.yaw-l.moveYaw)),jl=Math.min(1,Math.sin(Math.min(dh,Math.PI*.5))*1.4+Math.abs(l.roll)*1.6);if(j){if(be<.1){const za=e(Sr,wr);l.pos.y=Math.max(za+.014,Ee);const Er=(B.pts[Gt+1].y-B.pts[Gt].y)/it;l.skiPitch=-Math.asin(ue.clamp(Er,-.5,.5)),l.terrainRoll=0}else Ra(Sr,wr,l.yaw),l.pos.y=Fi.y-(1-l.scale)*.01,l.skiPitch=Fi.pitch,l.terrainRoll=Fi.terrainRoll;dl(l,l.isBaby?.11*l.scale:l.isSnowboarder?.15:.11,.34+jl*.35,V,l.moveYaw),n(Sr,wr,Fe),l.lastGrade=-(Fe.x*ch+Fe.z*hh)/Math.max(.2,Fe.y),l.hasLastGrade=!0;const xl=Math.hypot(Fe.x,Fe.z);let $l=Math.min(.65,Of*.25);if(xl>.04){const za=Fe.x/xl,Er=Fe.z/xl;$l=Math.abs(Math.sin(l.yaw)*Er-Math.cos(l.yaw)*za)}xf(l,x,V,_t,_l,$l,0,Pf)}else l.hasLastGrade=!1,l.pos.y=be<.1?Math.max(e(Sr,wr)+.014,Ee):e(Sr,wr)+.016-(1-l.scale)*.01,dl(l,l.isBaby?.11*l.scale:l.isSnowboarder?.15:.11,.34+jl*.35,V,l.moveYaw),k&&k.stats.skiersTrailOnly++}else l.hasLastGrade=!1,l.hasLastTrail=!1;if(l.pauseCooldown-=x,!l.isBaby&&l.pauseCooldown<=0&&l.resumeBlend<=0&&be>.35&&l.dist>5&&l.dist<B.totalLen-16){const qn=l.isAero?.012:.032;if(Math.random()<qn*x&&(n(Sr,wr,Fe),Math.hypot(Fe.x,Fe.z)>.08)){const ho=Math.atan2(Fe.x,Fe.z),fa=ho+Math.PI*.5,tr=ho-Math.PI*.5,br=Math.abs(Es(fa-l.yaw))<=Math.abs(Es(tr-l.yaw));l.preBrakeMoveYaw=l.moveYaw,l.brakeStartYaw=l.yaw,l.brakeTargetYaw=br?fa:tr,l.state="BRAKING",l.stateTimer=.7}}}if(!j){l.wasVisible&&(hn(l),l.wasVisible=!1),k&&k.stats.skiersCulled++;continue}if(l.wasVisible=!0,k&&k.stats.skiersVisible++,ca.setScalar(l.scale),l.state==="FALLING"){const B=Math.min(1,Math.abs(l.fallLieAngle)/1.48);Jo.setFromUnitVectors($o,Fe),Vl.identity().slerp(Jo,B),Pa.setFromAxisAngle($o,l.yaw),xr.setFromAxisAngle(E0,l.fallLieAngle),Rn.copy(Vl).multiply(Pa).multiply(xr),ua.copy(l.pos).addScaledVector(Fe,.048*B*l.scale),Ln.compose(ua,Rn,ca),Pe(l,Ln),Le(l,Ln,0,l.squatAmt)}else Yi.set(l.skiPitch,Ut?ot:l.yaw,l.terrainRoll+l.roll*.25,"YXZ"),Rn.setFromEuler(Yi),Ln.compose(l.pos,Rn,ca),Pe(l,Ln),Yi.set(0,l.bodyYaw,l.roll*.65,"YXZ"),Rn.setFromEuler(Yi),Ut?Ln.compose(la,Rn,ca):(cn.set(l.pos.x,l.pos.y+h*l.scale,l.pos.z),Ln.compose(cn,Rn,ca)),Le(l,Ln,Ut,l.squatAmt)}Vt&&(Ui.instanceMatrix.needsUpdate=!0),pt&&(ys.instanceMatrix.needsUpdate=!0),rt&&(zi.instanceMatrix.needsUpdate=!0,Zo.needsUpdate=!0,Fs.needsUpdate=!0),gt&&(R.instanceMatrix.needsUpdate=!0,wo.needsUpdate=!0,ei.needsUpdate=!0),yt&&(Z.instanceMatrix.needsUpdate=!0,Ko.needsUpdate=!0,Ve.needsUpdate=!0),Rt&&(mt.instanceMatrix.needsUpdate=!0),It&&(nt.instanceMatrix.needsUpdate=!0),he&&($.instanceMatrix.needsUpdate=!0),Yt&&(Jt.instanceMatrix.needsUpdate=!0),te&&(ve.instanceMatrix.needsUpdate=!0);{let tt=!1,l=null,lt=null;for(;nh.length>0;){const j=nh.pop();if(La(j,.36,V,_t,3.8),a&&j.pos.distanceToSquared(_t)<14400)for(let h=0;h<10;h++){const ot=h/10*Math.PI*2;a.emit(j.pos.x+Math.cos(ot)*.08,j.pos.y+.08,j.pos.z+Math.sin(ot)*.08,Math.cos(ot)*.38,.22+Math.random()*.28,Math.sin(ot)*.38,.14,.85,.82,V)}}for(let j=0;j<Bo.length;j++){const h=Bo[j];let ot=0,Ut=0,B=0,Ct=!1;if(h.state==="RIDE_UP"&&Xt&&h.carrier){const it=m(Xt,h.carrier,Ue,_n),Ht=it<h.prevU;h.prevU=it,it>Xt.disembarkU||Ht?(h.carrier.riders=h.carrier.riders.filter(ee=>ee!==h),h.carrier=null,h.state="WALK_OUT",h.pathDist=0,h.willClimbTower=h.isDaredevil&&!!fs,h.pos.copy(co),h.yaw=Math.atan2(Ja[0].x-co.x,Ja[0].z-co.z),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2)):(ot=1,h.yaw=Math.atan2(_n.x,_n.z),h.pos.set(Ue.x,Ue.y-.688,Ue.z),Ct=h.id===at||!k||k.isInForestView(Ue,2.5))}else if(h.state==="WALK_OUT"){Ut=1,h.walkPhase+=x*(h.walkSpeed*11.34),h.pathDist+=h.walkSpeed*x,h.willClimbTower&&h.pathDist>=ds&&fs?h.state="TOWER_WALK_IN":h.pathDist>=Vs&&(h.pathDist=Vs,h.state="VIEWING",h.stateTimer=12+Math.random()*14),Zt(go,Oo,Vs,h.pathDist,ln,Vn);const it=-Vn.z,Ht=Vn.x,ee=ln.x+it*h.laneOffset,ge=ln.z+Ht*h.laneOffset;h.pos.set(ee,e(ee,ge),ge),ps(h.pos),h.pos.y=e(h.pos.x,h.pos.z),h.yaw=cs(h.yaw,Math.atan2(Vn.x,Vn.z),Math.min(1,x*8)),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2)}else if(h.state==="VIEWING"){const it=h.viewX-h.pos.x,Ht=h.viewZ-h.pos.z,ee=Math.hypot(it,Ht);if(ee>.04){Ut=1,h.walkPhase+=x*(h.walkSpeed*11.34);const ge=Math.min(ee,h.walkSpeed*x);h.pos.x+=it/ee*ge,h.pos.z+=Ht/ee*ge,h.pos.y=e(h.pos.x,h.pos.z),h.yaw=cs(h.yaw,Math.atan2(it,Ht),Math.min(1,x*8))}else{const ge=-1.15+Math.sin(V*.45+j)*.35;h.yaw=cs(h.yaw,ge,Math.min(1,x*3)),h.stateTimer-=x,h.stateTimer<=0&&(h.state="WALK_BACK",h.pathDist=Vs)}Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2)}else if(h.state==="TOWER_WALK_IN"){const it=Gs.x-h.pos.x,Ht=Gs.z-h.pos.z,ee=Math.hypot(it,Ht);if(ee>.06){Ut=1,h.walkPhase+=x*(h.walkSpeed*12.5);const ge=Math.min(ee,h.walkSpeed*1.1*x);h.pos.x+=it/ee*ge,h.pos.z+=Ht/ee*ge,h.pos.y=e(h.pos.x,h.pos.z),h.yaw=cs(h.yaw,Math.atan2(it,Ht),Math.min(1,x*9))}else h.state="CLIMB_UP",h.climbFrac=0;Ct=h.id===at||!k||k.isInVisualView(h.pos,1.4)}else if(h.state==="CLIMB_UP"){Ut=1,B=1,h.walkPhase+=x*7.5,h.climbFrac=Math.min(1,h.climbFrac+.42/Math.max(1,Ca)*x);const it=ue.lerp(Aa,.09,h.climbFrac)+.068;h.pos.set(lo,ja+h.climbFrac*Ca+.015,Js+it),h.yaw=Math.PI,h.climbFrac>=1&&(h.state="TOWER_WATCH",h.stateTimer=10,h.willElectrocute=Math.random()<.5,h.electrocuteAt=h.willElectrocute?3.5+Math.random()*5:99,h.pos.set(lo,Vo,Js+.072),h.yaw=-Math.PI*.5,h.walkAmp=0,h.climbMix=1,Ut=0,B=1),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.6)}else if(h.state==="TOWER_WATCH"){Ut=0,B=1,h.walkAmp=0,h.climbMix=1,h.pos.set(lo,Vo,Js+.072),h.yaw=-Math.PI*.5;const it=10-h.stateTimer;h.stateTimer-=x,h.willElectrocute&&it>=h.electrocuteAt?(h.state="ELECTROCUTED",h.stateTimer=.85):h.stateTimer<=0&&(h.state="CLIMB_DOWN",h.climbFrac=1),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.6)}else if(h.state==="ELECTROCUTED"){h.stateTimer-=x;const it=Math.sin(V*73)*.04,Ht=Math.cos(V*61)*.04;h.pos.set(lo+it,Vo+.02,Js+.072+Ht),h.yaw=Es(h.yaw+x*9.5),h.roll=Math.sin(V*55)*.42,l=h,qt.setColorAt(h.slot,Math.sin(V*52)>0?dt:ie),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0),h.stateTimer<=0&&(qt.setColorAt(h.slot,h.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0),h.roll=0,h.state="TOWER_FALL",h.fallLieAngle=0,h.fallVx=-.38-Math.random()*.12,h.fallVz=.38+Math.random()*.12,h.fallVy=.45,h.fallSpinDir=(Math.random()<.5?-1:1)*(3.5+Math.random()*2.5),h.fallPitchVel=(Math.random()<.5?-1:1)*(3.2+Math.random()*2.4),h.fallRollVel=(Math.random()<.5?-1:1)*(2.6+Math.random()*2.2)),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.8)}else if(h.state==="TOWER_FALL"){Ut=0,B=2,h.walkAmp=0,h.climbMix=2,h.fallVy-=3.8*x,h.pos.x+=h.fallVx*x,h.pos.y+=h.fallVy*x,h.pos.z+=h.fallVz*x,h.yaw=Es(h.yaw+h.fallSpinDir*x),h.fallLieAngle=Es(h.fallLieAngle+(h.fallPitchVel||-2.8)*x),h.roll=Es(h.roll+(h.fallRollVel||2.4)*x);const it=e(h.pos.x,h.pos.z);h.pos.y<=it+.016&&(h.pos.y=it+.016,h.roll=0,h.fallLieAngle=-1.48,h.squatAmt=0,h.walkAmp=0,h.climbMix=0,B=0,h.state="TOWER_LYING",h.stateTimer=15,a&&La(h,.2,V,_t,1.6)),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.8)}else if(h.state==="TOWER_LYING")h.walkAmp=0,h.climbMix=0,h.fallLieAngle=-1.48,h.squatAmt=0,h.pos.y=e(h.pos.x,h.pos.z)+.016,h.stateTimer-=x,h.stateTimer<=0&&(h.state="TOWER_GETUP",h.getupPhaseT=0),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.4);else if(h.state==="TOWER_GETUP"){if(h.getupPhaseT+=x,h.pos.y=e(h.pos.x,h.pos.z)+.016,h.getupPhaseT<.55)h.fallLieAngle=-1.48,h.squatAmt=Zi(0,.55,h.getupPhaseT);else if(h.getupPhaseT<1.2){const it=Zi(.55,1.2,h.getupPhaseT);h.fallLieAngle=-1.48*(1-it),h.squatAmt=1}else h.getupPhaseT<2.1?(h.fallLieAngle=0,h.squatAmt=1-Zi(1.2,2.1,h.getupPhaseT)):(h.fallLieAngle=0,h.squatAmt=0,h.state="WALK_BACK",h.pathDist=ds);Ct=h.id===at||!k||k.isInVisualView(h.pos,1.4)}else if(h.state==="CLIMB_DOWN"){Ut=1,B=1,h.walkPhase-=x*7.5,h.climbFrac=Math.max(0,h.climbFrac-.46/Math.max(1,Ca)*x);const it=ue.lerp(Aa,.09,h.climbFrac)+.068;h.pos.set(lo,ja+h.climbFrac*Ca+.015,Js+it),h.yaw=Math.PI,h.climbFrac<=0&&(h.state="WALK_BACK",h.pathDist=ds),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.6)}else if(h.state==="WALK_BACK"){Ut=1,h.walkPhase+=x*(h.walkSpeed*11.34),Zt(go,Oo,Vs,h.pathDist,ln,Vn);const it=-Vn.z,Ht=Vn.x,ee=ln.x-it*h.laneOffset,ge=ln.z-Ht*h.laneOffset,be=Math.hypot(ee-h.pos.x,ge-h.pos.z);if(be>.14){const At=Math.min(be,h.walkSpeed*x);h.pos.x+=(ee-h.pos.x)/be*At,h.pos.z+=(ge-h.pos.z)/be*At,h.pos.y=e(h.pos.x,h.pos.z),h.yaw=cs(h.yaw,Math.atan2(ee-h.pos.x,ge-h.pos.z),Math.min(1,x*8))}else{h.pathDist=Math.max(0,h.pathDist-h.walkSpeed*x),Zt(go,Oo,Vs,h.pathDist,ln,Vn);const At=ln.x- -Vn.z*h.laneOffset,Ee=ln.z-Vn.x*h.laneOffset;h.pos.x+=(At-h.pos.x)*Math.min(1,x*10),h.pos.z+=(Ee-h.pos.z)*Math.min(1,x*10),ps(h.pos),h.pos.y=e(h.pos.x,h.pos.z),h.yaw=cs(h.yaw,Math.atan2(-Vn.x,-Vn.z),Math.min(1,x*8)),h.pathDist<=0&&(h.state="QUEUE_DOWN")}Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2)}else if(h.state==="QUEUE_DOWN"){const it=Qa.x-h.pos.x,Ht=Qa.z-h.pos.z,ee=Math.hypot(it,Ht);if(ee>.05){Ut=1,h.walkPhase+=x*(h.walkSpeed*11.34);const ge=Math.min(ee,h.walkSpeed*x);h.pos.x+=it/ee*ge,h.pos.z+=Ht/ee*ge,h.pos.y=e(h.pos.x,h.pos.z),h.yaw=cs(h.yaw,Math.atan2(it,Ht),Math.min(1,x*8))}else if(h.pos.copy(Qa),h.yaw=cs(h.yaw,2.2,Math.min(1,x*6)),Xt&&Xt.active)for(const ge of Xt.carriers){if(ge.side!=="down"||ge.riders.length>0)continue;const be=m(Xt,ge,Ue,_n);if(be<.0045){ge.riders.push(h),h.carrier=ge,h.prevU=be,h.state="RIDE_DOWN";break}}Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2)}else if(h.state==="RIDE_DOWN"&&Xt&&h.carrier){const it=m(Xt,h.carrier,Ue,_n),Ht=it<h.prevU;h.prevU=it,it>.985||Ht?(h.carrier.riders=h.carrier.riders.filter(ee=>ee!==h),h.carrier=null,h.state="VALLEY_WAIT",h.stateTimer=18,h.pos.copy(z)):(ot=1,h.yaw=Math.atan2(_n.x,_n.z),h.pos.set(Ue.x,Ue.y-.688,Ue.z),Ct=h.id===at||!k||k.isInForestView(Ue,2.5))}else if(h.state==="VALLEY_WAIT")h.pos.copy(z),h.stateTimer-=x,h.stateTimer<=0&&(h.state="QUEUE_UP"),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2);else if(h.state==="SLEIGH_WALK_UP"){Ut=1,h.walkPhase+=x*(h.walkSpeed*17.5);const it=h.sleighTopX-h.pos.x,Ht=h.sleighTopZ-h.pos.z,ee=Math.hypot(it,Ht);if(ee<.25)h.state="SLEIGH_MOUNT",h.stateTimer=.55,h.yaw=Math.atan2(h.sleighDirX,h.sleighDirZ);else{const ge=Math.min(ee,h.walkSpeed*x);h.pos.x+=it/ee*ge,h.pos.z+=Ht/ee*ge;const be=Math.abs(Math.sin(h.walkPhase))*.032*(h.scale||1);h.pos.y=e(h.pos.x,h.pos.z)+be,h.yaw=cs(h.yaw,Math.atan2(it,Ht),Math.min(1,x*8))}Ct=h.id===at||!k||k.isInVisualView(h.pos,1.4)}else if(h.state==="SLEIGH_MOUNT")ot=2,h.stateTimer-=x,h.yaw=cs(h.yaw,Math.atan2(h.sleighDirX,h.sleighDirZ),Math.min(1,x*8)),h.pos.y=e(h.pos.x,h.pos.z),h.stateTimer<=0&&(h.state="SLEIGH_RIDE_DOWN",h.sleighSpeed=h.isCenterExpSleigher?.72:.48,h.sleighVx=h.sleighDirX*h.sleighSpeed,h.sleighVz=h.sleighDirZ*h.sleighSpeed,h.sleighTravelDist=0),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.4);else if(h.state==="SLEIGH_RIDE_DOWN"&&h.isCenterExpSleigher){n(h.pos.x,h.pos.z,Fe),h.sleighVx+=Fe.x*.981*x,h.sleighVz+=Fe.z*.981*x;const it=Math.hypot(h.sleighVx,h.sleighVz);if(it>1e-4){const Ht=(5e-4*it*it+.003)*x,ee=Math.max(.25,Math.min(8.6,it-Ht));let ge=h.sleighVx/it*ee,be=h.sleighVz/it*ee;const At=Math.hypot(Fe.x,Fe.z);if(At>.05){const Ge=Math.max(.06,.3-ee*.04)*x,pn=ge/ee,mn=be/ee,ci=Fe.x/At,oi=Fe.z/At,ai=pn+(ci-pn)*Ge,Ii=mn+(oi-mn)*Ge,Ji=Math.hypot(ai,Ii)||1;ge=ai/Ji*ee,be=Ii/Ji*ee}const Ee=it>2.2?Math.sin(V*13)*.16*Math.min(1,(it-2.2)/3.5):0;h.sleighVx=ge,h.sleighVz=be,h.sleighSpeed=ee;const ye=Math.atan2(h.sleighVx,h.sleighVz)+Ee;h.yaw=cs(h.yaw,ye,Math.min(1,Math.max(1.2,4.5-it*.45)*x))}h.pos.x+=h.sleighVx*x,h.pos.z+=h.sleighVz*x,h.pos.y=e(h.pos.x,h.pos.z),h.sleighTravelDist+=h.sleighSpeed*x,pl&&pl(h,V,_t),ot=2+ue.clamp(h.sleighSpeed/2.778,0,1),h.sleighSpeed>=5?(lt=h,h.sleighOnFire=!0,qt.setColorAt(h.slot,Math.sin(V*48)>0?T0:A0),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0),La(h,x,V,_t,h.sleighSpeed*.75)):h.sleighOnFire&&(h.sleighOnFire=!1,qt.setColorAt(h.slot,h.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0)),(h.sleighSpeed>=8.333||h.pos.x>=45||Math.abs(h.pos.z)>=120||h.sleighTravelDist>=115)&&(h.state="SLEIGH_SHARP_TURN",h.stateTimer=.28,h.sleighTurnStartYaw=h.yaw),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.8)}else if(h.state==="SLEIGH_RIDE_DOWN"){n(h.pos.x,h.pos.z,Fe);const Ht=Math.max(.1,Fe.x*h.sleighDirX+Fe.z*h.sleighDirZ)*1.75-(.014*h.sleighSpeed*h.sleighSpeed+.01);h.sleighSpeed=Math.max(.25,Math.min(2.8,h.sleighSpeed+Ht*x)),ot=2+ue.clamp(h.sleighSpeed/2.778,0,1),h.sleighVx=h.sleighDirX*h.sleighSpeed,h.sleighVz=h.sleighDirZ*h.sleighSpeed,h.pos.x+=h.sleighVx*x,h.pos.z+=h.sleighVz*x,h.pos.y=e(h.pos.x,h.pos.z),h.sleighTravelDist+=h.sleighSpeed*x,h.yaw=Math.atan2(h.sleighDirX,h.sleighDirZ),h.sleighTravelDist>=h.sleighRunDist&&(h.sleighSpeed>.55?(h.state="SLEIGH_SHARP_TURN",h.stateTimer=.28,h.sleighTurnStartYaw=h.yaw):(h.state="SLEIGH_STOP",h.sleighFalling=!1,h.stateTimer=.75,h.fallLieAngle=0,h.roll=0)),Ct=h.id===at||!k||k.isInVisualView(h.pos,1.5)}else if(h.state==="SLEIGH_SHARP_TURN"){ot=2+ue.clamp(h.sleighSpeed/2.778,0,1),h.stateTimer-=x;const it=Math.min(1,Math.max(0,1-h.stateTimer/.28));h.yaw=Es(h.sleighTurnStartYaw+h.sleighTurnSign*(Math.PI*.5)*it),h.pos.x+=h.sleighVx*x,h.pos.z+=h.sleighVz*x,h.pos.y=e(h.pos.x,h.pos.z),La(h,x,V,_t,h.sleighSpeed*1.4),h.isCenterExpSleigher&&(pl&&pl(h,V,_t),h.state==="SLEIGH_SHARP_TURN"&&h.sleighSpeed>=5&&(lt=h)),h.isCenterExpSleigher&&(h.state==="SLEIGH_SHARP_TURN"||h.state==="SLEIGH_ANNIHILATED")||h.state==="SLEIGH_SHARP_TURN"&&h.stateTimer<=0&&(h.state="SLEIGH_STOP",h.sleighFalling=!0,h.stateTimer=2.15,h.fallLieAngle=0,h.roll=0,n(h.pos.x,h.pos.z,Fe),h.sleighVx=h.sleighVx*.72+Fe.x*h.sleighSpeed*.45,h.sleighVz=h.sleighVz*.72+Fe.z*h.sleighSpeed*.45),h.state==="SLEIGH_SHARP_TURN"&&(Ct=h.id===at||!k||k.isInVisualView(h.pos,1.5))}else if(h.state==="SLEIGH_IDLE"||h.state==="SLEIGH_ANNIHILATED"||h.state==="SLEIGH_VANISHED")Ct=!1;else if(h.state==="SLEIGH_STOP"){h.stateTimer-=x;const it=h.sleighFalling?1.1:3.5;if(h.sleighVx*=Math.max(0,1-x*it),h.sleighVz*=Math.max(0,1-x*it),h.sleighSpeed=Math.hypot(h.sleighVx,h.sleighVz),h.sleighSpeed>.02){const Ht=h.pos.x+h.sleighVx*x,ee=h.pos.z+h.sleighVz*x;Math.hypot(Ht- -95.21,ee-52.81)<.85||Math.hypot(Ht- -95.75,ee-51.98)<.85||Math.hypot(Ht- -96.22,ee-50.48)<.85||Math.hypot(Ht- -96.49,ee-51.31)<.85?(h.sleighVx=0,h.sleighVz=0,h.sleighSpeed=0):(h.pos.x=Ht,h.pos.z=ee,h.pos.y=e(h.pos.x,h.pos.z))}if(h.sleighFalling?(ot=h.stateTimer>.55?2+ue.clamp(h.sleighSpeed/2.778,0,1)*.4:0,h.stateTimer>.45?(h.roll=Es(h.roll+(h.sleighTurnSign||1)*x*(2.6+h.sleighSpeed*7.2)),h.fallLieAngle=Math.min(1.25,h.fallLieAngle+x*3.8)):(h.roll*=Math.max(0,1-x*7.5),h.fallLieAngle*=Math.max(0,1-x*7.5)),h.sleighSpeed>.1&&La(h,x,V,_t,h.sleighSpeed*1.65),h.isCenterExpSleigher&&h.sleighSpeed>=5?lt=h:h.sleighOnFire&&(h.sleighOnFire=!1,qt.setColorAt(h.slot,h.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0))):ot=h.stateTimer>.35?2:0,h.stateTimer<=0)if(h.sleighFalling=!1,h.roll=0,h.fallLieAngle=0,h.sleighOnFire&&(h.sleighOnFire=!1,qt.setColorAt(h.slot,h.coatColor),qt.instanceColor&&(qt.instanceColor.needsUpdate=!0)),h.isCenterExpSleigher)if(h.isSummonedExpSleigher&&(Math.abs(h.pos.x)>155||Math.abs(h.pos.z)>135))h.state="SLEIGH_VANISHED",Ct=!1;else{if(Math.abs(h.pos.x)>155||Math.abs(h.pos.z)>135)h.sleighTravelDist=0,h.pos.set(h.sleighTopX,e(h.sleighTopX,h.sleighTopZ),h.sleighTopZ),h.sleighDirX=.69,h.sleighDirZ=-.73;else{n(h.pos.x,h.pos.z,Fe);const Ht=Math.hypot(Fe.x,Fe.z);Ht>.05&&(h.sleighDirX=Fe.x/Ht,h.sleighDirZ=Fe.z/Ht)}h.yaw=Math.atan2(h.sleighDirX,h.sleighDirZ),h.state="SLEIGH_MOUNT",h.stateTimer=.5}else h.state="SLEIGH_WALK_UP",h.yaw=Math.atan2(h.sleighTopX-h.pos.x,h.sleighTopZ-h.pos.z);Ct=h.id===at||!k||k.isInVisualView(h.pos,1.4)}else if(h.state==="QUEUE_UP"){if(h.pos.copy(z),Xt&&Xt.active)for(const it of Xt.carriers){if(it.side!=="up"||it.riders.length>0)continue;const Ht=m(Xt,it,Ue,_n);if(Ht<.0045){it.riders.push(h),h.carrier=it,h.prevU=Ht,h.state="RIDE_UP";break}}Ct=h.id===at||!k||k.isInVisualView(h.pos,1.2)}if(h.walkAmp+=(Ut-h.walkAmp)*Math.min(1,x*10),h.climbMix+=(B-h.climbMix)*Math.min(1,x*10),!Ct){h.wasVisible&&(qt.setMatrixAt(h.slot,Mn),h.isSleigher&&je&&je.setMatrixAt(h.sleighSlot,Mn),h.isTempSleigher&&xn&&xn.setMatrixAt(h.tempHornSlot,Mn),Fn.visible&&(Fn.setMatrixAt(h.slot,Mn),wi.setMatrixAt(h.slot,Mn)),h.wasVisible=!1,tt=!0);continue}h.wasVisible=!0,tt=!0,Ot[h.slot*4]=h.walkPhase,Ot[h.slot*4+1]=h.walkAmp,Ot[h.slot*4+2]=h.isSleigher&&h.state==="SLEIGH_WALK_UP"?-1:h.climbMix,Ot[h.slot*4+3]=ot>0?ot:-h.squatAmt;const Gt=h.scale||1;if(ni.set(.8*Gt,Gt,.8*Gt),h.state==="TOWER_FALL")Yi.set(h.fallLieAngle,h.yaw,h.roll,"YXZ"),Rn.setFromEuler(Yi),ua.set(0,-.18,0).applyQuaternion(Rn).add(h.pos),ua.y+=.18,Ln.compose(ua,Rn,ni);else if(h.state==="TOWER_LYING"||h.state==="TOWER_GETUP"&&h.fallLieAngle!==0){n(h.pos.x,h.pos.z,Fe);const it=Math.min(1,Math.abs(h.fallLieAngle)/1.48);Jo.setFromUnitVectors($o,Fe),Vl.identity().slerp(Jo,it),Pa.setFromAxisAngle($o,h.yaw),xr.setFromAxisAngle(b0,h.fallLieAngle),Rn.copy(Vl).multiply(Pa).multiply(xr),ua.copy(h.pos).addScaledVector(Fe,.048*it),Ln.compose(ua,Rn,ni)}else if(h.isSleigher&&(h.state==="SLEIGH_RIDE_DOWN"||h.state==="SLEIGH_SHARP_TURN"||h.state==="SLEIGH_MOUNT"||h.state==="SLEIGH_STOP"&&ot>0))n(h.pos.x,h.pos.z,Fe),Jo.setFromUnitVectors($o,Fe),Pa.setFromAxisAngle($o,h.yaw),Rn.copy(Jo).multiply(Pa),h.state==="SLEIGH_STOP"&&h.sleighFalling&&(Yi.set(h.fallLieAngle*.45,0,h.roll,"YXZ"),xr.setFromEuler(Yi),Rn.multiply(xr)),je&&(cn.set(.864,.864,.864),Ln.compose(h.pos,Rn,cn),je.setMatrixAt(h.sleighSlot,Ln)),ua.copy(h.pos).addScaledVector(Fe,.046),Ln.compose(ua,Rn,ni);else{const it=h.state==="TOWER_WATCH"?-.32:h.roll;Yi.set(0,h.yaw,it,"YXZ"),Rn.setFromEuler(Yi),Ln.compose(h.pos,Rn,ni),h.isSleigher&&je&&(Da.set(0,.458*Gt,.023*Gt).applyQuaternion(Rn).add(h.pos),Mr.set(0,h.yaw,Math.PI,"YXZ"),Ua.setFromEuler(Mr),cn.set(.864,.864,.864),Ln.compose(Da,Ua,cn),je.setMatrixAt(h.sleighSlot,Ln),Ln.compose(h.pos,Rn,ni))}if(qt.setMatrixAt(h.slot,Ln),h.isTempSleigher&&xn)if(ot>=1.5){const it=ue.clamp(ot-2,0,1);ha.makeRotationX(-it*1.32),Rs.makeTranslation(0,.019,0).multiply(ha).multiply(Ol.makeTranslation(0,-.152,0)),Rs.premultiply(Ln),xn.setMatrixAt(h.tempHornSlot,Rs)}else xn.setMatrixAt(h.tempHornSlot,Ln);if(ni.set(1,1,1),Fn.visible){const it=h.state==="CLIMB_UP"||h.state==="CLIMB_DOWN",Ht=h.state==="WALK_OUT"||h.state==="VIEWING"||h.state==="TOWER_WALK_IN"||h.state==="WALK_BACK"||h.state==="QUEUE_DOWN"||h.state==="QUEUE_UP"||h.state==="SLEIGH_WALK_UP",ee=h.state==="TOWER_WATCH"||h.state==="ELECTROCUTED";if(it)Da.set(0,.315*Gt,.045*Gt).applyQuaternion(Rn).add(h.pos),Mr.set(.05,h.yaw,0,"YXZ"),Ua.setFromEuler(Mr),Ln.compose(Da,Ua,ni),Fn.setMatrixAt(h.slot,Ln),wi.setMatrixAt(h.slot,Mn);else if(Ht||ee){const ge=Ht?Math.sin(h.walkPhase)*.48*h.walkAmp:.32,be=(ee?.093:.058)*Gt,At=(ee?.148:.258-.125*Math.cos(ge))*Gt,Ee=(ee?.018:-.125*Math.sin(ge))*Gt;Da.set(be,At,Ee).applyQuaternion(Rn).add(h.pos);const ye=ee?.04:.2-ge*.45,Ge=ee?0:h.yaw;Mr.set(ye,Ge,0,"YXZ"),Ua.setFromEuler(Mr),Ln.compose(Da,Ua,ni),Fn.setMatrixAt(h.slot,Ln),Da.add(_n.set(0,0,.022).applyQuaternion(Ua)),Ln.compose(Da,Ua,ni),wi.setMatrixAt(h.slot,Ln)}else Fn.setMatrixAt(h.slot,Mn),wi.setMatrixAt(h.slot,Mn)}}if(tt&&(qt.instanceMatrix.needsUpdate=!0,Re.needsUpdate=!0,je&&(je.instanceMatrix.needsUpdate=!0),xn&&(xn.instanceMatrix.needsUpdate=!0),Fn.visible&&(Fn.instanceMatrix.needsUpdate=!0,wi.instanceMatrix.needsUpdate=!0)),ih&&ih(x,V,_t),l){for(let j=0;j<Oe;j++){const h=V*28+j*1.73,ot=.08+j*.37%.16,Ut=.1+j*.29%.26;cn.set(l.pos.x+Math.cos(h)*ot,l.pos.y+Ut+Math.sin(h*1.7)*.06,l.pos.z+Math.sin(h)*ot),Yi.set(Math.sin(h*2.1)*1.2,h,Math.cos(h*1.9)*1.2,"YXZ"),Rn.setFromEuler(Yi),ni.setScalar(1+.75*Math.sin(V*40+j)),Ln.compose(cn,Rn,ni),$e.setMatrixAt(j,Ln)}ni.setScalar(1),$e.instanceMatrix.needsUpdate=!0,Jc=!0}else if(Jc){for(let j=0;j<Oe;j++)$e.setMatrixAt(j,Mn);$e.instanceMatrix.needsUpdate=!0,Jc=!1}if(tn&&vr>0){vr=Math.max(0,vr-x);const j=Qc-vr,h=vr/Qc;if(rn){rn.position.set(Hl.x,Hl.y+1.8,Hl.z);const ot=Math.exp(-j*4.5)*44,Ut=h*(10+4.5*Math.sin(V*29));rn.intensity=ot+Ut}if(en)if(j<1.35){const ot=j/1.35,Ut=.4+Math.pow(ot,.65)*11.5;en.scale.set(Ut,1-ot*.55,Ut),en.material.opacity=Math.max(0,(1-ot)*.92),en.visible=!0}else en.visible=!1;if(ze)if(j<.78){const ot=j/.78,Ut=ot<.18?.8+ot/.18*3.8:4.6*(1-(ot-.18)/.82);ze.scale.setScalar(Math.max(.05,Ut)),ze.rotation.y+=x*4.5,ze.material.opacity=Math.max(0,1-ot*ot),ze.visible=!0}else ze.visible=!1;if(dn){for(let ot=0;ot<Wl.length;ot++){const Ut=Wl[ot];Ut.vx*=Math.max(0,1-x*.72),Ut.vz*=Math.max(0,1-x*.72),Ut.vy=Ut.vy*Math.max(0,1-x*.45)+.18*x,Ut.x+=Ut.vx*x,Ut.y+=Ut.vy*x,Ut.z+=Ut.vz*x;const B=Math.min(1,j*2.8),Ct=Math.min(1,h*2.2);cn.set(Ut.x,Ut.y,Ut.z),Yi.set(V*.8+Ut.seed,V*1.1+Ut.seed*1.7,Ut.seed,"YXZ"),Rn.setFromEuler(Yi),ni.setScalar(Math.max(.02,Ut.baseScale*B*Ct*(1+j*.22))),Ln.compose(cn,Rn,ni),dn.setMatrixAt(ot,Ln);const Gt=Math.min(1,(j+(1-Ut.heatBias)*.6)/2.3);Gt<.42?eh.lerpColors(C0,Mf,Gt/.42):eh.lerpColors(Mf,P0,(Gt-.42)/.58),dn.setColorAt(ot,eh)}ni.setScalar(1),dn.instanceMatrix.needsUpdate=!0,dn.instanceColor&&(dn.instanceColor.needsUpdate=!0)}for(let ot=0;ot<kl.length;ot++){const Ut=kl[ot];Ut.vy-=4.2*x,Ut.x+=Ut.vx*x,Ut.y+=Ut.vy*x,Ut.z+=Ut.vz*x;const B=e(Ut.x,Ut.z);Ut.y<B+.05&&(Ut.y=B+.05,Ut.vx*=.62,Ut.vz*=.62,Ut.vy=Math.abs(Ut.vy)*.36),Ut.rx+=x*10,Ut.ry+=x*8.5,cn.set(Ut.x,Ut.y,Ut.z),Yi.set(Ut.rx,Ut.ry,Ut.rx*.7,"YXZ"),Rn.setFromEuler(Yi),ni.setScalar(Ut.scale*Math.min(1,h*1.9)),Ln.compose(cn,Rn,ni),tn.setMatrixAt(ot,Ln)}ni.setScalar(1),tn.instanceMatrix.needsUpdate=!0,Gl=!0}else if(tn&&lt){if(rn&&(rn.intensity=0),en&&(en.visible=!1),ze&&(ze.visible=!1),th){for(let Ct=0;Ct<Cn;Ct++)tn.setColorAt(Ct,Ct%2===0?new xt(5.5,.55,.08):new xt(4.8,1.35,.14));if(tn.instanceColor&&(tn.instanceColor.needsUpdate=!0),dn){for(let Ct=0;Ct<kn;Ct++)dn.setMatrixAt(Ct,Mn);dn.instanceMatrix.needsUpdate=!0}th=!1}const j=-Math.sin(lt.yaw),h=-Math.cos(lt.yaw),ot=-h,Ut=j,B=Math.min(2.2,.8+(lt.sleighSpeed-5)*.45);for(let Ct=0;Ct<Cn;Ct++){const Gt=(V*7.5+Ct*.31)%1,it=Gt*.85*B,Ht=Math.sin(V*36+Ct*2.1)*(.04+Gt*.1),ee=.04+Gt*.24*B;cn.set(lt.pos.x+j*it+ot*Ht,lt.pos.y+ee,lt.pos.z+h*it+Ut*Ht),Yi.set(V*9+Ct,Ct*1.3,V*7,"YXZ"),Rn.setFromEuler(Yi),ni.setScalar((1.1-Gt*.85)*(.85+.35*B)*.65),Ln.compose(cn,Rn,ni),tn.setMatrixAt(Ct,Ln)}ni.setScalar(1),tn.instanceMatrix.needsUpdate=!0,Gl=!0}else if(tn&&Gl){for(let j=0;j<Cn;j++)tn.setMatrixAt(j,Mn);if(tn.instanceMatrix.needsUpdate=!0,dn){for(let j=0;j<kn;j++)dn.setMatrixAt(j,Mn);dn.instanceMatrix.needsUpdate=!0}en&&(en.visible=!1),ze&&(ze.visible=!1),rn&&(rn.intensity=0),Gl=!1}}}const U0=new Yo(new v(0,35,0),320);for(const x of[Ui,ys,zi,R,Z,qt,je,Fn,mt,nt,$,Jt,ve,En])x.boundingSphere=U0;const z0=[zi,R,Z,Ui,ys,qt,$,Jt,ve,mt,nt,En];function N0(x,V){return V==null||V<0?-1:x===En?Ia==="summer"&&V<We.length?V:-1:Ia==="summer"?-1:x===zi?hs.std[V]??-1:x===R?hs.aero[V]??-1:x===Z?hs.snb[V]??-1:x===Ui?wn[V]??-1:x===ys?fi[V]??-1:x===qt?V<Bo.length?Qn.length+V:-1:x===$?Li.std[V]??-1:x===Jt?Li.aero[V]??-1:x===ve?Li.snb[V]??-1:x===mt?ws[V]??-1:x===nt?Xn[V]??-1:-1}function F0(){return Ia==="summer"?We:ft}function B0(x){var _t,k,at,Vt,pt;if(Ia==="summer")return We[x]?`Riding ${((_t=d[0])==null?void 0:_t.name)||"Lift"}`:"";const V=ft[x];if(!V)return"";if(V.isPedestrian){if(V.state==="RIDE_UP"||V.state==="RIDE_DOWN")return`Riding ${((k=d[0])==null?void 0:k.name)||"Chairlift"}`;if(V.state==="WALK_OUT")return"Walking to High West";if(V.state==="VIEWING")return"Enjoying High West view";if(V.state==="TOWER_WALK_IN")return"Approaching Radio Tower";if(V.state==="CLIMB_UP"||V.state==="CLIMB_DOWN")return"Climbing Radio Tower";if(V.state==="TOWER_WATCH")return"Watching horizon from tower";if(V.state==="ELECTROCUTED")return"Electrocuted on tower!";if(V.state==="TOWER_FALL")return"Falling from Radio Tower";if(V.state==="TOWER_LYING"||V.state==="TOWER_GETUP")return"Recovering on snow";if(V.state==="WALK_BACK")return"Walking back to Chairlift";if(V.state==="QUEUE_DOWN"||V.state==="QUEUE_UP"||V.state==="VALLEY_WAIT")return"Waiting for Chairlift";if(V.state==="SLEIGH_WALK_UP")return"Carrying sleigh to summit";if(V.state==="SLEIGH_MOUNT")return V.isTempSleigher?"temp_slaigher mounting":"Getting on sleigh";if(V.state==="SLEIGH_RIDE_DOWN"||V.state==="SLEIGH_SHARP_TURN"){const rt=Math.round((V.sleighSpeed||0)*36);return V.isTempSleigher?`temp_slaigher (${rt} km/h)`:V.isCenterExpSleigher?`Center sleigh experiment (${rt} km/h)`:`Sledding down slope (${rt} km/h)`}return V.state==="SLEIGH_ANNIHILATED"?"Annihilated at 180+ km/h!":V.state==="SLEIGH_VANISHED"?V.isTempSleigher?"temp_slaigher vanished in snow dust":"Vanished in snow dust":V.state==="SLEIGH_IDLE"?"Idle sleigher":V.state==="SLEIGH_STOP"?V.isTempSleigher?"temp_slaigher tumbling":"Stopping near forest":"Walking"}return V.state==="ANNIHILATED"?"Annihilated by 180+ km/h sleigh!":V.state==="RIDING"?`Riding ${((at=d[V.liftId])==null?void 0:at.name)||"Lift"}`:V.state==="EXIT_GUIDE"?`Exiting ${((Vt=d[V.liftId])==null?void 0:Vt.name)||"Lift"}`:V.state==="QUEUE_MID"?"Waiting at 12-та станція":V.state==="QUEUE"?`Queuing at ${((pt=d[V.liftId])==null?void 0:pt.name)||"Lift"}`:V.state==="FALLING"?V.fallPhase==="SQUAT_LYING"||V.fallPhase==="RIGHTING"?"Getting up":"Fallen":V.state==="BRAKING"?"Braking":V.state==="RESTING"?"Resting":V.isSnowboarder?"Snowboarding":"Skiing"}return{group:Ys,updateSkiers:D0,skiers:Qn,pedestrians:Bo,summerRiders:We,getActivePeople:F0,setSeason:I0,setNightGlow:R0,pickableMeshes:z0,resolveSkierId:N0,getSkierStatus:B0,summonSleigherAt:yf,defocusTempSleigher:Sf}}function cp(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new Wc(e);return o.colorSpace=Ls,o}function g1(i,t,e=!1){const n=new Ts,s=cp(.24),o=new Ts,a=[],r=new Gp({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),c=e?14:28;for(let L=0;L<c;L++){const A=L/c*Math.PI*2+L%3*.19,w=165+L%5*45,N=new Gg(r),W=90+L%4*35;N.scale.set(W*1.8,W*.55,1);const G=Math.cos(A)*w,K=Math.sin(A)*w,et=6+L%4*3.5;N.position.set(G,et,K),o.add(N),a.push({sp:N,x0:G,z0:K,phase:L*.7,speed:.14+L%3*.04})}n.add(o);const u=e?900:2200,f=new Float32Array(u*3),d=new Float32Array(u),m=new Float32Array(u),g=i*1.15,M=t*1.15;for(let L=0;L<u;L++)f[L*3+0]=(Math.random()-.5)*g,f[L*3+1]=2+Math.random()*88,f[L*3+2]=(Math.random()-.5)*M,d[L]=1.8+Math.random()*1.6,m[L]=Math.random()*Math.PI*2;const S=new ti;S.setAttribute("position",new qe(f,3)),S.setAttribute("aVel",new qe(d,1)),S.setAttribute("aPhase",new qe(m,1));const _={value:0},p={value:new v(g,90,M)},T=new kp({map:cp(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});T.customProgramCacheKey=()=>"winter_snow_gpu_v1",T.onBeforeCompile=L=>{L.uniforms.uTime=_,L.uniforms.uSnowSpan=p,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const P=new Wp(S,T);P.frustumCulled=!1,n.add(P);let y=0;function U(L){y+=L;for(const A of a)A.sp.position.x=A.x0+Math.sin(y*A.speed+A.phase)*14,A.sp.position.z=A.z0+Math.cos(y*A.speed*.8+A.phase)*10;_.value=y}function I(L,A,w){L&&r.color.copy(L),typeof w=="number"&&(r.opacity=w),A&&T.color.copy(A)}function D(L){const A=Math.max(0,Math.min(1,L));T.opacity=.78*A,P.visible=A>.005}return{group:n,updateAtmosphere:U,setTimeColors:I,setSnowOpacity:D}}const _1=`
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
`,x1=`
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
`;function v1(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),a=new Float32Array(n*2),r=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n),f=new Float32Array(n);r.fill(-1e3);const d=new Uint16Array(s);for(let G=0;G<e;G++){const K=G*4,et=G*6;d[et]=K,d[et+1]=K+1,d[et+2]=K+2,d[et+3]=K,d[et+4]=K+2,d[et+5]=K+3}const m=new ti,g=new qe(o,3);g.setUsage(Mo);const M=new qe(a,2);M.setUsage(Mo);const S=new qe(r,1);S.setUsage(Mo);const _=new qe(c,1);_.setUsage(Mo);const p=new qe(u,1);p.setUsage(Mo);const T=new qe(f,1);T.setUsage(Mo),m.setAttribute("position",g),m.setAttribute("aUvW",M),m.setAttribute("aBirth",S),m.setAttribute("aAlpha",_),m.setAttribute("aMode",p),m.setAttribute("aSlip",T),m.setIndex(new qe(d,1)),m.boundingSphere=new Yo(new v(0,30,0),340);const P=new zs({vertexShader:_1,fragmentShader:x1,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!1,blending:dp,blendEquation:va,blendSrc:Vc,blendDst:Dl,blendEquationAlpha:va,blendSrcAlpha:pp,blendDstAlpha:Dl,depthTest:!0,depthWrite:!1,side:Io,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),y=new Je(m,P);y.name="CarvedSkiTrails",y.frustumCulled=!1,y.renderOrder=-1;let U=0,I=-1,D=0;const L=[g,M,S,_,p,T];function A(G,K,et,q){return t?t(G,K)+.014+q:et+.014}function w(G,K,et,q,vt,X,ht,Et,Nt,se,_e,Mt,oe=!1,de=0,me=0,Kt=null,xe=null,pe=null,ke=null,ae=null){const Te=q-G,E=X-et,Y=Math.hypot(Te,E);if(Y<.02||Y>3.5)return!1;const zt=1/Y,Bt=Te*zt,Pt=E*zt,kt=-Pt,wt=Bt;let C=kt,b=wt;if(ae!==null&&Number.isFinite(ae)){const vn=Math.sin(ae),gn=Math.cos(ae);vn*Bt+gn*Pt>.85&&(C=-gn,b=vn)}const O=Et*.5,J=q-C*O,ct=X-b*O,ut=q+C*O,Lt=X+b*O,Q=t?t(q,X):vt,Ft=t?Math.max(0,vt-Q-.016):0,ne=A(J,ct,vt,Ft),Dt=A(ut,Lt,vt,Ft);let $t=!!(Kt&&xe),Se=0,re=0,Me=0,we=0,Ie=0,Qe=0;if($t){Se=Kt.x,re=Kt.y,Me=Kt.z,we=xe.x,Ie=xe.y,Qe=xe.z;const vn=(J-Se)*Bt+(ct-Me)*Pt,gn=(ut-we)*Bt+(Lt-Qe)*Pt;(vn<=.005||gn<=.005)&&($t=!1)}if(!$t){const vn=ht*.5;Se=G-kt*vn,Me=et-wt*vn,we=G+kt*vn,Qe=et+wt*vn;const gn=t?t(G,et):K,sn=t?Math.max(0,K-gn-.016):0;re=A(Se,Me,K,sn),Ie=A(we,Qe,K,sn)}const F=U*4,Wt=F*3,St=F*2;o[Wt]=Se,o[Wt+1]=re,o[Wt+2]=Me,o[Wt+3]=we,o[Wt+4]=Ie,o[Wt+5]=Qe,o[Wt+6]=ut,o[Wt+7]=Dt,o[Wt+8]=Lt,o[Wt+9]=J,o[Wt+10]=ne,o[Wt+11]=ct;const Tt=Math.max(.01,Math.hypot(we-Se,Qe-Me)),le=Math.max(.01,Et);a[St]=0,a[St+1]=Tt,a[St+2]=Tt,a[St+3]=Tt,a[St+4]=le,a[St+5]=le,a[St+6]=0,a[St+7]=le,r[F]=_e,r[F+1]=_e,r[F+2]=Mt,r[F+3]=Mt;const ce=$t?Nt:0;c[F]=ce,c[F+1]=ce,c[F+2]=se,c[F+3]=se;const Ye=oe?1:0;return u[F]=Ye,u[F+1]=Ye,u[F+2]=Ye,u[F+3]=Ye,f[F]=de,f[F+1]=de,f[F+2]=me,f[F+3]=me,pe&&pe.set(J,ne,ct),ke&&ke.set(ut,Dt,Lt),D===0&&(I=U),D=Math.min(e,D+1),U=(U+1)%e,!0}function N(G){if(P.uniforms.uTime.value=G,D>0){const K=D>=e,et=K?0:I,q=K?e:Math.min(D,e-I),vt=K?0:D-q;for(let X=0;X<L.length;X++){const ht=L[X],Et=4*ht.itemSize;ht.clearUpdateRanges(),ht.addUpdateRange(et*Et,q*Et),vt>0&&ht.addUpdateRange(0,vt*Et),ht.needsUpdate=!0}D=0,I=-1}}function W(G,K){G&&P.uniforms.uFogColor.value.copy(G),K&&P.uniforms.uTint.value.copy(K)}return{mesh:y,addTrailSegment:w,update:N,setTimeColors:W}}const M1=`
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
`,y1=`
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
`;function S1(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),r=new Float32Array(t),c=new Float32Array(t),u=new Float32Array(t);a.fill(-1e3),r.fill(.5);const f=new ti,d=(N,W)=>{const G=new qe(N,W);return G.setUsage(Mo),G},m=d(s,3),g=d(o,3),M=d(a,1),S=d(r,1),_=d(c,1),p=d(u,1);f.setAttribute("position",m),f.setAttribute("aVel",g),f.setAttribute("aBirth",M),f.setAttribute("aLife",S),f.setAttribute("aSize",_),f.setAttribute("aAlpha",p),f.boundingSphere=new Yo(new v(0,35,0),340);const T=new zs({vertexShader:M1,fragmentShader:y1,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!0,depthWrite:!1}),P=new Wp(f,T);P.name="SnowSprayParticles",P.frustumCulled=!1,P.renderOrder=3;let y=0,U=-1,I=0;const D=[m,g,M,S,_,p];function L(N,W,G,K,et,q,vt,X,ht,Et){const Nt=y,se=Nt*3;s[se]=N,s[se+1]=W,s[se+2]=G,o[se]=K,o[se+1]=et,o[se+2]=q,a[Nt]=Et,r[Nt]=X,c[Nt]=vt,u[Nt]=ht,I===0&&(U=y),I=Math.min(t,I+1),y=(y+1)%t}function A(N,W){if(T.uniforms.uTime.value=N,W>0&&(T.uniforms.uViewportH.value=W),I>0){const G=I>=t,K=G?0:U,et=G?t:Math.min(I,t-U),q=G?0:I-et;for(let vt=0;vt<D.length;vt++){const X=D[vt],ht=X.itemSize;X.clearUpdateRanges(),X.addUpdateRange(K*ht,et*ht),q>0&&X.addUpdateRange(0,q*ht),X.needsUpdate=!0}I=0,U=-1}}function w(N,W){N&&T.uniforms.uFogColor.value.copy(N),W&&T.uniforms.uTint.value.copy(W)}return{points:P,emit:L,update:A,setTimeColors:w,maxDist:e}}function rr(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let a=0,r=0;for(const u of i){const f=u.attributes.position.count;if(n.set(u.attributes.position.array,a*3),s.set(u.attributes.normal.array,a*3),u.index){const d=u.index.array;for(let m=0;m<d.length;m++)o[r+m]=d[m]+a;r+=d.length}else{for(let d=0;d<f;d++)o[r+d]=a+d;r+=f}a+=f}const c=new ti;return c.setAttribute("position",new qe(n,3)),c.setAttribute("normal",new qe(s,3)),c.setIndex(new qe(o,1)),c}function Jh(i){let t=0,e=0;for(const f of i)t+=f.attributes.position.count,e+=f.index?f.index.count:f.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Uint32Array(e);let r=0,c=0;for(const f of i){const d=f.attributes.position.count;if(n.set(f.attributes.position.array,r*3),s.set(f.attributes.normal.array,r*3),o.set(f.attributes.color.array,r*3),f.index){const m=f.index.array;for(let g=0;g<m.length;g++)a[c+g]=m[g]+r;c+=m.length}else{for(let m=0;m<d;m++)a[c+m]=r+m;c+=d}r+=d}const u=new ti;return u.setAttribute("position",new qe(n,3)),u.setAttribute("normal",new qe(s,3)),u.setAttribute("color",new qe(o,3)),u.setIndex(new qe(a,1)),u}function w1(i,t,e,n,s,o){const a=new Be(t,e,n);a.applyMatrix4(o);const r=a.attributes.position.count,c=new Float32Array(r*3);for(let u=0;u<r;u++)c[u*3]=s.r,c[u*3+1]=s.g,c[u*3+2]=s.b;a.setAttribute("color",new qe(c,3)),i.push(a)}function Bl(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;return i.setAttribute("color",new qe(n,3)),i}function lr(i,t,e,n,s,o=null){const a=new Be(t,e,n);a.applyMatrix4(s),o&&Bl(a,o),i.push(a)}function b1(i,t,e,n,s,o,a=null){const r=t*.5,c=e*.5,u=s+n,f=new Float32Array([-r,s,c,-r,u,0,-r,s,-c,r,s,-c,r,u,0,r,s,c]),d=new ti;d.setAttribute("position",new qe(f,3)),d.computeVertexNormals(),d.applyMatrix4(o),a&&Bl(d,a),i.push(d)}function E1(i,t,e,n,s,o,a,r=null){const c=[[0,e,s],[t,e,o],[t,0,s],[t,-e,o],[0,-e,s],[-t,-e,o],[-t,0,s],[-t,e,o]],u=[];for(let d=0;d<8;d++){const[m,g,M]=c[d],[S,_,p]=c[(d+1)%8];u.push(m,n,g,S,n,_,S,p,_,m,n,g,S,p,_,m,M,g)}const f=new ti;f.setAttribute("position",new ui(u,3)),f.computeVertexNormals(),f.applyMatrix4(a),r&&Bl(f,r),i.push(f)}function hp(i,t,e,n,s,o,a,r,c=null){const u=n+o,f=u+a,d=n,m=n+a,g=n+s,M=g+a,S=[[0,e,d,m],[t,e,g,M],[t,0,d,m],[t,-e,g,M],[0,-e,d,m],[-t,-e,g,M],[-t,0,d,m],[-t,e,g,M]],_=[];for(let T=0;T<8;T++){const[P,y,U,I]=S[T],[D,L,A,w]=S[(T+1)%8];_.push(0,f,0,P,I,y,D,w,L),_.push(0,u,0,D,A,L,P,U,y),_.push(P,U,y,D,A,L,D,w,L,P,U,y,D,w,L,P,I,y)}const p=new ti;p.setAttribute("position",new ui(_,3)),p.computeVertexNormals(),p.applyMatrix4(r),c&&Bl(p,c),i.push(p)}function cr(i,t,e,n,s,o=5,a=null){const r=new v().subVectors(e,t),c=r.length();if(c<1e-4)return;const u=new Ei(s,n,c,o),f=new v().addVectors(t,e).multiplyScalar(.5),d=new Di().setFromUnitVectors(new v(0,1,0),r.normalize());u.applyMatrix4(new Sn().compose(f,d,new v(1,1,1))),a&&Bl(u,a),i.push(u)}const T1=`
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,A1=`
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
`;function C1(i,t){const e=i.points||[];if(e.length<2)return{mesh:null,mat:null};const n=(i.width_u||.28)*.5,s=e.length,o=new Float32Array(s*2*3),a=new Float32Array(s*2*2),r=new Uint16Array((s-1)*6);let c=0;for(let m=0;m<s;m++){const g=e[m],M=e[Math.max(0,m-1)],S=e[Math.min(s-1,m+1)];m>0&&(c+=Math.hypot(g[0]-M[0],g[2]-M[2]));const _=S[0]-M[0],p=S[2]-M[2],T=Math.hypot(_,p)||1,P=-p/T,y=_/T,U=g[0]-P*n,I=g[2]-y*n,D=g[0]+P*n,L=g[2]+y*n,A=t(g[0],g[2]),w=t(g[0]-P*n*.45,g[2]-y*n*.45),N=t(g[0]+P*n*.45,g[2]+y*n*.45),W=Math.max(g[1],A+.042,Math.max(w,N)+.015),G=m*2;if(o[G*3]=U,o[G*3+1]=W,o[G*3+2]=I,o[(G+1)*3]=D,o[(G+1)*3+1]=W,o[(G+1)*3+2]=L,a[G*2]=0,a[G*2+1]=c,a[(G+1)*2]=1,a[(G+1)*2+1]=c,m<s-1){const K=m*6;r[K]=G,r[K+1]=G+1,r[K+2]=G+3,r[K+3]=G,r[K+4]=G+3,r[K+5]=G+2}}const u=new ti;u.setAttribute("position",new qe(o,3)),u.setAttribute("aUv",new qe(a,2)),u.setIndex(new qe(r,1)),u.computeVertexNormals();const f=new zs({vertexShader:T1,fragmentShader:A1,uniforms:{uTime:{value:0},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!0,depthWrite:!1,side:Io,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new Je(u,f);return d.name="MountainSpring",{mesh:d,mat:f}}const P1=`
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
`,R1=`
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
`;function L1(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new cl(1,1),s=new n_;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),a=new Float32Array(e),r=new Float32Array(e);let c=0;for(let d=0;d<i.length;d++){const m=i[d];for(let g=0;g<t;g++)o[c*3]=m.x,o[c*3+1]=m.y,o[c*3+2]=m.z,a[c]=(g/t+d*.173%1)%1,r[c]=(d*19+g*37)%97/97,c++}s.setAttribute("aOrigin",new gs(o,3)),s.setAttribute("aPhase",new gs(a,1)),s.setAttribute("aSeed",new gs(r,1)),s.boundingSphere=new Yo(new v(0,35,0),340);const u=new zs({vertexShader:P1,fragmentShader:R1,uniforms:{uTime:{value:0},uFogColor:{value:new xt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new xt("#ffffff")}},transparent:!0,depthWrite:!1}),f=new Je(s,u);return f.name="HutChimneySmoke",f.frustumCulled=!1,f.renderOrder=3,{mesh:f,mat:u}}function I1(i,t,e,n=null,s={}){const o=!!(s!=null&&s.enableExpHutBreak),a=new Ts;a.name="TrostianLandmarks";const r=[],c=[],u=[],f=[],d=[],m=[],g=[],M=[],S=[],_=new Di,p=new v(1,1,1),T=new Sn;new v;const P=new Xs,y=["#563d2b","#4d3727","#5f4430","#483426"].map(E=>new xt(E)),U=new xt("#3d3834"),I=new xt("#2e2118"),D=new xt,L=new xt,A=i.huts||[],w=E=>{let Y=0;for(let zt=0;zt<E.length;zt++)Y+=E[zt].attributes.position.count;return Y};for(let E=0;E<A.length;E++){const Y=o?w(r):0,zt=o?w(c):0,Bt=o?w(u):0,Pt=o?w(f):0;try{const kt=A[E],[wt,,C]=kt.pos,b=e(wt,C),O=kt.length_u,J=kt.width_u,ct=kt.height_u,ut=kt.yaw||0;D.copy(y[E%y.length]),L.copy(D).multiplyScalar(.86);const Lt=new Sn().compose(new v(wt,b,C),_.setFromAxisAngle(new v(0,1,0),ut),p),Q=(Tt,le,ce,Ye,vn,gn,sn,Yn=0,mi=0,qs=0,vs=null)=>{P.set(Yn,mi,qs,"YXZ"),T.compose(new v(le,ce,Ye),new Di().setFromEuler(P),p),T.premultiply(Lt),lr(Tt,vn,gn,sn,T,vs)};if(kt.roof_style==="inverted"){Q(r,0,-.24,0,O*1.02,.58,J*1.02,0,0,0,U),Q(r,0,ct*.5+.03,0,O*.96,ct,J*.96,0,0,0,D);const Tt=O*.48,le=J*.48,ce=1.18,Ye=Tt*ce,vn=le*ce,gn=ct+.02,sn=.32,Yn=.09,mi=1/ce,qs=gn+(1-mi)*Yn,vs=qs+mi*sn;E1(r,Tt,le,ct+.02,qs,vs,Lt,D),hp(r,Ye,vn,gn-.01,sn,Yn,.045,Lt,L),hp(u,Ye*1.03,vn*1.03,gn+.032,sn,Yn,.058,Lt);const Zn=.46,Vi=.36,Pi=J*.72,ri=O*.48+Zn*.5-.03,gi=-J*.08,Bi=.26,Oi=(Zn+.12)/Math.cos(Bi),Kn=Vi+.05;Q(r,ri,-.22,gi,Zn*1.04,.56,Pi*1.04,0,0,0,U),Q(r,ri,Vi*.5+.03,gi,Zn,Vi,Pi,0,0,0,D),Q(r,ri+.02,Kn,gi,Oi,.036,Pi*1.12,0,0,-Bi,L),Q(u,ri+.02,Kn+.036,gi,Oi*1.04,.05,Pi*1.14,0,0,-Bi);const In=ct*.68+.03;for(const R of[-O*.31,-O*.15])Q(f,R,In,J*.485,.17,.14,.02);for(const R of[O*.11,O*.24,O*.37])Q(f,R,In,J*.485,.11,.11,.02);for(const R of[-O*.28,0,O*.28])Q(f,R,In,-J*.485,.15,.13,.02);Q(r,-O*.25,ct*.26+.03,J*.485,.38,ct*.46,.03,0,0,0,I),Q(r,ri,Vi*.38+.03,gi+Pi*.505,.14,Vi*.68,.025,0,0,0,I);const Ms=O*.24,As=-J*.2,Ns=Math.abs(Ms)/Ye,Ui=Math.abs(As)/vn,zi=gn+(1-Math.max(Ns,Ui))*Yn+Math.min(Ns,Ui)*sn+.16;Q(c,Ms,zi,As,.065,.28,.065),kt.has_smoke!==!1&&S.push(new v(Ms,zi+.16,As).applyMatrix4(Lt));continue}Q(r,0,-.22,0,O*1.02,.56,J*1.02,0,0,0,U),Q(r,0,ct*.5+.03,0,O*.96,ct,J*.96,0,0,0,D);const Ft=.5,ne=J*.62,Dt=Math.sin(Ft)*ne*.5,$t=Math.cos(Ft)*ne*.5,Se=ct+.02+Dt;b1(r,O*.96,J*.96,Dt*1.9,ct+.02,Lt,D),Q(r,0,Se,-$t,O*1.12,.04,ne,-Ft,0,0,L),Q(r,0,Se,$t,O*1.12,.04,ne,Ft,0,0,L),Q(u,0,Se+.038,-$t,O*1.14,.055,ne*1.04,-Ft,0,0),Q(u,0,Se+.038,$t,O*1.14,.055,ne*1.04,Ft,0,0),Q(u,0,ct+.05+Dt*2,0,O*1.14,.055,.1);const re=Math.min(.18,O*.22),Me=Math.min(.16,ct*.34),we=ct*.55+.03,Ie=O>1.1?2:1;for(let Tt=0;Tt<Ie;Tt++){const le=Ie===1?O*.18:Tt===0?-O*.24:O*.24;Q(f,le,we,J*.485,re,Me,.02),Q(f,le,we,-J*.485,re,Me,.02)}const Qe=Ie===2?0:-O*.18;Q(r,Qe,ct*.34+.03,J*.485,Math.min(.16,O*.18),ct*.58,.025,0,0,0,I);const F=O*.22,Wt=Se+Dt+.1,St=-J*.14;Q(c,F,Wt,St,.065,.28,.065),kt.has_smoke!==!1&&S.push(new v(F,Wt+.16,St).applyMatrix4(Lt))}finally{o&&(d[E]={wood:[Y,w(r)],dark:[zt,w(c)],snow:[Bt,w(u)],win:[Pt,w(f)]})}}const N=i.mid_station;if(N!=null&&N.platform_pos||N!=null&&N.board_pos){const[E,,Y]=N.platform_pos||N.board_pos,zt=N.platform_width_u||1,Bt=N.platform_depth_u||.72,Pt=.48,kt=N.platform_yaw??.29,wt=e(E,Y)+.14,C=new Be(zt,Pt,Bt),b=a1(n),O=new Je(C,b);O.name="MidStationPlatform",O.position.set(E,wt-Pt*.5,Y),O.rotation.y=kt,O.castShadow=!0,O.receiveShadow=!0,a.add(O)}if(i.radio_tower){const E=i.radio_tower,[Y,,zt]=E.pos,Bt=e(Y,zt),Pt=E.height_u||5,kt=E.base_half_u||.34,wt=.09,C=6,b=(Lt,Q,Ft)=>{const ne=ue.lerp(kt,wt,Lt);return new v(Y+Q*ne,Bt+Lt*Pt,zt+Ft*ne)},O=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[Lt,Q]of O){const Ft=new v(Y+Lt*(kt+.03),Bt-.35,zt+Q*(kt+.03)),ne=b(1,Lt,Q);cr(m,Ft,ne,.032,.02,5)}for(let Lt=0;Lt<C;Lt++){const Q=Lt/C,Ft=(Lt+1)/C;for(let ne=0;ne<4;ne++){const[Dt,$t]=O[ne],[Se,re]=O[(ne+1)%4],Me=b(Q,Dt,$t),we=b(Q,Se,re),Ie=b(Ft,Dt,$t),Qe=b(Ft,Se,re);cr(m,Ie,Qe,.016,.016,4),cr(m,Me,Qe,.012,.012,4),cr(m,we,Ie,.012,.012,4)}}for(const Lt of[.78,.94]){const Q=Bt+Pt*Lt,Ft=ue.lerp(kt,wt,Lt)*2.55;T.makeTranslation(Y,Q,zt),lr(m,Ft,.03,Ft,T);const ne=Lt>.9?4:3;for(let Dt=0;Dt<ne;Dt++){const $t=Dt/ne*Math.PI*2+Lt,Se=Ft*.52;T.compose(new v(Y+Math.cos($t)*Se,Q+.14,zt+Math.sin($t)*Se),_.setFromAxisAngle(new v(0,1,0),-$t),p),lr(g,.04,.24,.08,T)}}cr(m,new v(Y,Bt+Pt,zt),new v(Y,Bt+Pt+.68,zt),.018,.008,5),T.makeTranslation(Y+.56,Bt+.12,zt+.36),lr(m,.38,.34,.32,T);const J=new Fl(.036,8,6),ct=new Gn({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),ut=new Je(J,ct);ut.position.set(Y,Bt+Pt+.69,zt),a.add(ut),a.userData.beaconMat=ct}if(i.bridge){const E=i.bridge,Y=new v(...E.p0),zt=new v(...E.p1),Bt=new v().subVectors(zt,Y),Pt=Math.hypot(Bt.x,Bt.z),kt=new v(Bt.x/Pt,0,Bt.z/Pt),wt=new v(-kt.z,0,kt.x),C=Math.atan2(kt.x,kt.z),b=E.width_u||.3,O=b*.5,J=Math.max(Y.y,zt.y),ct=new v((Y.x+zt.x)*.5,J,(Y.z+zt.z)*.5),ut=new Di().setFromAxisAngle(new v(0,1,0),C),Lt=new xt("#5c4330");T.compose(new v(ct.x,J,ct.z),ut,p),lr(r,b,.055,Pt,T,Lt),T.compose(new v(ct.x,J+.042,ct.z),ut,p),lr(u,b*.88,.032,Pt,T);const Q=(ne,Dt=0,$t=0)=>new v(ue.lerp(Y.x,zt.x,ne)+wt.x*Dt,J+$t,ue.lerp(Y.z,zt.z,ne)+wt.z*Dt),Ft=.14;for(const ne of[-1,1]){const Dt=ne*(O-.014);for(let $t=0;$t<5;$t++){const Se=.06+$t/4*.88;cr(r,Q(Se,Dt,-.02),Q(Se,Dt,Ft),.013,.013,4,Lt)}cr(r,Q(.06,Dt,Ft),Q(.94,Dt,Ft),.012,.012,4,Lt)}}const W=[],G=[],K=[],et=new xt,q=i.cars||[];for(let E=0;E<q.length;E++){const Y=q[E],zt=E===1||E===2,[Bt,,Pt]=Y.pos,kt=Y.yaw||0,wt=Y.length_u||.45,C=Y.width_u||.19,b=Y.height_u||.18,O=Math.sin(kt),J=Math.cos(kt),ct=J,ut=-O,Lt=e(Bt,Pt),Q=e(Bt+O*.18,Pt+J*.18),Ft=e(Bt-O*.18,Pt-J*.18),ne=e(Bt+ct*.08,Pt+ut*.08),Dt=e(Bt-ct*.08,Pt-ut*.08),$t=Math.atan2(Ft-Q,.36),Se=Math.atan2(ne-Dt,.16),re=Math.max(Lt,.5*(Q+Ft),.5*(Dt+ne));P.set($t,kt,Se,"YXZ");const Me=new Sn().compose(new v(Bt,re,Pt),_.setFromEuler(P),p),we=(St,Tt,le,ce,Ye,vn,gn,sn=!1)=>{T.makeTranslation(Tt,le,ce),T.premultiply(Me),sn?w1(St,Ye,vn,gn,et,T):lr(St,Ye,vn,gn,T)},Ie=zt?W:M,Qe=zt?G:c,F=zt?K:f;et.set(Y.color||"#4a5d42"),we(Ie,0,b*.42,0,C,b*.48,wt,!0),we(Ie,0,b*.8,-wt*.07,C*.88,b*.38,wt*.54,!0),we(Qe,0,b*.78,-wt*.07,C*.9,b*.24,wt*.5);const Wt=b*.36;for(const St of[-1,1])for(const Tt of[-1,1])we(Qe,St*(C*.46),Wt*.44,Tt*(wt*.31),C*.14,Wt,Wt*1.15);we(u,0,b*1.005,-wt*.07,C*.82,.018,wt*.48);for(const St of[-1,1])we(F,St*(C*.32),b*.44,wt*.505,C*.18,b*.14,.015)}let vt=null;if(r.length>0){const E=new Gn({color:16777215,vertexColors:!0,roughness:.86,metalness:.02});vt=new Je(Jh(r),E),vt.castShadow=!0,vt.receiveShadow=!0,a.add(vt)}let X=null,ht=null;c.length>0&&(X=new Gn({color:2959654,roughness:.88,metalness:.12}),ht=new Je(rr(c),X),ht.castShadow=!0,ht.receiveShadow=!0,a.add(ht));let Et=null;if(u.length>0){const E=new Gn({color:15857404,roughness:.62,metalness:.02});Et=new Je(rr(u),E),Et.castShadow=!0,Et.receiveShadow=!0,a.add(Et)}let Nt=null,se=null;if(f.length>0&&(Nt=new Gn({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3}),se=new Je(rr(f),Nt),a.add(se)),m.length>0){const E=t||new Gn({color:8423826,roughness:.62,metalness:.45}),Y=new Je(rr(m),E);Y.castShadow=!0,Y.receiveShadow=!0,a.add(Y)}if(g.length>0){const E=new Gn({color:13357786,roughness:.45,metalness:.2}),Y=new Je(rr(g),E);Y.castShadow=!0,a.add(Y)}let _e=null;if(M.length>0){_e=new Gn({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const E=new Je(Jh(M),_e);E.castShadow=!0,E.receiveShadow=!0,a.add(E)}const Mt=new Ts;if(Mt.name="WinterOnlyCars",W.length>0&&_e){const E=new Je(Jh(W),_e);E.castShadow=!0,E.receiveShadow=!0,Mt.add(E)}if(G.length>0&&X){const E=new Je(rr(G),X);E.castShadow=!0,E.receiveShadow=!0,Mt.add(E)}if(K.length>0&&Nt){const E=new Je(rr(K),Nt);Mt.add(E)}a.add(Mt);let oe=null;if(i.stream){const E=C1(i.stream,e);E.mesh&&(a.add(E.mesh),oe=E.mat)}let de=null,me=null;if(S.length>0){const E=L1(S);E.mesh&&(a.add(E.mesh),me=E.mesh,de=E.mat)}function Kt(E){if(oe&&(oe.uniforms.uTime.value=E),de&&(de.uniforms.uTime.value=E),a.userData.beaconMat){const Y=.7+1.3*Math.max(0,Math.sin(E*2.8));a.userData.beaconMat.emissiveIntensity=Y}}function xe(E){Nt&&(Nt.emissiveIntensity=E)}function pe(E,Y){oe&&(E&&oe.uniforms.uFogColor.value.copy(E),Y&&oe.uniforms.uTint.value.copy(Y)),de&&(E&&de.uniforms.uFogColor.value.copy(E),Y&&de.uniforms.uTint.value.copy(Y))}function ke(E){Et&&(Et.visible=!!E)}function ae(E){const Y=E==="summer";me&&(me.visible=!Y),Mt.visible=!Y}function Te(E){if(!o)return;const Y=d[E];if(!Y)return;const zt=(Bt,Pt)=>{if(!Bt||!Pt||Pt[1]<=Pt[0])return;const kt=Bt.geometry.attributes.position;kt.array.fill(0,Pt[0]*3,Pt[1]*3),kt.needsUpdate=!0};zt(vt,Y.wood),zt(ht,Y.dark),zt(Et,Y.snow),zt(se,Y.win)}return{group:a,updateLandmarks:Kt,setNightGlow:xe,setTimeColors:pe,setSnowVisible:ke,setSeason:ae,hideHut:Te}}function D1(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function U1(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function up(i,t,e){return i+U1(t-i)*e}function Pc(i,t,e,n,s,o){const a=new Ts;a.position.set(e,s,n);const r=o?.054:.058,c=new Be(.028,r,o?.03:.038);c.translate(0,-r*.5,0);const u=new Je(c,i);u.castShadow=!0,u.receiveShadow=!0,a.add(u);const f=new Ts;f.position.set(0,-r,o?0:-.004),a.add(f);const d=o?.048:.05,m=new Be(.022,d,.024);m.translate(0,-d*.5,0);const g=new Je(m,t);g.castShadow=!0,g.receiveShadow=!0,f.add(g);const M=new Be(.025,.016,.034);M.translate(0,-d-.004,.008);const S=new Je(M,t);return S.castShadow=!0,f.add(S),{hip:a,knee:f,meshes:[u,g,S]}}function z1(){const i=new Ts;i.name="MountainDog";const t=new Gn({color:"#b87c3c",roughness:.78,metalness:.03}),e=new Gn({color:"#4b311d",roughness:.8,metalness:.03}),n=new Gn({color:"#e0c294",roughness:.82,metalness:.02}),s=new Gn({color:"#121114",roughness:.45,metalness:.08}),o=new Gn({color:"#8c1f1f",roughness:.55,metalness:.08}),a=new ea({colorWrite:!1,depthWrite:!1}),r=.108,c=new Ts;c.position.set(0,r,0),i.add(c);const u=[],f=Te=>(Te.castShadow=!0,Te.receiveShadow=!0,u.push(Te),Te),d=new Je(new Fl(.24,8,6),a);d.position.set(0,.035,.01),c.add(d),u.push(d);const m=new Be(.098,.086,.132),g=f(new Je(m,t));g.position.set(0,.006,.048),c.add(g);const M=new Be(.09,.07,.052),S=f(new Je(M,n));S.position.set(0,-.005,.098),c.add(S);const _=new Be(.084,.076,.122),p=f(new Je(_,t));p.position.set(0,.008,-.058),c.add(p);const T=new Be(.092,.02,.142),P=f(new Je(T,e));P.position.set(0,.044,-.008),c.add(P);const y=new Ts;y.position.set(0,.038,.096),c.add(y);const U=new Ei(.034,.046,.068,6);U.rotateX(.42);const I=f(new Je(U,t));I.position.set(0,.022,.015),y.add(I);const D=new Ei(.039,.042,.018,7);D.rotateX(.42);const L=f(new Je(D,o));L.position.set(0,.02,.016),y.add(L);const A=new Be(.07,.06,.072),w=f(new Je(A,t));w.position.set(0,.06,.038),y.add(w);const N=new Be(.042,.022,.06),W=f(new Je(N,n));W.position.set(0,.042,.088),y.add(W);const G=new Be(.04,.022,.058),K=f(new Je(G,e));K.position.set(0,.056,.088),y.add(K);const et=f(new Je(new Be(.021,.016,.016),s));et.position.set(0,.056,.118),y.add(et);const q=new Lo(.022,.056,3);q.scale(1,1,.45),q.rotateZ(.2),q.rotateX(.14);const vt=f(new Je(q,t));vt.position.set(-.025,.11,.03),y.add(vt);const X=new Lo(.013,.026,3);X.scale(1,1,.45),X.rotateZ(.2),X.rotateX(.14);const ht=f(new Je(X,e));ht.position.set(-.029,.126,.032),y.add(ht);const Et=new Lo(.022,.056,3);Et.scale(1,1,.45),Et.rotateZ(-.2),Et.rotateX(.14);const Nt=f(new Je(Et,t));Nt.position.set(.025,.11,.03),y.add(Nt);const se=new Lo(.013,.026,3);se.scale(1,1,.45),se.rotateZ(-.2),se.rotateX(.14);const _e=f(new Je(se,e));_e.position.set(.029,.126,.032),y.add(_e);const Mt=new Ts;Mt.position.set(0,.032,-.112),c.add(Mt);const oe=new Lo(.022,.105,5);oe.rotateX(-Math.PI*.5+.55),oe.translate(0,.025,-.042);const de=f(new Je(oe,t));Mt.add(de);const me=new Lo(.015,.046,5);me.rotateX(-Math.PI*.5+.72),me.translate(0,.052,-.088);const Kt=f(new Je(me,e));Mt.add(Kt);const xe=Pc(t,n,-.036,.08,-.012,!0),pe=Pc(t,n,.036,.08,-.012,!0),ke=Pc(t,n,-.033,-.084,-.01,!1),ae=Pc(t,n,.033,-.084,-.01,!1);for(const Te of[xe,pe,ke,ae])c.add(Te.hip),u.push(...Te.meshes);return{root:i,bodyPivot:c,headPivot:y,tailPivot:Mt,legs:{fl:xe,fr:pe,bl:ke,br:ae},pickableMeshes:u,baseBodyY:r}}function N1({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:a=null}){var ke,ae,Te;const c=new Map,u=(E,Y)=>E+2048<<14^Y+2048;if(n&&n.length>=3)for(let E=0;E<n.length;E+=3){const Y=n[E],zt=n[E+1],Bt=Math.max(.24,n[E+2]*.56),Pt=Math.floor(Y/2),kt=Math.floor(zt/2),wt=u(Pt,kt);let C=c.get(wt);C||(C=[],c.set(wt,C)),C.push({x:Y,z:zt,r:Bt})}const f=[];if(e!=null&&e.huts)for(const E of e.huts){if(!E.pos)continue;const Y=Math.hypot(E.length_u||1,E.width_u||.7)*.5+.28;f.push({x:E.pos[0],z:E.pos[2],r:Y})}if((ke=e==null?void 0:e.radio_tower)!=null&&ke.pos){const E=e.radio_tower.pos;f.push({x:E[0],z:E[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((ae=e==null?void 0:e.mid_station)!=null&&ae.board_pos){const E=e.mid_station.board_pos;f.push({x:E[0],z:E[2],r:.65})}if(t)for(const E of t)for(const Y of E.pylons||[])Y.pos&&f.push({x:Y.pos[0],z:Y.pos[2],r:Y.is_station?.65:.34});function d(E,Y,zt=.2){const Bt=Math.floor(E/2),Pt=Math.floor(Y/2);for(let kt=-1;kt<=1;kt++)for(let wt=-1;wt<=1;wt++){const C=c.get(u(Bt+kt,Pt+wt));if(C)for(let b=0;b<C.length;b++){const O=C[b];if(Math.hypot(E-O.x,Y-O.z)<O.r+zt)return!1}}for(let kt=0;kt<f.length;kt++){const wt=f[kt];if(Math.hypot(E-wt.x,Y-wt.z)<wt.r+zt)return!1}return!0}const m=[];for(const E of t||[]){const Y=E.id===1?!Wu.CENTER_1:E.id===8?!Wu.CENTER_2:!!E.inactive;if(E.type!=="chair_lift"&&E.type!=="rope_tow"&&!Y&&E.bot_3&&m.push(new v(E.bot_3[0],E.bot_3[1],E.bot_3[2])),(Te=E.mid_station)!=null&&Te.board_pos){const zt=E.mid_station.board_pos;m.push(new v(zt[0],zt[1],zt[2]))}}const g=[];for(const E of(i==null?void 0:i.routes)||[]){if(E.from_lift!==1&&E.to_lift!==1)continue;const Y=E.points||[];for(let zt=0;zt<Y.length;zt+=2){const Bt=Y[zt];if(Bt[1]>=55.5&&Bt[0]>=-80.5&&Bt[0]<=-60&&Bt[2]>=50&&Bt[2]<=63){const Pt=zt>0?Y[zt-1]:Y[Math.min(Y.length-1,zt+1)],kt=zt+1<Y.length?Y[zt+1]:Bt,wt=kt[0]-Pt[0],C=kt[2]-Pt[2],b=Math.hypot(wt,C)||1,O=-C/b,J=wt/b,ct=Bt[3]??.24,ut=Bt[4]??ct,Lt=[0];(ct>.6||ut>.6)&&Lt.push(-Math.min(ct*.55,1.4),Math.min(ut*.55,1));for(const Q of Lt){const Ft=Bt[0]+O*Q,ne=Bt[2]+J*Q,Dt=s(Ft,ne);Dt>=55.5&&d(Ft,ne,.25)&&g.push(new v(Ft,Dt,ne))}}}}if(g.length===0){const E=s(-69,56.8);g.push(new v(-69,E,56.8))}let M=g[0],S=1/0;for(const E of g){const Y=(E.x+71.5)*(E.x+71.5)+(E.z-57.5)*(E.z-57.5);Y<S&&(S=Y,M=E)}const _=z1(),p=M.clone();p.y=s(p.x,p.z),_.root.position.copy(p);const T=1.22,P=T*.25,y=T*.5,U=4,I=6,D=7.5;let L="PATROLLING",A=P,w=1.2,N=0,W=0,G=0,K=0,et=0,q=g[Math.floor(Math.random()*g.length)].clone(),vt=0,X=0,ht=null;const Et=new v;function Nt(E,Y,zt=null){let Bt=null,Pt=Y*Y;for(let kt=0;kt<E.length;kt++){const wt=E[kt];if(wt===zt||wt.state!=="SKIING"||wt.isGhost||wt.isPedestrian)continue;const C=wt.pos.x-p.x,b=wt.pos.z-p.z,O=C*C+b*b;O<Pt&&(Pt=O,Bt=wt)}return Bt}function se(){let E=g[Math.floor(Math.random()*g.length)];for(let Y=0;Y<6;Y++){const zt=g[Math.floor(Math.random()*g.length)];if(zt.distanceToSquared(p)>4){E=zt;break}}q.copy(E),X=0}function _e(){if(p.y<25.5)return!0;for(let E=0;E<m.length;E++){const Y=m[E],zt=p.x-Y.x,Bt=p.z-Y.z;if(zt*zt+Bt*Bt<D*D)return!0}return!1}function Mt(E,Y){let zt=E-p.x,Bt=Y-p.z;const Pt=Math.hypot(zt,Bt)||1;let kt=zt/Pt,wt=Bt/Pt,C=0,b=0;const O=(Lt,Q,Ft)=>{const ne=p.x-Lt,Dt=p.z-Q,$t=Math.hypot(ne,Dt)||.001,Se=Ft+.16,re=Se+.85;if($t<re){const Me=ne/$t,we=Dt/$t,Ie=Math.pow((re-$t)/(re-Se+.25),1.6)*2.2,Qe=-we,F=Me,Wt=Qe*kt+F*wt>=0?1:-1;C+=Me*Ie+Qe*Wt*Ie*1.15,b+=we*Ie+F*Wt*Ie*1.15}},J=Math.floor(p.x/2),ct=Math.floor(p.z/2);for(let Lt=-1;Lt<=1;Lt++)for(let Q=-1;Q<=1;Q++){const Ft=c.get(u(J+Lt,ct+Q));if(Ft)for(let ne=0;ne<Ft.length;ne++)O(Ft[ne].x,Ft[ne].z,Ft[ne].r)}for(let Lt=0;Lt<f.length;Lt++)O(f[Lt].x,f[Lt].z,f[Lt].r);kt+=C,wt+=b;const ut=Math.hypot(kt,wt)||1;return[kt/ut,wt/ut]}function oe(){const E=(Bt,Pt,kt)=>{const wt=p.x-Bt,C=p.z-Pt,b=Math.hypot(wt,C),O=kt+.12;if(b<O){const J=b>1e-4?wt/b:1,ct=b>1e-4?C/b:0;p.x=Bt+J*O,p.z=Pt+ct*O}},Y=Math.floor(p.x/2),zt=Math.floor(p.z/2);for(let Bt=-1;Bt<=1;Bt++)for(let Pt=-1;Pt<=1;Pt++){const kt=c.get(u(Y+Bt,zt+Pt));if(kt)for(let wt=0;wt<kt.length;wt++)E(kt[wt].x,kt[wt].z,kt[wt].r)}for(let Bt=0;Bt<f.length;Bt++)E(f[Bt].x,f[Bt].z,f[Bt].r)}function de(E,Y,zt){if(!a||!zt)return;const Bt=p.x-zt.x,Pt=p.y-zt.y,kt=p.z-zt.z,wt=a.maxDist;if(Bt*Bt+Pt*Pt+kt*kt>wt*wt)return;const C=.72+.72*Math.max(0,Math.sin(W)),b=Math.min(1.45,A/T*1.25*C);et+=E*(42+110*b),et>14&&(et=14);const O=Math.floor(et);if(O<=0)return;et-=O;const J=Math.sin(w),ct=Math.cos(w),ut=ct,Lt=-J,Q=Math.cos(N),Ft=Math.sin(N),ne=-Q*J,Dt=Ft,$t=-Q*ct;for(let Se=0;Se<O;Se++){const re=(Se+.5)/O,Me=A*E*re,we=Y-E*re,Ie=.065+(Math.random()-.5)*.03,F=((Se&1)===0?-.045:.045)+(Math.random()-.5)*.045,Wt=p.x+J*Ie+ne*Me+ut*F,St=p.z+ct*Ie+$t*Me+Lt*F,Tt=s(Wt,St)+.012+Math.random()*.016,le=.24+Math.random()*.22+.24*b,ce=(Math.random()-.5)*.1,Ye=ne*le+ut*ce,vn=Dt*le+.06+Math.random()*.05,gn=$t*le+Lt*ce,sn=.058+.048*Math.min(1.2,b),Yn=.36+.36*Math.min(1.2,b),mi=Math.min(.56,.26+.26*b);a.emit(Wt,Tt,St,Ye,vn,gn,sn,Yn,mi,we)}}function me(E,Y,zt){const Bt=Math.min(1,zt/T),kt=L==="CHASING"&&Bt>.35?1:0,wt=L==="FORCE_RETURN"?1:0;G+=(kt-G)*Math.min(1,E*7),K+=(wt-K)*Math.min(1,E*6);const C=ue.lerp(7.5,16.5,G+K*.35);zt>.02&&(W+=E*C*(.45+.75*Bt));const b=D1(.02,.12,zt),O=(1-G)*Math.min(1,zt/Math.max(.05,P))*b,J=G*b,ct=Math.max(0,Math.sin(W))*.088*J,ut=Math.abs(Math.sin(W*2))*.012*O*(1-K*.3),Lt=Math.abs(Math.sin(W))*.024*K*(1-J);_.bodyPivot.position.y=_.baseBodyY+ct+ut+Lt;const Q=-Math.cos(W)*.25*J;_.bodyPivot.rotation.x=Q;const Ft=L==="PATROLLING"?.16+Math.sin(Y*2.1)*.06:0;_.headPivot.rotation.x=-Q*.62+Ft,_.headPivot.rotation.y=L==="PATROLLING"?Math.sin(Y*1.4)*.14:0;const ne=L==="CHASING"?13:4.5,Dt=L==="CHASING"?.42:.2;_.tailPivot.rotation.y=Math.sin(Y*ne)*Dt,_.tailPivot.rotation.x=ue.lerp(.15,-.28,J)+Math.sin(W)*.18*J;const $t={fl:W,br:W+.35,fr:W+Math.PI,bl:W+Math.PI+.35},Se={fl:W,fr:W+.48,bl:W+Math.PI+.15,br:W+Math.PI+.62},re=(Me,we,Ie)=>{const Qe=$t[we],F=Se[we],Wt=Math.sin(Qe)*(K>.3?.52:.36)*O,St=Math.sin(F)*.88*J;Me.hip.rotation.x=-(Wt+St);const Tt=Math.max(0,Math.cos(Qe))*.45*O,le=Math.max(0,Math.cos(F))*(Ie?.85:.72)*J;Me.knee.rotation.x=Ie?Tt+le:-(Tt*.7+le*.6)};re(_.legs.fl,"fl",!0),re(_.legs.fr,"fr",!0),re(_.legs.bl,"bl",!1),re(_.legs.br,"br",!1)}function Kt(E,Y,zt,Bt=null){let Pt=P,kt=q.x,wt=q.z,C=2;if(L==="PATROLLING"){const Lt=Nt(zt,U);if(Lt)ht=Lt,L="CHASING",vt=0;else{Pt=P,X+=E;const Q=Math.hypot(q.x-p.x,q.z-p.z),Ft=Math.max(18,Q/P+10);vt>0?(vt-=E,Pt=0):(Q<.5||X>Ft)&&(vt=.4+Math.random()*.9,se(),Pt=0)}}if(L==="CHASING")if(C=2.8,_e())ht=null,L="FORCE_RETURN",se();else if(!ht||ht.state==="RIDING"||ht.state==="QUEUE"||ht.state==="QUEUE_MID")ht=null,L="PATROLLING",se();else{const Lt=Math.hypot(ht.pos.x-p.x,ht.pos.z-p.z);if(Lt>I)ht=null,L="PATROLLING",se();else if(ht.state==="RESTING"||ht.state==="BRAKING"){const Q=Nt(zt,U,ht);Q?(ht=Q,Pt=T,kt=Q.pos.x+Math.sin(Q.yaw)*.35,wt=Q.pos.z+Math.cos(Q.yaw)*.35):Lt<=.72?(Pt=0,kt=ht.pos.x,wt=ht.pos.z):(Pt=Lt>1.2?T*.65:P*1.4,kt=ht.pos.x,wt=ht.pos.z)}else Pt=Lt<.55?T*.55:T,kt=ht.pos.x+Math.sin(ht.yaw)*.35,wt=ht.pos.z+Math.cos(ht.yaw)*.35}if(L==="FORCE_RETURN"){Pt=y,C=2.2;const Lt=Math.hypot(q.x-p.x,q.z-p.z);X+=E,(Lt<1.2||X>95)&&(L="PATROLLING",se()),kt=q.x,wt=q.z}if(A<Pt?A=Math.min(Pt,A+E*C):A=Math.max(Pt,A-E*Math.max(C,3)),A>.015){const[Lt,Q]=Mt(kt,wt),Ft=Math.atan2(Lt,Q);w=up(w,Ft,Math.min(1,E*(L==="CHASING"?9.5:6))),p.x+=Math.sin(w)*A*E,p.z+=Math.cos(w)*A*E,oe()}else if(L==="CHASING"&&ht){const Lt=Math.atan2(ht.pos.x-p.x,ht.pos.z-p.z);w=up(w,Lt,Math.min(1,E*6))}p.y=s(p.x,p.z);const b=Math.sin(w),O=Math.cos(w),J=s(p.x+b*.16,p.z+O*.16),ct=s(p.x-b*.16,p.z-O*.16),ut=Math.atan2(ct-J,.32);N+=(ut-N)*Math.min(1,E*10),o(p.x,p.z,Et),_.root.position.copy(p),_.root.rotation.order="YXZ",_.root.rotation.set(N,w,0),me(E,Y,A),L==="CHASING"&&A>T*.45&&de(E,Y,Bt)}function xe(){return L==="CHASING"&&ht?ht.state!=="SKIING"&&A<.08?`Waiting by Skier #${ht.id+1}`:`Chasing Skier #${ht.id+1}`:L==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function pe(){return{state:L,speed:A,speedPct:Math.round(A/T*100),pos:p.toArray(),preyId:ht?ht.id:null,preyDist:ht?Math.hypot(ht.pos.x-p.x,ht.pos.z-p.z):null}}return{group:_.root,pos:p,get yaw(){return w},pickableMeshes:_.pickableMeshes,update:Kt,getStatusText:xe,getStateSummary:pe}}function F1(i){const t=i?4:5,e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,u=.86*(.9+.2*(.5+.5*Math.sin(a*2.3+.7)));e.push(Math.sin(r)*u,-.18,Math.cos(r)*u)}for(let a=0;a<t;a++){const r=a/t*Math.PI*2+.22,u=1*(.92+.16*(.5+.5*Math.cos(a*2.7+1.1)));e.push(Math.sin(r)*u,.5,Math.cos(r)*u)}const s=t*2;e.push(0,1,0);for(let a=0;a<t;a++){const r=(a+1)%t,c=a,u=r,f=t+a,d=t+r;n.push(c,u,d),n.push(c,d,f),n.push(f,d,s)}const o=new ti;return o.setAttribute("position",new ui(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function B1(){const i={value:0},t=new Gn({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function Qh(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function Xr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function O1(i,t,e,n,s,o){const a=s-e,r=o-n,c=a*a+r*r;if(c<1e-8){const M=i-e,S=t-n;return M*M+S*S}const u=Math.max(0,Math.min(1,((i-e)*a+(t-n)*r)/c)),f=e+a*u,d=n+r*u,m=i-f,g=t-d;return m*m+g*g}function V1({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,widthU:s,heightU:o,sampleTerrainY:a,sampleTerrainNormal:r=null,isMobile:c=!1}){var de,me;const u=i.naturalWidth||i.width||1180,f=i.naturalHeight||i.height||1025,d=Qh(i,u,f),m=Qh(t,u,f),g=Qh(e,u,f),M=((n==null?void 0:n.huts)||[]).map(Kt=>({x:Kt.pos[0],z:Kt.pos[2],r2:Math.pow(Math.hypot(Kt.length_u||1,Kt.width_u||.7)*.56+.18,2)})),S=((de=n==null?void 0:n.stream)==null?void 0:de.points)||[],_=Math.pow((((me=n==null?void 0:n.stream)==null?void 0:me.width_u)||.28)*.5+.18,2),p=(Kt,xe)=>{for(let pe=0;pe<M.length;pe++){const ke=M[pe],ae=Kt-ke.x,Te=xe-ke.z;if(ae*ae+Te*Te<ke.r2)return!0}for(let pe=0;pe<S.length-1;pe++){const ke=S[pe],ae=S[pe+1];if(O1(Kt,xe,ke[0],ke[2],ae[0],ae[2])<_)return!0}return!1},T=8,P=8,y=s*.5,U=o*.5,I=s/T,D=o/P,L=Array.from({length:T*P},(Kt,xe)=>({id:`shrub_chunk_${xe%T}_${Math.floor(xe/T)}`,items:[],bounds:new qo})),A=c?1.8:1.25,w=Math.floor((s-2)/A),N=Math.floor((o-2)/A);for(let Kt=0;Kt<N;Kt++)for(let xe=0;xe<w;xe++){const pe=(Xr(xe,Kt)-.5)*A*.9,ke=(Xr(xe+97,Kt+53)-.5)*A*.9,ae=-y+1+(xe+.5)*A+pe,Te=-U+1+(Kt+.5)*A+ke,E=Math.max(0,Math.min(u-1,Math.round((ae/s+.5)*(u-1)))),zt=(Math.max(0,Math.min(f-1,Math.round((Te/o+.5)*(f-1))))*u+E)*4;if(m[zt+1]>71||m[zt+2]>199||g[zt]>20)continue;const Bt=d[zt],Pt=d[zt+1],kt=d[zt+2];if((2*Pt-Bt-kt)/(Bt+Pt+kt+.001)<=.12||Pt<=Bt+14)continue;const C=.5+.25*Math.sin(ae*.23+Te*.17)+.25*Math.cos(ae*.37-Te*.29+1.4),b=Math.max(-.08,Math.min(.12,(.45-(Bt+Pt+kt)/765)*.4));if(C+b<=.46||p(ae,Te))continue;const O=Math.max(0,Math.min(T-1,Math.floor((ae+y)/I))),J=Math.max(0,Math.min(P-1,Math.floor((Te+U)/D))),ct=a(ae,Te),ut=Xr(xe*3+11,Kt*5+17),Lt=Xr(xe*7+29,Kt*2+41),Q=Xr(xe*5+61,Kt*11+73),Ft=Xr(xe*13+3,Kt*17+9)*Math.PI*2,ne=.165+Lt*.12,Dt=.082+ut*.06,$t=L[J*T+O];$t.items.push({x:ae,y:ct,z:Te,rad:ne,ht:Dt,yaw:Ft,r:Bt,g:Pt,b:kt,cRand:Q}),$t.bounds.expandByPoint(new v(ae-ne,ct-.05,Te-ne)),$t.bounds.expandByPoint(new v(ae+ne,ct+Dt+.05,Te+ne))}const W=F1(c),G=B1(),K=new Ts;K.name="BilberryShrubs",K.visible=!1;const et=new ss,q=new v(0,1,0),vt=new v(0,1,0),X=new Di,ht=new Di,Et=new xt,Nt=new xt("#234729"),se=[];let _e=0;for(const Kt of L){const xe=Kt.items.length;if(xe===0)continue;_e+=xe;const pe=new ii(W,G,xe);pe.name=Kt.id,pe.castShadow=!1,pe.receiveShadow=!0,pe.frustumCulled=!1;for(let ke=0;ke<xe;ke++){const ae=Kt.items[ke];et.position.set(ae.x,ae.y-.008,ae.z),r?(r(ae.x,ae.z,vt),X.setFromUnitVectors(q,vt),ht.setFromAxisAngle(q,ae.yaw),et.quaternion.copy(X).multiply(ht)):et.rotation.set(0,ae.yaw,0),et.scale.set(ae.rad,ae.ht,ae.rad*(.86+ae.cRand*.28)),et.updateMatrix(),pe.setMatrixAt(ke,et.matrix),Et.setRGB(ae.r/255,ae.g/255,ae.b/255,Ls),Et.lerp(Nt,.1+ae.cRand*.08),Et.multiplyScalar(.84+ae.cRand*.14),pe.setColorAt(ke,Et)}pe.instanceMatrix.needsUpdate=!0,pe.instanceColor&&(pe.instanceColor.needsUpdate=!0),K.add(pe),se.push({id:Kt.id,mesh:pe,count:xe,bounds:Kt.bounds.clone().expandByScalar(.25)})}function Mt(Kt){const xe=Math.max(0,Math.min(1,Kt));G.userData.shrubScaleUniform.value=xe,K.visible=xe>.001}function oe(Kt){if(K.visible)for(let xe=0;xe<se.length;xe++){const pe=se[xe];pe.mesh.visible=Kt.isBoxInVisualView(pe.bounds)}}return{group:K,shrubMat:G,chunks:se,totalShrubs:_e,setGrowth:Mt,updateVisibility:oe}}function G1(i){if(i){const M=new Lo(1,1,5,1,!0);return M.translate(0,.5,0),M}const t=new Lo(1,.72,5,1,!0);t.translate(0,.36,0);const e=new Lo(.68,.56,5,1,!0);e.translate(0,.72,0);const n=t.attributes.position.array,s=t.attributes.normal.array,o=t.index.array,a=e.attributes.position.array,r=e.attributes.normal.array,c=e.index.array,u=t.attributes.position.count,f=new Float32Array(n.length+a.length),d=new Float32Array(s.length+r.length),m=new Uint32Array(o.length+c.length);f.set(n,0),f.set(a,n.length),d.set(s,0),d.set(r,s.length),m.set(o,0);for(let M=0;M<c.length;M++)m[o.length+M]=c[M]+u;const g=new ti;return g.setAttribute("position",new qe(f,3)),g.setAttribute("normal",new qe(d,3)),g.setIndex(new qe(m,1)),g}const Rc=i=>i-Math.floor(i);function H1({chunksMeta:i,treesU16:t,isMobile:e,enableExpSnowStrip:n=!1}){const s=new Ts;s.name="ChunkedForest";const o=G1(e),a=o1(n),r=i.ranges,c=(p,T)=>r[T][0]+p/65535*(r[T][1]-r[T][0]),u=new Float32Array(i.totalTrees*3),f=new ss,d=new xt,m=new qo,g=[];for(const p of i.chunks){const T=new ii(o,a,p.count);T.name=p.id,T.castShadow=!1,T.receiveShadow=!0,T.frustumCulled=!1;for(let U=0;U<p.count;U++){const I=p.offset+U,D=I*6,L=c(t[D+0],0),A=c(t[D+1],1),w=c(t[D+2],2),N=c(t[D+3],3),W=c(t[D+4],4),G=c(t[D+5],5),K=Rc(Math.sin(L*12.9898+w*78.233+G*37.719)*43758.5453),et=Rc(Math.sin(L*39.3467+w*11.135+G*83.155)*24634.6345),q=Rc(Math.sin(L*73.156+w*52.235+G*19.417)*61293.1234),vt=Rc(Math.sin(L*27.482+w*91.714+G*61.903)*19283.7465),X=N*(.7+K*.62)+.08,ht=W*(.72+et*.58),Et=ht*(.94+vt*.12),Nt=ht*(1.06-vt*.12);u[I*3+0]=L,u[I*3+1]=w,u[I*3+2]=ht,f.position.set(L,A-.16,w),f.rotation.set(0,G*Math.PI*2,0),f.scale.set(Et,X,Nt),f.updateMatrix(),T.setMatrixAt(U,f.matrix);const se=.33+q*.11,_e=.3+vt*.28,Mt=.075+(.55*G+.45*(1-q))*.125;d.setHSL(se,_e,Mt),T.setColorAt(U,d)}T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),s.add(T);const P=new qo(new v(p.boundsMin[0],p.boundsMin[1]-.1,p.boundsMin[2]),new v(p.boundsMax[0],p.boundsMax[1],p.boundsMax[2]));m.union(P);const y=P.clone().expandByScalar(4);g.push({id:p.id,offset:p.offset,mesh:T,count:p.count,baseCount:p.baseCount,extraCount:p.extraCount,bounds:P,cullBounds:y})}function M(p){for(let T=0;T<g.length;T++){const P=g[T],y=p.isBoxInForestView(P.cullBounds);P.mesh.visible=y,y?(p.stats.treeChunksVisible+=1,p.stats.treesVisible+=P.count):(p.stats.treeChunksCulled+=1,p.stats.treesCulled+=P.count)}}const S=new xt;function _(p){if(!n||p<0||p>=i.totalTrees)return;let T=0,P=g.length-1;for(;T<=P;){const y=T+P>>1,U=g[y];if(p<U.offset)P=y-1;else if(p>=U.offset+U.count)T=y+1;else{const I=p-U.offset;U.mesh.getColorAt(I,S),S.b<.45&&(S.b+=.5,U.mesh.setColorAt(I,S),U.mesh.instanceColor&&(U.mesh.instanceColor.needsUpdate=!0));return}}}return{group:s,treeMat:a,chunks:g,forestBounds:m,treeObstacles:u,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:M,stripTreeSnow:_}}const k1=new Sn().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),W1="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",X1="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",q1=new v(0,1,0),Y1=new v(0,0,1);function Z1({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?2048:4096,a=s?2048:4096,r=n.clone().normalize(),c=new v;function u(q){if(c.copy(q).normalize(),c.y<.22){const vt=Math.hypot(c.x,c.z)||1e-5,X=Math.sqrt(1-.22*.22);c.x=c.x/vt*X,c.z=c.z/vt*X,c.y=.22}}u(r);const f=new ba(o,o,{format:So,type:Xo,minFilter:Ds,magFilter:Ds,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});f.texture.name="StaticTreeShadowMap";const d=new Xp({depthPacking:Ap,side:Fo}),m=new Kc(-200,200,200,-200,10,500),g={uStaticTreeShadowMap:{value:f.texture},uStaticTreeShadowMatrix:{value:new Sn},uStaticTreeShadowMapSize:{value:new nn(o,o)},uStaticTreeShadowStrength:{value:1}},M=new WeakSet,S=new v,_=new v,p=new v,T=new v(0,26,0),P=new v,y=new v,U=new xt,I={staticRes:o,dynamicRes:a,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:215,dynamicTexelU:0,dynamicNear:20,dynamicFar:600,sunDir:r.toArray()};function D(q,{normalBias:vt=.02,depthBias:X=-25e-5}={}){if(!q||!q.isMeshStandardMaterial||M.has(q))return;M.add(q);const ht=q.onBeforeCompile,Nt=typeof q.customProgramCacheKey=="function"&&q.customProgramCacheKey!==Za.prototype.customProgramCacheKey?q.customProgramCacheKey:null,se=ht?ht.toString():"std";q.customProgramCacheKey=function(){return`${Nt?Nt.call(this):se}|static_tree_shadow_v1`},q.onBeforeCompile=function(_e,Mt){ht&&ht.call(this,_e,Mt),_e.uniforms.uStaticTreeShadowMap=g.uStaticTreeShadowMap,_e.uniforms.uStaticTreeShadowMatrix=g.uStaticTreeShadowMatrix,_e.uniforms.uStaticTreeShadowMapSize=g.uStaticTreeShadowMapSize,_e.uniforms.uStaticTreeShadowStrength=g.uStaticTreeShadowStrength,_e.uniforms.uStaticTreeNormalBias={value:vt},_e.uniforms.uStaticTreeShadowBias={value:X},_e.vertexShader=_e.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const oe=Bn.lights_fragment_begin.replace(W1,X1);_e.fragmentShader=_e.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
            // Exact-centered 9-tap Quadratic B-Spline PCF (0 extra samples, C1-continuous across texel edges)
            vec2 texelPos = coord.xy * uStaticTreeShadowMapSize;
            vec2 baseIdx = floor( texelPos );
            vec2 f = texelPos - baseIdx;
            vec2 baseUv = ( baseIdx + 0.5 ) * invSize;
            vec2 uvMin = invSize * 0.5;
            vec2 uvMax = 1.0 - uvMin;

            vec3 wx = vec3( 0.5 * ( 1.0 - f.x ) * ( 1.0 - f.x ), 0.5 + f.x - f.x * f.x, 0.5 * f.x * f.x );
            vec3 wy = vec3( 0.5 * ( 1.0 - f.y ) * ( 1.0 - f.y ), 0.5 + f.y - f.y * f.y, 0.5 * f.y * f.y );

            float s = 0.0;
            s += sampleStaticTreeDepth( clamp( baseUv + vec2( -invSize.x, -invSize.y ), uvMin, uvMax ), compareZ ) * ( wx.x * wy.x );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2(        0.0, -invSize.y ), uvMin, uvMax ), compareZ ) * ( wx.y * wy.x );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2(  invSize.x, -invSize.y ), uvMin, uvMax ), compareZ ) * ( wx.z * wy.x );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2( -invSize.x,        0.0 ), uvMin, uvMax ), compareZ ) * ( wx.x * wy.y );
            s += sampleStaticTreeDepth( clamp( baseUv,                                  uvMin, uvMax ), compareZ ) * ( wx.y * wy.y );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2(  invSize.x,        0.0 ), uvMin, uvMax ), compareZ ) * ( wx.z * wy.y );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2( -invSize.x,  invSize.y ), uvMin, uvMax ), compareZ ) * ( wx.x * wy.z );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2(        0.0,  invSize.y ), uvMin, uvMax ), compareZ ) * ( wx.y * wy.z );
            s += sampleStaticTreeDepth( clamp( baseUv + vec2(  invSize.x,  invSize.y ), uvMin, uvMax ), compareZ ) * ( wx.z * wy.z );

            return mix( 1.0, s, uStaticTreeShadowStrength );
          }`).replace("#include <lights_fragment_begin>",oe)},q.needsUpdate=!0}function L(q,{skipObjects:vt=[],spruceMat:X=null}={}){const ht=new Set(vt.filter(Boolean)),Et=Nt=>{if(!ht.has(Nt)){if(Nt.material){const se=Array.isArray(Nt.material)?Nt.material:[Nt.material];for(let _e=0;_e<se.length;_e++){const Mt=se[_e];if(!Mt)continue;D(Mt,Mt===X?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let se=0;se<Nt.children.length;se++)Et(Nt.children[se])}};Et(q)}function A(q){if(!q||!q.forestBounds)return;const vt=performance.now(),X=q.forestBounds;X.getCenter(S),m.position.copy(S).addScaledVector(c,320),m.up.set(0,1,0),m.lookAt(S),m.updateMatrixWorld(),m.matrixWorldInverse.copy(m.matrixWorld).invert();let ht=1/0,Et=-1/0,Nt=1/0,se=-1/0,_e=1/0,Mt=-1/0;for(let ae=0;ae<2;ae++)for(let Te=0;Te<2;Te++)for(let E=0;E<2;E++)_.set(ae?X.max.x:X.min.x,Te?X.max.y:X.min.y,E?X.max.z:X.min.z),_.applyMatrix4(m.matrixWorldInverse),_.x<ht&&(ht=_.x),_.x>Et&&(Et=_.x),_.y<Nt&&(Nt=_.y),_.y>se&&(se=_.y),_.z<_e&&(_e=_.z),_.z>Mt&&(Mt=_.z);m.left=ht-4,m.right=Et+4,m.bottom=Nt-4,m.top=se+4,m.near=Math.max(5,-Mt-6),m.far=-_e+6,m.updateProjectionMatrix(),g.uStaticTreeShadowMatrix.value.copy(k1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),I.staticNear=Number(m.near.toFixed(2)),I.staticFar=Number(m.far.toFixed(2)),I.staticSpan=Number(Math.max(m.right-m.left,m.top-m.bottom).toFixed(2));const oe=i.getRenderTarget();i.getClearColor(U);const de=i.getClearAlpha(),me=i.shadowMap.enabled,Kt=i.autoClear,xe=t.overrideMaterial,pe=new Array(t.children.length);for(let ae=0;ae<t.children.length;ae++)pe[ae]=t.children[ae].visible,t.children[ae].visible=t.children[ae]===q.group;const ke=new Array(q.chunks.length);for(let ae=0;ae<q.chunks.length;ae++)ke[ae]=q.chunks[ae].mesh.visible,q.chunks[ae].mesh.visible=!0;try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=d,i.setRenderTarget(f),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,m)}finally{t.overrideMaterial=xe;for(let ae=0;ae<t.children.length;ae++)t.children[ae].visible=pe[ae];for(let ae=0;ae<q.chunks.length;ae++)q.chunks[ae].mesh.visible=ke[ae];i.setRenderTarget(oe),i.setClearColor(U,de),i.shadowMap.enabled=me,i.autoClear=Kt}I.bakeCount+=1,I.lastBakeMs=Number((performance.now()-vt).toFixed(2))}let w=-1;function N(q,vt){const X=q.position.distanceTo(vt),ht=ue.clamp(X*.9,26,215);(w<0||Math.abs(ht-w)>1.5)&&(w=ue.clamp(Math.round(ht/2)*2,26,215));const Et=w,Nt=2*Et/a,se=ue.smoothstep(Et,130,195);p.lerpVectors(vt,T,se);const _e=Math.abs(c.y)>.98?Y1:q1;P.crossVectors(_e,c).normalize(),y.crossVectors(c,P).normalize();const Mt=p.dot(P),oe=p.dot(y),de=Math.round(Mt/Nt)*Nt-Mt,me=Math.round(oe/Nt)*Nt-oe;p.addScaledVector(P,de).addScaledVector(y,me),e.target.position.copy(p),e.position.copy(p).addScaledVector(c,300),e.target.updateMatrixWorld();const Kt=Math.min(260,Et*1.15+95),xe=e.shadow.camera;xe.left=-Et,xe.right=Et,xe.top=Et,xe.bottom=-Et,xe.near=Math.max(15,300-Kt),xe.far=300+Kt,xe.updateProjectionMatrix(),e.shadow.bias=-8e-5,e.shadow.normalBias=Math.max(.012,Nt*.45),I.dynamicHalfSize=Number(Et.toFixed(2)),I.dynamicTexelU=Number(Nt.toFixed(4)),I.dynamicNear=Number(xe.near.toFixed(2)),I.dynamicFar=Number(xe.far.toFixed(2))}const W=new v;function G(q,{forestCtrl:vt=null,skyDome:X=null,terrainMat:ht=null}={}){var Et,Nt,se;r.copy(q).normalize(),u(r),I.sunDir=r.toArray(),(Nt=(Et=X==null?void 0:X.material)==null?void 0:Et.uniforms)!=null&&Nt.uSunDir&&X.material.uniforms.uSunDir.value.copy(r),(se=ht==null?void 0:ht.userData)!=null&&se.sunDirUniform&&ht.userData.sunDirUniform.value.copy(r),vt&&(I.bakeCount===0||W.angleTo(c)>=.003)&&(A(vt),W.copy(c))}function K(q){g.uStaticTreeShadowStrength.value=ue.clamp(q,0,1)}function et(){return{...I,staticTreeShadowStrength:g.uStaticTreeShadowStrength.value}}return{attachToMaterial:D,attachToScene:L,bakeForestShadows:A,updateDynamicShadow:N,setSunDirection:G,setStaticShadowStrength:K,getStats:et}}const K1=2.39996323,j1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function $1(i){return`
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
          float ang = baseAngle + fi * ${K1};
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
  `}function J1({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?ll:Xo,s=!t&&e?4:0,o=new nn;i.getDrawingBufferSize(o);let a=Math.max(1,o.x),r=Math.max(1,o.y),c=null,u=null,f=null,d=null,m=null;function g(){if(u)return;c=new af(a,r,Ya),c.format=gr,c.minFilter=Ds,c.magFilter=Ds,u=new ba(a,r,{type:n,minFilter:Is,magFilter:Is,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:c});const U=new ti;U.setAttribute("position",new qe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),U.setAttribute("uv",new qe(new Float32Array([0,0,2,0,0,2]),2)),f=new Kc(-1,1,1,-1,0,1);const I=t?14:24;d=new zs({vertexShader:j1,fragmentShader:$1(I),uniforms:{tDiffuse:{value:u.texture},tDepth:{value:c},uMaxBlurUv:{value:new nn(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),m=new Vp,m.add(new Je(U,d))}let M=0,S=12,_=!1,p=0;function T(U,I){const D=i.getPixelRatio();a=Math.max(1,Math.round(U*D)),r=Math.max(1,Math.round(I*D)),u&&u.setSize(a,r)}function P(U,I,{active:D=!1,focusDist:L=12,isDog:A=!1,dt:w=.016}={}){_=!!D;const N=_?1:0,W=M;if(M+=(N-M)*Math.min(1,w*4.2),!_&&M<.002&&(M=0),_&&(W<=.001?S=L:S+=(L-S)*Math.min(1,w*14)),M<=.001){p=0,i.render(U,I);return}g();const G=A?.64:.78,K=r/800*(t?4.8:6.2)*M;p=K,d.uniforms.uCameraNear.value=I.near,d.uniforms.uCameraFar.value=I.far,d.uniforms.uFocusDist.value=Math.max(.5,S),d.uniforms.uFocusRange.value=G,d.uniforms.uMaxBlurUv.value.set(K/a,K/r),d.uniforms.uStrength.value=M;const et=i.getRenderTarget();try{i.setRenderTarget(u),i.clear(!0,!0,!1),i.render(U,I),i.setRenderTarget(et),i.render(m,f)}finally{i.getRenderTarget()!==et&&i.setRenderTarget(et)}}function y(){return{active:_,strength:Number(M.toFixed(3)),focusDist:Number(S.toFixed(2)),maxBlurPx:Number(p.toFixed(2))}}return{setSize:T,render:P,getState:y}}const zo=6,tl=21,Oc=14.5,Lc=ue.degToRad(48.857),Q1=23.39,tS=30,tu=ue.degToRad(-12.7),eS=-14.2,Xu=new v(.38,.62,.68).normalize(),Qp=new xt,t0=new xt,e0=new xt,n0=new xt,i0=new xt,s0=new xt,o0=new xt,a0=new xt,r0=new xt,l0=new xt,c0=new xt,h0=new xt,u0=new xt,f0=new xt,d0=new xt,p0=new xt,m0=new xt,g0=new xt,_0=new xt,x0=new xt,v0=new xt,M0=new xt,ka=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#6c7c9c",hemiInt:.68,fillCol:"#6d82ab",fillInt:.22,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8a4a",sunInt:1.25,hemiSky:"#9f96b8",hemiGnd:"#bda3a6",hemiInt:.82,fillCol:"#c7a9ab",fillInt:.3,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffe2d1",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffb36e",sunInt:1.95,hemiSky:"#bdc0d9",hemiGnd:"#d9cbc4",hemiInt:.96,fillCol:"#dfd0c7",fillInt:.34,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff5ee",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.62,dynShadowInt:.66,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe4c2",sunInt:2.65,hemiSky:"#b4d0ee",hemiGnd:"#dce4ed",hemiInt:1.12,fillCol:"#ccdcf0",fillInt:.38,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff9ef",sunInt:3,hemiSky:"#b6d3f0",hemiGnd:"#e4ebf2",hemiInt:1.2,fillCol:"#d0dff0",fillInt:.42,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.72,dynShadowInt:.76,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#fff1db",sunInt:2.85,hemiSky:"#b8d1eb",hemiGnd:"#dfe6ee",hemiInt:1.14,fillCol:"#cfddf0",fillInt:.4,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffbf7",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb86c",sunInt:2.35,hemiSky:"#b8b6d1",hemiGnd:"#d8c6be",hemiInt:.98,fillCol:"#dfc6b8",fillInt:.36,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffefe1",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.62,dynShadowInt:.66,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff8445",sunInt:1.25,hemiSky:"#9c93b4",hemiGnd:"#b89fa3",hemiInt:.82,fillCol:"#c4a4a6",fillInt:.3,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffe0d4",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#687899",hemiInt:.68,fillCol:"#6980ab",fillInt:.22,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],Ic=new v,qr=new v,un={hours:Oc,formatted:"14:30",sunDir:new v,lightDir:new v,sunAltitudeDeg:23.9,sunColor:new xt,sunIntensity:2.8,hemiSkyColor:new xt,hemiGroundColor:new xt,hemiIntensity:.96,fillColor:new xt,fillIntensity:.34,zenithColor:new xt,horizonColor:new xt,sunGlowColor:new xt,fogColor:new xt,mistColor:new xt,snowColor:new xt,trailTint:new xt,mistOpacity:.34,staticShadowStrength:.7,dynamicShadowIntensity:.74,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function y0(i){const t=ue.clamp(i,zo,tl);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function S0(i,t=new v){const e=i*60+eS+4*(Q1-tS),n=ue.degToRad(e/4-180),s=Math.sin(Lc)*Math.sin(tu)+Math.cos(Lc)*Math.cos(tu)*Math.cos(n),o=Math.asin(ue.clamp(s,-1,1)),a=Math.max(1e-5,Math.cos(o)),r=(Math.sin(tu)-Math.sin(o)*Math.sin(Lc))/(a*Math.cos(Lc));let c=Math.acos(ue.clamp(r,-1,1));return Math.sin(n)>0&&(c=Math.PI*2-c),t.set(a*Math.sin(c),Math.sin(o),-a*Math.cos(c)).normalize(),t}const w0=new xt("#5a6b44");function Qi(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function qu(i,t=0){const e=ue.clamp(i,zo,tl);let n=0;for(let g=0;g<ka.length-1;g++)e>=ka[g].h&&(n=g);const s=Math.min(ka.length-1,n+1),o=ka[n],a=ka[s],r=n===s?0:(e-o.h)/Math.max(1e-4,a.h-o.h),c=r*r*(3-2*r);S0(e,Ic),un.hours=e,un.formatted=y0(e),un.sunDir.copy(Ic),un.sunAltitudeDeg=ue.radToDeg(Math.asin(ue.clamp(Ic.y,-1,1)));const u=ue.lerp(o.moonMix,a.moonMix,c);qr.copy(Ic),qr.y<.05&&(qr.y=.05,qr.normalize()),qr.lerp(Xu,u).normalize(),un.lightDir.copy(qr),Qi(un.sunColor,Qp,t0,o.sunCol,a.sunCol,c),Qi(un.hemiSkyColor,e0,n0,o.hemiSky,a.hemiSky,c),Qi(un.hemiGroundColor,i0,s0,o.hemiGnd,a.hemiGnd,c),t>0&&un.hemiGroundColor.lerp(w0,Math.min(1,t)*.65),Qi(un.fillColor,o0,a0,o.fillCol,a.fillCol,c),Qi(un.zenithColor,r0,l0,o.zenCol,a.zenCol,c),Qi(un.horizonColor,c0,h0,o.horCol,a.horCol,c),Qi(un.sunGlowColor,u0,f0,o.glowCol,a.glowCol,c),Qi(un.fogColor,d0,p0,o.fogCol,a.fogCol,c),Qi(un.mistColor,m0,g0,o.mistCol,a.mistCol,c),Qi(un.snowColor,_0,x0,o.snowCol,a.snowCol,c),Qi(un.trailTint,v0,M0,o.trailTint,a.trailTint,c),un.sunIntensity=ue.lerp(o.sunInt,a.sunInt,c),un.hemiIntensity=ue.lerp(o.hemiInt,a.hemiInt,c),un.fillIntensity=ue.lerp(o.fillInt,a.fillInt,c),un.mistOpacity=ue.lerp(o.mistOpacity,a.mistOpacity,c);const f=Math.min(1,Math.max(0,t)),d=ue.lerp(o.staticShadow,a.staticShadow,c),m=ue.lerp(o.dynShadowInt,a.dynShadowInt,c);return un.staticShadowStrength=ue.lerp(d,Math.min(.92,d+.16),f),un.dynamicShadowIntensity=ue.lerp(m,Math.min(.95,m+.16),f),un.dynamicShadowRadius=ue.lerp(o.dynRadius,a.dynRadius,c),un.starAlpha=ue.lerp(o.starAlpha,a.starAlpha,c),un.windowEmissive=ue.lerp(o.winEmissive,a.winEmissive,c),un.exposure=ue.lerp(o.exposure,a.exposure,c),un}const eu=new v,Yr=new v;function nS(i,t=0){const e=(i%1+1)%1;if(e<=.75)return qu(zo+e/.75*(tl-zo),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=ka[ka.length-1],a=ka[0];S0(zo,eu),Yr.copy(eu),Yr.y<.05&&(Yr.y=.05,Yr.normalize()),Yr.lerp(Xu,a.moonMix).normalize(),un.hours=zo,un.formatted=y0(zo),un.sunDir.copy(eu),un.lightDir.copy(Xu).lerp(Yr,s).normalize(),un.sunAltitudeDeg=ue.radToDeg(Math.asin(ue.clamp(un.sunDir.y,-1,1))),Qi(un.sunColor,Qp,t0,o.sunCol,a.sunCol,s),Qi(un.hemiSkyColor,e0,n0,o.hemiSky,a.hemiSky,s),Qi(un.hemiGroundColor,i0,s0,o.hemiGnd,a.hemiGnd,s),t>0&&un.hemiGroundColor.lerp(w0,Math.min(1,t)*.65),Qi(un.fillColor,o0,a0,o.fillCol,a.fillCol,s),Qi(un.zenithColor,r0,l0,o.zenCol,a.zenCol,s),Qi(un.horizonColor,c0,h0,o.horCol,a.horCol,s),Qi(un.sunGlowColor,u0,f0,o.glowCol,a.glowCol,s),Qi(un.fogColor,d0,p0,o.fogCol,a.fogCol,s),Qi(un.mistColor,m0,g0,o.mistCol,a.mistCol,s),Qi(un.snowColor,_0,x0,o.snowCol,a.snowCol,s),Qi(un.trailTint,v0,M0,o.trailTint,a.trailTint,s),un.sunIntensity=ue.lerp(o.sunInt,a.sunInt,s),un.hemiIntensity=ue.lerp(o.hemiInt,a.hemiInt,s),un.fillIntensity=ue.lerp(o.fillInt,a.fillInt,s),un.mistOpacity=ue.lerp(o.mistOpacity,a.mistOpacity,s);const r=Math.min(1,Math.max(0,t)),c=ue.lerp(o.staticShadow,a.staticShadow,s),u=ue.lerp(o.dynShadowInt,a.dynShadowInt,s);return un.staticShadowStrength=ue.lerp(c,Math.min(.92,c+.16),r),un.dynamicShadowIntensity=ue.lerp(u,Math.min(.95,u+.16),r),un.dynamicShadowRadius=ue.lerp(o.dynRadius,a.dynRadius,s),un.starAlpha=ue.lerp(o.starAlpha,a.starAlpha,s),un.windowEmissive=ue.lerp(o.winEmissive,a.winEmissive,s),un.exposure=ue.lerp(o.exposure,a.exposure,s),un}async function Pl(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function iS(){const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=document.getElementById("app"),n=new Hy({antialias:!t,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=gp,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=t?Zu:fp,e.appendChild(n.domElement);const s=J1({renderer:n,isMobile:t}),o=new Vp;o.fog=new of("#d2e2f2",68e-5);const a=new yo(42,window.innerWidth/window.innerHeight,.5,4e3);let r=Oc;const c=qu(r),u=c.lightDir.clone(),f=i1(c.sunDir);o.add(f);const d=new Ld("#ffefd6",c.sunIntensity);d.position.copy(u).multiplyScalar(300),d.castShadow=!0;const m=t?2048:4096;d.shadow.mapSize.set(m,m),d.shadow.camera.near=25,d.shadow.camera.far=560,d.shadow.camera.left=-215,d.shadow.camera.right=215,d.shadow.camera.top=215,d.shadow.camera.bottom=-215,d.shadow.bias=-8e-5,d.shadow.normalBias=.03,d.shadow.radius=c.dynamicShadowRadius,d.shadow.intensity=c.dynamicShadowIntensity,o.add(d),o.add(d.target);const g=new Jg("#7caee5","#b0c7de",c.hemiIntensity);o.add(g);const M=new Ld("#b0cce9",c.fillIntensity);M.position.set(220,120,-210),o.add(M);const S=Z1({renderer:n,scene:o,sun:d,sunDir:u,isMobile:t}),_=new $g,p=z=>`./assets/${z}`,T=15;let P=0;const y=z=>Promise.resolve(z).then(dt=>{var ie;return(ie=window.__loader)==null||ie.progress(++P/T),dt}),[U,I,D,L,A,w,N,W,G,K,et,q,vt,X,ht]=await Promise.all([y(fetch(p("sim_meta.json")).then(z=>z.json())),y(Pl(p("terrain_hi_u16.bin"),Uint16Array)),y(Pl(p("horizon_lo.bin"),Float32Array)),y(Pl(p("horizon_lo_idx.bin"),Uint32Array)),y(fetch(p("trees_chunks.json")).then(z=>z.json())),y(Pl(p("trees_chunks_u16.bin"),Uint16Array)),y(fetch(p("lifts_sim.json")).then(z=>z.json())),y(fetch(p("ski_graph.json")).then(z=>z.json())),y(fetch(p("landmarks.json")).then(z=>z.json())),y(_.loadAsync(p("terrain_normal_3m.png"))),y(_.loadAsync(p("terrain_surface_3m.png"))),y(_.loadAsync(p("terrain_road_3m.png"))),y(_.loadAsync(p("terrain_summer_3m.jpg"))),y(Pl(p("valley_hi_u16.bin"),Uint16Array).catch(()=>null)),y(_.loadAsync(p("valley_normal_1m.png")).catch(()=>null))]),{width_u:Et,height_u:Nt,rows:se,cols:_e,z_min_u:Mt,z_max_u:oe}=U.terrain,de=new Float32Array(se*_e),me=oe-Mt;for(let z=0;z<de.length;z++)de[z]=Mt+I[z]/65535*me;const Kt=new v(U.summit_top_3[0],0,U.summit_top_3[2]),xe=ue.degToRad(26),pe=ue.degToRad(60),ke=ue.degToRad(40),ae=ue.degToRad(60),Te=Kt.clone(),E=Kt.clone().add(new v(120,194,-144));a.position.copy(E);const Y=new Wy(a,n.domElement);Y.target.copy(Te),Y.enableDamping=!0,Y.dampingFactor=.06,Y.enablePan=!1,Y.screenSpacePanning=!1,Y.zoomToCursor=!1,Y.minDistance=85,Y.maxDistance=460,Y.minPolarAngle=xe,Y.maxPolarAngle=pe,Y.update();const zt=new Xs(0,0,0,"YXZ");function Bt(z,dt){const ie=z.x-Kt.x,Zt=z.y-Kt.y,ft=z.z-Kt.z,Ce=Math.max(1e-4,Math.hypot(ie,Zt,ft)),bn=Math.acos(ue.clamp(Zt/Ce,-1,1)),ln=ue.clamp((bn-xe)/(pe-xe),0,1),Vn=ue.lerp(ke,ae,ln),ki=Math.atan2(ie,ft),di=-(Math.PI*.5-Vn);return zt.set(di,ki,0,"YXZ"),dt.setFromEuler(zt)}Bt(a.position,a.quaternion);const Pt=t?2:1,kt=Math.floor((se-1)/Pt)+1,wt=Math.floor((_e-1)/Pt)+1,C=U.valley||null,b=!!(C&&X&&ht);let O=null,J=0,ct=0,ut=0,Lt=0,Q=6,Ft=0,ne=0,Dt=null;const $t=(z,dt)=>!O||z<0||z>=kt-1||dt<0||dt>=wt-1?!1:O[z*(wt-1)+dt]===1,Se=(z,dt)=>{const ie=Math.min(se-1,z*Pt),Zt=Math.min(_e-1,dt*Pt);return de[ie*_e+Zt]},re=(z,dt)=>{const ie=Math.max(0,Math.min(1,z/Et+.5))*(wt-1),Zt=Math.max(0,Math.min(1,dt/Nt+.5))*(kt-1),ft=Math.min(wt-2,Math.floor(ie)),Ce=Math.min(kt-2,Math.floor(Zt));if(Dt&&$t(Ce,ft)){const as=Math.max(0,Math.min(ne-1.0001,(ie-ut)*Q)),Ps=Math.max(0,Math.min(Ft-1.0001,(Zt-J)*Q)),Xi=Math.min(ne-2,Math.floor(as)),is=Math.min(Ft-2,Math.floor(Ps)),qi=as-Xi,ps=Ps-is,jo=Dt[is*ne+Xi],Ue=Dt[(is+1)*ne+Xi],_n=Dt[(is+1)*ne+Xi+1],$n=Dt[is*ne+Xi+1];return qi+ps<=1?jo+qi*($n-jo)+ps*(Ue-jo):_n+(1-qi)*(Ue-_n)+(1-ps)*($n-_n)}const bn=ie-ft,ln=Zt-Ce,Vn=Math.min(_e-1,ft*Pt),ki=Math.min(_e-1,(ft+1)*Pt),di=Math.min(se-1,Ce*Pt),fn=Math.min(se-1,(Ce+1)*Pt),jn=de[di*_e+Vn],ns=de[fn*_e+Vn],Wi=de[fn*_e+ki],pi=de[di*_e+ki];return bn+ln<=1?jn+bn*(pi-jn)+ln*(ns-jn):Wi+(1-bn)*(ns-Wi)+(1-ln)*(pi-Wi)},Me=(z,dt,ie)=>{const Zt=t?.9:.6,ft=re(z-Zt,dt),Ce=re(z+Zt,dt),bn=re(z,dt-Zt),ln=re(z,dt+Zt);return ie.set(ft-Ce,2*Zt,bn-ln).normalize()},we=new cl(Et,Nt,wt-1,kt-1);we.rotateX(-Math.PI/2);const Ie=we.attributes.position.array;for(let z=0;z<kt;z++){const dt=Math.min(se-1,z*Pt);for(let ie=0;ie<wt;ie++){const Zt=Math.min(_e-1,ie*Pt);Ie[(z*wt+ie)*3+1]=de[dt*_e+Zt]}}we.computeVertexNormals();const Qe=rp(K,et,q,vt,u),F=new Je(we,Qe);F.receiveShadow=!0,F.renderOrder=-2,o.add(F);let Wt=null;if(b){const z=C.rows,dt=C.cols,ie=new Float32Array(z*dt),Zt=C.z_max_y-C.z_min_y;for(let fn=0;fn<ie.length;fn++)ie[fn]=C.z_min_y+X[fn]/65535*Zt;const ft=atob(C.cell_mask_b64);C.r1-C.r0;const Ce=C.c1-C.c0,bn=new Uint8Array(ft.length);for(let fn=0;fn<ft.length;fn++)bn[fn]=ft.charCodeAt(fn);const ln=C.x_max_u-C.x_min_u,Vn=C.z_max_u-C.z_min_u,ki=(fn,jn)=>{const ns=Math.max(0,Math.min(1,(fn-C.x_min_u)/ln))*(dt-1),Wi=Math.max(0,Math.min(1,(jn-C.z_min_u)/Vn))*(z-1),pi=Math.min(dt-2,Math.floor(ns)),as=Math.min(z-2,Math.floor(Wi)),Ps=ns-pi,Xi=Wi-as,is=ie[as*dt+pi],qi=ie[(as+1)*dt+pi],ps=ie[(as+1)*dt+pi+1],jo=ie[as*dt+pi+1];return Ps+Xi<=1?is+Ps*(jo-is)+Xi*(qi-is):ps+(1-Ps)*(qi-ps)+(1-Xi)*(jo-ps)};O=new Uint8Array((kt-1)*(wt-1)),J=kt,ct=0,ut=wt,Lt=0;let di=0;for(let fn=0;fn<kt-1;fn++)for(let jn=0;jn<wt-1;jn++){let ns=!1;if(Pt===1)fn>=C.r0&&fn<C.r1&&jn>=C.c0&&jn<C.c1&&(ns=bn[(fn-C.r0)*Ce+(jn-C.c0)]===1);else{const Wi=(jn/(wt-1)-.5)*Et,pi=((jn+1)/(wt-1)-.5)*Et,as=(fn/(kt-1)-.5)*Nt,Ps=((fn+1)/(kt-1)-.5)*Nt;if(Wi>=C.x_min_u&&pi<=C.x_max_u&&as>=C.z_min_u&&Ps<=C.z_max_u){const Xi=.5*(Wi+pi),is=.5*(as+Ps),qi=Math.floor((Xi/Et+.5)*(_e-1)),ps=Math.floor((is/Nt+.5)*(se-1));ps>=C.r0&&ps<C.r1&&qi>=C.c0&&qi<C.c1&&(ns=bn[(ps-C.r0)*Ce+(qi-C.c0)]===1)}}ns&&(O[fn*(wt-1)+jn]=1,di++,fn<J&&(J=fn),fn+1>ct&&(ct=fn+1),jn<ut&&(ut=jn),jn+1>Lt&&(Lt=jn+1))}if(di>0){const fn=new Uint32Array(((kt-1)*(wt-1)-di)*6);let jn=0;for(let Ue=0;Ue<kt-1;Ue++)for(let _n=0;_n<wt-1;_n++){if(O[Ue*(wt-1)+_n]===1)continue;const $n=Ue*wt+_n,yi=(Ue+1)*wt+_n,Tn=(Ue+1)*wt+(_n+1),yn=Ue*wt+(_n+1);fn[jn++]=$n,fn[jn++]=yi,fn[jn++]=yn,fn[jn++]=yi,fn[jn++]=Tn,fn[jn++]=yn}we.setIndex(new qe(fn,1)),Ft=(ct-J)*Q+1,ne=(Lt-ut)*Q+1,Dt=new Float32Array(Ft*ne);const ns=new Uint8Array(Ft*ne);for(let Ue=J;Ue<ct;Ue++)for(let _n=ut;_n<Lt;_n++){if(!$t(Ue,_n))continue;const $n=(Ue-J)*Q,yi=(_n-ut)*Q;for(let Tn=0;Tn<=Q;Tn++){const yn=($n+Tn)*ne+yi;for(let cn=0;cn<=Q;cn++)ns[yn+cn]=1}}const Wi=new Int32Array(Ft*ne).fill(-1);let pi=0;for(let Ue=0;Ue<ns.length;Ue++)ns[Ue]&&(Wi[Ue]=pi++);const as=new Float32Array(pi*3),Ps=new Float32Array(pi*2);for(let Ue=0;Ue<Ft;Ue++){const $n=((J+Ue/Q)/(kt-1)-.5)*Nt,yi=1-($n-C.z_min_u)/Vn,Tn=Ue%Q===0,yn=J+Math.floor(Ue/Q),cn=Ue%Q/Q;for(let Fe=0;Fe<ne;Fe++){const la=Ue*ne+Fe,Rn=Wi[la];if(Rn<0)continue;const ni=((ut+Fe/Q)/(wt-1)-.5)*Et,ca=(ni-C.x_min_u)/ln,Ln=Fe%Q===0,Rs=ut+Math.floor(Fe/Q),Ol=Fe%Q/Q;let ha;Tn&&Ln?ha=$t(yn-1,Rs-1)&&$t(yn-1,Rs)&&$t(yn,Rs-1)&&$t(yn,Rs)?ki(ni,$n):Se(yn,Rs):Tn&&$t(yn-1,Rs)!==$t(yn,Rs)?ha=Se(yn,Rs)*(1-Ol)+Se(yn,Rs+1)*Ol:Ln&&$t(yn,Rs-1)!==$t(yn,Rs)?ha=Se(yn,Rs)*(1-cn)+Se(yn+1,Rs)*cn:ha=ki(ni,$n),Dt[la]=ha,as[Rn*3+0]=ni,as[Rn*3+1]=ha,as[Rn*3+2]=$n,Ps[Rn*2+0]=ca,Ps[Rn*2+1]=yi}}const Xi=new Uint32Array(di*Q*Q*6);let is=0;for(let Ue=J;Ue<ct;Ue++)for(let _n=ut;_n<Lt;_n++){if(!$t(Ue,_n))continue;const $n=(Ue-J)*Q,yi=(_n-ut)*Q;for(let Tn=0;Tn<Q;Tn++){const yn=$n+Tn,cn=yn+1;for(let Fe=0;Fe<Q;Fe++){const la=yi+Fe,Rn=la+1,Yi=Wi[yn*ne+la],ni=Wi[cn*ne+la],ca=Wi[cn*ne+Rn],Ln=Wi[yn*ne+Rn];Xi[is++]=Yi,Xi[is++]=ni,Xi[is++]=Ln,Xi[is++]=ni,Xi[is++]=ca,Xi[is++]=Ln}}}const qi=new ti;qi.setAttribute("position",new qe(as,3)),qi.setAttribute("uv",new qe(Ps,2)),qi.setIndex(new qe(Xi,1)),qi.computeVertexNormals(),qi.computeBoundingBox(),qi.computeBoundingSphere();const ps=new Si(ln/Et,Vn/Nt,C.x_min_u/Et+.5,.5-C.z_max_u/Nt),jo=rp(ht,et,q,vt,u,{sharedUniforms:Qe.userData,surfUvTransform:ps});Wt=new Je(qi,jo),Wt.name="RiverValleyLOD3",Wt.receiveShadow=!0,Wt.renderOrder=-2,o.add(Wt)}}const St=U.horizon.n_verts,Tt=new Float32Array(St*3),le=new Float32Array(St*3),ce=new Float32Array(St*3),Ye=new xt("#eef4fb"),vn=new xt("#395047"),gn=new xt("#4f7039"),sn=new xt("#28402d"),Yn=new xt;for(let z=0;z<St;z++){const dt=z*4;Tt[z*3+0]=D[dt+0],Tt[z*3+1]=D[dt+1],Tt[z*3+2]=D[dt+2];const ie=D[dt+3],Zt=Math.min(1,Math.max(0,(D[dt+1]-10)/48));Yn.copy(Ye).lerp(vn,ie*(.78-.28*Zt)),le[z*3+0]=Yn.r,le[z*3+1]=Yn.g,le[z*3+2]=Yn.b,Yn.copy(gn).lerp(sn,Math.min(1,ie*1.15)),ce[z*3+0]=Yn.r,ce[z*3+1]=Yn.g,ce[z*3+2]=Yn.b}const mi=new ti;mi.setAttribute("position",new qe(Tt,3)),mi.setAttribute("color",new qe(le,3)),mi.setAttribute("aSummerColor",new qe(ce,3)),mi.setIndex(new qe(L,1)),mi.computeVertexNormals();const qs=s1(),vs=new Je(mi,qs);vs.receiveShadow=!0,o.add(vs);const Zn=H1({chunksMeta:A,treesU16:w,isMobile:t,enableExpSnowStrip:$h});o.add(Zn.group);const Vi=r1(),Pi=l1(),ri=u1(N,Vi,re,Pi,{sampleTerrainNormal:Me,snowMixUniform:Qe.userData.snowMixUniform,sunDirUniform:Qe.userData.sunDirUniform,enableExpPoleShader:$h});o.add(ri.group);const gi=I1(G,Vi,re,Qe.userData.snowMixUniform,{enableExpHutBreak:$h});o.add(gi.group);const Bi=v1(t,re);o.add(Bi.mesh);const Oi=S1(t);o.add(Oi.points);const Kn=m1(ri,W,re,Me,Bi,t,Oi,G,Pi,Zn.treeObstacles,{onHitTree:Zn.stripTreeSnow,onHitHut:gi.hideHut,onHitPole:ri.markPoleBlack});o.add(Kn.group);const In=N1({skiGraph:W,liftsData:N,landmarksData:G,treeObstacles:Zn.treeObstacles,sampleTerrainY:re,sampleTerrainNormal:Me,sprayController:Oi});o.add(In.group);const Ms=g1(Et,Nt,t);o.add(Ms.group),S.attachToScene(o,{skipObjects:[f,vs,Bi.mesh,Oi.points,Ms.group],spruceMat:Zn.treeMat});const As=document.getElementById("top-bar"),Ns=document.getElementById("mode-slider"),Ui=document.getElementById("mode-thumb"),ys=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),zi=document.querySelector('#mode-slider .mode-btn[data-mode="west"]'),R=document.getElementById("west-dropdown"),Z=Array.from(document.querySelectorAll("#west-dropdown [data-west]")),mt=document.getElementById("dof-toggle-btn"),nt=document.getElementById("menu-wrap"),$=document.getElementById("menu-toggle-btn"),Jt=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),ve=document.querySelector('#menu-dropdown [data-action="switch-season"]'),Xt=document.querySelector('#menu-dropdown [data-action="low-graphics"]'),Ae=document.getElementById("menu-fps"),on=document.getElementById("season-menu-label"),Ke=document.getElementById("time-slider-wrap"),an=document.getElementById("time-knob"),Un=document.getElementById("time-label"),zn=document.getElementById("follow-pill"),En=document.getElementById("follow-status"),li=new v,Nn=new xt;let We=0,Jn="winter",An="winter",_i=!1,H=0;const st=2.2,Qt=9;let Ot=0,fe=Oc,Re=null,qt=!1;function Xe(){return Re||(Re=V1({summerImg:vt.image,surfaceImg:et.image,roadImg:q.image,landmarksData:G,widthU:Et,heightU:Nt,sampleTerrainY:re,sampleTerrainNormal:Me,isMobile:t}),S.attachToMaterial(Re.shrubMat,{normalBias:.02,depthBias:-15e-5}),o.add(Re.group),Re)}function je(z){const dt=ue.clamp(z,0,1),ie=1-dt;Qe.userData.snowMixUniform.value=ie,Zn.treeMat.userData.treeSnowUniform.value=ie,Zn.treeMat.userData.treeScaleUniform.value=1+.1*dt,qs.userData.summerTUniform.value=dt;const Zt=ue.smoothstep(dt,0,.55);Ms.setSnowOpacity(1-Zt);const ft=ie>.35;if(gi.setSnowVisible(ft),ri.setSnowVisible(ft),Re||dt>.74){const Ce=Xe(),bn=ue.smoothstep(dt,.74,1);Ce.setGrowth(bn)}}function Oe(z,{immediateBake:dt=!1,skipForestBake:ie=!1,todOverride:Zt=null}={}){r=ue.clamp(z,zo,tl);const ft=Zt||qu(r,Ot);d.color.copy(ft.sunColor),d.intensity=ft.sunIntensity,d.shadow.radius=ft.dynamicShadowRadius,d.shadow.intensity=qt?0:ft.dynamicShadowIntensity,g.color.copy(ft.hemiSkyColor),g.groundColor.copy(ft.hemiGroundColor),g.intensity=ft.hemiIntensity,M.color.copy(ft.fillColor),M.intensity=ft.fillIntensity,n.toneMappingExposure=ft.exposure,o.fog.color.copy(ft.fogColor),document.body.style.background=`#${ft.fogColor.getHexString()}`;const Ce=f.material.uniforms;Ce.uZenith.value.copy(ft.zenithColor),Ce.uHorizon.value.copy(ft.horizonColor),Ce.uSunGlow.value.copy(ft.sunGlowColor),Ce.uStarAlpha.value=ft.starAlpha,Ce.uSunDir.value.copy(ft.sunDir);const bn=ue.clamp((ft.sunIntensity*.24+ft.hemiIntensity*.55)/1.28,.36,1);Nn.copy(ft.snowColor).multiplyScalar(bn),Ms.setTimeColors(ft.mistColor,ft.snowColor,ft.mistOpacity),Bi.setTimeColors(ft.fogColor,ft.trailTint),ri.setTimeColors(ft.fogColor,ft.trailTint,ft.sunIntensity),Oi.setTimeColors(ft.fogColor,Nn),gi.setTimeColors(ft.fogColor,Nn),gi.setNightGlow(ft.windowEmissive),Kn.setNightGlow(ft.windowEmissive),S.setStaticShadowStrength(qt?0:ft.staticShadowStrength);const ln=(r-zo)/(tl-zo);an&&(an.style.left=`${ln*100}%`),Un&&(Un.textContent=ft.formatted),Ke&&(Ke.setAttribute("aria-valuenow",r.toFixed(2)),Ke.setAttribute("aria-valuetext",ft.formatted)),S.setSunDirection(ft.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Qe}),!(ie||qt)&&(dt?(We&&(cancelAnimationFrame(We),We=0),S.setSunDirection(ft.lightDir,{forestCtrl:Zn,skyDome:null,terrainMat:Qe})):(li.copy(ft.lightDir),We||(We=requestAnimationFrame(()=>{We=0,S.setSunDirection(li,{forestCtrl:Zn,skyDome:null,terrainMat:Qe})}))))}if(Oe(Oc,{immediateBake:!0}),Ke){let z=!1;const dt=Zt=>{const ft=Ke.getBoundingClientRect();if(ft.width<=1)return;const Ce=ue.clamp((Zt-ft.left)/ft.width,0,1);Oe(zo+Ce*(tl-zo))};Ke.addEventListener("pointerdown",Zt=>{Zt.stopPropagation(),Zt.preventDefault(),z=!0,Ke.setPointerCapture(Zt.pointerId),Ke.classList.add("is-dragging"),dt(Zt.clientX)}),Ke.addEventListener("pointermove",Zt=>{z&&(Zt.stopPropagation(),dt(Zt.clientX))});const ie=Zt=>{z&&(Zt.stopPropagation(),z=!1,Ke.classList.remove("is-dragging"),Ke.hasPointerCapture(Zt.pointerId)&&Ke.releasePointerCapture(Zt.pointerId))};Ke.addEventListener("pointerup",ie),Ke.addEventListener("pointercancel",ie),Ke.addEventListener("keydown",Zt=>{const ft=Zt.shiftKey?1:.25;Zt.key==="ArrowLeft"||Zt.key==="ArrowDown"?(Zt.preventDefault(),Oe(r-ft,{immediateBake:!0})):(Zt.key==="ArrowRight"||Zt.key==="ArrowUp")&&(Zt.preventDefault(),Oe(r+ft,{immediateBake:!0}))})}let $e=!1,Cn=null;const tn=document.getElementById("focus-ping"),kn=new v,Ze=new v;function dn(z,dt){tn&&(tn.style.left=`${z}px`,tn.style.top=`${dt}px`,tn.classList.remove("is-pinging"),tn.offsetWidth,tn.classList.add("is-pinging"))}function en(z){$e=!!z,$e||(Cn=null),mt&&(mt.classList.toggle("is-active",$e),mt.setAttribute("aria-pressed",$e?"true":"false"))}mt&&(mt.addEventListener("pointerdown",z=>z.stopPropagation()),mt.addEventListener("pointerup",z=>z.stopPropagation()),mt.addEventListener("click",z=>{z.stopPropagation(),en(!$e)}));let ze="mount",Ne=null;function rn(z){Ne!==null&&Ne!==z&&Kn.defocusTempSleigher(Ne),Ne=z}function Gi(z,dt){const ie=Kn.getSkierStatus(dt);return z!=null&&z.name?`Following ${ie}`:`Following #${dt+1} - ${ie}`}let xn=!1,Fn=null;const ts=new v,wi=E.clone(),Ys=Te.clone();let xi="none",so=0,Hi=.7;const Ni=new v,Cs=new v,es=new v,Ri=new v,fo=new Di,po=new Di;let Zo=0;function wo(z){zn&&(zn.style.display=z?"inline-flex":"none")}let Ko="high",Zs=!1;function bo(z){if(Zs=!!z,Zs&&Fs(!1),R&&zi&&As&&Zs){const dt=As.getBoundingClientRect(),ie=zi.getBoundingClientRect(),Zt=R.offsetWidth||130,ft=ie.left-dt.left+(ie.width-Zt)*.5,Ce=Math.max(0,dt.width-Zt);R.style.left=`${ue.clamp(ft,0,Ce)}px`}R&&R.classList.toggle("is-open",Zs),zi&&zi.setAttribute("aria-expanded",Zs?"true":"false")}let oo=!1;function Fs(z){oo=!!z,oo&&Zs&&bo(!1),nt&&nt.classList.toggle("is-open",oo),$&&($.classList.toggle("is-active",oo),$.setAttribute("aria-expanded",oo?"true":"false"))}function ei(){Jt&&Jt.classList.toggle("is-active",xn);for(const z of Z)z.classList.toggle("is-active",ze==="west"&&z.dataset.west===Ko)}let Ve=!1,Wn=0,Ki=0;const Qn=new Set,os=new Xs(0,0,0,"YXZ"),Bs=new v,Ss=new v,Pn=new v,ji=new v,hs=new v,wn=1,fi=.2,Li=document.getElementById("fly-hint"),ws=document.getElementById("fly-joy"),Xn=document.getElementById("fly-joy-knob"),Dn=document.getElementById("fly-vert"),vi=document.getElementById("fly-vert-knob");let $i=0;const Mi={jx:0,jy:0,v:0};t&&document.body.classList.add("is-fly-touch");function ao(){t||!Li||window.matchMedia("(pointer: coarse)").matches||(Li.classList.add("is-visible"),clearTimeout($i),$i=setTimeout(()=>Li.classList.remove("is-visible"),6e3))}function si(){Ve=!1,Y.enabled=!0,Qn.clear(),Mi.jx=Mi.jy=Mi.v=0,clearTimeout($i),Li&&Li.classList.remove("is-visible"),document.body.classList.remove("is-flying"),n.domElement.style.cursor="",Xn&&(Xn.style.transform=""),vi&&(vi.style.transform="")}function Ks(){if(Fs(!1),bo(!1),Ve){ao();return}Ne===null&&!xn&&Fn===null&&xi!=="to_mount"&&(wi.copy(a.position),Ys.copy(Kt)),rn(null),xn=!1,Fn=null,Cn=null,xi="none",wo(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),os.setFromQuaternion(a.quaternion,"YXZ"),Wn=os.y,Ki=os.x,ji.set(0,0,0),Ve=!0,Y.enabled=!1,document.body.classList.add("is-flying"),n.domElement.style.cursor="grab",To("fly"),ao()}function ro(z){Ki=ue.clamp(Ki,-1.48,1.48),os.set(Ki,Wn,0,"YXZ"),a.quaternion.setFromEuler(os),Bs.set(0,0,-1).applyQuaternion(a.quaternion),Ss.set(1,0,0).applyQuaternion(a.quaternion);let dt=(Qn.has("KeyD")?1:0)-(Qn.has("KeyA")?1:0)+Mi.jx,ie=(Qn.has("KeyW")?1:0)-(Qn.has("KeyS")?1:0)-Mi.jy,Zt=(Qn.has("Space")?1:0)-(Qn.has("ShiftLeft")||Qn.has("ShiftRight")?1:0)+Mi.v;const ft=Math.hypot(dt,ie);ft>1&&(dt/=ft,ie/=ft),Zt=ue.clamp(Zt,-1,1),Pn.set(0,0,0).addScaledVector(Bs,ie).addScaledVector(Ss,dt),Pn.y+=Zt;const Ce=re(a.position.x,a.position.z),bn=Math.hypot(a.position.x-Kt.x,a.position.y-30,a.position.z-Kt.z),ln=Math.min(bn,Math.max(0,a.position.y-Ce)*3+4),Vn=ue.clamp(2.5+.2*ln,2.5,90);hs.subVectors(Pn,ji);const ki=hs.length();if(ki>1e-6){const fn=1/(Pn.length()>ji.length()+1e-4?wn:fi);ji.addScaledVector(hs,Math.min(1,fn*z/ki))}a.position.addScaledVector(ji,Vn*z),a.position.y=ue.clamp(a.position.y,Ce+.8,420),Y.target.copy(a.position).addScaledVector(Bs,30)}window.addEventListener("keydown",z=>{!Ve||z.metaKey||z.altKey||z.ctrlKey||["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight"].includes(z.code)&&(z.preventDefault(),Qn.add(z.code))}),window.addEventListener("keyup",z=>Qn.delete(z.code)),window.addEventListener("blur",()=>Qn.clear());let us=null,Eo=0,js=0;n.domElement.addEventListener("pointerdown",z=>{if(!(!Ve||us!==null)){us=z.pointerId,Eo=z.clientX,js=z.clientY;try{n.domElement.setPointerCapture(z.pointerId)}catch{}n.domElement.style.cursor="grabbing"}}),n.domElement.addEventListener("pointermove",z=>{if(!Ve||z.pointerId!==us)return;const dt=t?.005:.0035;Wn-=(z.clientX-Eo)*dt,Ki-=(z.clientY-js)*dt,Eo=z.clientX,js=z.clientY});const ia=z=>{z.pointerId===us&&(us=null,Ve&&(n.domElement.style.cursor="grab"))};n.domElement.addEventListener("pointerup",ia),n.domElement.addEventListener("pointercancel",ia);function sa(z,dt,ie,Zt){if(!z)return;let ft=null;const Ce=ln=>{const Vn=z.getBoundingClientRect();ie(ln.clientX-(Vn.left+Vn.width/2),ln.clientY-(Vn.top+Vn.height/2),Vn)};z.addEventListener("pointerdown",ln=>{ft===null&&(ft=ln.pointerId,z.setPointerCapture(ln.pointerId),z.classList.add("is-dragging"),ln.stopPropagation(),Ce(ln))}),z.addEventListener("pointermove",ln=>{ln.pointerId===ft&&Ce(ln)});const bn=ln=>{ln.pointerId===ft&&(ft=null,z.classList.remove("is-dragging"),dt.style.transform="",Zt())};z.addEventListener("pointerup",bn),z.addEventListener("pointercancel",bn)}sa(ws,Xn,(z,dt,ie)=>{const Zt=ie.width/2-23,ft=Math.hypot(z,dt),Ce=ft>Zt?Zt/ft:1;z*=Ce,dt*=Ce,Xn.style.transform=`translate(${z}px, ${dt}px)`,Mi.jx=z/Zt,Mi.jy=dt/Zt},()=>{Mi.jx=0,Mi.jy=0}),sa(Dn,vi,(z,dt,ie)=>{const Zt=ie.height/2-19;dt=ue.clamp(dt,-Zt,Zt),vi.style.transform=`translate(0, ${dt}px)`,Mi.v=-dt/Zt},()=>{Mi.v=0});function To(z,dt=!0){ei(),z!=="fly"&&Ve&&si(),ze=z;let ie=null;for(const Zt of ys){const ft=Zt.dataset.mode===z;Zt.classList.toggle("is-active",ft),Zt.setAttribute("aria-pressed",ft?"true":"false"),ft&&(ie=Zt)}Ui&&ie&&(dt||(Ui.style.transition="none"),Ui.style.width=`${ie.offsetWidth}px`,Ui.style.transform=`translateX(${ie.offsetLeft}px)`,dt||(Ui.offsetWidth,Ui.style.transition=""))}requestAnimationFrame(()=>To(ze,!1)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>To(ze,!1));function ul(z){const dt=Kn.getActivePeople();if(dt.length===0)return-1;const ie=[],Zt=[];for(let Ce=0;Ce<dt.length;Ce++)dt[Ce].id!==z&&(Zt.push(dt[Ce].id),(dt[Ce].state==="SKIING"||dt[Ce].state==="RIDING")&&ie.push(dt[Ce].id));const ft=ie.length>0?ie:Zt;return ft.length===0?dt[0].id:ft[Math.floor(Math.random()*ft.length)]}function Ea(z){const dt=Kn.getActivePeople()[z];if(!dt)return;!Ve&&Ne===null&&!xn&&Fn===null&&xi!=="to_mount"&&(wi.copy(a.position),Ys.copy(Kt)),Fn=null,xn=!1,Cn=null,rn(z),ts.copy(dt.pos),Y.enablePan=!1,Y.zoomToCursor=!1,Y.minDistance=2.6,Y.maxDistance=48,Y.minPolarAngle=ue.degToRad(15),Y.maxPolarAngle=ue.degToRad(82),xi="to_follow",so=0,Hi=.72,Ni.copy(a.position),Cs.copy(Y.target),fo.copy(a.quaternion),Ri.set(dt.pos.x,dt.pos.y+.25,dt.pos.z);const ie=-Math.sin(dt.yaw),Zt=-Math.cos(dt.yaw),ft=9.5,Ce=ue.degToRad(62),bn=ft*Math.sin(Ce),ln=ft*Math.cos(Ce);es.set(Ri.x+(ie*.85-Zt*.52)*bn,Math.max(re(Ri.x,Ri.z)+2.5,Ri.y+ln),Ri.z+(Zt*.85+ie*.52)*bn),En&&(En.textContent=Gi(dt,z)),wo(!0),To("follow")}function Ta(){if(Jn==="summer")return;!Ve&&Ne===null&&!xn&&Fn===null&&xi!=="to_mount"&&(wi.copy(a.position),Ys.copy(Kt)),Fn=null,rn(null),Cn=null,xn=!0,ts.copy(In.pos),Y.enablePan=!1,Y.zoomToCursor=!1,Y.minDistance=1.6,Y.maxDistance=42,Y.minPolarAngle=ue.degToRad(15),Y.maxPolarAngle=ue.degToRad(82),xi="to_follow_dog",so=0,Hi=.72,Ni.copy(a.position),Cs.copy(Y.target),fo.copy(a.quaternion),Ri.set(In.pos.x,In.pos.y+.16,In.pos.z);const z=-Math.sin(In.yaw),dt=-Math.cos(In.yaw),ie=6.2,Zt=ue.degToRad(62),ft=ie*Math.sin(Zt),Ce=ie*Math.cos(Zt);es.set(Ri.x+(z*.85-dt*.52)*ft,Math.max(re(Ri.x,Ri.z)+1.8,Ri.y+Ce),Ri.z+(dt*.85+z*.52)*ft),En&&(En.textContent=`Following Dog - ${In.getStatusText()}`),wo(!0),To("follow")}function Ao(z,dt,ie,Zt,ft,Ce,bn,ln){!Ve&&Ne===null&&!xn&&Fn===null&&xi!=="to_mount"&&(wi.copy(a.position),Ys.copy(Kt)),rn(null),xn=!1,Cn=null,Fn=new v(ie,Zt,ft),Y.enablePan=!1,Y.zoomToCursor=!1,Y.minDistance=4.5,Y.maxDistance=120,Y.minPolarAngle=ue.degToRad(18),Y.maxPolarAngle=ue.degToRad(82),xi="to_inspect",so=0,Hi=.72,Ni.copy(a.position),Cs.copy(Y.target),Ri.copy(Fn),es.set(ie+Ce,Math.max(re(ie+Ce,ft+ln)+2,Zt+bn),ft+ln),wo(!1),To(z)}function oa(){const z=Ve;wo(!1),To("mount"),!(!z&&Ne===null&&!xn&&Fn===null&&xi==="none")&&(rn(null),xn=!1,Fn=null,Cn=null,Y.enablePan=!1,Y.zoomToCursor=!1,Y.minDistance=85,Y.maxDistance=460,Y.minPolarAngle=xe,Y.maxPolarAngle=pe,xi="to_mount",so=0,Hi=.65,Ni.copy(a.position),Cs.copy(Y.target),fo.copy(a.quaternion),es.copy(wi),Ri.copy(Kt),Bt(wi,po))}function Os(z,dt="high"){var ie,Zt;if(Fs(!1),bo(!1),z==="mount")oa();else if(z==="top"){const ft=re(-82,56);Ao("top","Summit Huts & 50m Radio Tower",-82,ft+1.2,56,14,10,-14)}else if(z==="seat"){const ft=((ie=G.mid_station)==null?void 0:ie.platform_pos)||((Zt=G.bridge)==null?void 0:Zt.p1)||[51,13.1,96.3],Ce=re(ft[0]+1.5,ft[2]+1);Ao("seat","Chairlift Spring, Bridge & 12-та станція",ft[0]+1,Ce+.5,ft[2]+1,9,7,-10)}else if(z==="center"){const ft=re(30.5,35.5);Ao("center","Center Бугель Base Huts",30.5,ft+.5,35.5,11,7.5,-11)}else if(z==="north"){const ft=re(-24.5,-47.5);Ao("north","North Бугель Base Huts",-24.5,ft+.5,-47.5,10,7,-11)}else if(z==="west")if(Ko=dt==="mid"||dt==="low"?dt:"high",Ko==="mid"){const ft=re(-149.2,-80.4);Ao("west","Mid West Бугель",-149.2,ft+.5,-80.4,11,8,-12)}else if(Ko==="low"){const ft=re(-131.6,-128.3);Ao("west","Low West Бугель",-131.6,ft+.5,-128.3,11,8,-12)}else{const ft=re(-122,-49.5);Ao("west","High West Бугель",-122,ft+.5,-49.5,11,8,-12)}else if(z==="fly")Ks();else if(z==="follow"){const ft=ul(Ne);ft>=0&&Ea(ft)}}Ns&&(Ns.addEventListener("pointerdown",z=>z.stopPropagation()),Ns.addEventListener("pointerup",z=>z.stopPropagation()));for(const z of ys)z.addEventListener("click",dt=>{if(dt.stopPropagation(),z.dataset.mode==="west"){bo(!Zs);return}Os(z.dataset.mode)});R&&(R.addEventListener("pointerdown",z=>z.stopPropagation()),R.addEventListener("pointerup",z=>z.stopPropagation()));for(const z of Z)z.addEventListener("click",dt=>{dt.stopPropagation(),Os("west",z.dataset.west)});nt&&(nt.addEventListener("pointerdown",z=>z.stopPropagation()),nt.addEventListener("pointerup",z=>z.stopPropagation())),$&&$.addEventListener("click",z=>{z.stopPropagation(),Fs(!oo)});function Ka(){_i||(An=Jn==="winter"?"summer":"winter",fe=r,_i=!0,H=0,An==="summer"?(Xe(),Jn="summer",ri.setSeason("summer"),Kn.setSeason("summer"),gi.setSeason("summer"),In.group.visible=!1,Bi.mesh.visible=!1,Jt&&(Jt.style.display="none"),(xn||Ne!==null)&&oa()):Ne!==null&&oa(),on&&(on.textContent=An==="summer"?"Switch to Winter":"Switch to Summer"))}Jt&&Jt.addEventListener("click",z=>{z.stopPropagation(),Fs(!1),Ta()}),ve&&ve.addEventListener("click",z=>{z.stopPropagation(),Fs(!1),Ka()});function aa(z){qt=!!z,n.shadowMap.enabled=!qt,d.castShadow=!qt,Xt&&(Xt.classList.toggle("is-active",qt),Xt.setAttribute("aria-checked",qt?"true":"false")),Oe(r,{immediateBake:!qt,skipForestBake:qt})}Xt&&Xt.addEventListener("click",z=>{z.stopPropagation(),Fs(!1),aa(!qt)}),window.addEventListener("pointerdown",z=>{oo&&nt&&!nt.contains(z.target)&&Fs(!1),Zs&&R&&!R.contains(z.target)&&!(zi!=null&&zi.contains(z.target))&&bo(!1)}),window.addEventListener("keydown",z=>{var dt;if(z.key==="Escape"&&(oo||Zs)){Fs(!1),bo(!1);return}z.key==="Escape"||z.key==="1"||z.key==="Enter"&&Ne!==null&&!((dt=document.activeElement)!=null&&dt.closest("#mode-slider, #menu-dropdown, #west-dropdown"))?Os("mount"):z.key==="2"?Os("top"):z.key==="3"?Os("seat"):z.key==="4"?Os("center"):z.key==="5"?Os("north"):z.key==="6"?Os("west"):z.key==="7"?Os("follow"):z.key==="8"&&Os("fly")}),Y.addEventListener("start",()=>{xi!=="none"&&(xi="none")});const mo=new s_,ra=new nn,$s=new v,Bo=Kn.pickableMeshes,go=In.pickableMeshes;function Oo(z,dt,ie=28){const Zt=n.domElement.getBoundingClientRect(),ft=z-Zt.left,Ce=dt-Zt.top;if(ra.set(ft/Zt.width*2-1,-(Ce/Zt.height)*2+1),mo.setFromCamera(ra,a),Jn==="winter"&&!_i&&mo.intersectObjects(go,!1).length>0)return{type:"dog"};const bn=mo.intersectObjects(Bo,!1);if(bn.length>0&&bn[0].instanceId!==void 0){const di=Kn.resolveSkierId(bn[0].object,bn[0].instanceId);if(di>=0)return{type:"skier",id:di}}let ln=null,Vn=1/0;if(Jn==="winter"&&!_i&&($s.set(In.pos.x,In.pos.y+.14,In.pos.z).project(a),$s.z>=-1&&$s.z<=1)){const di=($s.x*.5+.5)*Zt.width,fn=(-$s.y*.5+.5)*Zt.height,jn=Math.hypot(di-ft,fn-Ce);jn<=ie&&(Vn=jn+$s.z*2,ln={type:"dog"})}const ki=Kn.getActivePeople();for(let di=0;di<ki.length;di++){const fn=ki[di].pos;if($s.set(fn.x,fn.y+.22,fn.z).project(a),$s.z<-1||$s.z>1)continue;const jn=($s.x*.5+.5)*Zt.width,ns=(-$s.y*.5+.5)*Zt.height,Wi=Math.hypot(jn-ft,ns-Ce);if(Wi<=ie){const pi=Wi+$s.z*2;pi<Vn&&(Vn=pi,ln={type:"skier",id:di})}}return ln}function Vs(z,dt){const ie=n.domElement.getBoundingClientRect(),Zt=z-ie.left,ft=dt-ie.top;ra.set(Zt/ie.width*2-1,-(ft/ie.height)*2+1),mo.setFromCamera(ra,a);const Ce=[F,gi.group,ri.group];Wt&&Ce.push(Wt);for(let ki=0;ki<Zn.chunks.length;ki++){const di=Zn.chunks[ki];di.mesh.visible&&mo.ray.intersectsBox(di.bounds)&&Ce.push(di.mesh)}const ln=mo.intersectObjects(Ce,!0).find(ki=>!ki.object.isPoints);if(ln)return ln.point.clone();const Vn=mo.intersectObject(vs,!1);return Vn.length>0?Vn[0].point.clone():null}const Co=document.getElementById("ctx-menu"),fs=document.getElementById("ctx-summon-sleigher");let lo=null;const Js=()=>{Co&&Co.classList.remove("is-open"),lo=null};Co&&fs&&(n.domElement.addEventListener("contextmenu",z=>{if(Jn!=="winter")return;const dt=n.domElement.getBoundingClientRect(),ie=z.clientX-dt.left,Zt=z.clientY-dt.top;ra.set(ie/dt.width*2-1,-(Zt/dt.height)*2+1),mo.setFromCamera(ra,a);const ft=mo.intersectObject(F,!1);if(ft.length===0){Js();return}z.preventDefault(),lo=ft[0].point.clone();const Ce=Math.min(z.clientX,window.innerWidth-190),bn=Math.min(z.clientY,window.innerHeight-60);Co.style.left=`${Math.max(8,Ce)}px`,Co.style.top=`${Math.max(8,bn)}px`,Co.classList.add("is-open")}),fs.addEventListener("click",z=>{z.stopPropagation();const dt=lo;if(Js(),fs.blur(),!dt||Jn!=="winter")return;const ie=Kn.summonSleigherAt(dt.x,dt.z);ie>=0&&Ea(ie)}),window.addEventListener("pointerdown",z=>{Co.classList.contains("is-open")&&!Co.contains(z.target)&&Js()}),window.addEventListener("keydown",z=>{z.key==="Escape"&&Js()}));let ja=0,fl=0,Aa=!1;n.domElement.addEventListener("pointerdown",z=>{ja=z.clientX,fl=z.clientY,Aa=!0}),n.domElement.addEventListener("pointermove",z=>{if(t||Aa)return;const dt=Oo(z.clientX,z.clientY,20);n.domElement.style.cursor=dt?"pointer":"grab"}),n.domElement.addEventListener("pointerup",z=>{if(Aa=!1,Math.hypot(z.clientX-ja,z.clientY-fl)>6||z.button===2)return;const ie=Ve?null:Oo(z.clientX,z.clientY,28);if((ie==null?void 0:ie.type)==="dog")Ta();else if((ie==null?void 0:ie.type)==="skier")Ea(ie.id);else if($e&&Ne===null&&!xn){const Zt=Vs(z.clientX,z.clientY);Zt&&(Cn=Zt,dn(z.clientX,z.clientY))}}),window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),s.setSize(window.innerWidth,window.innerHeight),To(ze,!1)});function Ca(z,dt,ie,Zt,ft,Ce){xi="none",rn(null),xn=!1,Cn=null,wo(!1),Y.target.set(z,dt,ie);const bn=new Hu(Zt,ue.degToRad(ft),ue.degToRad(Ce)),ln=new v().setFromSpherical(bn);a.position.copy(Y.target).add(ln),Y.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:a,controls:Y,nTrees:Zn.totalTrees,forestInfo:{totalTrees:Zn.totalTrees,baseTrees:Zn.baseTrees,extraTrees:Zn.extraTrees,chunkCount:Zn.chunks.length},nRoutes:W.routes.length,nLifts:N.length,setLiftActive:ri.setLiftActive,switchSeason:Ka,getSeason:()=>Jn,getShrubCount:()=>(Re==null?void 0:Re.totalShrubs)??0,nSkiers:Kn.skiers.length,landmarks:G,enterFollowMode:Ea,enterFollowDogMode:Ta,getCullingStats:()=>Vo.getStats(),getShadowStats:()=>S.getStats(),getMacroDofState:()=>s.getState(),setDofEnabled:en,isDofEnabled:()=>$e,setLowGraphics:aa,isLowGraphics:()=>qt,getCustomFocusPoint:()=>Cn?Cn.toArray():null,setTimeOfDay:z=>Oe(z,{immediateBake:!0}),getTimeOfDay:()=>r,setSunDirection:(z,dt,ie)=>S.setSunDirection(new v(z,dt,ie),{forestCtrl:Zn,skyDome:f,terrainMat:Qe}),getDogState:()=>In.getStateSummary(),getDogScreenPos:()=>{const z=new v(In.pos.x,In.pos.y+.14,In.pos.z).project(a),dt=n.domElement.getBoundingClientRect();return{x:dt.left+(z.x*.5+.5)*dt.width,y:dt.top+(-z.y*.5+.5)*dt.height,ndcZ:z.z}},enterInspectLandmark:Ao,returnToMountView:oa,selectViewMode:Os,getActiveMode:()=>ze,focusPoint:Ca,getSkierSummary:z=>{const dt=Kn.getActivePeople()[z];return dt?{id:dt.id,isAero:dt.isAero,state:dt.state,yaw:dt.yaw,skiPitch:dt.skiPitch}:null},findSkierByFilter:z=>{var dt;return((dt=Kn.getActivePeople().find(z))==null?void 0:dt.id)??-1},getMountAngles:()=>{const z=a.position.x-Kt.x,dt=a.position.y-Kt.y,ie=a.position.z-Kt.z,Zt=Math.hypot(z,dt,ie)||1,ft=ue.radToDeg(Math.acos(ue.clamp(dt/Zt,-1,1))),Ce=new v(0,0,-1).applyQuaternion(a.quaternion),bn=ue.radToDeg(Math.acos(ue.clamp(-Ce.y,-1,1)));return{target:Y.target.toArray(),camPos:a.position.toArray(),orbitPolarDeg:ft,lookFromVertDeg:bn}},getFollowedSkierId:()=>Ne,getSkierScreenPos:z=>{const dt=Kn.getActivePeople()[z];if(!dt)return null;const ie=new v(dt.pos.x,dt.pos.y+.22,dt.pos.z).project(a),Zt=n.domElement.getBoundingClientRect();return{x:Zt.left+(ie.x*.5+.5)*Zt.width,y:Zt.top+(-ie.y*.5+.5)*Zt.height,ndcZ:ie.z}},getVisibleSkiers:()=>{const z=n.domElement.getBoundingClientRect(),dt=[],ie=Kn.getActivePeople();for(let Zt=0;Zt<ie.length;Zt++){const ft=ie[Zt],Ce=new v(ft.pos.x,ft.pos.y+.22,ft.pos.z).project(a);Ce.z>=-1&&Ce.z<=1&&Math.abs(Ce.x)<=.85&&Math.abs(Ce.y)<=.85&&dt.push({id:Zt,x:z.left+(Ce.x*.5+.5)*z.width,y:z.top+(-Ce.y*.5+.5)*z.height,dist:a.position.distanceTo(ft.pos)})}return dt.sort((Zt,ft)=>Zt.dist-ft.dist),dt}};const Vo=h1({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Gs=new v,ds=new v;let $a=performance.now(),co=0,Ja=$a;function Qa(z){requestAnimationFrame(Qa);const dt=Math.min(.05,(z-$a)/1e3);$a=z,co++;const ie=z-Ja;if(ie>=1e3&&(Ae&&(Ae.textContent=`${Math.round(co*1e3/ie)} fps`),co=0,Ja=z),Vo.updateFromCamera(a),Zn.updateVisibility(Vo),Re&&Re.group.visible&&Re.updateVisibility(Vo),_i){H+=dt;const ft=Math.min(1,H/st),Ce=ft*ft*(3-2*ft);Ot=An==="summer"?Ce:1-Ce,je(Ot);const bn=ft*Qt%1,ln=nS(bn,Ot);Oe(ln.hours,{skipForestBake:!0,todOverride:ln}),ft>=1&&(_i=!1,Ot=An==="summer"?1:0,je(Ot),An==="winter"&&(Jn="winter",ri.setSeason("winter"),Kn.setSeason("winter"),gi.setSeason("winter"),In.group.visible=!0,Bi.mesh.visible=!0,Jt&&(Jt.style.display="")),Oe(fe,{immediateBake:!0}))}if(Pi.userData.timeUniform.value=z*.001,ri.advanceLifts(dt),Kn.updateSkiers(dt,z*.001,a.position,Vo,Ne),Jn==="winter"&&(In.update(dt,z*.001,Kn.skiers,a.position),Bi.update(z*.001),Oi.update(z*.001,n.domElement.height)),gi.updateLandmarks(z*.001),ri.updateCarrierVisuals(Vo),Ms.updateAtmosphere(dt),Ve)ro(dt);else if(xi!=="none"){so+=dt;const ft=Math.min(1,so/Hi),Ce=1-Math.pow(1-ft,3);if(xi==="to_follow"&&Ne!==null){const bn=Kn.getActivePeople()[Ne];bn&&(Gs.subVectors(bn.pos,ts),Ri.add(Gs),es.add(Gs),ts.copy(bn.pos))}else xi==="to_follow_dog"&&xn&&(Gs.subVectors(In.pos,ts),Ri.add(Gs),es.add(Gs),ts.copy(In.pos));Y.target.lerpVectors(Cs,Ri,Ce),a.position.lerpVectors(Ni,es,Ce),xi==="to_mount"?a.quaternion.slerpQuaternions(fo,po,Ce):Y.update(),ft>=1&&(xi==="to_mount"&&(Y.target.copy(Kt),Y.update(),Bt(a.position,a.quaternion)),xi="none")}else if(Ne!==null){const ft=Kn.getActivePeople()[Ne];if(!ft)oa();else{ds.set(ft.pos.x,ft.pos.y+.25,ft.pos.z),Gs.subVectors(ds,Y.target),Y.target.addScaledVector(Gs,Math.min(1,dt*12)),a.position.addScaledVector(Gs,Math.min(1,dt*12)),ts.copy(ft.pos),Y.update();const Ce=re(a.position.x,a.position.z);a.position.y<Ce+1.1&&(a.position.y=Ce+1.1,a.lookAt(Y.target)),z-Zo>180&&En&&(Zo=z,En.textContent=Gi(ft,Ne))}}else if(xn){ds.set(In.pos.x,In.pos.y+.16,In.pos.z),Gs.subVectors(ds,Y.target),Y.target.addScaledVector(Gs,Math.min(1,dt*12)),a.position.addScaledVector(Gs,Math.min(1,dt*12)),ts.copy(In.pos),Y.update();const ft=re(a.position.x,a.position.z);a.position.y<ft+1&&(a.position.y=ft+1,a.lookAt(Y.target)),z-Zo>180&&En&&(Zo=z,En.textContent=`Following Dog - ${In.getStatusText()}`)}else if(Fn!==null){Y.target.copy(Fn),Y.update();const ft=re(a.position.x,a.position.z);a.position.y<ft+1.5&&(a.position.y=ft+1.5,a.lookAt(Y.target))}else{Y.target.copy(Kt),Y.update();const ft=re(a.position.x,a.position.z);a.position.y<ft+2.5&&(a.position.y=ft+2.5),Bt(a.position,a.quaternion)}if(qt||S.updateDynamicShadow(a,Y.target),Ne!==null){const ft=Kn.getActivePeople()[Ne];ft?ds.set(ft.pos.x,ft.pos.y+.25,ft.pos.z):ds.copy(Y.target)}else xn?ds.set(In.pos.x,In.pos.y+.16,In.pos.z):Cn!==null?ds.copy(Cn):Fn!==null?ds.copy(Y.target):Ve?ds.copy(a.position).addScaledVector(Bs,20):ds.set(Kt.x,38,Kt.z);kn.set(0,0,-1).applyQuaternion(a.quaternion);const Zt=Math.max(a.near+.1,Ze.subVectors(ds,a.position).dot(kn));s.render(o,a,{active:$e,focusDist:Zt,isDog:xn,dt})}requestAnimationFrame(Qa),requestAnimationFrame(()=>requestAnimationFrame(()=>{var z;return(z=window.__loader)==null?void 0:z.finish()}))}iS().catch(i=>{var t;console.error("Trostian 3D init failed:",i),(t=window.__loader)==null||t.finish()});

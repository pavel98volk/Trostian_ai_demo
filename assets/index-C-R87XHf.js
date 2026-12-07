(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ru="174",vr={ROTATE:0,DOLLY:1,PAN:2},gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qf=0,ju=1,Yf=2,au=1,cd=2,js=3,xs=0,Yi=1,Ds=2,go=0,No=1,Ku=2,$u=3,Ju=4,ud=5,Ks=100,Zf=101,jf=102,Kf=103,$f=104,Jf=200,hd=201,Qf=202,tp=203,cl=204,ea=205,ep=206,np=207,ip=208,sp=209,op=210,rp=211,ap=212,lp=213,cp=214,gc=0,_c=1,vc=2,wr=3,xc=4,Mc=5,Sc=6,yc=7,dd=0,up=1,hp=2,_o=0,dp=1,fp=2,pp=3,fd=4,mp=5,gp=6,_p=7,pd=300,br=301,Er=302,wc=303,bc=304,pl=306,$s=1e3,qi=1001,Ec=1002,Ci=1003,vp=1004,Sa=1005,Qi=1006,Rl=1007,Fo=1008,Is=1009,md=1010,gd=1011,na=1012,lu=1013,vo=1014,Gs=1015,Pr=1016,cu=1017,uu=1018,Tr=1020,_d=35902,vd=1021,xd=1022,vs=1023,Md=1024,Sd=1025,zo=1026,Ar=1027,hu=1028,du=1029,yd=1030,fu=1031,pu=1033,el=33776,nl=33777,il=33778,sl=33779,Tc=35840,Ac=35841,Cc=35842,Rc=35843,Pc=36196,Dc=37492,Lc=37496,Ic=37808,Uc=37809,Fc=37810,Nc=37811,zc=37812,Oc=37813,Bc=37814,Gc=37815,kc=37816,Vc=37817,Hc=37818,Wc=37819,Xc=37820,qc=37821,ol=36492,Yc=36494,Zc=36495,wd=36283,jc=36284,Kc=36285,$c=36286,xp=3200,bd=3201,Ed=0,Td=1,ms="",zi="srgb",Cr="srgb-linear",ul="linear",Nn="srgb",Yo=7680,Qu=519,Mp=512,Sp=513,yp=514,Ad=515,wp=516,bp=517,Ep=518,Tp=519,Jc=35044,Os=35048,th="300 es",Js=2e3,hl=2001;class Oo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const Qr=Math.PI/180,ia=180/Math.PI;function Qs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fi[i&255]+Fi[i>>8&255]+Fi[i>>16&255]+Fi[i>>24&255]+"-"+Fi[t&255]+Fi[t>>8&255]+"-"+Fi[t>>16&15|64]+Fi[t>>24&255]+"-"+Fi[e&63|128]+Fi[e>>8&255]+"-"+Fi[e>>16&255]+Fi[e>>24&255]+Fi[n&255]+Fi[n>>8&255]+Fi[n>>16&255]+Fi[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function mu(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cp(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function Rp(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function Pp(i,t=1){return t-Math.abs(mu(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ip(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Up(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function Np(i){i!==void 0&&(eh=i);let t=eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zp(i){return i*Qr}function Op(i){return i*ia}function Bp(i){return(i&i-1)===0&&i!==0}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),p=r((t-n)/2),m=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ie={DEG2RAD:Qr,RAD2DEG:ia,generateUUID:Qs,clamp:Qe,euclideanModulo:mu,mapLinear:Ap,inverseLerp:Cp,lerp:ta,damp:Rp,pingpong:Pp,smoothstep:Dp,smootherstep:Lp,randInt:Ip,randFloat:Up,randFloatSpread:Fp,seededRandom:Np,degToRad:zp,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:Gp,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Vp,normalize:In,denormalize:Ls};class Pe{constructor(t=0,e=0){Pe.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qe(this.x,t.x,e.x),this.y=Qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qe(this.x,t,e),this.y=Qe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(t,e,n,s,o,r,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],m=n[5],_=n[8],v=s[0],g=s[3],f=s[6],T=s[1],C=s[4],x=s[7],F=s[2],U=s[5],L=s[8];return o[0]=r*v+a*T+l*F,o[3]=r*g+a*C+l*U,o[6]=r*f+a*x+l*L,o[1]=c*v+u*T+h*F,o[4]=c*g+u*C+h*U,o[7]=c*f+u*x+h*L,o[2]=p*v+m*T+_*F,o[5]=p*g+m*C+_*U,o[8]=p*f+m*x+_*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*r-a*c,p=a*l-u*o,m=c*o-r*l,_=e*h+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*r)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new Ke;function Cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){const i=sa("canvas");return i.style.display="block",i}const nh={};function Lo(i){i in nh||(nh[i]=!0,console.warn(i))}function Wp(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Xp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ih=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Nn&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nn&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?ul:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:ul,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zi},outputColorSpaceConfig:{drawingBufferColorSpace:zi}},[zi]:{primaries:t,whitePoint:n,transfer:Nn,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zi}}}),i}const En=Yp();function to(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zo;class Zp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zo===void 0&&(Zo=sa("canvas")),Zo.width=t.width,Zo.height=t.height;const n=Zo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=to(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(to(e[n]/255)*255):e[n]=to(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jp=0;class gu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Dl(s[r].image)):o.push(Dl(s[r]))}else o=Dl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kp=0;class Ri extends Oo{constructor(t=Ri.DEFAULT_IMAGE,e=Ri.DEFAULT_MAPPING,n=qi,s=qi,o=Qi,r=Fo,a=vs,l=Is,c=Ri.DEFAULT_ANISOTROPY,u=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Qs(),this.name="",this.source=new gu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=pd;Ri.DEFAULT_ANISOTROPY=1;class Qn{constructor(t=0,e=0,n=0,s=1){Qn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],h=l[8],p=l[1],m=l[5],_=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,x=(m+1)/2,F=(f+1)/2,U=(u+p)/4,L=(h+v)/4,D=(_+g)/4;return C>x&&C>F?C<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(C),s=U/n,o=L/n):x>F?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=U/s,o=D/s):F<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(F),n=L/o,s=D/o),this.set(n,s,o,e),this}let T=Math.sqrt((g-_)*(g-_)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(g-_)/T,this.y=(h-v)/T,this.z=(p-u)/T,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qe(this.x,t.x,e.x),this.y=Qe(this.y,t.y,e.y),this.z=Qe(this.z,t.z,e.z),this.w=Qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qe(this.x,t,e),this.y=Qe(this.y,t,e),this.z=Qe(this.z,t,e),this.w=Qe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $p extends Oo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qn(0,0,t,e),this.scissorTest=!1,this.viewport=new Qn(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ri(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new gu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class eo extends $p{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rd extends Ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends Ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const p=o[r+0],m=o[r+1],_=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(h!==v||l!==p||c!==m||u!==_){let g=1-a;const f=l*p+c*m+u*_+h*v,T=f>=0?1:-1,C=1-f*f;if(C>Number.EPSILON){const F=Math.sqrt(C),U=Math.atan2(F,f*T);g=Math.sin(g*U)/F,a=Math.sin(a*U)/F}const x=a*T;if(l=l*g+p*x,c=c*g+m*x,u=u*g+_*x,h=h*g+v*x,g===1-a){const F=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=F,c*=F,u*=F,h*=F}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=o[r],p=o[r+1],m=o[r+2],_=o[r+3];return t[e]=a*_+u*h+l*m-c*p,t[e+1]=l*_+u*p+c*h-a*m,t[e+2]=c*_+u*m+a*p-l*h,t[e+3]=u*_-a*h-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(o/2),p=l(n/2),m=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=p*u*h+c*m*_,this._y=c*m*h-p*u*_,this._z=c*u*_+p*m*h,this._w=c*u*h-p*m*_;break;case"YXZ":this._x=p*u*h+c*m*_,this._y=c*m*h-p*u*_,this._z=c*u*_-p*m*h,this._w=c*u*h+p*m*_;break;case"ZXY":this._x=p*u*h-c*m*_,this._y=c*m*h+p*u*_,this._z=c*u*_+p*m*h,this._w=c*u*h-p*m*_;break;case"ZYX":this._x=p*u*h-c*m*_,this._y=c*m*h+p*u*_,this._z=c*u*_-p*m*h,this._w=c*u*h+p*m*_;break;case"YZX":this._x=p*u*h+c*m*_,this._y=c*m*h+p*u*_,this._z=c*u*_-p*m*h,this._w=c*u*h-p*m*_;break;case"XZY":this._x=p*u*h-c*m*_,this._y=c*m*h-p*u*_,this._z=c*u*_+p*m*h,this._w=c*u*h+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=n+a+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=o*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+l*c+r*h-a*u,this.y=n+l*u+a*c-o*h,this.z=s+l*h+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qe(this.x,t.x,e.x),this.y=Qe(this.y,t.y,e.y),this.z=Qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qe(this.x,t,e),this.y=Qe(this.y,t,e),this.z=Qe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ll=new y,oh=new mi;class Us{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ts.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ts.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ts.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ts):Ts.fromBufferAttribute(o,r),Ts.applyMatrix4(t.matrixWorld),this.expandByPoint(Ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ts),Ts.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),wa.subVectors(this.max,Vr),jo.subVectors(t.a,Vr),Ko.subVectors(t.b,Vr),$o.subVectors(t.c,Vr),ro.subVectors(Ko,jo),ao.subVectors($o,Ko),wo.subVectors(jo,$o);let e=[0,-ro.z,ro.y,0,-ao.z,ao.y,0,-wo.z,wo.y,ro.z,0,-ro.x,ao.z,0,-ao.x,wo.z,0,-wo.x,-ro.y,ro.x,0,-ao.y,ao.x,0,-wo.y,wo.x,0];return!Il(e,jo,Ko,$o,wa)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,jo,Ko,$o,wa))?!1:(ba.crossVectors(ro,ao),e=[ba.x,ba.y,ba.z],Il(e,jo,Ko,$o,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ws=[new y,new y,new y,new y,new y,new y,new y,new y],Ts=new y,ya=new Us,jo=new y,Ko=new y,$o=new y,ro=new y,ao=new y,wo=new y,Vr=new y,wa=new y,ba=new y,bo=new y;function Il(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){bo.fromArray(i,o);const a=s.x*Math.abs(bo.x)+s.y*Math.abs(bo.y)+s.z*Math.abs(bo.z),l=t.dot(bo),c=e.dot(bo),u=n.dot(bo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Qp=new Us,Hr=new y,Ul=new y;class Fs{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);const e=Hr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Ul)),this.expandByPoint(Hr.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xs=new y,Fl=new y,Ea=new y,lo=new y,Nl=new y,Ta=new y,zl=new y;class ml{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xs.copy(this.origin).addScaledVector(this.direction,e),Xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(Fl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ea),a=lo.dot(this.direction),l=-lo.dot(Ea),c=lo.lengthSq(),u=Math.abs(1-r*r);let h,p,m,_;if(u>0)if(h=r*l-a,p=r*a-l,_=o*u,h>=0)if(p>=-_)if(p<=_){const v=1/u;h*=v,p*=v,m=h*(h+r*p+2*a)+p*(r*h+p+2*l)+c}else p=o,h=Math.max(0,-(r*p+a)),m=-h*h+p*(p+2*l)+c;else p=-o,h=Math.max(0,-(r*p+a)),m=-h*h+p*(p+2*l)+c;else p<=-_?(h=Math.max(0,-(-r*o+a)),p=h>0?-o:Math.min(Math.max(-o,-l),o),m=-h*h+p*(p+2*l)+c):p<=_?(h=0,p=Math.min(Math.max(-o,-l),o),m=p*(p+2*l)+c):(h=Math.max(0,-(r*o+a)),p=h>0?o:Math.min(Math.max(-o,-l),o),m=-h*h+p*(p+2*l)+c);else p=r>0?-o:o,h=Math.max(0,-(r*p+a)),m=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fl).addScaledVector(Ea,p),m}intersectSphere(t,e){Xs.subVectors(t.center,this.origin);const n=Xs.dot(this.direction),s=Xs.dot(Xs)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(a=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xs)!==null}intersectTriangle(t,e,n,s,o){Nl.subVectors(e,t),Ta.subVectors(n,t),zl.crossVectors(Nl,Ta);let r=this.direction.dot(zl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;lo.subVectors(this.origin,t);const l=a*this.direction.dot(Ta.crossVectors(lo,Ta));if(l<0)return null;const c=a*this.direction.dot(Nl.cross(lo));if(c<0||l+c>r)return null;const u=-a*lo.dot(zl);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,e,n,s,o,r,a,l,c,u,h,p,m,_,v,g){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,u,h,p,m,_,v,g)}set(t,e,n,s,o,r,a,l,c,u,h,p,m,_,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=_,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Jo.setFromMatrixColumn(t,0).length(),o=1/Jo.setFromMatrixColumn(t,1).length(),r=1/Jo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const p=r*u,m=r*h,_=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+_*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=_+m*c,e[10]=r*l}else if(t.order==="YXZ"){const p=l*u,m=l*h,_=c*u,v=c*h;e[0]=p+v*a,e[4]=_*a-m,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=m*a-_,e[6]=v+p*a,e[10]=r*l}else if(t.order==="ZXY"){const p=l*u,m=l*h,_=c*u,v=c*h;e[0]=p-v*a,e[4]=-r*h,e[8]=_+m*a,e[1]=m+_*a,e[5]=r*u,e[9]=v-p*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const p=r*u,m=r*h,_=a*u,v=a*h;e[0]=l*u,e[4]=_*c-m,e[8]=p*c+v,e[1]=l*h,e[5]=v*c+p,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,m=r*c,_=a*l,v=a*c;e[0]=l*u,e[4]=v-p*h,e[8]=_*h+m,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+_,e[10]=p-v*h}else if(t.order==="XZY"){const p=r*l,m=r*c,_=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+v,e[5]=r*u,e[9]=m*h-_,e[2]=_*h-m,e[6]=a*u,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,n){const s=this.elements;return ss.subVectors(t,e),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),co.crossVectors(n,ss),co.lengthSq()===0&&(Math.abs(n.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),co.crossVectors(n,ss)),co.normalize(),Aa.crossVectors(ss,co),s[0]=co.x,s[4]=Aa.x,s[8]=ss.x,s[1]=co.y,s[5]=Aa.y,s[9]=ss.y,s[2]=co.z,s[6]=Aa.z,s[10]=ss.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],m=n[13],_=n[2],v=n[6],g=n[10],f=n[14],T=n[3],C=n[7],x=n[11],F=n[15],U=s[0],L=s[4],D=s[8],w=s[12],S=s[1],N=s[5],H=s[9],z=s[13],X=s[2],j=s[6],W=s[10],st=s[14],q=s[3],K=s[7],Mt=s[11],It=s[15];return o[0]=r*U+a*S+l*X+c*q,o[4]=r*L+a*N+l*j+c*K,o[8]=r*D+a*H+l*W+c*Mt,o[12]=r*w+a*z+l*st+c*It,o[1]=u*U+h*S+p*X+m*q,o[5]=u*L+h*N+p*j+m*K,o[9]=u*D+h*H+p*W+m*Mt,o[13]=u*w+h*z+p*st+m*It,o[2]=_*U+v*S+g*X+f*q,o[6]=_*L+v*N+g*j+f*K,o[10]=_*D+v*H+g*W+f*Mt,o[14]=_*w+v*z+g*st+f*It,o[3]=T*U+C*S+x*X+F*q,o[7]=T*L+C*N+x*j+F*K,o[11]=T*D+C*H+x*W+F*Mt,o[15]=T*w+C*z+x*st+F*It,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],m=t[14],_=t[3],v=t[7],g=t[11],f=t[15];return _*(+o*l*h-s*c*h-o*a*p+n*c*p+s*a*m-n*l*m)+v*(+e*l*m-e*c*p+o*r*p-s*r*m+s*c*u-o*l*u)+g*(+e*c*h-e*a*m-o*r*h+n*r*m+o*a*u-n*c*u)+f*(-s*a*u-e*l*h+e*a*p+s*r*h-n*r*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],m=t[11],_=t[12],v=t[13],g=t[14],f=t[15],T=h*g*c-v*p*c+v*l*m-a*g*m-h*l*f+a*p*f,C=_*p*c-u*g*c-_*l*m+r*g*m+u*l*f-r*p*f,x=u*v*c-_*h*c+_*a*m-r*v*m-u*a*f+r*h*f,F=_*h*l-u*v*l-_*a*p+r*v*p+u*a*g-r*h*g,U=e*T+n*C+s*x+o*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/U;return t[0]=T*L,t[1]=(v*p*o-h*g*o-v*s*m+n*g*m+h*s*f-n*p*f)*L,t[2]=(a*g*o-v*l*o+v*s*c-n*g*c-a*s*f+n*l*f)*L,t[3]=(h*l*o-a*p*o-h*s*c+n*p*c+a*s*m-n*l*m)*L,t[4]=C*L,t[5]=(u*g*o-_*p*o+_*s*m-e*g*m-u*s*f+e*p*f)*L,t[6]=(_*l*o-r*g*o-_*s*c+e*g*c+r*s*f-e*l*f)*L,t[7]=(r*p*o-u*l*o+u*s*c-e*p*c-r*s*m+e*l*m)*L,t[8]=x*L,t[9]=(_*h*o-u*v*o-_*n*m+e*v*m+u*n*f-e*h*f)*L,t[10]=(r*v*o-_*a*o+_*n*c-e*v*c-r*n*f+e*a*f)*L,t[11]=(u*a*o-r*h*o-u*n*c+e*h*c+r*n*m-e*a*m)*L,t[12]=F*L,t[13]=(u*v*s-_*h*s+_*n*p-e*v*p-u*n*g+e*h*g)*L,t[14]=(_*a*s-r*v*s-_*n*l+e*v*l+r*n*g-e*a*g)*L,t[15]=(r*h*s-u*a*s+u*n*l-e*h*l-r*n*p+e*a*p)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,h=a+a,p=o*c,m=o*u,_=o*h,v=r*u,g=r*h,f=a*h,T=l*c,C=l*u,x=l*h,F=n.x,U=n.y,L=n.z;return s[0]=(1-(v+f))*F,s[1]=(m+x)*F,s[2]=(_-C)*F,s[3]=0,s[4]=(m-x)*U,s[5]=(1-(p+f))*U,s[6]=(g+T)*U,s[7]=0,s[8]=(_+C)*L,s[9]=(g-T)*L,s[10]=(1-(p+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Jo.set(s[0],s[1],s[2]).length();const r=Jo.set(s[4],s[5],s[6]).length(),a=Jo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],As.copy(this);const c=1/o,u=1/r,h=1/a;return As.elements[0]*=c,As.elements[1]*=c,As.elements[2]*=c,As.elements[4]*=u,As.elements[5]*=u,As.elements[6]*=u,As.elements[8]*=h,As.elements[9]*=h,As.elements[10]*=h,e.setFromRotationMatrix(As),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Js){const l=this.elements,c=2*o/(e-t),u=2*o/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s);let m,_;if(a===Js)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===hl)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Js){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(r-o),p=(e+t)*c,m=(n+s)*u;let _,v;if(a===Js)_=(r+o)*h,v=-2*h;else if(a===hl)_=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Jo=new y,As=new Ye,t0=new y(0,0,0),e0=new y(1,1,1),co=new y,Aa=new y,ss=new y,rh=new Ye,ah=new mi;class ts{constructor(t=0,e=0,n=0,s=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";class _u{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let n0=0;const lh=new y,Qo=new mi,qs=new Ye,Ca=new y,Wr=new y,i0=new y,s0=new mi,ch=new y(1,0,0),uh=new y(0,1,0),hh=new y(0,0,1),dh={type:"added"},o0={type:"removed"},tr={type:"childadded",child:null},Ol={type:"childremoved",child:null};class di extends Oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=di.DEFAULT_UP.clone();const t=new y,e=new ts,n=new mi,s=new y(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ke}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=di.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qo.setFromAxisAngle(t,e),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(t,e){return Qo.setFromAxisAngle(t,e),this.quaternion.premultiply(Qo),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(Wr,Ca,this.up):qs.lookAt(Ca,Wr,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Qo.setFromRotationMatrix(qs),this.quaternion.premultiply(Qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),p=r(t.skeletons),m=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}di.DEFAULT_UP=new y(0,1,0);di.DEFAULT_MATRIX_AUTO_UPDATE=!0;di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cs=new y,Ys=new y,Bl=new y,Zs=new y,er=new y,nr=new y,fh=new y,Gl=new y,kl=new y,Vl=new y,Hl=new Qn,Wl=new Qn,Xl=new Qn;class gs{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cs.subVectors(t,e),s.cross(Cs);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Cs.subVectors(s,e),Ys.subVectors(n,e),Bl.subVectors(t,e);const r=Cs.dot(Cs),a=Cs.dot(Ys),l=Cs.dot(Bl),c=Ys.dot(Ys),u=Ys.dot(Bl),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const p=1/h,m=(c*l-a*u)*p,_=(r*u-a*l)*p;return o.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zs.x),l.addScaledVector(r,Zs.y),l.addScaledVector(a,Zs.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Hl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Hl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,n),Xl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Hl,o.x),r.addScaledVector(Wl,o.y),r.addScaledVector(Xl,o.z),r}static isFrontFacing(t,e,n,s){return Cs.subVectors(n,e),Ys.subVectors(t,e),Cs.cross(Ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cs.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),Cs.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gs.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return gs.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return gs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;er.subVectors(s,n),nr.subVectors(o,n),Gl.subVectors(t,n);const l=er.dot(Gl),c=nr.dot(Gl);if(l<=0&&c<=0)return e.copy(n);kl.subVectors(t,s);const u=er.dot(kl),h=nr.dot(kl);if(u>=0&&h<=u)return e.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(er,r);Vl.subVectors(t,o);const m=er.dot(Vl),_=nr.dot(Vl);if(_>=0&&m<=_)return e.copy(o);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(nr,a);const g=u*_-m*h;if(g<=0&&h-u>=0&&m-_>=0)return fh.subVectors(o,s),a=(h-u)/(h-u+(m-_)),e.copy(s).addScaledVector(fh,a);const f=1/(g+v+p);return r=v*f,a=p*f,e.copy(n).addScaledVector(er,r).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},uo={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,En.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=En.workingColorSpace){return this.r=t,this.g=e,this.b=n,En.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=En.workingColorSpace){if(t=mu(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ql(r,o,t+1/3),this.g=ql(r,o,t),this.b=ql(r,o,t-1/3)}return En.toWorkingColorSpace(this,s),this}setStyle(t,e=zi){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zi){const n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zi){return En.fromWorkingColorSpace(Ni.copy(this),t),Math.round(Qe(Ni.r*255,0,255))*65536+Math.round(Qe(Ni.g*255,0,255))*256+Math.round(Qe(Ni.b*255,0,255))}getHexString(t=zi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=En.workingColorSpace){En.fromWorkingColorSpace(Ni.copy(this),e);const n=Ni.r,s=Ni.g,o=Ni.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=u<=.5?h/(r+a):h/(2-r-a),r){case n:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-n)/h+2;break;case o:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=En.workingColorSpace){return En.fromWorkingColorSpace(Ni.copy(this),e),t.r=Ni.r,t.g=Ni.g,t.b=Ni.b,t}getStyle(t=zi){En.fromWorkingColorSpace(Ni.copy(this),t);const e=Ni.r,n=Ni.g,s=Ni.b;return t!==zi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(uo),this.setHSL(uo.h+t,uo.s+e,uo.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(uo),t.getHSL(Ra);const n=ta(uo.h,Ra.h,e),s=ta(uo.s,Ra.s,e),o=ta(uo.l,Ra.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ni=new yt;yt.NAMES=Pd;let r0=0;class xo extends Oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=No,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ea,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==No&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oa extends xo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pi=new y,Pa=new Pe;let a0=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Gs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pi.fromBufferAttribute(this,e),pi.applyMatrix3(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pi.fromBufferAttribute(this,e),pi.applyMatrix4(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pi.fromBufferAttribute(this,e),pi.applyNormalMatrix(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pi.fromBufferAttribute(this,e),pi.transformDirection(t),this.setXYZ(e,pi.x,pi.y,pi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),o=In(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}}class Dd extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ld extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qn extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let l0=0;const fs=new Ye,Yl=new di,ir=new y,os=new Us,Xr=new Us,wi=new y;class Dn extends Oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?Ld:Dd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ke().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fs.makeRotationFromQuaternion(t),this.applyMatrix4(fs),this}rotateX(t){return fs.makeRotationX(t),this.applyMatrix4(fs),this}rotateY(t){return fs.makeRotationY(t),this.applyMatrix4(fs),this}rotateZ(t){return fs.makeRotationZ(t),this.applyMatrix4(fs),this}translate(t,e,n){return fs.makeTranslation(t,e,n),this.applyMatrix4(fs),this}scale(t,e,n){return fs.makeScale(t,e,n),this.applyMatrix4(fs),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];os.setFromBufferAttribute(o),this.morphTargetsRelative?(wi.addVectors(this.boundingBox.min,os.min),this.boundingBox.expandByPoint(wi),wi.addVectors(this.boundingBox.max,os.max),this.boundingBox.expandByPoint(wi)):(this.boundingBox.expandByPoint(os.min),this.boundingBox.expandByPoint(os.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(os.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(wi.addVectors(os.min,Xr.min),os.expandByPoint(wi),wi.addVectors(os.max,Xr.max),os.expandByPoint(wi)):(os.expandByPoint(Xr.min),os.expandByPoint(Xr.max))}os.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)wi.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(wi));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wi.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),wi.add(ir)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new y,l[D]=new y;const c=new y,u=new y,h=new y,p=new Pe,m=new Pe,_=new Pe,v=new y,g=new y;function f(D,w,S){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),p.fromBufferAttribute(o,D),m.fromBufferAttribute(o,w),_.fromBufferAttribute(o,S),u.sub(c),h.sub(c),m.sub(p),_.sub(p);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(N),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(N),a[D].add(v),a[w].add(v),a[S].add(v),l[D].add(g),l[w].add(g),l[S].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,w=T.length;D<w;++D){const S=T[D],N=S.start,H=S.count;for(let z=N,X=N+H;z<X;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const C=new y,x=new y,F=new y,U=new y;function L(D){F.fromBufferAttribute(s,D),U.copy(F);const w=a[D];C.copy(w),C.sub(F.multiplyScalar(F.dot(w))).normalize(),x.crossVectors(U,w);const N=x.dot(l[D])<0?-1:1;r.setXYZW(D,C.x,C.y,C.z,N)}for(let D=0,w=T.length;D<w;++D){const S=T[D],N=S.start,H=S.count;for(let z=N,X=N+H;z<X;z+=3)L(t.getX(z+0)),L(t.getX(z+1)),L(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new y,o=new y,r=new y,a=new y,l=new y,c=new y,u=new y,h=new y;if(t)for(let p=0,m=t.count;p<m;p+=3){const _=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let f=0;f<u;f++)p[_++]=c[m++]}return new Te(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Dn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,h=c.length;u<h;u++){const p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],h=o[c];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ph=new Ye,Eo=new ml,Da=new Fs,mh=new y,La=new y,Ia=new y,Ua=new y,Zl=new y,Fa=new y,gh=new y,Na=new y;class ye extends di{constructor(t=new Dn,e=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Fa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],h=o[l];u!==0&&(Zl.fromBufferAttribute(h,t),r?Fa.addScaledVector(Zl,u):Fa.addScaledVector(Zl.sub(e),u))}e.add(Fa)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(o),Eo.copy(t.ray).recast(t.near),!(Da.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Da,mh)===null||Eo.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(o).invert(),Eo.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&Eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,p=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,v=p.length;_<v;_++){const g=p[_],f=r[g.materialIndex],T=Math.max(g.start,m.start),C=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=T,F=C;x<F;x+=3){const U=a.getX(x),L=a.getX(x+1),D=a.getX(x+2);s=za(this,f,t,n,c,u,h,U,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=_,f=v;g<f;g+=3){const T=a.getX(g),C=a.getX(g+1),x=a.getX(g+2);s=za(this,r,t,n,c,u,h,T,C,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=p.length;_<v;_++){const g=p[_],f=r[g.materialIndex],T=Math.max(g.start,m.start),C=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=T,F=C;x<F;x+=3){const U=x,L=x+1,D=x+2;s=za(this,f,t,n,c,u,h,U,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=_,f=v;g<f;g+=3){const T=g,C=g+1,x=g+2;s=za(this,r,t,n,c,u,h,T,C,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function c0(i,t,e,n,s,o,r,a){let l;if(t.side===Yi?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===xs,a),l===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:i}}function za(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,La),i.getVertexPosition(l,Ia),i.getVertexPosition(c,Ua);const u=c0(i,t,e,n,La,Ia,Ua,gh);if(u){const h=new y;gs.getBarycoord(gh,La,Ia,Ua,h),s&&(u.uv=gs.getInterpolatedAttribute(s,a,l,c,h,new Pe)),o&&(u.uv1=gs.getInterpolatedAttribute(o,a,l,c,h,new Pe)),r&&(u.normal=gs.getInterpolatedAttribute(r,a,l,c,h,new y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new y,materialIndex:0};gs.getNormal(La,Ia,Ua,p.normal),u.face=p,u.barycoord=h}return u}class ze extends Dn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],h=[];let p=0,m=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new qn(c,3)),this.setAttribute("normal",new qn(u,3)),this.setAttribute("uv",new qn(h,2));function _(v,g,f,T,C,x,F,U,L,D,w){const S=x/L,N=F/D,H=x/2,z=F/2,X=U/2,j=L+1,W=D+1;let st=0,q=0;const K=new y;for(let Mt=0;Mt<W;Mt++){const It=Mt*N-z;for(let jt=0;jt<j;jt++){const ce=jt*S-H;K[v]=ce*T,K[g]=It*C,K[f]=X,c.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[f]=U>0?1:-1,u.push(K.x,K.y,K.z),h.push(jt/L),h.push(1-Mt/D),st+=1}}for(let Mt=0;Mt<D;Mt++)for(let It=0;It<L;It++){const jt=p+It+j*Mt,ce=p+It+j*(Mt+1),ct=p+(It+1)+j*(Mt+1),Gt=p+(It+1)+j*Mt;l.push(jt,ce,Gt),l.push(ce,ct,Gt),q+=6}a.addGroup(m,q,w),m+=q,p+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xi(i){const t={};for(let e=0;e<i.length;e++){const n=Rr(i[e]);for(const s in n)t[s]=n[s]}return t}function u0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Id(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}const h0={clone:Rr,merge:Xi};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends xo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ud extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Js}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ho=new y,_h=new Pe,vh=new Pe;class ps extends Ud{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ho.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ho.x,ho.y).multiplyScalar(-t/ho.z),ho.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ho.x,ho.y).multiplyScalar(-t/ho.z)}getViewSize(t,e){return this.getViewBounds(t,_h,vh),e.subVectors(vh,_h)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const sr=-90,or=1;class p0 extends di{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ps(sr,or,t,e);s.layers=this.layers,this.add(s);const o=new ps(sr,or,t,e);o.layers=this.layers,this.add(o);const r=new ps(sr,or,t,e);r.layers=this.layers,this.add(r);const a=new ps(sr,or,t,e);a.layers=this.layers,this.add(a);const l=new ps(sr,or,t,e);l.layers=this.layers,this.add(l);const c=new ps(sr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Js)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Fd extends Ri{constructor(t,e,n,s,o,r,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:br,super(t,e,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m0 extends eo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),o=new Zi({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yi,blending:go});o.uniforms.tEquirect.value=e;const r=new ye(s,o),a=e.minFilter;return e.minFilter===Fo&&(e.minFilter=Qi),new p0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class bi extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g0={type:"move"};class jl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class vu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new vu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nd extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Hi=new y;class dl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hi.fromBufferAttribute(this,e),Hi.applyMatrix4(t),this.setXYZ(e,Hi.x,Hi.y,Hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hi.fromBufferAttribute(this,e),Hi.applyNormalMatrix(t),this.setXYZ(e,Hi.x,Hi.y,Hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hi.fromBufferAttribute(this,e),Hi.transformDirection(t),this.setXYZ(e,Hi.x,Hi.y,Hi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ls(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ls(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ls(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ls(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),o=In(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zd extends xo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const qr=new y,ar=new y,lr=new y,cr=new Pe,Yr=new Pe,Od=new Ye,Oa=new y,Zr=new y,Ba=new y,xh=new Pe,Kl=new Pe,Mh=new Pe;class v0 extends di{constructor(t=new zd){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Dn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _0(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new dl(n,3,0,!1)),rr.setAttribute("uv",new dl(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new Pe(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-lr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ga(Oa.set(-.5,-.5,0),lr,r,ar,s,o),Ga(Zr.set(.5,-.5,0),lr,r,ar,s,o),Ga(Ba.set(.5,.5,0),lr,r,ar,s,o),xh.set(0,0),Kl.set(1,0),Mh.set(1,1);let a=t.ray.intersectTriangle(Oa,Zr,Ba,!1,qr);if(a===null&&(Ga(Zr.set(-.5,.5,0),lr,r,ar,s,o),Kl.set(0,1),a=t.ray.intersectTriangle(Oa,Ba,Zr,!1,qr),a===null))return;const l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:gs.getInterpolation(qr,Oa,Zr,Ba,xh,Kl,Mh,new Pe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ga(i,t,e,n,s,o){cr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yr.x=o*cr.x-s*cr.y,Yr.y=s*cr.x+o*cr.y):Yr.copy(cr),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Od)}class x0 extends Ri{constructor(t=null,e=1,n=1,s,o,r,a,l,c=Ci,u=Ci,h,p){super(null,r,a,l,c,u,s,o,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ur=new Ye,Sh=new Ye,ka=[],yh=new Us,M0=new Ye,jr=new ye,Kr=new Fs;class Jn extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),yh.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(yh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),Kr.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ur),Sh.multiplyMatrices(n,ur),jr.matrixWorld=Sh,jr.raycast(t,ka);for(let r=0,a=ka.length;r<a;r++){const l=ka[r];l.instanceId=o,l.object=this,e.push(l)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new x0(new Float32Array(s*this.count),s,this.count,hu,Gs));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $l=new y,S0=new y,y0=new Ke;class po{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$l.subVectors(n,e).cross(S0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||y0.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const To=new Fs,Va=new y;class Mr{constructor(t=new po,e=new po,n=new po,s=new po,o=new po,r=new po){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Js){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],p=s[7],m=s[8],_=s[9],v=s[10],g=s[11],f=s[12],T=s[13],C=s[14],x=s[15];if(n[0].setComponents(l-o,p-c,g-m,x-f).normalize(),n[1].setComponents(l+o,p+c,g+m,x+f).normalize(),n[2].setComponents(l+r,p+u,g+_,x+T).normalize(),n[3].setComponents(l-r,p-u,g-_,x-T).normalize(),n[4].setComponents(l-a,p-h,g-v,x-C).normalize(),e===Js)n[5].setComponents(l+a,p+h,g+v,x+C).normalize();else if(e===hl)n[5].setComponents(a,h,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),To.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),To.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(To)}intersectsSprite(t){return To.center.set(0,0,0),To.radius=.7071067811865476,To.applyMatrix4(t.matrixWorld),this.intersectsSphere(To)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bd extends xo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wh=new Ye,Qc=new ml,Ha=new Fs,Wa=new y;class Gd extends di{constructor(t=new Dn,e=new Bd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=o,t.ray.intersectsSphere(Ha)===!1)return;wh.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(wh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=p,v=m;_<v;_++){const g=c.getX(_);Wa.fromBufferAttribute(h,g),bh(Wa,g,l,s,t,e,this)}}else{const p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let _=p,v=m;_<v;_++)Wa.fromBufferAttribute(h,_),bh(Wa,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function bh(i,t,e,n,s,o,r){const a=Qc.distanceSqToPoint(i);if(a<e){const l=new y;Qc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class fl extends Ri{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xu extends Ri{constructor(t,e,n,s,o,r,a,l,c,u=zo){if(u!==zo&&u!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zo&&(n=vo),n===void 0&&u===Ar&&(n=Tr),super(null,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ci,this.minFilter=l!==void 0?l:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class w0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const u=n[s],p=n[s+1]-u,m=(r-u)/p;return(s+m)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Pe:new y);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new y,s=[],o=[],r=[],a=new y,l=new Ye;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new y)}o[0]=new y,r[0]=new y;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),r[m]=r[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Qe(s[m-1].dot(s[m]),-1,1));o[m].applyMatrix4(l.makeRotationAxis(a,_))}r[m].crossVectors(s[m],o[m])}if(e===!0){let m=Math.acos(Qe(o[0].dot(o[t]),-1,1));m/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(m=-m);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),r[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Mu(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,u,h){let p=(r-o)/c-(a-o)/(c+u)+(a-r)/u,m=(a-r)/u-(l-r)/(u+h)+(l-a)/h;p*=u,m*=u,s(r,a,p,m)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Xa=new y,Jl=new Mu,Ql=new Mu,tc=new Mu;class b0 extends w0{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new y){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%o]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);const h=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Xa.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(u),m);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),Jl.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,_,v,g),Ql.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,_,v,g),tc.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,_,v,g)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Ql.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),tc.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(Jl.calc(l),Ql.calc(l),tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class hi extends Dn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],p=[],m=[];let _=0;const v=[],g=n/2;let f=0;T(),r===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new qn(h,3)),this.setAttribute("normal",new qn(p,3)),this.setAttribute("uv",new qn(m,2));function T(){const x=new y,F=new y;let U=0;const L=(e-t)/n;for(let D=0;D<=o;D++){const w=[],S=D/o,N=S*(e-t)+t;for(let H=0;H<=s;H++){const z=H/s,X=z*l+a,j=Math.sin(X),W=Math.cos(X);F.x=N*j,F.y=-S*n+g,F.z=N*W,h.push(F.x,F.y,F.z),x.set(j,L,W).normalize(),p.push(x.x,x.y,x.z),m.push(z,1-S),w.push(_++)}v.push(w)}for(let D=0;D<s;D++)for(let w=0;w<o;w++){const S=v[w][D],N=v[w+1][D],H=v[w+1][D+1],z=v[w][D+1];(t>0||w!==0)&&(u.push(S,N,z),U+=3),(e>0||w!==o-1)&&(u.push(N,H,z),U+=3)}c.addGroup(f,U,0),f+=U}function C(x){const F=_,U=new Pe,L=new y;let D=0;const w=x===!0?t:e,S=x===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,g*S,0),p.push(0,S,0),m.push(.5,.5),_++;const N=_;for(let H=0;H<=s;H++){const X=H/s*l+a,j=Math.cos(X),W=Math.sin(X);L.x=w*W,L.y=g*S,L.z=w*j,h.push(L.x,L.y,L.z),p.push(0,S,0),U.x=j*.5+.5,U.y=W*.5*S+.5,m.push(U.x,U.y),_++}for(let H=0;H<s;H++){const z=F+H,X=N+H;x===!0?u.push(X,X+1,z):u.push(X+1,X,z),D+=3}c.addGroup(f,D,x===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ps extends hi{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ps(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Su extends Dn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),u(),this.setAttribute("position",new qn(o,3)),this.setAttribute("normal",new qn(o.slice(),3)),this.setAttribute("uv",new qn(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const C=new y,x=new y,F=new y;for(let U=0;U<e.length;U+=3)m(e[U+0],C),m(e[U+1],x),m(e[U+2],F),l(C,x,F,T)}function l(T,C,x,F){const U=F+1,L=[];for(let D=0;D<=U;D++){L[D]=[];const w=T.clone().lerp(x,D/U),S=C.clone().lerp(x,D/U),N=U-D;for(let H=0;H<=N;H++)H===0&&D===U?L[D][H]=w:L[D][H]=w.clone().lerp(S,H/N)}for(let D=0;D<U;D++)for(let w=0;w<2*(U-D)-1;w++){const S=Math.floor(w/2);w%2===0?(p(L[D][S+1]),p(L[D+1][S]),p(L[D][S])):(p(L[D][S+1]),p(L[D+1][S+1]),p(L[D+1][S]))}}function c(T){const C=new y;for(let x=0;x<o.length;x+=3)C.x=o[x+0],C.y=o[x+1],C.z=o[x+2],C.normalize().multiplyScalar(T),o[x+0]=C.x,o[x+1]=C.y,o[x+2]=C.z}function u(){const T=new y;for(let C=0;C<o.length;C+=3){T.x=o[C+0],T.y=o[C+1],T.z=o[C+2];const x=g(T)/2/Math.PI+.5,F=f(T)/Math.PI+.5;r.push(x,1-F)}_(),h()}function h(){for(let T=0;T<r.length;T+=6){const C=r[T+0],x=r[T+2],F=r[T+4],U=Math.max(C,x,F),L=Math.min(C,x,F);U>.9&&L<.1&&(C<.2&&(r[T+0]+=1),x<.2&&(r[T+2]+=1),F<.2&&(r[T+4]+=1))}}function p(T){o.push(T.x,T.y,T.z)}function m(T,C){const x=T*3;C.x=t[x+0],C.y=t[x+1],C.z=t[x+2]}function _(){const T=new y,C=new y,x=new y,F=new y,U=new Pe,L=new Pe,D=new Pe;for(let w=0,S=0;w<o.length;w+=9,S+=6){T.set(o[w+0],o[w+1],o[w+2]),C.set(o[w+3],o[w+4],o[w+5]),x.set(o[w+6],o[w+7],o[w+8]),U.set(r[S+0],r[S+1]),L.set(r[S+2],r[S+3]),D.set(r[S+4],r[S+5]),F.copy(T).add(C).add(x).divideScalar(3);const N=g(F);v(U,S+0,T,N),v(L,S+2,C,N),v(D,S+4,x,N)}}function v(T,C,x,F){F<0&&T.x===1&&(r[C]=T.x-1),x.x===0&&x.z===0&&(r[C]=F/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function f(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Su(t.vertices,t.indices,t.radius,t.details)}}class Sr extends Su{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class Dr extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,p=e/l,m=[],_=[],v=[],g=[];for(let f=0;f<u;f++){const T=f*p-r;for(let C=0;C<c;C++){const x=C*h-o;_.push(x,-T,0),v.push(0,0,1),g.push(C/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<a;T++){const C=T+c*f,x=T+c*(f+1),F=T+1+c*(f+1),U=T+1+c*f;m.push(C,x,U),m.push(x,F,U)}this.setIndex(m),this.setAttribute("position",new qn(_,3)),this.setAttribute("normal",new qn(v,3)),this.setAttribute("uv",new qn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.width,t.height,t.widthSegments,t.heightSegments)}}class ra extends Dn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],h=new y,p=new y,m=[],_=[],v=[],g=[];for(let f=0;f<=n;f++){const T=[],C=f/n;let x=0;f===0&&r===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let F=0;F<=e;F++){const U=F/e;h.x=-t*Math.cos(s+U*o)*Math.sin(r+C*a),h.y=t*Math.cos(r+C*a),h.z=t*Math.sin(s+U*o)*Math.sin(r+C*a),_.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),g.push(U+x,1-C),T.push(c++)}u.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){const C=u[f][T+1],x=u[f][T],F=u[f+1][T],U=u[f+1][T+1];(f!==0||r>0)&&m.push(C,x,U),(f!==n-1||l<Math.PI)&&m.push(x,F,U)}this.setIndex(m),this.setAttribute("position",new qn(_,3)),this.setAttribute("normal",new qn(v,3)),this.setAttribute("uv",new qn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tn extends xo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ed,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kd extends xo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class E0 extends xo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Eh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class T0{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const m=c[h],_=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const A0=new T0;class yu{constructor(t){this.manager=t!==void 0?t:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}yu.DEFAULT_MATERIAL_NAME="__DEFAULT";class C0 extends yu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Eh.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=sa("img");function l(){u(),Eh.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(h){u(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class R0 extends yu{constructor(t){super(t)}load(t,e,n,s){const o=new Ri,r=new C0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Vd extends di{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class P0 extends Vd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ec=new Ye,Th=new y,Ah=new y;class D0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Qn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gl extends Ud{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class L0 extends D0{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ch extends Vd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new L0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class I0 extends Dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class U0 extends ps{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Rh=new Ye;class F0{constructor(t,e,n=0,s=1/0){this.ray=new ml(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _u,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(Ph),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)tu(t[s],this,n,e);return n.sort(Ph),n}}function Ph(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)tu(o[r],t,e,!0)}}class eu{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class N0 extends Oo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Dh(i,t,e,n){const s=z0(n);switch(e){case vd:return i*t;case Md:return i*t;case Sd:return i*t*2;case hu:return i*t/s.components*s.byteLength;case du:return i*t/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case fu:return i*t*2/s.components*s.byteLength;case xd:return i*t*3/s.components*s.byteLength;case vs:return i*t*4/s.components*s.byteLength;case pu:return i*t*4/s.components*s.byteLength;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Tc:case Cc:return Math.max(i,8)*Math.max(t,8)/2;case Pc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wd:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(i){switch(i){case Is:case md:return{byteLength:1,components:1};case na:case gd:case Pr:return{byteLength:2,components:1};case cu:case uu:return{byteLength:2,components:4};case vo:case lu:case Gs:return{byteLength:4,components:1};case _d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ru}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ru);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function O0(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<h.length;m++){const _=h[p],v=h[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,h[p]=v)}h.length=p+1;for(let m=0,_=h.length;m<_;m++){const v=h[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,zm=`struct PhysicalMaterial {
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,h_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:B0,alphahash_pars_fragment:G0,alphamap_fragment:k0,alphamap_pars_fragment:V0,alphatest_fragment:H0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:j0,beginnormal_vertex:K0,bsdfs:$0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:om,color_pars_vertex:rm,color_vertex:am,common:lm,cube_uv_reflection_fragment:cm,defaultnormal_vertex:um,displacementmap_pars_vertex:hm,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:_m,envmap_common_pars_fragment:vm,envmap_pars_fragment:xm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:ym,fog_pars_vertex:wm,fog_fragment:bm,fog_pars_fragment:Em,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Im,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Nm,lights_physical_pars_fragment:zm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:Gm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:$m,morphcolor_vertex:Jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:og,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:hg,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:yg,shadowmask_pars_fragment:wg,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Cg,specularmap_pars_fragment:Rg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Dg,transmission_fragment:Lg,transmission_pars_fragment:Ig,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Ng,worldpos_vertex:zg,background_vert:Og,background_frag:Bg,backgroundCube_vert:Gg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Hg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Yg,equirect_vert:Zg,equirect_frag:jg,linedashed_vert:Kg,linedashed_frag:$g,meshbasic_vert:Jg,meshbasic_frag:Qg,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:o_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:u_,meshtoon_frag:h_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:__},ge={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Bs={basic:{uniforms:Xi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Xi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new yt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Xi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Xi([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Xi([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new yt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Xi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Xi([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Xi([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Xi([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Xi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Xi([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Xi([ge.common,ge.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Xi([ge.lights,ge.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Bs.physical={uniforms:Xi([Bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const qa={r:0,b:0,g:0},Ao=new ts,v_=new Ye;function x_(i,t,e,n,s,o,r){const a=new yt(0);let l=o===!0?0:1,c,u,h=null,p=0,m=null;function _(C){let x=C.isScene===!0?C.background:null;return x&&x.isTexture&&(x=(C.backgroundBlurriness>0?e:t).get(x)),x}function v(C){let x=!1;const F=_(C);F===null?f(a,l):F&&F.isColor&&(f(F,1),x=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(C,x){const F=_(x);F&&(F.isCubeTexture||F.mapping===pl)?(u===void 0&&(u=new ye(new ze(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Rr(Bs.backgroundCube.uniforms),vertexShader:Bs.backgroundCube.vertexShader,fragmentShader:Bs.backgroundCube.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ao.copy(x.backgroundRotation),Ao.x*=-1,Ao.y*=-1,Ao.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Ao.y*=-1,Ao.z*=-1),u.material.uniforms.envMap.value=F,u.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(Ao)),u.material.toneMapped=En.getTransfer(F.colorSpace)!==Nn,(h!==F||p!==F.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=F,p=F.version,m=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new ye(new Dr(2,2),new Zi({name:"BackgroundMaterial",uniforms:Rr(Bs.background.uniforms),vertexShader:Bs.background.vertexShader,fragmentShader:Bs.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=En.getTransfer(F.colorSpace)!==Nn,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(h!==F||p!==F.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=F,p=F.version,m=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function f(C,x){C.getRGB(qa,Id(i)),n.buffers.color.setClear(qa.r,qa.g,qa.b,x,r)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,x=1){a.set(C),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,f(a,l)},render:v,addToRenderList:g,dispose:T}}function M_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(S,N,H,z,X){let j=!1;const W=h(z,H,N);o!==W&&(o=W,c(o.object)),j=m(S,z,H,X),j&&_(S,z,H,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(S,N,H,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,N,H){const z=H.wireframe===!0;let X=n[S.id];X===void 0&&(X={},n[S.id]=X);let j=X[N.id];j===void 0&&(j={},X[N.id]=j);let W=j[z];return W===void 0&&(W=p(l()),j[z]=W),W}function p(S){const N=[],H=[],z=[];for(let X=0;X<e;X++)N[X]=0,H[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:z,object:S,attributes:{},index:null}}function m(S,N,H,z){const X=o.attributes,j=N.attributes;let W=0;const st=H.getAttributes();for(const q in st)if(st[q].location>=0){const Mt=X[q];let It=j[q];if(It===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(It=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(It=S.instanceColor)),Mt===void 0||Mt.attribute!==It||It&&Mt.data!==It.data)return!0;W++}return o.attributesNum!==W||o.index!==z}function _(S,N,H,z){const X={},j=N.attributes;let W=0;const st=H.getAttributes();for(const q in st)if(st[q].location>=0){let Mt=j[q];Mt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));const It={};It.attribute=Mt,Mt&&Mt.data&&(It.data=Mt.data),X[q]=It,W++}o.attributes=X,o.attributesNum=W,o.index=z}function v(){const S=o.newAttributes;for(let N=0,H=S.length;N<H;N++)S[N]=0}function g(S){f(S,0)}function f(S,N){const H=o.newAttributes,z=o.enabledAttributes,X=o.attributeDivisors;H[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),X[S]!==N&&(i.vertexAttribDivisor(S,N),X[S]=N)}function T(){const S=o.newAttributes,N=o.enabledAttributes;for(let H=0,z=N.length;H<z;H++)N[H]!==S[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function C(S,N,H,z,X,j,W){W===!0?i.vertexAttribIPointer(S,N,H,X,j):i.vertexAttribPointer(S,N,H,z,X,j)}function x(S,N,H,z){v();const X=z.attributes,j=H.getAttributes(),W=N.defaultAttributeValues;for(const st in j){const q=j[st];if(q.location>=0){let K=X[st];if(K===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){const Mt=K.normalized,It=K.itemSize,jt=t.get(K);if(jt===void 0)continue;const ce=jt.buffer,ct=jt.type,Gt=jt.bytesPerElement,it=ct===i.INT||ct===i.UNSIGNED_INT||K.gpuType===lu;if(K.isInterleavedBufferAttribute){const tt=K.data,ut=tt.stride,Tt=K.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<q.locationSize;Pt++)f(q.location+Pt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)g(q.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Pt=0;Pt<q.locationSize;Pt++)C(q.location+Pt,It/q.locationSize,ct,Mt,ut*Gt,(Tt+It/q.locationSize*Pt)*Gt,it)}else{if(K.isInstancedBufferAttribute){for(let tt=0;tt<q.locationSize;tt++)f(q.location+tt,K.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let tt=0;tt<q.locationSize;tt++)g(q.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let tt=0;tt<q.locationSize;tt++)C(q.location+tt,It/q.locationSize,ct,Mt,It*Gt,It/q.locationSize*tt*Gt,it)}}else if(W!==void 0){const Mt=W[st];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(q.location,Mt);break;case 3:i.vertexAttrib3fv(q.location,Mt);break;case 4:i.vertexAttrib4fv(q.location,Mt);break;default:i.vertexAttrib1fv(q.location,Mt)}}}}T()}function F(){D();for(const S in n){const N=n[S];for(const H in N){const z=N[H];for(const X in z)u(z[X].object),delete z[X];delete N[H]}delete n[S]}}function U(S){if(n[S.id]===void 0)return;const N=n[S.id];for(const H in N){const z=N[H];for(const X in z)u(z[X].object),delete z[X];delete N[H]}delete n[S.id]}function L(S){for(const N in n){const H=n[N];if(H[S.id]===void 0)continue;const z=H[S.id];for(const X in z)u(z[X].object),delete z[X];delete H[S.id]}}function D(){w(),r=!0,o!==s&&(o=s,c(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function S_(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];e.update(m,n,1)}function l(c,u,h,p){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)r(c[_],u[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let _=0;for(let v=0;v<h;v++)_+=u[v]*p[v];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y_(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==vs&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const D=L===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Is&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Gs&&!D)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=_>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:x,vertexTextures:F,maxSamples:U}}function w_(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new po,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,m){const _=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||_===null||_.length===0||o&&!g)o?u(null):c();else{const T=o?0:n,C=T*4;let x=f.clippingState||null;l.value=x,x=u(_,p,C,m);for(let F=0;F!==C;++F)x[F]=e[F];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,m,_){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const f=m+v*4,T=p.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<f)&&(g=new Float32Array(f));for(let C=0,x=m;C!==v;++C,x+=4)r.copy(h[C]).applyMatrix4(T,a),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function b_(i){let t=new WeakMap;function e(r,a){return a===wc?r.mapping=br:a===bc&&(r.mapping=Er),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===wc||a===bc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new m0(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const _r=4,Lh=[.125,.215,.35,.446,.526,.582],Uo=20,nc=new gl,Ih=new yt;let ic=null,sc=0,oc=0,rc=!1;const Io=(1+Math.sqrt(5))/2,hr=1/Io,Uh=[new y(-Io,hr,0),new y(Io,hr,0),new y(-hr,0,Io),new y(hr,0,Io),new y(0,Io,-hr),new y(0,Io,hr),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)],E_=new y;class Fh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=E_}=o;ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ic,sc,oc),this._renderer.xr.enabled=rc,t.scissorTest=!1,Ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Pr,format:vs,colorSpace:Cr,depthBuffer:!1},s=Nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T_(o)),this._blurMaterial=A_(o,t,e)}return s}_compileMaterial(t){const e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,nc)}_sceneToCubeUV(t,e,n,s,o){const l=new ps(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(Ih),h.toneMapping=_o,h.autoClear=!1;const _=new oa({name:"PMREM.Background",side:Yi,depthWrite:!1,depthTest:!1}),v=new ye(new ze,_);let g=!1;const f=t.background;f?f.isColor&&(_.color.copy(f),t.background=null,g=!0):(_.color.copy(Ih),g=!0);for(let T=0;T<6;T++){const C=T%3;C===0?(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[T],o.y,o.z)):C===1?(l.up.set(0,0,c[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[T],o.z)):(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[T]));const x=this._cubeSize;Ya(s,C*x,T>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=m,h.autoClear=p,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===br||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ye(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ya(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,nc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Uh[(s-o-1)%Uh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ye(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Uo-1),v=o/_,g=isFinite(o)?1+Math.floor(u*v):Uo;g>Uo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Uo}`);const f=[];let T=0;for(let L=0;L<Uo;++L){const D=L/v,w=Math.exp(-D*D/2);f.push(w),L===0?T+=w:L<g&&(T+=2*w)}for(let L=0;L<f.length;L++)f[L]=f[L]/T;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:C}=this;p.dTheta.value=_,p.mipInt.value=C-n;const x=this._sizeLods[s],F=3*x*(s>C-_r?s-C+_r:0),U=4*(this._cubeSize-x);Ya(e,F,U,3*x,2*x),l.setRenderTarget(e),l.render(h,nc)}}function T_(i){const t=[],e=[],n=[];let s=i;const o=i-_r+1+Lh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-_r?l=Lh[r-i+_r-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,v=3,g=2,f=1,T=new Float32Array(v*_*m),C=new Float32Array(g*_*m),x=new Float32Array(f*_*m);for(let U=0;U<m;U++){const L=U%3*2/3-1,D=U>2?0:-1,w=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];T.set(w,v*_*U),C.set(p,g*_*U);const S=[U,U,U,U,U,U];x.set(S,f*_*U)}const F=new Dn;F.setAttribute("position",new Te(T,v)),F.setAttribute("uv",new Te(C,g)),F.setAttribute("faceIndex",new Te(x,f)),t.push(F),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nh(i,t,e){const n=new eo(i,t,e);return n.texture.mapping=pl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A_(i,t,e){const n=new Float32Array(Uo),s=new y(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:Uo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:go,depthTest:!1,depthWrite:!1})}function zh(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:go,depthTest:!1,depthWrite:!1})}function Oh(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:go,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function C_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===wc||l===bc,u=l===br||l===Er;if(c||u){let h=t.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Fh(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Fh(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function R_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Lo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){const s={},o=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",r),delete s[p.id];const m=o.get(p);m&&(t.remove(m),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(h){const p=[],m=h.index,_=h.attributes.position;let v=0;if(m!==null){const T=m.array;v=m.version;for(let C=0,x=T.length;C<x;C+=3){const F=T[C+0],U=T[C+1],L=T[C+2];p.push(F,U,U,L,L,F)}}else if(_!==void 0){const T=_.array;v=_.version;for(let C=0,x=T.length/3-1;C<x;C+=3){const F=C+0,U=C+1,L=C+2;p.push(F,U,U,L,L,F)}}else return;const g=new(Cd(p)?Ld:Dd)(p,1);g.version=v;const f=o.get(h);f&&t.remove(f),o.set(h,g)}function u(h){const p=o.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function D_(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function l(p,m){i.drawElements(n,m,o,p*r),e.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,o,p*r,_),e.update(m,n,_))}function u(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,p,0,_);let g=0;for(let f=0;f<_;f++)g+=m[f];e.update(g,n,1)}function h(p,m,_,v){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/r,m[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,o,p,0,v,0,_);let f=0;for(let T=0;T<_;T++)f+=m[T]*v[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function L_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,t,e){const n=new WeakMap,s=new Qn;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var m=S;p!==void 0&&p.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let F=a.attributes.position.count*x,U=1;F>t.maxTextureSize&&(U=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const L=new Float32Array(F*U*4*h),D=new Rd(L,F,U,h);D.type=Gs,D.needsUpdate=!0;const w=x*4;for(let N=0;N<h;N++){const H=f[N],z=T[N],X=C[N],j=F*U*4*N;for(let W=0;W<H.count;W++){const st=W*w;_===!0&&(s.fromBufferAttribute(H,W),L[j+st+0]=s.x,L[j+st+1]=s.y,L[j+st+2]=s.z,L[j+st+3]=0),v===!0&&(s.fromBufferAttribute(z,W),L[j+st+4]=s.x,L[j+st+5]=s.y,L[j+st+6]=s.z,L[j+st+7]=0),g===!0&&(s.fromBufferAttribute(X,W),L[j+st+8]=s.x,L[j+st+9]=s.y,L[j+st+10]=s.z,L[j+st+11]=X.itemSize===4?s.w:1)}}p={count:h,texture:D,size:new Pe(F,U)},n.set(a,p),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function U_(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Wd=new Ri,Bh=new xu(1,1),Xd=new Rd,qd=new Jp,Yd=new Fd,Gh=[],kh=[],Vh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function Lr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Gh[s];if(o===void 0&&(o=new Float32Array(s),Gh[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Mi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Si(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _l(i,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;i.uniform2fv(this.addr,t),Si(e,t)}}function z_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mi(e,t))return;i.uniform3fv(this.addr,t),Si(e,t)}}function O_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;i.uniform4fv(this.addr,t),Si(e,t)}}function B_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Si(e,t)}else{if(Mi(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Si(e,n)}}function G_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Si(e,t)}else{if(Mi(e,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),Si(e,n)}}function k_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Si(e,t)}else{if(Mi(e,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Si(e,n)}}function V_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;i.uniform2iv(this.addr,t),Si(e,t)}}function W_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mi(e,t))return;i.uniform3iv(this.addr,t),Si(e,t)}}function X_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;i.uniform4iv(this.addr,t),Si(e,t)}}function q_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;i.uniform2uiv(this.addr,t),Si(e,t)}}function Z_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mi(e,t))return;i.uniform3uiv(this.addr,t),Si(e,t)}}function j_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;i.uniform4uiv(this.addr,t),Si(e,t)}}function K_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Bh.compareFunction=Ad,o=Bh):o=Wd,e.setTexture2D(t||o,s)}function $_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qd,s)}function J_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yd,s)}function Q_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xd,s)}function tv(i){switch(i){case 5126:return F_;case 35664:return N_;case 35665:return z_;case 35666:return O_;case 35674:return B_;case 35675:return G_;case 35676:return k_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Q_}}function ev(i,t){i.uniform1fv(this.addr,t)}function nv(i,t){const e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function iv(i,t){const e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function sv(i,t){const e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function ov(i,t){const e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){const e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function av(i,t){const e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lv(i,t){i.uniform1iv(this.addr,t)}function cv(i,t){i.uniform2iv(this.addr,t)}function uv(i,t){i.uniform3iv(this.addr,t)}function hv(i,t){i.uniform4iv(this.addr,t)}function dv(i,t){i.uniform1uiv(this.addr,t)}function fv(i,t){i.uniform2uiv(this.addr,t)}function pv(i,t){i.uniform3uiv(this.addr,t)}function mv(i,t){i.uniform4uiv(this.addr,t)}function gv(i,t,e){const n=this.cache,s=t.length,o=_l(e,s);Mi(n,o)||(i.uniform1iv(this.addr,o),Si(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Wd,o[r])}function _v(i,t,e){const n=this.cache,s=t.length,o=_l(e,s);Mi(n,o)||(i.uniform1iv(this.addr,o),Si(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||qd,o[r])}function vv(i,t,e){const n=this.cache,s=t.length,o=_l(e,s);Mi(n,o)||(i.uniform1iv(this.addr,o),Si(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Yd,o[r])}function xv(i,t,e){const n=this.cache,s=t.length,o=_l(e,s);Mi(n,o)||(i.uniform1iv(this.addr,o),Si(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Xd,o[r])}function Mv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return ov;case 35675:return rv;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return uv;case 35669:case 35673:return hv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}class Sv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}}class yv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}}class wv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ac=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function bv(i,t,e){const n=i.name,s=n.length;for(ac.lastIndex=0;;){const o=ac.exec(n),r=ac.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Xh(e,c===void 0?new Sv(a,i,t):new yv(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new wv(a),Xh(e,h)),e=h}}}class rl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);bv(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function qh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ev=37297;let Tv=0;function Av(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Yh=new Ke;function Cv(i){En._getMatrix(Yh,En.workingColorSpace,i);const t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(i)){case ul:return[t,"LinearTransferOETF"];case Nn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Av(i.getShaderSource(t),r)}else return s}function Rv(i,t){const e=Cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pv(i,t){let e;switch(t){case dp:e="Linear";break;case fp:e="Reinhard";break;case pp:e="Cineon";break;case fd:e="ACESFilmic";break;case gp:e="AgX";break;case _p:e="Neutral";break;case mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Za=new y;function Dv(){En.getLuminanceCoefficients(Za);const i=Za.x.toFixed(4),t=Za.y.toFixed(4),e=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function Iv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Jr(i){return i!==""}function jh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(Fv,zv)}const Nv=new Map;function zv(i,t){let e=je[t];if(e===void 0){const n=Nv.get(t);if(n!==void 0)e=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nu(e)}const Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Ov,Bv)}function Bv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===js&&(t="SHADOWMAP_TYPE_VSM"),t}function kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Er:t="ENVMAP_TYPE_CUBE";break;case pl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Er:t="ENVMAP_MODE_REFRACTION";break}return t}function Hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case hp:t="ENVMAP_BLENDING_ADD";break}return t}function Wv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Gv(e),c=kv(e),u=Vv(e),h=Hv(e),p=Wv(e),m=Lv(e),_=Iv(o),v=s.createProgram();let g,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Jr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Jr).join(`
`),f.length>0&&(f+=`
`)):(g=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),f=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_o?"#define TONE_MAPPING":"",e.toneMapping!==_o?je.tonemapping_pars_fragment:"",e.toneMapping!==_o?Pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),r=nu(r),r=jh(r,e),r=Kh(r,e),a=nu(a),a=jh(a,e),a=Kh(a,e),r=$h(r),a=$h(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const C=T+g+r,x=T+f+a,F=qh(s,s.VERTEX_SHADER,C),U=qh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,F),s.attachShader(v,U),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(N){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(F).trim(),X=s.getShaderInfoLog(U).trim();let j=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,F,U);else{const st=Zh(s,F,"vertex"),q=Zh(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+st+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||X==="")&&(W=!1);W&&(N.diagnostics={runnable:j,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:X,prefix:f}})}s.deleteShader(F),s.deleteShader(U),D=new rl(s,v),w=Uv(s,v)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Ev)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=U,this}let qv=0;class Yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zv(t),e.set(t,n)),n}}class Zv{constructor(t){this.id=qv++,this.code=t,this.usedTimes=0}}function jv(i,t,e,n,s,o,r){const a=new _u,l=new Yv,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,N,H,z){const X=H.fog,j=z.geometry,W=w.isMeshStandardMaterial?H.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),q=st&&st.mapping===pl?st.image.height:null,K=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const Mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,It=Mt!==void 0?Mt.length:0;let jt=0;j.morphAttributes.position!==void 0&&(jt=1),j.morphAttributes.normal!==void 0&&(jt=2),j.morphAttributes.color!==void 0&&(jt=3);let ce,ct,Gt,it;if(K){const We=Bs[K];ce=We.vertexShader,ct=We.fragmentShader}else ce=w.vertexShader,ct=w.fragmentShader,l.update(w),Gt=l.getVertexShaderID(w),it=l.getFragmentShaderID(w);const tt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=z.isInstancedMesh===!0,Pt=z.isBatchedMesh===!0,zt=!!w.map,ft=!!w.matcap,Ot=!!st,P=!!w.aoMap,J=!!w.lightMap,pt=!!w.bumpMap,At=!!w.normalMap,ht=!!w.displacementMap,bt=!!w.emissiveMap,ot=!!w.metalnessMap,b=!!w.roughnessMap,M=w.anisotropy>0,V=w.clearcoat>0,Q=w.dispersion>0,lt=w.iridescence>0,$=w.sheen>0,Lt=w.transmission>0,et=M&&!!w.anisotropyMap,Ct=V&&!!w.clearcoatMap,Jt=V&&!!w.clearcoatNormalMap,vt=V&&!!w.clearcoatRoughnessMap,Rt=lt&&!!w.iridescenceMap,ee=lt&&!!w.iridescenceThicknessMap,Wt=$&&!!w.sheenColorMap,Zt=$&&!!w.sheenRoughnessMap,de=!!w.specularMap,pe=!!w.specularColorMap,Se=!!w.specularIntensityMap,B=Lt&&!!w.transmissionMap,Ft=Lt&&!!w.thicknessMap,at=!!w.gradientMap,St=!!w.alphaMap,Xt=w.alphaTest>0,Qt=!!w.alphaHash,Me=!!w.extensions;let He=_o;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(He=i.toneMapping);const dn={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:ce,fragmentShader:ct,defines:w.defines,customVertexShaderID:Gt,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Pt,batchingColor:Pt&&z._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&z.instanceColor!==null,instancingMorph:Tt&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Cr,alphaToCoverage:!!w.alphaToCoverage,map:zt,matcap:ft,envMap:Ot,envMapMode:Ot&&st.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:J,bumpMap:pt,normalMap:At,displacementMap:p&&ht,emissiveMap:bt,normalMapObjectSpace:At&&w.normalMapType===Td,normalMapTangentSpace:At&&w.normalMapType===Ed,metalnessMap:ot,roughnessMap:b,anisotropy:M,anisotropyMap:et,clearcoat:V,clearcoatMap:Ct,clearcoatNormalMap:Jt,clearcoatRoughnessMap:vt,dispersion:Q,iridescence:lt,iridescenceMap:Rt,iridescenceThicknessMap:ee,sheen:$,sheenColorMap:Wt,sheenRoughnessMap:Zt,specularMap:de,specularColorMap:pe,specularIntensityMap:Se,transmission:Lt,transmissionMap:B,thicknessMap:Ft,gradientMap:at,opaque:w.transparent===!1&&w.blending===No&&w.alphaToCoverage===!1,alphaMap:St,alphaTest:Xt,alphaHash:Qt,combine:w.combine,mapUv:zt&&v(w.map.channel),aoMapUv:P&&v(w.aoMap.channel),lightMapUv:J&&v(w.lightMap.channel),bumpMapUv:pt&&v(w.bumpMap.channel),normalMapUv:At&&v(w.normalMap.channel),displacementMapUv:ht&&v(w.displacementMap.channel),emissiveMapUv:bt&&v(w.emissiveMap.channel),metalnessMapUv:ot&&v(w.metalnessMap.channel),roughnessMapUv:b&&v(w.roughnessMap.channel),anisotropyMapUv:et&&v(w.anisotropyMap.channel),clearcoatMapUv:Ct&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&v(w.sheenRoughnessMap.channel),specularMapUv:de&&v(w.specularMap.channel),specularColorMapUv:pe&&v(w.specularColorMap.channel),specularIntensityMapUv:Se&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:Ft&&v(w.thicknessMap.channel),alphaMapUv:St&&v(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(At||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(zt||St),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ut,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:jt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:zt&&w.map.isVideoTexture===!0&&En.getTransfer(w.map.colorSpace)===Nn,decodeVideoTextureEmissive:bt&&w.emissiveMap.isVideoTexture===!0&&En.getTransfer(w.emissiveMap.colorSpace)===Nn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ds,flipSided:w.side===Yi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&w.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return dn.vertexUv1s=c.has(1),dn.vertexUv2s=c.has(2),dn.vertexUv3s=c.has(3),c.clear(),dn}function f(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)S.push(N),S.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(T(S,w),C(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function T(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function C(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const S=_[w.type];let N;if(S){const H=Bs[S];N=h0.clone(H.uniforms)}else N=w.uniforms;return N}function F(w,S){let N;for(let H=0,z=u.length;H<z;H++){const X=u[H];if(X.cacheKey===S){N=X,++N.usedTimes;break}}return N===void 0&&(N=new Xv(i,S,w,o),u.push(N)),N}function U(w){if(--w.usedTimes===0){const S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function L(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:F,releaseProgram:U,releaseShaderCache:L,programs:u,dispose:D}}function Kv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,p,m,_,v,g){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:_,renderOrder:h.renderOrder,z:v,group:g},i[t]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=v,f.group=g),t++,f}function a(h,p,m,_,v,g){const f=r(h,p,m,_,v,g);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(h,p,m,_,v,g){const f=r(h,p,m,_,v,g);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,p){e.length>1&&e.sort(h||$v),n.length>1&&n.sort(p||Qh),s.length>1&&s.sort(p||Qh)}function u(){for(let h=t,p=i.length;h<p;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:u,sort:c}}function Jv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new td,i.set(n,[r])):s>=o.length?(r=new td,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new yt};break;case"SpotLight":e={position:new y,direction:new y,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function tx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){const t=new Qv,e=tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const s=new y,o=new Ye,r=new Ye;function a(c){let u=0,h=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,v=0,g=0,f=0,T=0,C=0,x=0,F=0,U=0,L=0;c.sort(nx);for(let w=0,S=c.length;w<S;w++){const N=c[w],H=N.color,z=N.intensity,X=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=H.r*z,h+=H.g*z,p+=H.b*z;else if(N.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(N.sh.coefficients[W],z);L++}else if(N.isDirectionalLight){const W=t.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const st=N.shadow,q=e.get(N);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=W,m++}else if(N.isSpotLight){const W=t.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(H).multiplyScalar(z),W.distance=X,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,n.spot[v]=W;const st=N.shadow;if(N.map&&(n.spotLightMap[F]=N.map,F++,st.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[v]=st.matrix,N.castShadow){const q=e.get(N);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=j,x++}v++}else if(N.isRectAreaLight){const W=t.get(N);W.color.copy(H).multiplyScalar(z),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=W,g++}else if(N.isPointLight){const W=t.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){const st=N.shadow,q=e.get(N);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,q.shadowCameraNear=st.camera.near,q.shadowCameraFar=st.camera.far,n.pointShadow[_]=q,n.pointShadowMap[_]=j,n.pointShadowMatrix[_]=N.shadow.matrix,C++}n.point[_]=W,_++}else if(N.isHemisphereLight){const W=t.get(N);W.skyColor.copy(N.color).multiplyScalar(z),W.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[f]=W,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==f||D.numDirectionalShadows!==T||D.numPointShadows!==C||D.numSpotShadows!==x||D.numSpotMaps!==F||D.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=x+F-U,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,D.directionalLength=m,D.pointLength=_,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=f,D.numDirectionalShadows=T,D.numPointShadows=C,D.numSpotShadows=x,D.numSpotMaps=F,D.numLightProbes=L,n.version=ex++)}function l(c,u){let h=0,p=0,m=0,_=0,v=0;const g=u.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const C=c[f];if(C.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(C.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(C.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(g),r.identity(),o.copy(C.matrixWorld),o.premultiply(g),r.extractRotation(o),x.halfWidth.set(C.width*.5,0,0),x.halfHeight.set(0,C.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),_++}else if(C.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(g),p++}else if(C.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(C.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function ed(i){const t=new ix(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function sx(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ed(i),t.set(s,[a])):o>=r.length?(a=new ed(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`;function ax(i,t,e){let n=new Mr;const s=new Pe,o=new Pe,r=new Qn,a=new kd({depthPacking:bd}),l=new E0,c={},u=e.maxTextureSize,h={[xs]:Yi,[Yi]:xs,[Ds]:Ds},p=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:ox,fragmentShader:rx}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new Dn;_.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ye(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let f=this.type;this.render=function(U,L,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(go),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=f!==js&&this.type===js,X=f===js&&this.type!==js;for(let j=0,W=U.length;j<W;j++){const st=U[j],q=st.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const K=q.getFrameExtents();if(s.multiply(K),o.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/K.x),s.x=o.x*K.x,q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/K.y),s.y=o.y*K.y,q.mapSize.y=o.y)),q.map===null||z===!0||X===!0){const It=this.type!==js?{minFilter:Ci,magFilter:Ci}:{};q.map!==null&&q.map.dispose(),q.map=new eo(s.x,s.y,It),q.map.texture.name=st.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const Mt=q.getViewportCount();for(let It=0;It<Mt;It++){const jt=q.getViewport(It);r.set(o.x*jt.x,o.y*jt.y,o.x*jt.z,o.y*jt.w),H.viewport(r),q.updateMatrices(st,It),n=q.getFrustum(),x(L,D,q.camera,st,this.type)}q.isPointLightShadow!==!0&&this.type===js&&T(q,D),q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,N)};function T(U,L){const D=t.update(v);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new eo(s.x,s.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(L,null,D,p,v,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(L,null,D,m,v,null)}function C(U,L,D,w){let S=null;const N=D.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(N!==void 0)S=N;else if(S=D.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const H=S.uuid,z=L.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let j=X[z];j===void 0&&(j=S.clone(),X[z]=j,L.addEventListener("dispose",F)),S=j}if(S.visible=L.visible,S.wireframe=L.wireframe,w===js?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:h[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=i.properties.get(S);H.light=D}return S}function x(U,L,D,w,S){if(U.visible===!1)return;if(U.layers.test(L.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&S===js)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,U.matrixWorld);const z=t.update(U),X=U.material;if(Array.isArray(X)){const j=z.groups;for(let W=0,st=j.length;W<st;W++){const q=j[W],K=X[q.materialIndex];if(K&&K.visible){const Mt=C(U,K,w,S);U.onBeforeShadow(i,U,L,D,z,Mt,q),i.renderBufferDirect(D,null,z,Mt,U,q),U.onAfterShadow(i,U,L,D,z,Mt,q)}}}else if(X.visible){const j=C(U,X,w,S);U.onBeforeShadow(i,U,L,D,z,j,null),i.renderBufferDirect(D,null,z,j,U,null),U.onAfterShadow(i,U,L,D,z,j,null)}}const H=U.children;for(let z=0,X=H.length;z<X;z++)x(H[z],L,D,w,S)}function F(U){U.target.removeEventListener("dispose",F);for(const D in c){const w=c[D],S=U.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const lx={[gc]:_c,[vc]:Sc,[xc]:yc,[wr]:Mc,[_c]:gc,[Sc]:vc,[yc]:xc,[Mc]:wr};function cx(i,t){function e(){let B=!1;const Ft=new Qn;let at=null;const St=new Qn(0,0,0,0);return{setMask:function(Xt){at!==Xt&&!B&&(i.colorMask(Xt,Xt,Xt,Xt),at=Xt)},setLocked:function(Xt){B=Xt},setClear:function(Xt,Qt,Me,He,dn){dn===!0&&(Xt*=He,Qt*=He,Me*=He),Ft.set(Xt,Qt,Me,He),St.equals(Ft)===!1&&(i.clearColor(Xt,Qt,Me,He),St.copy(Ft))},reset:function(){B=!1,at=null,St.set(-1,0,0,0)}}}function n(){let B=!1,Ft=!1,at=null,St=null,Xt=null;return{setReversed:function(Qt){if(Ft!==Qt){const Me=t.get("EXT_clip_control");Ft?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);const He=Xt;Xt=null,this.setClear(He)}Ft=Qt},getReversed:function(){return Ft},setTest:function(Qt){Qt?tt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Qt){at!==Qt&&!B&&(i.depthMask(Qt),at=Qt)},setFunc:function(Qt){if(Ft&&(Qt=lx[Qt]),St!==Qt){switch(Qt){case gc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Qt}},setLocked:function(Qt){B=Qt},setClear:function(Qt){Xt!==Qt&&(Ft&&(Qt=1-Qt),i.clearDepth(Qt),Xt=Qt)},reset:function(){B=!1,at=null,St=null,Xt=null,Ft=!1}}}function s(){let B=!1,Ft=null,at=null,St=null,Xt=null,Qt=null,Me=null,He=null,dn=null;return{setTest:function(We){B||(We?tt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(We){Ft!==We&&!B&&(i.stencilMask(We),Ft=We)},setFunc:function(We,vn,Sn){(at!==We||St!==vn||Xt!==Sn)&&(i.stencilFunc(We,vn,Sn),at=We,St=vn,Xt=Sn)},setOp:function(We,vn,Sn){(Qt!==We||Me!==vn||He!==Sn)&&(i.stencilOp(We,vn,Sn),Qt=We,Me=vn,He=Sn)},setLocked:function(We){B=We},setClear:function(We){dn!==We&&(i.clearStencil(We),dn=We)},reset:function(){B=!1,Ft=null,at=null,St=null,Xt=null,Qt=null,Me=null,He=null,dn=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,m=[],_=null,v=!1,g=null,f=null,T=null,C=null,x=null,F=null,U=null,L=new yt(0,0,0),D=0,w=!1,S=null,N=null,H=null,z=null,X=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,st=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=st>=2);let K=null,Mt={};const It=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),ce=new Qn().fromArray(It),ct=new Qn().fromArray(jt);function Gt(B,Ft,at,St){const Xt=new Uint8Array(4),Qt=i.createTexture();i.bindTexture(B,Qt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<at;Me++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Ft+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return Qt}const it={};it[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),r.setFunc(wr),pt(!1),At(ju),tt(i.CULL_FACE),P(go);function tt(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ut(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Tt(B,Ft){return h[B]!==Ft?(i.bindFramebuffer(B,Ft),h[B]=Ft,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ft),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Pt(B,Ft){let at=m,St=!1;if(B){at=p.get(Ft),at===void 0&&(at=[],p.set(Ft,at));const Xt=B.textures;if(at.length!==Xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Qt=0,Me=Xt.length;Qt<Me;Qt++)at[Qt]=i.COLOR_ATTACHMENT0+Qt;at.length=Xt.length,St=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,St=!0);St&&i.drawBuffers(at)}function zt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const ft={[Ks]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};ft[Kf]=i.MIN,ft[$f]=i.MAX;const Ot={[Jf]:i.ZERO,[hd]:i.ONE,[Qf]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,Ft,at,St,Xt,Qt,Me,He,dn,We){if(B===go){v===!0&&(ut(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),B!==ud){if(B!==g||We!==w){if((f!==Ks||x!==Ks)&&(i.blendEquation(i.FUNC_ADD),f=Ks,x=Ks),We)switch(B){case No:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ku:i.blendFunc(i.ONE,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ku:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}T=null,C=null,F=null,U=null,L.set(0,0,0),D=0,g=B,w=We}return}Xt=Xt||Ft,Qt=Qt||at,Me=Me||St,(Ft!==f||Xt!==x)&&(i.blendEquationSeparate(ft[Ft],ft[Xt]),f=Ft,x=Xt),(at!==T||St!==C||Qt!==F||Me!==U)&&(i.blendFuncSeparate(Ot[at],Ot[St],Ot[Qt],Ot[Me]),T=at,C=St,F=Qt,U=Me),(He.equals(L)===!1||dn!==D)&&(i.blendColor(He.r,He.g,He.b,dn),L.copy(He),D=dn),g=B,w=!1}function J(B,Ft){B.side===Ds?ut(i.CULL_FACE):tt(i.CULL_FACE);let at=B.side===Yi;Ft&&(at=!at),pt(at),B.blending===No&&B.transparent===!1?P(go):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const St=B.stencilWrite;a.setTest(St),St&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function At(B){B!==qf?(tt(i.CULL_FACE),B!==N&&(B===ju?i.cullFace(i.BACK):B===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),N=B}function ht(B){B!==H&&(W&&i.lineWidth(B),H=B)}function bt(B,Ft,at){B?(tt(i.POLYGON_OFFSET_FILL),(z!==Ft||X!==at)&&(i.polygonOffset(Ft,at),z=Ft,X=at)):ut(i.POLYGON_OFFSET_FILL)}function ot(B){B?tt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function b(B){B===void 0&&(B=i.TEXTURE0+j-1),K!==B&&(i.activeTexture(B),K=B)}function M(B,Ft,at){at===void 0&&(K===null?at=i.TEXTURE0+j-1:at=K);let St=Mt[at];St===void 0&&(St={type:void 0,texture:void 0},Mt[at]=St),(St.type!==B||St.texture!==Ft)&&(K!==at&&(i.activeTexture(at),K=at),i.bindTexture(B,Ft||it[B]),St.type=B,St.texture=Ft)}function V(){const B=Mt[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(B){ce.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ce.copy(B))}function Zt(B){ct.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ct.copy(B))}function de(B,Ft){let at=c.get(Ft);at===void 0&&(at=new WeakMap,c.set(Ft,at));let St=at.get(B);St===void 0&&(St=i.getUniformBlockIndex(Ft,B.name),at.set(B,St))}function pe(B,Ft){const St=c.get(Ft).get(B);l.get(Ft)!==St&&(i.uniformBlockBinding(Ft,St,B.__bindingPointIndex),l.set(Ft,St))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,Mt={},h={},p=new WeakMap,m=[],_=null,v=!1,g=null,f=null,T=null,C=null,x=null,F=null,U=null,L=new yt(0,0,0),D=0,w=!1,S=null,N=null,H=null,z=null,X=null,ce.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:ut,bindFramebuffer:Tt,drawBuffers:Pt,useProgram:zt,setBlending:P,setMaterial:J,setFlipSided:pt,setCullFace:At,setLineWidth:ht,setPolygonOffset:bt,setScissorTest:ot,activeTexture:b,bindTexture:M,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:lt,texImage2D:Rt,texImage3D:ee,updateUBOMapping:de,uniformBlockBinding:pe,texStorage2D:Jt,texStorage3D:vt,texSubImage2D:$,texSubImage3D:Lt,compressedTexSubImage2D:et,compressedTexSubImage3D:Ct,scissor:Wt,viewport:Zt,reset:Se}}function ux(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,M){return m?new OffscreenCanvas(b,M):sa("canvas")}function v(b,M,V){let Q=1;const lt=ot(b);if((lt.width>V||lt.height>V)&&(Q=V/Math.max(lt.width,lt.height)),Q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const $=Math.floor(Q*lt.width),Lt=Math.floor(Q*lt.height);h===void 0&&(h=_($,Lt));const et=M?_($,Lt):h;return et.width=$,et.height=Lt,et.getContext("2d").drawImage(b,0,0,$,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+$+"x"+Lt+")."),et}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),b;return b}function g(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(b,M,V,Q,lt=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let $=M;if(M===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),M===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),M===i.RGBA){const Lt=lt?ul:En.getTransfer(Q);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=Lt===Nn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(b,M){let V;return b?M===null||M===vo||M===Tr?V=i.DEPTH24_STENCIL8:M===Gs?V=i.DEPTH32F_STENCIL8:M===na&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vo||M===Tr?V=i.DEPTH_COMPONENT24:M===Gs?V=i.DEPTH_COMPONENT32F:M===na&&(V=i.DEPTH_COMPONENT16),V}function F(b,M){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ci&&b.minFilter!==Qi?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function U(b){const M=b.target;M.removeEventListener("dispose",U),D(M),M.isVideoTexture&&u.delete(M)}function L(b){const M=b.target;M.removeEventListener("dispose",L),S(M)}function D(b){const M=n.get(b);if(M.__webglInit===void 0)return;const V=b.source,Q=p.get(V);if(Q){const lt=Q[M.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(b),Object.keys(Q).length===0&&p.delete(V)}n.remove(b)}function w(b){const M=n.get(b);i.deleteTexture(M.__webglTexture);const V=b.source,Q=p.get(V);delete Q[M.__cacheKey],r.memory.textures--}function S(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let lt=0;lt<M.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(M.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=b.textures;for(let Q=0,lt=V.length;Q<lt;Q++){const $=n.get(V[Q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(V[Q])}n.remove(b)}let N=0;function H(){N=0}function z(){const b=N;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function X(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function j(b,M){const V=n.get(b);if(b.isVideoTexture&&ht(b),b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){const Q=b.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(V,b,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function W(b,M){const V=n.get(b);if(b.version>0&&V.__version!==b.version){ct(V,b,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function st(b,M){const V=n.get(b);if(b.version>0&&V.__version!==b.version){ct(V,b,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function q(b,M){const V=n.get(b);if(b.version>0&&V.__version!==b.version){Gt(V,b,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const K={[$s]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},Mt={[Ci]:i.NEAREST,[vp]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[Qi]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[Fo]:i.LINEAR_MIPMAP_LINEAR},It={[Mp]:i.NEVER,[Tp]:i.ALWAYS,[Sp]:i.LESS,[Ad]:i.LEQUAL,[yp]:i.EQUAL,[Ep]:i.GEQUAL,[wp]:i.GREATER,[bp]:i.NOTEQUAL};function jt(b,M){if(M.type===Gs&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Qi||M.magFilter===Rl||M.magFilter===Sa||M.magFilter===Fo||M.minFilter===Qi||M.minFilter===Rl||M.minFilter===Sa||M.minFilter===Fo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,K[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Mt[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Mt[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ci||M.minFilter!==Sa&&M.minFilter!==Fo||M.type===Gs&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ce(b,M){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",U));const Q=M.source;let lt=p.get(Q);lt===void 0&&(lt={},p.set(Q,lt));const $=X(M);if($!==b.__cacheKey){lt[$]===void 0&&(lt[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),lt[$].usedTimes++;const Lt=lt[b.__cacheKey];Lt!==void 0&&(lt[b.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(M)),b.__cacheKey=$,b.__webglTexture=lt[$].texture}return V}function ct(b,M,V){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);const lt=ce(b,M),$=M.source;e.bindTexture(Q,b.__webglTexture,i.TEXTURE0+V);const Lt=n.get($);if($.version!==Lt.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);const et=En.getPrimaries(En.workingColorSpace),Ct=M.colorSpace===ms?null:En.getPrimaries(M.colorSpace),Jt=M.colorSpace===ms||et===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let vt=v(M.image,!1,s.maxTextureSize);vt=bt(M,vt);const Rt=o.convert(M.format,M.colorSpace),ee=o.convert(M.type);let Wt=C(M.internalFormat,Rt,ee,M.colorSpace,M.isVideoTexture);jt(Q,M);let Zt;const de=M.mipmaps,pe=M.isVideoTexture!==!0,Se=Lt.__version===void 0||lt===!0,B=$.dataReady,Ft=F(M,vt);if(M.isDepthTexture)Wt=x(M.format===Ar,M.type),Se&&(pe?e.texStorage2D(i.TEXTURE_2D,1,Wt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,vt.width,vt.height,0,Rt,ee,null));else if(M.isDataTexture)if(de.length>0){pe&&Se&&e.texStorage2D(i.TEXTURE_2D,Ft,Wt,de[0].width,de[0].height);for(let at=0,St=de.length;at<St;at++)Zt=de[at],pe?B&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Zt.width,Zt.height,Rt,ee,Zt.data):e.texImage2D(i.TEXTURE_2D,at,Wt,Zt.width,Zt.height,0,Rt,ee,Zt.data);M.generateMipmaps=!1}else pe?(Se&&e.texStorage2D(i.TEXTURE_2D,Ft,Wt,vt.width,vt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Rt,ee,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,vt.width,vt.height,0,Rt,ee,vt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Wt,de[0].width,de[0].height,vt.depth);for(let at=0,St=de.length;at<St;at++)if(Zt=de[at],M.format!==vs)if(Rt!==null)if(pe){if(B)if(M.layerUpdates.size>0){const Xt=Dh(Zt.width,Zt.height,M.format,M.type);for(const Qt of M.layerUpdates){const Me=Zt.data.subarray(Qt*Xt/Zt.data.BYTES_PER_ELEMENT,(Qt+1)*Xt/Zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Qt,Zt.width,Zt.height,1,Rt,Me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Zt.width,Zt.height,vt.depth,Rt,Zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Wt,Zt.width,Zt.height,vt.depth,0,Zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Zt.width,Zt.height,vt.depth,Rt,ee,Zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Wt,Zt.width,Zt.height,vt.depth,0,Rt,ee,Zt.data)}else{pe&&Se&&e.texStorage2D(i.TEXTURE_2D,Ft,Wt,de[0].width,de[0].height);for(let at=0,St=de.length;at<St;at++)Zt=de[at],M.format!==vs?Rt!==null?pe?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Zt.width,Zt.height,Rt,Zt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Wt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?B&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Zt.width,Zt.height,Rt,ee,Zt.data):e.texImage2D(i.TEXTURE_2D,at,Wt,Zt.width,Zt.height,0,Rt,ee,Zt.data)}else if(M.isDataArrayTexture)if(pe){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Wt,vt.width,vt.height,vt.depth),B)if(M.layerUpdates.size>0){const at=Dh(vt.width,vt.height,M.format,M.type);for(const St of M.layerUpdates){const Xt=vt.data.subarray(St*at/vt.data.BYTES_PER_ELEMENT,(St+1)*at/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,vt.width,vt.height,1,Rt,ee,Xt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Rt,ee,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,vt.width,vt.height,vt.depth,0,Rt,ee,vt.data);else if(M.isData3DTexture)pe?(Se&&e.texStorage3D(i.TEXTURE_3D,Ft,Wt,vt.width,vt.height,vt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Rt,ee,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,vt.width,vt.height,vt.depth,0,Rt,ee,vt.data);else if(M.isFramebufferTexture){if(Se)if(pe)e.texStorage2D(i.TEXTURE_2D,Ft,Wt,vt.width,vt.height);else{let at=vt.width,St=vt.height;for(let Xt=0;Xt<Ft;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Wt,at,St,0,Rt,ee,null),at>>=1,St>>=1}}else if(de.length>0){if(pe&&Se){const at=ot(de[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Wt,at.width,at.height)}for(let at=0,St=de.length;at<St;at++)Zt=de[at],pe?B&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Rt,ee,Zt):e.texImage2D(i.TEXTURE_2D,at,Wt,Rt,ee,Zt);M.generateMipmaps=!1}else if(pe){if(Se){const at=ot(vt);e.texStorage2D(i.TEXTURE_2D,Ft,Wt,at.width,at.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,ee,vt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Rt,ee,vt);g(M)&&f(Q),Lt.__version=$.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Gt(b,M,V){if(M.image.length!==6)return;const Q=ce(b,M),lt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+V);const $=n.get(lt);if(lt.version!==$.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const Lt=En.getPrimaries(En.workingColorSpace),et=M.colorSpace===ms?null:En.getPrimaries(M.colorSpace),Ct=M.colorSpace===ms||Lt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,vt=M.image[0]&&M.image[0].isDataTexture,Rt=[];for(let St=0;St<6;St++)!Jt&&!vt?Rt[St]=v(M.image[St],!0,s.maxCubemapSize):Rt[St]=vt?M.image[St].image:M.image[St],Rt[St]=bt(M,Rt[St]);const ee=Rt[0],Wt=o.convert(M.format,M.colorSpace),Zt=o.convert(M.type),de=C(M.internalFormat,Wt,Zt,M.colorSpace),pe=M.isVideoTexture!==!0,Se=$.__version===void 0||Q===!0,B=lt.dataReady;let Ft=F(M,ee);jt(i.TEXTURE_CUBE_MAP,M);let at;if(Jt){pe&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,de,ee.width,ee.height);for(let St=0;St<6;St++){at=Rt[St].mipmaps;for(let Xt=0;Xt<at.length;Xt++){const Qt=at[Xt];M.format!==vs?Wt!==null?pe?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,0,0,Qt.width,Qt.height,Wt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,de,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,0,0,Qt.width,Qt.height,Wt,Zt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,de,Qt.width,Qt.height,0,Wt,Zt,Qt.data)}}}else{if(at=M.mipmaps,pe&&Se){at.length>0&&Ft++;const St=ot(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,de,St.width,St.height)}for(let St=0;St<6;St++)if(vt){pe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Rt[St].width,Rt[St].height,Wt,Zt,Rt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,de,Rt[St].width,Rt[St].height,0,Wt,Zt,Rt[St].data);for(let Xt=0;Xt<at.length;Xt++){const Me=at[Xt].image[St].image;pe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,0,0,Me.width,Me.height,Wt,Zt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,de,Me.width,Me.height,0,Wt,Zt,Me.data)}}else{pe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Wt,Zt,Rt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,de,Wt,Zt,Rt[St]);for(let Xt=0;Xt<at.length;Xt++){const Qt=at[Xt];pe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,0,0,Wt,Zt,Qt.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,de,Wt,Zt,Qt.image[St])}}}g(M)&&f(i.TEXTURE_CUBE_MAP),$.__version=lt.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function it(b,M,V,Q,lt,$){const Lt=o.convert(V.format,V.colorSpace),et=o.convert(V.type),Ct=C(V.internalFormat,Lt,et,V.colorSpace),Jt=n.get(M),vt=n.get(V);if(vt.__renderTarget=M,!Jt.__hasExternalTextures){const Rt=Math.max(1,M.width>>$),ee=Math.max(1,M.height>>$);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,$,Ct,Rt,ee,M.depth,0,Lt,et,null):e.texImage2D(lt,$,Ct,Rt,ee,0,Lt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,lt,vt.__webglTexture,0,pt(M)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,lt,vt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(b,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){const Q=M.depthTexture,lt=Q&&Q.isDepthTexture?Q.type:null,$=x(M.stencilBuffer,lt),Lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=pt(M);At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,$,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,b)}else{const Q=M.textures;for(let lt=0;lt<Q.length;lt++){const $=Q[lt],Lt=o.convert($.format,$.colorSpace),et=o.convert($.type),Ct=C($.internalFormat,Lt,et,$.colorSpace),Jt=pt(M);V&&At(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,M.width,M.height):At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const lt=Q.__webglTexture,$=pt(M);if(M.depthTexture.format===zo)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(M.depthTexture.format===Ar)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Tt(b){const M=n.get(b),V=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const Q=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const lt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",lt)};Q.addEventListener("dispose",lt),M.__depthDisposeCallback=lt}M.__boundDepthTexture=Q}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ut(M.__webglFramebuffer,b)}else if(V){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),tt(M.__webglDepthbuffer[Q],b,!1);else{const lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),tt(M.__webglDepthbuffer,b,!1);else{const Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(b,M,V){const Q=n.get(b);M!==void 0&&it(Q.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Tt(b)}function zt(b){const M=b.texture,V=n.get(b),Q=n.get(M);b.addEventListener("dispose",L);const lt=b.textures,$=b.isWebGLCubeRenderTarget===!0,Lt=lt.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,r.memory.textures++),$){V.__webglFramebuffer=[];for(let et=0;et<6;et++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[et]=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)V.__webglFramebuffer[et][Ct]=i.createFramebuffer()}else V.__webglFramebuffer[et]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let et=0;et<M.mipmaps.length;et++)V.__webglFramebuffer[et]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let et=0,Ct=lt.length;et<Ct;et++){const Jt=n.get(lt[et]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(b.samples>0&&At(b)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let et=0;et<lt.length;et++){const Ct=lt[et];V.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[et]);const Jt=o.convert(Ct.format,Ct.colorSpace),vt=o.convert(Ct.type),Rt=C(Ct.internalFormat,Jt,vt,Ct.colorSpace,b.isXRRenderTarget===!0),ee=pt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,V.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(V.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),jt(i.TEXTURE_CUBE_MAP,M);for(let et=0;et<6;et++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)it(V.__webglFramebuffer[et][Ct],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct);else it(V.__webglFramebuffer[et],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);g(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let et=0,Ct=lt.length;et<Ct;et++){const Jt=lt[et],vt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),jt(i.TEXTURE_2D,Jt),it(V.__webglFramebuffer,b,Jt,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,0),g(Jt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(et=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Q.__webglTexture),jt(et,M),M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)it(V.__webglFramebuffer[Ct],b,M,i.COLOR_ATTACHMENT0,et,Ct);else it(V.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,et,0);g(M)&&f(et),e.unbindTexture()}b.depthBuffer&&Tt(b)}function ft(b){const M=b.textures;for(let V=0,Q=M.length;V<Q;V++){const lt=M[V];if(g(lt)){const $=T(b),Lt=n.get(lt).__webglTexture;e.bindTexture($,Lt),f($),e.unbindTexture()}}}const Ot=[],P=[];function J(b){if(b.samples>0){if(At(b)===!1){const M=b.textures,V=b.width,Q=b.height;let lt=i.COLOR_BUFFER_BIT;const $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(b),et=M.length>1;if(et)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const Jt=n.get(M[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,lt,i.NEAREST),l===!0&&(Ot.length=0,P.length=0,Ot.push(i.COLOR_ATTACHMENT0+Ct),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ot.push($),P.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const Jt=n.get(M[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function pt(b){return Math.min(s.maxSamples,b.samples)}function At(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(b){const M=r.render.frame;u.get(b)!==M&&(u.set(b,M),b.update())}function bt(b,M){const V=b.colorSpace,Q=b.format,lt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||V!==Cr&&V!==ms&&(En.getTransfer(V)===Nn?(Q!==vs||lt!==Is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function ot(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=st,this.setTextureCube=q,this.rebindTextures=Pt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=At}function hx(i,t){function e(n,s=ms){let o;const r=En.getTransfer(s);if(n===Is)return i.UNSIGNED_BYTE;if(n===cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===md)return i.BYTE;if(n===gd)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===lu)return i.INT;if(n===vo)return i.UNSIGNED_INT;if(n===Gs)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===xd)return i.RGB;if(n===vs)return i.RGBA;if(n===Md)return i.LUMINANCE;if(n===Sd)return i.LUMINANCE_ALPHA;if(n===zo)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===du)return i.RED_INTEGER;if(n===yd)return i.RG;if(n===fu)return i.RG_INTEGER;if(n===pu)return i.RGBA_INTEGER;if(n===el||n===nl||n===il||n===sl)if(r===Nn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===el)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===el)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===Cc||n===Rc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Tc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Dc||n===Lc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Pc||n===Dc)return r===Nn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Lc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Uc||n===Fc||n===Nc||n===zc||n===Oc||n===Bc||n===Gc||n===kc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ic)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===Yc||n===Zc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ol)return r===Nn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wd||n===jc||n===Kc||n===$c)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ol)return o.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ri,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zi({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mx extends Oo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,m=null,_=null;const v=new px,g=e.getContextAttributes();let f=null,T=null;const C=[],x=[],F=new Pe;let U=null;const L=new ps;L.viewport=new Qn;const D=new ps;D.viewport=new Qn;const w=[L,D],S=new U0;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Gt=C[ct];return Gt===void 0&&(Gt=new jl,C[ct]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Gt=C[ct];return Gt===void 0&&(Gt=new jl,C[ct]=Gt),Gt.getGripSpace()},this.getHand=function(ct){let Gt=C[ct];return Gt===void 0&&(Gt=new jl,C[ct]=Gt),Gt.getHandSpace()};function z(ct){const Gt=x.indexOf(ct.inputSource);if(Gt===-1)return;const it=C[Gt];it!==void 0&&(it.update(ct.inputSource,ct.frame,c||r),it.dispatchEvent({type:ct.type,data:ct.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let ct=0;ct<C.length;ct++){const Gt=x[ct];Gt!==null&&(x[ct]=null,C[ct].disconnect(Gt))}N=null,H=null,v.reset(),t.setRenderTarget(f),m=null,p=null,h=null,s=null,T=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){o=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,tt=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?Ar:zo,tt=g.stencil?Tr:vo);const Tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:o};h=new XRWebGLBinding(s,e),p=h.createProjectionLayer(Tt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),T=new eo(p.textureWidth,p.textureHeight,{format:vs,type:Is,depthTexture:new xu(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new eo(m.framebufferWidth,m.framebufferHeight,{format:vs,type:Is,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(ct){for(let Gt=0;Gt<ct.removed.length;Gt++){const it=ct.removed[Gt],tt=x.indexOf(it);tt>=0&&(x[tt]=null,C[tt].disconnect(it))}for(let Gt=0;Gt<ct.added.length;Gt++){const it=ct.added[Gt];let tt=x.indexOf(it);if(tt===-1){for(let Tt=0;Tt<C.length;Tt++)if(Tt>=x.length){x.push(it),tt=Tt;break}else if(x[Tt]===null){x[Tt]=it,tt=Tt;break}if(tt===-1)break}const ut=C[tt];ut&&ut.connect(it)}}const W=new y,st=new y;function q(ct,Gt,it){W.setFromMatrixPosition(Gt.matrixWorld),st.setFromMatrixPosition(it.matrixWorld);const tt=W.distanceTo(st),ut=Gt.projectionMatrix.elements,Tt=it.projectionMatrix.elements,Pt=ut[14]/(ut[10]-1),zt=ut[14]/(ut[10]+1),ft=(ut[9]+1)/ut[5],Ot=(ut[9]-1)/ut[5],P=(ut[8]-1)/ut[0],J=(Tt[8]+1)/Tt[0],pt=Pt*P,At=Pt*J,ht=tt/(-P+J),bt=ht*-P;if(Gt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(bt),ct.translateZ(ht),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),ut[10]===-1)ct.projectionMatrix.copy(Gt.projectionMatrix),ct.projectionMatrixInverse.copy(Gt.projectionMatrixInverse);else{const ot=Pt+ht,b=zt+ht,M=pt-bt,V=At+(tt-bt),Q=ft*zt/b*ot,lt=Ot*zt/b*ot;ct.projectionMatrix.makePerspective(M,V,Q,lt,ot,b),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function K(ct,Gt){Gt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Gt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Gt=ct.near,it=ct.far;v.texture!==null&&(v.depthNear>0&&(Gt=v.depthNear),v.depthFar>0&&(it=v.depthFar)),S.near=D.near=L.near=Gt,S.far=D.far=L.far=it,(N!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,H=S.far),L.layers.mask=ct.layers.mask|2,D.layers.mask=ct.layers.mask|4,S.layers.mask=L.layers.mask|D.layers.mask;const tt=ct.parent,ut=S.cameras;K(S,tt);for(let Tt=0;Tt<ut.length;Tt++)K(ut[Tt],tt);ut.length===2?q(S,L,D):S.projectionMatrix.copy(L.projectionMatrix),Mt(ct,S,tt)};function Mt(ct,Gt,it){it===null?ct.matrix.copy(Gt.matrixWorld):(ct.matrix.copy(it.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Gt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Gt.projectionMatrix),ct.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=ia*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(ct){l=ct,p!==null&&(p.fixedFoveation=ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ct)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let It=null;function jt(ct,Gt){if(u=Gt.getViewerPose(c||r),_=Gt,u!==null){const it=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let tt=!1;it.length!==S.cameras.length&&(S.cameras.length=0,tt=!0);for(let Pt=0;Pt<it.length;Pt++){const zt=it[Pt];let ft=null;if(m!==null)ft=m.getViewport(zt);else{const P=h.getViewSubImage(p,zt);ft=P.viewport,Pt===0&&(t.setRenderTargetTextures(T,P.colorTexture,p.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(T))}let Ot=w[Pt];Ot===void 0&&(Ot=new ps,Ot.layers.enable(Pt),Ot.viewport=new Qn,w[Pt]=Ot),Ot.matrix.fromArray(zt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(zt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(ft.x,ft.y,ft.width,ft.height),Pt===0&&(S.matrix.copy(Ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),tt===!0&&S.cameras.push(Ot)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const Pt=h.getDepthInformation(it[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let it=0;it<C.length;it++){const tt=x[it],ut=C[it];tt!==null&&ut!==void 0&&ut.update(tt,Gt,c||r)}It&&It(ct,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),_=null}const ce=new Hd;ce.setAnimationLoop(jt),this.setAnimationLoop=function(ct){It=ct},this.dispose=function(){}}}const Co=new ts,gx=new Ye;function _x(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Id(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,T,C,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(g,f):f.isMeshToonMaterial?(o(g,f),h(g,f)):f.isMeshPhongMaterial?(o(g,f),u(g,f)):f.isMeshStandardMaterial?(o(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,x)):f.isMeshMatcapMaterial?(o(g,f),_(g,f)):f.isMeshDepthMaterial?o(g,f):f.isMeshDistanceMaterial?(o(g,f),v(g,f)):f.isMeshNormalMaterial?o(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,T,C):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Yi&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Yi&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const T=t.get(f),C=T.envMap,x=T.envMapRotation;C&&(g.envMap.value=C,Co.copy(x),Co.x*=-1,Co.y*=-1,Co.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Co.y*=-1,Co.z*=-1),g.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(Co)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,T,C){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*T,g.scale.value=C*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,T){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yi&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const T=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,C){const x=C.program;n.uniformBlockBinding(T,x)}function c(T,C){let x=s[T.id];x===void 0&&(_(T),x=u(T),s[T.id]=x,T.addEventListener("dispose",g));const F=C.program;n.updateUBOMapping(T,F);const U=t.render.frame;o[T.id]!==U&&(p(T),o[T.id]=U)}function u(T){const C=h();T.__bindingPointIndex=C;const x=i.createBuffer(),F=T.__size,U=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,F,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,x),x}function h(){for(let T=0;T<a;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){const C=s[T.id],x=T.uniforms,F=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let U=0,L=x.length;U<L;U++){const D=Array.isArray(x[U])?x[U]:[x[U]];for(let w=0,S=D.length;w<S;w++){const N=D[w];if(m(N,U,w,F)===!0){const H=N.__offset,z=Array.isArray(N.value)?N.value:[N.value];let X=0;for(let j=0;j<z.length;j++){const W=z[j],st=v(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+X,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,X),X+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,C,x,F){const U=T.value,L=C+"_"+x;if(F[L]===void 0)return typeof U=="number"||typeof U=="boolean"?F[L]=U:F[L]=U.clone(),!0;{const D=F[L];if(typeof U=="number"||typeof U=="boolean"){if(D!==U)return F[L]=U,!0}else if(D.equals(U)===!1)return D.copy(U),!0}return!1}function _(T){const C=T.uniforms;let x=0;const F=16;for(let L=0,D=C.length;L<D;L++){const w=Array.isArray(C[L])?C[L]:[C[L]];for(let S=0,N=w.length;S<N;S++){const H=w[S],z=Array.isArray(H.value)?H.value:[H.value];for(let X=0,j=z.length;X<j;X++){const W=z[X],st=v(W),q=x%F,K=q%st.boundary,Mt=q+K;x+=K,Mt!==0&&F-Mt<st.storage&&(x+=F-Mt),H.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=st.storage}}}const U=x%F;return U>0&&(x+=F-U),T.__size=x,T.__cache={},this}function v(T){const C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=48,C.storage=48):T.isMatrix4?(C.boundary=64,C.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),C}function g(T){const C=T.target;C.removeEventListener("dispose",g);const x=r.indexOf(C.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function f(){for(const T in s)i.deleteBuffer(s[T]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}class xx{constructor(t={}){const{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const T=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zi,this.toneMapping=_o,this.toneMappingExposure=1;const x=this;let F=!1,U=0,L=0,D=null,w=-1,S=null;const N=new Qn,H=new Qn;let z=null;const X=new yt(0);let j=0,W=e.width,st=e.height,q=1,K=null,Mt=null;const It=new Qn(0,0,W,st),jt=new Qn(0,0,W,st);let ce=!1;const ct=new Mr;let Gt=!1,it=!1;this.transmissionResolutionScale=1;const tt=new Ye,ut=new Ye,Tt=new y,Pt=new Qn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function Ot(){return D===null?q:1}let P=n;function J(A,R){return e.getContext(A,R)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ru}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Qt,!1),P===null){const R="webgl2";if(P=J(R,A),P===null)throw J(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let pt,At,ht,bt,ot,b,M,V,Q,lt,$,Lt,et,Ct,Jt,vt,Rt,ee,Wt,Zt,de,pe,Se,B;function Ft(){pt=new R_(P),pt.init(),pe=new hx(P,pt),At=new y_(P,pt,t,pe),ht=new cx(P,pt),At.reverseDepthBuffer&&p&&ht.buffers.depth.setReversed(!0),bt=new L_(P),ot=new Kv,b=new ux(P,pt,ht,ot,At,pe,bt),M=new b_(x),V=new C_(x),Q=new O0(P),Se=new M_(P,Q),lt=new P_(P,Q,bt,Se),$=new U_(P,lt,Q,bt),Wt=new I_(P,At,b),vt=new w_(ot),Lt=new jv(x,M,V,pt,At,Se,vt),et=new _x(x,ot),Ct=new Jv,Jt=new sx(pt),ee=new x_(x,M,V,ht,$,m,l),Rt=new ax(x,$,At),B=new vx(P,bt,At,ht),Zt=new S_(P,pt,bt),de=new D_(P,pt,bt),bt.programs=Lt.programs,x.capabilities=At,x.extensions=pt,x.properties=ot,x.renderLists=Ct,x.shadowMap=Rt,x.state=ht,x.info=bt}Ft();const at=new mx(x,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(W,st,!1))},this.getSize=function(A){return A.set(W,st)},this.setSize=function(A,R,O=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,st=R,e.width=Math.floor(A*q),e.height=Math.floor(R*q),O===!0&&(e.style.width=A+"px",e.style.height=R+"px"),this.setViewport(0,0,A,R)},this.getDrawingBufferSize=function(A){return A.set(W*q,st*q).floor()},this.setDrawingBufferSize=function(A,R,O){W=A,st=R,q=O,e.width=Math.floor(A*O),e.height=Math.floor(R*O),this.setViewport(0,0,A,R)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(It)},this.setViewport=function(A,R,O,Y){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,R,O,Y),ht.viewport(N.copy(It).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(jt)},this.setScissor=function(A,R,O,Y){A.isVector4?jt.set(A.x,A.y,A.z,A.w):jt.set(A,R,O,Y),ht.scissor(H.copy(jt).multiplyScalar(q).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){ht.setScissorTest(ce=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(A=!0,R=!0,O=!0){let Y=0;if(A){let k=!1;if(D!==null){const wt=D.texture.format;k=wt===pu||wt===fu||wt===du}if(k){const wt=D.texture.type,kt=wt===Is||wt===vo||wt===na||wt===Tr||wt===cu||wt===uu,qt=ee.getClearColor(),Bt=ee.getClearAlpha(),re=qt.r,ne=qt.g,fe=qt.b;kt?(_[0]=re,_[1]=ne,_[2]=fe,_[3]=Bt,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=re,v[1]=ne,v[2]=fe,v[3]=Bt,P.clearBufferiv(P.COLOR,0,v))}else Y|=P.COLOR_BUFFER_BIT}R&&(Y|=P.DEPTH_BUFFER_BIT),O&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Qt,!1),ee.dispose(),Ct.dispose(),Jt.dispose(),ot.dispose(),M.dispose(),V.dispose(),$.dispose(),Se.dispose(),B.dispose(),Lt.dispose(),at.dispose(),at.removeEventListener("sessionstart",On),at.removeEventListener("sessionend",Un),Ze.stop()};function St(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const A=bt.autoReset,R=Rt.enabled,O=Rt.autoUpdate,Y=Rt.needsUpdate,k=Rt.type;Ft(),bt.autoReset=A,Rt.enabled=R,Rt.autoUpdate=O,Rt.needsUpdate=Y,Rt.type=k}function Qt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Me(A){const R=A.target;R.removeEventListener("dispose",Me),He(R)}function He(A){dn(A),ot.remove(A)}function dn(A){const R=ot.get(A).programs;R!==void 0&&(R.forEach(function(O){Lt.releaseProgram(O)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,R,O,Y,k,wt){R===null&&(R=zt);const kt=k.isMesh&&k.matrixWorld.determinant()<0,qt=Oi(A,R,O,Y,k);ht.setMaterial(Y,kt);let Bt=O.index,re=1;if(Y.wireframe===!0){if(Bt=lt.getWireframeAttribute(O),Bt===void 0)return;re=2}const ne=O.drawRange,fe=O.attributes.position;let Ie=ne.start*re,Ae=(ne.start+ne.count)*re;wt!==null&&(Ie=Math.max(Ie,wt.start*re),Ae=Math.min(Ae,(wt.start+wt.count)*re)),Bt!==null?(Ie=Math.max(Ie,0),Ae=Math.min(Ae,Bt.count)):fe!=null&&(Ie=Math.max(Ie,0),Ae=Math.min(Ae,fe.count));const he=Ae-Ie;if(he<0||he===1/0)return;Se.setup(k,Y,qt,O,Bt);let _e,ue=Zt;if(Bt!==null&&(_e=Q.get(Bt),ue=de,ue.setIndex(_e)),k.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*Ot()),ue.setMode(P.LINES)):ue.setMode(P.TRIANGLES);else if(k.isLine){let te=Y.linewidth;te===void 0&&(te=1),ht.setLineWidth(te*Ot()),k.isLineSegments?ue.setMode(P.LINES):k.isLineLoop?ue.setMode(P.LINE_LOOP):ue.setMode(P.LINE_STRIP)}else k.isPoints?ue.setMode(P.POINTS):k.isSprite&&ue.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const te=k._multiDrawStarts,Ue=k._multiDrawCounts,be=k._multiDrawCount,en=Bt?Q.get(Bt).bytesPerElement:1,Bn=ot.get(Y).currentProgram.getUniforms();for(let Gn=0;Gn<be;Gn++)Bn.setValue(P,"_gl_DrawID",Gn),ue.render(te[Gn]/en,Ue[Gn])}else if(k.isInstancedMesh)ue.renderInstances(Ie,he,k.count);else if(O.isInstancedBufferGeometry){const te=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ue=Math.min(O.instanceCount,te);ue.renderInstances(Ie,he,Ue)}else ue.render(Ie,he)};function We(A,R,O){A.transparent===!0&&A.side===Ds&&A.forceSinglePass===!1?(A.side=Yi,A.needsUpdate=!0,_n(A,R,O),A.side=xs,A.needsUpdate=!0,_n(A,R,O),A.side=Ds):_n(A,R,O)}this.compile=function(A,R,O=null){O===null&&(O=A),f=Jt.get(O),f.init(R),C.push(f),O.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),A!==O&&A.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const Y=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const wt=k.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){const qt=wt[kt];We(qt,O,k),Y.add(qt)}else We(wt,O,k),Y.add(wt)}),f=C.pop(),Y},this.compileAsync=function(A,R,O=null){const Y=this.compile(A,R,O);return new Promise(k=>{function wt(){if(Y.forEach(function(kt){ot.get(kt).currentProgram.isReady()&&Y.delete(kt)}),Y.size===0){k(A);return}setTimeout(wt,10)}pt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let vn=null;function Sn(A){vn&&vn(A)}function On(){Ze.stop()}function Un(){Ze.start()}const Ze=new Hd;Ze.setAnimationLoop(Sn),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(A){vn=A,at.setAnimationLoop(A),A===null?Ze.stop():Ze.start()},at.addEventListener("sessionstart",On),at.addEventListener("sessionend",Un),this.render=function(A,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(R),R=at.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,R,D),f=Jt.get(A,C.length),f.init(R),C.push(f),ut.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),ct.setFromProjectionMatrix(ut),it=this.localClippingEnabled,Gt=vt.init(this.clippingPlanes,it),g=Ct.get(A,T.length),g.init(),T.push(g),at.enabled===!0&&at.isPresenting===!0){const wt=x.xr.getDepthSensingMesh();wt!==null&&Yn(wt,R,-1/0,x.sortObjects)}Yn(A,R,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(K,Mt),ft=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ft&&ee.addToRenderList(g,A),this.info.render.frame++,Gt===!0&&vt.beginShadows();const O=f.state.shadowsArray;Rt.render(O,A,R),Gt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,k=g.transmissive;if(f.setupLights(),R.isArrayCamera){const wt=R.cameras;if(k.length>0)for(let kt=0,qt=wt.length;kt<qt;kt++){const Bt=wt[kt];pn(Y,k,A,Bt)}ft&&ee.render(A);for(let kt=0,qt=wt.length;kt<qt;kt++){const Bt=wt[kt];ti(g,A,Bt,Bt.viewport)}}else k.length>0&&pn(Y,k,A,R),ft&&ee.render(A),ti(g,A,R);D!==null&&L===0&&(b.updateMultisampleRenderTarget(D),b.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(x,A,R),Se.resetDefaultState(),w=-1,S=null,C.pop(),C.length>0?(f=C[C.length-1],Gt===!0&&vt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Yn(A,R,O,Y){if(A.visible===!1)return;if(A.layers.test(R.layers)){if(A.isGroup)O=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(R);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ct.intersectsSprite(A)){Y&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);const kt=$.update(A),qt=A.material;qt.visible&&g.push(A,kt,qt,O,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ct.intersectsObject(A))){const kt=$.update(A),qt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Pt.copy(kt.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(qt)){const Bt=kt.groups;for(let re=0,ne=Bt.length;re<ne;re++){const fe=Bt[re],Ie=qt[fe.materialIndex];Ie&&Ie.visible&&g.push(A,kt,Ie,O,Pt.z,fe)}}else qt.visible&&g.push(A,kt,qt,O,Pt.z,null)}}const wt=A.children;for(let kt=0,qt=wt.length;kt<qt;kt++)Yn(wt[kt],R,O,Y)}function ti(A,R,O,Y){const k=A.opaque,wt=A.transmissive,kt=A.transparent;f.setupLightsView(O),Gt===!0&&vt.setGlobalState(x.clippingPlanes,O),Y&&ht.viewport(N.copy(Y)),k.length>0&&mn(k,R,O),wt.length>0&&mn(wt,R,O),kt.length>0&&mn(kt,R,O),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function pn(A,R,O,Y){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new eo(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Pr:Is,minFilter:Fo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:En.workingColorSpace}));const wt=f.state.transmissionRenderTarget[Y.id],kt=Y.viewport||N;wt.setSize(kt.z*x.transmissionResolutionScale,kt.w*x.transmissionResolutionScale);const qt=x.getRenderTarget();x.setRenderTarget(wt),x.getClearColor(X),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),ft&&ee.render(O);const Bt=x.toneMapping;x.toneMapping=_o;const re=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Gt===!0&&vt.setGlobalState(x.clippingPlanes,Y),mn(A,O,Y),b.updateMultisampleRenderTarget(wt),b.updateRenderTargetMipmap(wt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let fe=0,Ie=R.length;fe<Ie;fe++){const Ae=R[fe],he=Ae.object,_e=Ae.geometry,ue=Ae.material,te=Ae.group;if(ue.side===Ds&&he.layers.test(Y.layers)){const Ue=ue.side;ue.side=Yi,ue.needsUpdate=!0,xn(he,O,Y,_e,ue,te),ue.side=Ue,ue.needsUpdate=!0,ne=!0}}ne===!0&&(b.updateMultisampleRenderTarget(wt),b.updateRenderTargetMipmap(wt))}x.setRenderTarget(qt),x.setClearColor(X,j),re!==void 0&&(Y.viewport=re),x.toneMapping=Bt}function mn(A,R,O){const Y=R.isScene===!0?R.overrideMaterial:null;for(let k=0,wt=A.length;k<wt;k++){const kt=A[k],qt=kt.object,Bt=kt.geometry,re=Y===null?kt.material:Y,ne=kt.group;qt.layers.test(O.layers)&&xn(qt,R,O,Bt,re,ne)}}function xn(A,R,O,Y,k,wt){A.onBeforeRender(x,R,O,Y,k,wt),A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(x,R,O,Y,A,wt),k.transparent===!0&&k.side===Ds&&k.forceSinglePass===!1?(k.side=Yi,k.needsUpdate=!0,x.renderBufferDirect(O,R,Y,k,A,wt),k.side=xs,k.needsUpdate=!0,x.renderBufferDirect(O,R,Y,k,A,wt),k.side=Ds):x.renderBufferDirect(O,R,Y,k,A,wt),A.onAfterRender(x,R,O,Y,k,wt)}function _n(A,R,O){R.isScene!==!0&&(R=zt);const Y=ot.get(A),k=f.state.lights,wt=f.state.shadowsArray,kt=k.state.version,qt=Lt.getParameters(A,k.state,wt,R,O),Bt=Lt.getProgramCacheKey(qt);let re=Y.programs;Y.environment=A.isMeshStandardMaterial?R.environment:null,Y.fog=R.fog,Y.envMap=(A.isMeshStandardMaterial?V:M).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?R.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",Me),re=new Map,Y.programs=re);let ne=re.get(Bt);if(ne!==void 0){if(Y.currentProgram===ne&&Y.lightsStateVersion===kt)return Ve(A,qt),ne}else qt.uniforms=Lt.getUniforms(A),A.onBeforeCompile(qt,x),ne=Lt.acquireProgram(qt,Bt),re.set(Bt,ne),Y.uniforms=qt.uniforms;const fe=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(fe.clippingPlanes=vt.uniform),Ve(A,qt),Y.needsLights=Ms(A),Y.lightsStateVersion=kt,Y.needsLights&&(fe.ambientLightColor.value=k.state.ambient,fe.lightProbe.value=k.state.probe,fe.directionalLights.value=k.state.directional,fe.directionalLightShadows.value=k.state.directionalShadow,fe.spotLights.value=k.state.spot,fe.spotLightShadows.value=k.state.spotShadow,fe.rectAreaLights.value=k.state.rectArea,fe.ltc_1.value=k.state.rectAreaLTC1,fe.ltc_2.value=k.state.rectAreaLTC2,fe.pointLights.value=k.state.point,fe.pointLightShadows.value=k.state.pointShadow,fe.hemisphereLights.value=k.state.hemi,fe.directionalShadowMap.value=k.state.directionalShadowMap,fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,fe.spotShadowMap.value=k.state.spotShadowMap,fe.spotLightMatrix.value=k.state.spotLightMatrix,fe.spotLightMap.value=k.state.spotLightMap,fe.pointShadowMap.value=k.state.pointShadowMap,fe.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=ne,Y.uniformsList=null,ne}function tn(A){if(A.uniformsList===null){const R=A.currentProgram.getUniforms();A.uniformsList=rl.seqWithValue(R.seq,A.uniforms)}return A.uniformsList}function Ve(A,R){const O=ot.get(A);O.outputColorSpace=R.outputColorSpace,O.batching=R.batching,O.batchingColor=R.batchingColor,O.instancing=R.instancing,O.instancingColor=R.instancingColor,O.instancingMorph=R.instancingMorph,O.skinning=R.skinning,O.morphTargets=R.morphTargets,O.morphNormals=R.morphNormals,O.morphColors=R.morphColors,O.morphTargetsCount=R.morphTargetsCount,O.numClippingPlanes=R.numClippingPlanes,O.numIntersection=R.numClipIntersection,O.vertexAlphas=R.vertexAlphas,O.vertexTangents=R.vertexTangents,O.toneMapping=R.toneMapping}function Oi(A,R,O,Y,k){R.isScene!==!0&&(R=zt),b.resetTextureUnits();const wt=R.fog,kt=Y.isMeshStandardMaterial?R.environment:null,qt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Cr,Bt=(Y.isMeshStandardMaterial?V:M).get(Y.envMap||kt),re=Y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,ne=!!O.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),fe=!!O.morphAttributes.position,Ie=!!O.morphAttributes.normal,Ae=!!O.morphAttributes.color;let he=_o;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(he=x.toneMapping);const _e=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=_e!==void 0?_e.length:0,te=ot.get(Y),Ue=f.state.lights;if(Gt===!0&&(it===!0||A!==S)){const nn=A===S&&Y.id===w;vt.setState(Y,A,nn)}let be=!1;Y.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Ue.state.version||te.outputColorSpace!==qt||k.isBatchedMesh&&te.batching===!1||!k.isBatchedMesh&&te.batching===!0||k.isBatchedMesh&&te.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&te.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&te.instancing===!1||!k.isInstancedMesh&&te.instancing===!0||k.isSkinnedMesh&&te.skinning===!1||!k.isSkinnedMesh&&te.skinning===!0||k.isInstancedMesh&&te.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&te.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&te.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&te.instancingMorph===!1&&k.morphTexture!==null||te.envMap!==Bt||Y.fog===!0&&te.fog!==wt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==vt.numPlanes||te.numIntersection!==vt.numIntersection)||te.vertexAlphas!==re||te.vertexTangents!==ne||te.morphTargets!==fe||te.morphNormals!==Ie||te.morphColors!==Ae||te.toneMapping!==he||te.morphTargetsCount!==ue)&&(be=!0):(be=!0,te.__version=Y.version);let en=te.currentProgram;be===!0&&(en=_n(Y,R,k));let Bn=!1,Gn=!1,fi=!1;const $e=en.getUniforms(),Zn=te.uniforms;if(ht.useProgram(en.program)&&(Bn=!0,Gn=!0,fi=!0),Y.id!==w&&(w=Y.id,Gn=!0),Bn||S!==A){ht.buffers.depth.getReversed()?(tt.copy(A.projectionMatrix),Xp(tt),qp(tt),$e.setValue(P,"projectionMatrix",tt)):$e.setValue(P,"projectionMatrix",A.projectionMatrix),$e.setValue(P,"viewMatrix",A.matrixWorldInverse);const ei=$e.map.cameraPosition;ei!==void 0&&ei.setValue(P,Tt.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&$e.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&$e.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Gn=!0,fi=!0)}if(k.isSkinnedMesh){$e.setOptional(P,k,"bindMatrix"),$e.setOptional(P,k,"bindMatrixInverse");const nn=k.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),$e.setValue(P,"boneTexture",nn.boneTexture,b))}k.isBatchedMesh&&($e.setOptional(P,k,"batchingTexture"),$e.setValue(P,"batchingTexture",k._matricesTexture,b),$e.setOptional(P,k,"batchingIdTexture"),$e.setValue(P,"batchingIdTexture",k._indirectTexture,b),$e.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&$e.setValue(P,"batchingColorTexture",k._colorsTexture,b));const hn=O.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Wt.update(k,O,en),(Gn||te.receiveShadow!==k.receiveShadow)&&(te.receiveShadow=k.receiveShadow,$e.setValue(P,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Zn.envMap.value=Bt,Zn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&R.environment!==null&&(Zn.envMapIntensity.value=R.environmentIntensity),Gn&&($e.setValue(P,"toneMappingExposure",x.toneMappingExposure),te.needsLights&&as(Zn,fi),wt&&Y.fog===!0&&et.refreshFogUniforms(Zn,wt),et.refreshMaterialUniforms(Zn,Y,q,st,f.state.transmissionRenderTarget[A.id]),rl.upload(P,tn(te),Zn,b)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(rl.upload(P,tn(te),Zn,b),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&$e.setValue(P,"center",k.center),$e.setValue(P,"modelViewMatrix",k.modelViewMatrix),$e.setValue(P,"normalMatrix",k.normalMatrix),$e.setValue(P,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const nn=Y.uniformsGroups;for(let ei=0,ni=nn.length;ei<ni;ei++){const An=nn[ei];B.update(An,en),B.bind(An,en)}}return en}function as(A,R){A.ambientLightColor.needsUpdate=R,A.lightProbe.needsUpdate=R,A.directionalLights.needsUpdate=R,A.directionalLightShadows.needsUpdate=R,A.pointLights.needsUpdate=R,A.pointLightShadows.needsUpdate=R,A.spotLights.needsUpdate=R,A.spotLightShadows.needsUpdate=R,A.rectAreaLights.needsUpdate=R,A.hemisphereLights.needsUpdate=R}function Ms(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,R,O){ot.get(A.texture).__webglTexture=R,ot.get(A.depthTexture).__webglTexture=O;const Y=ot.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=O===void 0,Y.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,R){const O=ot.get(A);O.__webglFramebuffer=R,O.__useDefaultFramebuffer=R===void 0};const ls=P.createFramebuffer();this.setRenderTarget=function(A,R=0,O=0){D=A,U=R,L=O;let Y=!0,k=null,wt=!1,kt=!1;if(A){const Bt=ot.get(A);if(Bt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Bt.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(Bt.__hasExternalTextures)b.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const fe=A.depthTexture;if(Bt.__boundDepthTexture!==fe){if(fe!==null&&ot.has(fe)&&(A.width!==fe.image.width||A.height!==fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(kt=!0);const ne=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[R])?k=ne[R][O]:k=ne[R],wt=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?k=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?k=ne[O]:k=ne,N.copy(A.viewport),H.copy(A.scissor),z=A.scissorTest}else N.copy(It).multiplyScalar(q).floor(),H.copy(jt).multiplyScalar(q).floor(),z=ce;if(O!==0&&(k=ls),ht.bindFramebuffer(P.FRAMEBUFFER,k)&&Y&&ht.drawBuffers(A,k),ht.viewport(N),ht.scissor(H),ht.setScissorTest(z),wt){const Bt=ot.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+R,Bt.__webglTexture,O)}else if(kt){const Bt=ot.get(A.texture),re=R;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,O,re)}else if(A!==null&&O!==0){const Bt=ot.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,O)}w=-1},this.readRenderTargetPixels=function(A,R,O,Y,k,wt,kt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(qt=qt[kt]),qt){ht.bindFramebuffer(P.FRAMEBUFFER,qt);try{const Bt=A.texture,re=Bt.format,ne=Bt.type;if(!At.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=A.width-Y&&O>=0&&O<=A.height-k&&P.readPixels(R,O,Y,k,pe.convert(re),pe.convert(ne),wt)}finally{const Bt=D!==null?ot.get(D).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,R,O,Y,k,wt,kt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(qt=qt[kt]),qt){const Bt=A.texture,re=Bt.format,ne=Bt.type;if(!At.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(R>=0&&R<=A.width-Y&&O>=0&&O<=A.height-k){ht.bindFramebuffer(P.FRAMEBUFFER,qt);const fe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,fe),P.bufferData(P.PIXEL_PACK_BUFFER,wt.byteLength,P.STREAM_READ),P.readPixels(R,O,Y,k,pe.convert(re),pe.convert(ne),0);const Ie=D!==null?ot.get(D).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Ie);const Ae=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wp(P,Ae,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,fe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,wt),P.deleteBuffer(fe),P.deleteSync(Ae),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,R=null,O=0){A.isTexture!==!0&&(Lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),R=arguments[0]||null,A=arguments[1]);const Y=Math.pow(2,-O),k=Math.floor(A.image.width*Y),wt=Math.floor(A.image.height*Y),kt=R!==null?R.x:0,qt=R!==null?R.y:0;b.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,O,0,0,kt,qt,k,wt),ht.unbindTexture()};const Ss=P.createFramebuffer(),Hn=P.createFramebuffer();this.copyTextureToTexture=function(A,R,O=null,Y=null,k=0,wt=null){A.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],R=arguments[2],wt=arguments[3]||0,O=null),wt===null&&(k!==0?(Lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=k,k=0):wt=0);let kt,qt,Bt,re,ne,fe,Ie,Ae,he;const _e=A.isCompressedTexture?A.mipmaps[wt]:A.image;if(O!==null)kt=O.max.x-O.min.x,qt=O.max.y-O.min.y,Bt=O.isBox3?O.max.z-O.min.z:1,re=O.min.x,ne=O.min.y,fe=O.isBox3?O.min.z:0;else{const hn=Math.pow(2,-k);kt=Math.floor(_e.width*hn),qt=Math.floor(_e.height*hn),A.isDataArrayTexture?Bt=_e.depth:A.isData3DTexture?Bt=Math.floor(_e.depth*hn):Bt=1,re=0,ne=0,fe=0}Y!==null?(Ie=Y.x,Ae=Y.y,he=Y.z):(Ie=0,Ae=0,he=0);const ue=pe.convert(R.format),te=pe.convert(R.type);let Ue;R.isData3DTexture?(b.setTexture3D(R,0),Ue=P.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(b.setTexture2DArray(R,0),Ue=P.TEXTURE_2D_ARRAY):(b.setTexture2D(R,0),Ue=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,R.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,R.unpackAlignment);const be=P.getParameter(P.UNPACK_ROW_LENGTH),en=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Bn=P.getParameter(P.UNPACK_SKIP_PIXELS),Gn=P.getParameter(P.UNPACK_SKIP_ROWS),fi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,re),P.pixelStorei(P.UNPACK_SKIP_ROWS,ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,fe);const $e=A.isDataArrayTexture||A.isData3DTexture,Zn=R.isDataArrayTexture||R.isData3DTexture;if(A.isDepthTexture){const hn=ot.get(A),nn=ot.get(R),ei=ot.get(hn.__renderTarget),ni=ot.get(nn.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,ei.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let An=0;An<Bt;An++)$e&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,k,fe+An),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ot.get(R).__webglTexture,wt,he+An)),P.blitFramebuffer(re,ne,kt,qt,Ie,Ae,kt,qt,P.DEPTH_BUFFER_BIT,P.NEAREST);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||ot.has(A)){const hn=ot.get(A),nn=ot.get(R);ht.bindFramebuffer(P.READ_FRAMEBUFFER,Ss),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hn);for(let ei=0;ei<Bt;ei++)$e?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,k,fe+ei):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,k),Zn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,wt,he+ei):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,wt),k!==0?P.blitFramebuffer(re,ne,kt,qt,Ie,Ae,kt,qt,P.COLOR_BUFFER_BIT,P.NEAREST):Zn?P.copyTexSubImage3D(Ue,wt,Ie,Ae,he+ei,re,ne,kt,qt):P.copyTexSubImage2D(Ue,wt,Ie,Ae,re,ne,kt,qt);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Zn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ue,wt,Ie,Ae,he,kt,qt,Bt,ue,te,_e.data):R.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,wt,Ie,Ae,he,kt,qt,Bt,ue,_e.data):P.texSubImage3D(Ue,wt,Ie,Ae,he,kt,qt,Bt,ue,te,_e):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,wt,Ie,Ae,kt,qt,ue,te,_e.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,wt,Ie,Ae,_e.width,_e.height,ue,_e.data):P.texSubImage2D(P.TEXTURE_2D,wt,Ie,Ae,kt,qt,ue,te,_e);P.pixelStorei(P.UNPACK_ROW_LENGTH,be),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,en),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,fi),wt===0&&R.generateMipmaps&&P.generateMipmap(Ue),ht.unbindTexture()},this.copyTextureToTexture3D=function(A,R,O=null,Y=null,k=0){return A.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],R=arguments[3],k=arguments[4]||0),Lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,R,O,Y,k)},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){U=0,L=0,D=null,ht.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Js}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=En._getDrawingBufferColorSpace(t),e.unpackColorSpace=En._getUnpackColorSpace()}}const nd={type:"change"},bu={type:"start"},Zd={type:"end"},ja=new ml,id=new po,Mx=Math.cos(70*ie.DEG2RAD),xi=new y,$i=2*Math.PI,zn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lc=1e-6;class Sx extends N0{constructor(t,e=null){super(t,e),this.state=zn.NONE,this.enabled=!0,this.target=new y,this.cursor=new y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vr.ROTATE,MIDDLE:vr.DOLLY,RIGHT:vr.PAN},this.touches={ONE:gr.ROTATE,TWO:gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new y,this._lastQuaternion=new mi,this._lastTargetPosition=new y,this._quat=new mi().setFromUnitVectors(t.up,new y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eu,this._sphericalDelta=new eu,this._scale=1,this._panOffset=new y,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new y,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wx.bind(this),this._onPointerDown=yx.bind(this),this._onPointerUp=bx.bind(this),this._onContextMenu=Dx.bind(this),this._onMouseWheel=Ax.bind(this),this._onKeyDown=Cx.bind(this),this._onTouchStart=Rx.bind(this),this._onTouchMove=Px.bind(this),this._onMouseDown=Ex.bind(this),this._onMouseMove=Tx.bind(this),this._interceptControlDown=Lx.bind(this),this._interceptControlUp=Ix.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nd),this.update(),this.state=zn.NONE}update(t=null){const e=this.object.position;xi.copy(e).sub(this.target),xi.applyQuaternion(this._quat),this._spherical.setFromVector3(xi),this.autoRotate&&this.state===zn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$i:n>Math.PI&&(n-=$i),s<-Math.PI?s+=$i:s>Math.PI&&(s-=$i),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(xi.setFromSpherical(this._spherical),xi.applyQuaternion(this._quatInverse),e.copy(this.target).add(xi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=xi.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=xi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<Mx?this.object.lookAt(this.target):(id.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(id,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>lc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lc||this._lastTargetPosition.distanceToSquared(this.target)>lc?(this.dispatchEvent(nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$i/60*this.autoRotateSpeed*t:$i/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xi.setFromMatrixColumn(e,0),xi.multiplyScalar(-t),this._panOffset.add(xi)}_panUp(t,e){this.screenSpacePanning===!0?xi.setFromMatrixColumn(e,1):(xi.setFromMatrixColumn(e,0),xi.crossVectors(this.object.up,xi)),xi.multiplyScalar(t),this._panOffset.add(xi)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;xi.copy(s).sub(this.target);let o=xi.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($i*this._rotateDelta.x/e.clientHeight),this._rotateUp($i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($i*this._rotateDelta.x/e.clientHeight),this._rotateUp($i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pe,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function yx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zd),this.state=zn.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ex(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=zn.DOLLY;break;case vr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zn.ROTATE}break;case vr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zn.PAN}break;default:this.state=zn.NONE}this.state!==zn.NONE&&this.dispatchEvent(bu)}function Tx(i){switch(this.state){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case zn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ax(i){this.enabled===!1||this.enableZoom===!1||this.state!==zn.NONE||(i.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zd))}function Cx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=zn.TOUCH_ROTATE;break;case gr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=zn.TOUCH_PAN;break;default:this.state=zn.NONE}break;case 2:switch(this.touches.TWO){case gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=zn.TOUCH_DOLLY_PAN;break;case gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=zn.TOUCH_DOLLY_ROTATE;break;default:this.state=zn.NONE}break;default:this.state=zn.NONE}this.state!==zn.NONE&&this.dispatchEvent(bu)}function Px(i){switch(this._trackPointer(i),this.state){case zn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case zn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case zn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case zn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=zn.NONE}}function Dx(i){this.enabled!==!1&&i.preventDefault()}function Lx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ix(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(i){const t=new ra(2200,32,24),e=new Zi({side:Yi,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new yt("#2e61ad")},uHorizon:{value:new yt("#d2e2f2")},uSunGlow:{value:new yt("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new ye(t,e)}function sd(i,t,e,n,s,o={}){var u,h;i.colorSpace=ms,i.wrapS=qi,i.wrapT=qi,t.colorSpace=ms,t.wrapS=qi,t.wrapT=qi,e&&(e.colorSpace=ms,e.wrapS=qi,e.wrapT=qi),n&&(n.colorSpace=zi,n.wrapS=qi,n.wrapT=qi);const r=((u=o.sharedUniforms)==null?void 0:u.sunDirUniform)||{value:s.clone().normalize()},a=((h=o.sharedUniforms)==null?void 0:h.snowMixUniform)||{value:1},l=o.surfUvTransform||new Qn(1,1,0,0),c=new Tn({color:16777215,normalMap:i,normalMapType:Td,normalScale:new Pe(1,1),roughness:.58,metalness:.02});return c.userData.sunDirUniform=r,c.userData.snowMixUniform=a,c.customProgramCacheKey=()=>"snow_terrain_season_v2",c.onBeforeCompile=p=>{p.uniforms.uSurfaceMap={value:t},p.uniforms.uRoadMap={value:e},p.uniforms.uSummerMap={value:n},p.uniforms.uSunDir=r,p.uniforms.uSnowMix=a,p.uniforms.uSurfUvTransform={value:l},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec4 uSurfUvTransform;
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSurfUv = uv * uSurfUvTransform.xy + uSurfUvTransform.zw;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},c}function Fx(){const i={value:0},t=new Tn({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function Nx(){const i={value:1},t={value:1},e=new Tn({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:xs});return e.userData.treeSnowUniform=i,e.userData.treeScaleUniform=t,e.customProgramCacheKey=()=>"spruce_season_v1",e.onBeforeCompile=n=>{n.uniforms.uTreeSnow=i,n.uniforms.uTreeScale=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},e}function zx(i=null){const t=i||{value:1},e=new Tn({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function Ox(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const u=r()*256,h=r()*256,p=1+r()*5,m=4+r()*24;r()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):r()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(u,h,p,m),s.fillRect(u,h,p,m)}const a=new fl(t);a.wrapS=$s,a.wrapT=$s,a.colorSpace=zi;const l=new fl(n);return l.wrapS=$s,l.wrapT=$s,new Tn({map:a,roughnessMap:l,roughness:.72,metalness:.38})}function Bx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64),s=n.data,o=Math.PI*2;for(let c=0;c<64;c++){const u=c/64*o;for(let h=0;h<64;h++){const p=h/64*o,m=Math.sin(p*2+Math.sin(u*2)*1.1),_=Math.cos(p*3-u*2+.7),v=Math.sin(u*4+Math.cos(p*2)*1.3),g=.72+.14*m+.08*_+.06*v,f=Math.max(0,Math.min(255,Math.round(g*255))),T=(c*64+h)*4;s[T]=f,s[T+1]=f,s[T+2]=f,s[T+3]=255}}e.putImageData(n,0,0);const r=new fl(t);r.wrapS=$s,r.wrapT=$s,r.colorSpace=ms,r.magFilter=Qi,r.minFilter=Qi;const a={value:0},l=new oa({color:16777215,transparent:!0,opacity:.62,depthWrite:!1,side:xs,fog:!0});return l.userData.timeUniform=a,l.customProgramCacheKey=()=>"ghost_spectral_v1",l.onBeforeCompile=c=>{c.uniforms.uGhostTex={value:r},c.uniforms.uGhostTime=a,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`)},l}function Gx({sunDirUniform:i=null,snowMixUniform:t=null}={}){return new Zi({uniforms:{uSunDir:i||{value:new y(.5,.7,.5).normalize()},uSunIntensity:{value:1.4},uSnowMix:t||{value:1},uFogColor:{value:new yt("#d2e2f2")},uFogDensity:{value:68e-5},uTint:{value:new yt("#ffffff")}},vertexShader:`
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
    `,transparent:!0,blending:No,depthTest:!0,depthWrite:!1,side:xs,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const $n=new Ye().makeScale(0,0,0);function kx({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new Mr,o=new Mr,r=new Mr,a=new Ye,l=new Ye,c=new y,u=new Fs,h={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function p(x){x.updateMatrixWorld(),x.matrixWorldInverse.copy(x.matrixWorld).invert(),c.setFromMatrixPosition(x.matrixWorld);const F=(U,L,D)=>{const w=Math.min(L,x.fov+U),S=x.near*Math.tan(ie.degToRad(.5*w))/x.zoom,N=2*S,H=x.aspect*N,z=-.5*H;a.makePerspective(z,z+H,S,S-N,x.near,x.far),l.multiplyMatrices(a,x.matrixWorldInverse),D.setFromProjectionMatrix(l)};F(i,135,s),F(t,145,o),F(e,162,r),h.skiersVisible=0,h.skiersCulled=0,h.skiersTrailOnly=0,h.carriersVisible=0,h.carriersCulled=0,h.wheelsVisible=0,h.wheelsCulled=0,h.treeChunksVisible=0,h.treeChunksCulled=0,h.treesVisible=0,h.treesCulled=0}function m(x,F=.6){return u.set(x,F),s.intersectsSphere(u)}function _(x,F=1.2){return u.set(x,F),o.intersectsSphere(u)}function v(x){return s.intersectsBox(x)}function g(x){return r.intersectsBox(x)||x.distanceToPoint(c)<=n}function f(x,F=1.4){return u.set(x,F),r.intersectsSphere(u)||T(x,n+F)}function T(x,F){const U=x.x-c.x,L=x.y-c.y,D=x.z-c.z;return U*U+L*L+D*D<=F*F}function C(){return{...h}}return{camPos:c,stats:h,updateFromCamera:p,isInVisualView:m,isInTrailView:_,isBoxInVisualView:v,isBoxInForestView:g,isInForestView:f,isWithinDist:T,getStats:C}}const iu={CENTER_1:!1,CENTER_2:!0};function od(i,t,e,n,s,o,r,a){const l=t.pos[0]-e.x*o,c=t.pos[2]-e.z*o,u=t.pos[0]-e.x*r,h=t.pos[2]-e.z*r,p=s+.18,m=l-n.x*p,_=c-n.z*p,v=l+n.x*p,g=c+n.z*p,f=u-n.x*p,T=h-n.z*p,C=u+n.x*p,x=h+n.z*p,F=a?a(m,_):t.pos[1],U=a?a(v,g):t.pos[1],L=a?a(f,T):t.pos[1],D=a?a(C,x):t.pos[1],w=Math.min(F,U)-.02,S=.5*(L+D)+.36,N=Math.min(L,D)-.26,H=[m,w,_],z=[v,w,g],X=[f,S,T],j=[C,S,x],W=[f,N,T],st=[C,N,x],q=new Float32Array([...H,...z,...j,...H,...j,...X,...W,...X,...j,...W,...j,...st,...H,...X,...W,...z,...st,...j,...H,...st,...z,...H,...W,...st]),K=new Dn;K.setAttribute("position",new Te(q,3)),K.setAttribute("uv",new Te(new Float32Array(48),2)),K.computeVertexNormals(),i.push(K)}function Wi(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),r=new Uint32Array(e);let a=0,l=0;for(const u of i){const h=u.attributes.position.array,p=u.attributes.normal.array,m=u.attributes.uv?u.attributes.uv.array:null,_=u.attributes.position.count;if(n.set(h,a*3),s.set(p,a*3),m&&o.set(m,a*2),u.index){const v=u.index.array;for(let g=0;g<v.length;g++)r[l+g]=v[g]+a;l+=v.length}else{for(let v=0;v<_;v++)r[l+v]=a+v;l+=_}a+=_}const c=new Dn;return c.setAttribute("position",new Te(n,3)),c.setAttribute("normal",new Te(s,3)),c.setAttribute("uv",new Te(o,2)),c.setIndex(new Te(r,1)),c}function Ln(i,t,e,n,s,o=6){const r=new y().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new hi(s,n,a,o),c=new y().addVectors(t,e).multiplyScalar(.5),u=new mi().setFromUnitVectors(new y(0,1,0),r.clone().normalize()),h=new Ye().compose(c,u,new y(1,1,1));l.applyMatrix4(h),i.push(l)}function fo(i,t,e,n,s,o,r,a,l=0){const c=new ze(o,r,a);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function cc(i,t,e,n,s,o){const r=new y().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=r.normalize(),c=o.clone().addScaledVector(l,-o.dot(l));c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();const u=new y().crossVectors(l,c).normalize();c.crossVectors(u,l).normalize();const h=new y().addVectors(t,e).multiplyScalar(.5),p=new Ye().makeBasis(u,l,c);p.setPosition(h);const m=new ze(n,a,s);m.applyMatrix4(p),i.push(m)}function uc(i,t,e,n,s,o,r,a,l,c=!0){const u=t-o.x*r,h=e-o.z*r,p=t+o.x*r,m=e+o.z*r,_=t-o.x*a,v=e-o.z*a,g=t+o.x*a,f=e+o.z*a,T=l?l(_,v):n,C=l?l(g,f):n,x=new y(u,s,h),F=new y(p,s,m),U=new y(_,T-.32,v),L=new y(g,C-.32,f);if(Ln(i,U,x,.056,.042,4),Ln(i,L,F,.056,.042,4),Ln(i,x,F,.044,.044,4),c){const D=x.clone().lerp(F,.28),w=F.clone().lerp(x,.28),S=x.clone().lerp(U,Math.min(.45,.26/Math.max(.4,x.y-U.y))),N=F.clone().lerp(L,Math.min(.45,.26/Math.max(.4,F.y-L.y)));Ln(i,S,D,.02,.02,4),Ln(i,N,w,.02,.02,4)}return{lTop:x,rTop:F}}function Vx(i,t,e,n=null,s={}){const{sampleTerrainNormal:o=null,snowMixUniform:r=null,sunDirUniform:a=null,centerConfig:l=iu}=s,c=new Set([2,3,4,6]),u=.55,h=4.55,p=3.65,m=1.6,_=.7,v=new bi,g=[],f=[],T=[],C=[],x=[],F=[],U=[],L=[],D=[],w=[],S=[],N=[],H=[],z=[],X=[],j=new Tn({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),W=new Tn({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),st=new Tn({color:4482634,roughness:.64,metalness:.28,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),q=new Tn({color:9740186,roughness:.5,metalness:.48,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),K=new Tn({color:2500910,roughness:.55,metalness:.65}),Mt=new Tn({color:3356477,roughness:.65,metalness:.45}),It=new Tn({color:15231511,roughness:.48,metalness:.12}),jt=new Tn({color:16777215,roughness:.46,metalness:.24}),ce=new Tn({color:5520426,roughness:.86,metalness:.03}),ct=new Tn({color:15857404,roughness:.62,metalness:.02}),Gt={value:1},it=new Tn({color:13216126,roughness:.84,metalness:.02,flatShading:!0});it.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",it.onBeforeCompile=R=>{R.uniforms.uRampSnow=Gt,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)};const tt=[],ut=new y(0,1,0),Tt=new Ye,Pt=new Ye;for(const R of i){const O=R.type==="chair_lift",Y=R.type==="rope_tow",k=R.style==="tilted_green",wt=R.id===1?!l.CENTER_1:R.id===8?!l.CENTER_2:!!R.inactive,kt=R.id===4,qt=!O&&!Y&&c.has(R.id),Bt=kt?S:g,re=kt?S:x,ne=kt?N:F,fe=kt?S:L,Ie=kt?X:H,Ae=O?1.85:Y?.95:1.5,he=O?.27:Y?.14:k?.21:.22,_e=O?.085:.062,ue=O?.055:.04,te=R.pylons.map(on=>({...on,pos:[...on.pos]}));let Ue=0;if(qt&&te.length>=2){const on=te[1].pos[0]-te[0].pos[0],xe=te[1].pos[2]-te[0].pos[2],yn=Math.hypot(on,xe)||1,gi=on/yn,Pi=xe/yn;te[0].pos[0]-=gi*u,te[0].pos[2]-=Pi*u,e&&(te[0].pos[1]=e(te[0].pos[0],te[0].pos[2])),Ue=u}const be=[],en=[],Bn=[];for(let on=0;on<te.length;on++){const xe=te[on],yn=O&&!!xe.is_mid_station,gi=O&&on===te.length-1,Pi=!O&&!Y,cs=Pi&&!!xe.is_station,Di=yn?.88:gi?Ae*.5*1.16:k?cs?on===0?R.id===8?.6:1:.95:xe.is_entry?R.id===8?1.08*.8:1.08:Ae*.9:cs?qt?Ae/1.5*.7:Ae/1.5:Pi?Ae*.9:Ae,Xe=new y(xe.pos[0],xe.pos[1]+Di,xe.pos[2]);O&&Bn.push(new y(Xe.x,Xe.y+.035,Xe.z));const sn=Math.max(0,on-1),Cn=Math.min(te.length-1,on+1),Ce=new y(te[Cn].pos[0]-te[sn].pos[0],0,te[Cn].pos[2]-te[sn].pos[2]).normalize(),rn=new y(-Ce.z,0,Ce.x),jn=Xe.clone().addScaledVector(rn,-he),ii=Xe.clone().addScaledVector(rn,he);if(O){const Be=yn?_e*.5:_e,qe=yn?ue*.5:ue,Mn=new y(xe.pos[0],xe.pos[1]-.18,xe.pos[2]),kn=Xe.clone().add(new y(0,-.14,0));Ln(g,Mn,kn,Be,qe*1.04,6);const Kn=Xe.clone().add(new y(0,.03,0));Ln(f,kn,Kn,qe*1.08,qe*1.04,6),Ln(f,jn,ii,yn?.024:.03,yn?.024:.03,5);const li=Xe.clone().add(new y(0,yn?-.28:-.35,0)),Oe=yn?.015:.019;Ln(f,li,jn.clone().lerp(Xe,.25),Oe,Oe,4),Ln(f,li,ii.clone().lerp(Xe,.25),Oe,Oe,4)}else if(k&&xe.is_station){const Be=e?e(xe.pos[0],xe.pos[2]):xe.pos[1],qe=new y(xe.pos[0],Be-.32,xe.pos[2]),Mn=new y(xe.pos[0],Xe.y-.1,xe.pos[2]);cc(T,qe,Mn,.14,.14,Ce),Tt.makeBasis(rn.clone().negate(),ut,Ce),Pt.makeTranslation(xe.pos[0],Xe.y-.17,xe.pos[2]);const kn=Pt.clone().multiply(Tt);fo(T,kn,0,0,0,.26,.16,.28),R.id===8&&on===te.length-1&&od(U,xe,Ce,rn,he,m,_,e)}else if(k){const Mn=xe.pos[0]+rn.x*.21,kn=xe.pos[2]+rn.z*.21,Kn=e?e(Mn,kn):xe.pos[1],li=new y(Mn,Kn-.3,kn),Oe=new y(xe.pos[0]+rn.x*-.11,Xe.y-.03,xe.pos[2]+rn.z*-.11);cc(T,li,Oe,.095,.125,Ce),Tt.makeBasis(rn.clone().negate(),ut,Ce),Pt.makeTranslation(Mn,Kn+.02,kn),fo(L,Pt.clone().multiply(Tt),0,0,0,.14,.12,.16);const Fn=he+.055,_i=Xe.clone().addScaledVector(rn,-Fn),oi=Xe.clone().addScaledVector(rn,Fn);cc(C,_i,oi,.052,.064,Ce),Pt.makeTranslation(Oe.x,Xe.y+.025,Oe.z),fo(C,Pt.clone().multiply(Tt),0,0,0,.15,.048,.088)}else if(!Y&&xe.is_station){const Be=Xe.y+.06,qe=.24,Mn=he+.13,kn=Mn+.12,Kn=uc(Bt,xe.pos[0]+Ce.x*qe,xe.pos[2]+Ce.z*qe,xe.pos[1],Be,rn,Mn,kn,e,!1),li=uc(Bt,xe.pos[0]-Ce.x*qe,xe.pos[2]-Ce.z*qe,xe.pos[1],Be,rn,Mn,kn,e,!1);Ln(Bt,Kn.lTop,li.lTop,.04,.04,4),Ln(Bt,Kn.rTop,li.rTop,.04,.04,4),Tt.makeBasis(rn.clone().negate(),ut,Ce),Pt.makeTranslation(xe.pos[0],Be+.03,xe.pos[2]);const Oe=Pt.clone().multiply(Tt),Fn=.44,_i=Mn*1.48,oi=qe*2+.3,Ei=Math.cos(Fn)*_i*.5,si=Math.sin(Fn)*_i*.5;fo(re,Oe,-Ei,si,0,_i,.028,oi,Fn),fo(re,Oe,Ei,si,0,_i,.028,oi,-Fn),fo(ne,Oe,-Ei,si+.036,0,_i*1.04,.052,oi+.03,Fn),fo(ne,Oe,Ei,si+.036,0,_i*1.04,.052,oi+.03,-Fn),fo(ne,Oe,0,si*2+.044,0,.09,.048,oi+.03,0),R.id===3&&on===te.length-1&&od(U,xe,Ce,rn,he,h,p,e)}else if(Y){const Be=new y(xe.pos[0],xe.pos[1]-.18,xe.pos[2]);Ln(Bt,Be,Xe,_e,ue,6),Ln(Bt,jn,ii,.026,.026,5)}else{const Be=(he+.12)*1.2,qe=Be+.12*1.2;uc(Bt,xe.pos[0],xe.pos[2],xe.pos[1],Xe.y,rn,Be,qe,e,!0)}if(xe.is_station&&k)z.push({liftIdx:tt.length,pos:new y(Xe.x,Xe.y-.04,Xe.z),radius:he*.98,wasVisible:!0});else if(xe.is_station)Ie.push({liftIdx:tt.length,pos:new y(Xe.x,Xe.y-.07,Xe.z),radius:he*.95,wasVisible:!0});else if(yn){const qe=Xe.y+.02,Mn=.05,kn=qe+Mn,Kn=kn+.036,li=new mi().setFromUnitVectors(new y(1,0,0),rn);for(const Oe of[jn,ii]){const Fn=new y(Oe.x-Ce.x*.3,Kn,Oe.z-Ce.z*.3),_i=new y(Oe.x+Ce.x*.3,Kn,Oe.z+Ce.z*.3),oi=new y(Oe.x,Xe.y,Oe.z),Ei=new y(Oe.x,Kn,Oe.z);Ln(f,Fn,_i,.017,.017,5),Ln(f,oi,Ei,.016,.016,4),Ln(f,oi,new y(Oe.x-Ce.x*.2,Kn,Oe.z-Ce.z*.2),.012,.012,4),Ln(f,oi,new y(Oe.x+Ce.x*.2,Kn,Oe.z+Ce.z*.2),.012,.012,4);for(let si=-2;si<=2;si++){const Li=si*.15,Bi=new hi(Mn,Mn,.028,10);Bi.rotateZ(Math.PI*.5),Bi.applyQuaternion(li),Bi.translate(Oe.x+Ce.x*Li,kn,Oe.z+Ce.z*Li),L.push(Bi)}}be.push(new y(ii.x-Ce.x*.3,qe,ii.z-Ce.z*.3)),be.push(new y(ii.x+Ce.x*.3,qe,ii.z+Ce.z*.3)),en.push(new y(jn.x-Ce.x*.3,qe,jn.z-Ce.z*.3)),en.push(new y(jn.x+Ce.x*.3,qe,jn.z+Ce.z*.3))}else for(const Be of[jn,ii]){const qe=new hi(.055,.055,.03,10);qe.rotateZ(Math.PI*.5);const Mn=new mi().setFromUnitVectors(new y(1,0,0),rn);qe.applyQuaternion(Mn),qe.translate(Be.x,O||Y?Be.y:Be.y-.04,Be.z),fe.push(qe)}if(!yn){const Be=O||Y?.02:-.02,qe=k?jn:ii,Mn=k?ii:jn;be.push(qe.clone().add(new y(0,Be,0))),en.push(Mn.clone().add(new y(0,Be,0)))}}const Gn=(on,xe=.013,yn=D)=>{const gi=[];let Pi=0;const cs=[0];for(let Di=0;Di<on.length-1;Di++){const Xe=on[Di],sn=on[Di+1],Cn=Xe.distanceTo(sn),Ce=4;for(let rn=0;rn<Ce;rn++){const jn=rn/Ce,ii=(rn+1)/Ce,Be=new y().lerpVectors(Xe,sn,jn),qe=new y().lerpVectors(Xe,sn,ii),Mn=Cn<1.5?0:.14*Math.min(Cn/10,1.4),kn=Mn*Math.sin(Math.PI*jn),Kn=Mn*Math.sin(Math.PI*ii);Be.y-=kn,qe.y-=Kn,Ln(yn,Be,qe,xe,xe,4),gi.length===0&&gi.push(Be.clone()),Pi+=Be.distanceTo(qe),gi.push(qe.clone()),cs.push(Pi)}}return{samples:gi,cumLens:cs,totalLen:Pi}},fi=O?.013/1.5:.013,$e=O?w:kt?S:D,Zn=Gn(be,fi,$e),hn=Gn(en.slice().reverse(),fi,$e);if(O&&Bn.length>=2)for(let yn=0;yn<Bn.length-1;yn++){const gi=Bn[yn],Pi=Bn[yn+1],cs=gi.distanceTo(Pi),Di=cs<1.5?0:.24*Math.min(cs/10,1.4);for(let Xe=0;Xe<6;Xe++){const sn=Xe/6,Cn=(Xe+1)/6,Ce=new y().lerpVectors(gi,Pi,sn),rn=new y().lerpVectors(gi,Pi,Cn);Ce.y-=Di*Math.sin(Math.PI*sn),rn.y-=Di*Math.sin(Math.PI*Cn),Ln(w,Ce,rn,.013,.013,4)}}const nn=new Us;for(const on of Zn.samples)nn.expandByPoint(on);for(const on of hn.samples)nn.expandByPoint(on);nn.expandByScalar(O?4:1.8);const ei=O?2.55:Y?1.55:1.65*1.5,ni=Math.max(4,Math.floor(Zn.totalLen/ei)),An=O?.62:Y?.55:.72;tt.push({id:R.id,name:R.name,type:R.type,style:R.style||null,isChair:O,isGhost:kt,isInactive:wt,isReversed:k,active:!Y&&!wt,activeSpeedU:An,poleH:Ae,crossHalf:he,upCable:Zn,downCable:hn,bounds:nn,nCarriers:ni,speedU:Y||wt?0:An,phase:k?.29/ni:0,carriers:[],midStation:R.mid_station||null,botExtendU:Ue,rampStartOffsetU:R.id===3?h:R.id===8?m:0})}const zt=new ye(Wi(g),j);if(zt.castShadow=!0,zt.receiveShadow=!0,v.add(zt),f.length>0){const R=new ye(Wi(f),W);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}if(T.length>0){const R=new ye(Wi(T),st);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}if(C.length>0){const R=new ye(Wi(C),q);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}if(x.length>0){const R=new ye(Wi(x),ce);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}let ft=null;if(F.length>0&&(ft=new ye(Wi(F),ct),ft.castShadow=!0,ft.receiveShadow=!0,v.add(ft)),U.length>0){const R=new ye(Wi(U),it);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}const Ot=new ye(Wi(L),Mt);Ot.castShadow=!0,v.add(Ot);const P=[new hi(1,1,.045,10),new ze(1.92,.024,.14),new ze(.14,.024,1.92),new hi(.24,.24,.075,8)],J=Wi(P),pt=new Jn(J,Mt,Math.max(1,H.length));pt.count=H.length,v.add(pt);const At=new Jn(J,q,Math.max(1,z.length));At.count=z.length,v.add(At);const ht=n||j;if(S.length>0){const R=new ye(Wi(S),ht);v.add(R)}let bt=null;N.length>0&&(bt=new ye(Wi(N),ht),v.add(bt));const ot=new Jn(J,ht,Math.max(1,X.length));if(ot.count=X.length,v.add(ot),D.length>0){const R=new ye(Wi(D),K);v.add(R)}if(w.length>0){const R=new ye(Wi(w),K);R.castShadow=!0,v.add(R)}let b=0,M=0,V=0;for(const R of tt)R.isChair?V+=R.nCarriers*2:R.isGhost?M+=R.nCarriers*2:b+=R.nCarriers*2;const Q=new hi(.0085,.0085,1,4);Q.translate(0,.5,0);const lt=new Jn(Q,Mt,Math.max(1,b));lt.count=b;const $=new Jn(Q,ht,Math.max(1,M));$.count=M;const Lt=new hi(.0145,.0145,1,5);Lt.translate(0,.5,0);const et=new Jn(Lt,It,Math.max(1,b));et.count=b;const Ct=new Jn(Lt,ht,Math.max(1,M));Ct.count=M;const Jt=new hi(.015,.015,.3,5);Jt.rotateZ(Math.PI*.5);const vt=new Jn(Jt,Mt,Math.max(1,b));vt.count=b;const Rt=new Jn(Jt,ht,Math.max(1,M));Rt.count=M;const ee=[];Ln(ee,new y(0,0,-.045),new y(0,0,.045),.015,.015,5),Ln(ee,new y(0,-.025,0),new y(0,-.004,0),.022,.022,6);const Wt=[new y(0,-.008,0),new y(-.088,-.042,0),new y(-.088,-.125,0),new y(.104,-.235,0),new y(.104,-.575,0),new y(.075,-.6,0),new y(-.082,-.6,0)];for(let R=0;R<Wt.length-1;R++)Ln(ee,Wt[R],Wt[R+1],.0115,.0115,5);Ln(ee,new y(-.088,-.575,.062),new y(-.088,-.495,.062),.008,.008,4),Ln(ee,new y(-.088,-.495,.062),new y(-.088,-.495,-.064),.008,.008,4),Ln(ee,new y(-.088,-.575,-.064),new y(-.088,-.415,-.064),.008,.008,4),Ln(ee,new y(.088,-.575,-.064),new y(.088,-.415,-.064),.008,.008,4),Ln(ee,new y(-.088,-.415,-.064),new y(.088,-.415,-.064),.008,.008,4);const Zt=new ze(.165,.026,.132);Zt.translate(0,-.574,0),ee.push(Zt);for(const R of[-.528,-.492,-.456,-.424]){const O=new ze(.16,.022,.018);O.translate(0,R,-.062),ee.push(O)}const de=new Jn(Wi(ee),jt,V);de.castShadow=!1;const pe=[],Se=new ze(.05,.04,.09);Se.translate(0,-.01,0),pe.push(Se);const B=[new y(0,-.01,0),new y(-.088,-.08,0),new y(.104,-.235,0),new y(.104,-.575,0)];for(let R=0;R<B.length-1;R++)Ln(pe,B[R],B[R+1],.02,.02,4);const Ft=new ze(.175,.036,.145);Ft.translate(0,-.574,0),pe.push(Ft);const at=new ze(.175,.145,.03);at.translate(0,-.482,-.06),pe.push(at);const St=new oa({colorWrite:!1,depthWrite:!1}),Xt=new Jn(Wi(pe),St,V);Xt.castShadow=!0,Xt.receiveShadow=!1;const Qt=(R,O)=>{de.setMatrixAt(R,O),Xt.setMatrixAt(R,O)},Me=()=>{de.instanceMatrix.needsUpdate=!0,Xt.instanceMatrix.needsUpdate=!0},He=[new yt("#c9a83f"),new yt("#3c6ca2"),new yt("#b14340")];for(let R=0;R<V;R++)de.setColorAt(R,He[R%3]);de.instanceColor&&(de.instanceColor.needsUpdate=!0),v.add(lt,et,vt,$,Ct,Rt,de,Xt);for(const R of[pt,At,ot,lt,et,vt,$,Ct,Rt,de,Xt])R.frustumCulled=!1;let dn=0,We=0,vn=0;for(const R of tt)for(let O=0;O<R.nCarriers;O++)R.carriers.push({baseU:O/R.nCarriers,side:"up",instIdx:R.isChair?vn++:R.isGhost?We++:dn++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0}),R.carriers.push({baseU:R.style==="tilted_green"?(O+.41)/R.nCarriers%1:O/R.nCarriers,side:"down",instIdx:R.isChair?vn++:R.isGhost?We++:dn++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0});function Sn(R,O,Y,k){const wt=(O%1+1)%1*R.totalLen,kt=R.cumLens;let qt=0,Bt=kt.length-1;for(;qt+1<Bt;){const fe=qt+Bt>>1;kt[fe]<=wt?qt=fe:Bt=fe}const re=Math.max(kt[Bt]-kt[qt],1e-5),ne=(wt-kt[qt])/re;Y.lerpVectors(R.samples[qt],R.samples[Bt],ne),k.subVectors(R.samples[Bt],R.samples[qt]).normalize()}let On=null;{const R=_e=>{const ue=Math.max(0,Math.min(1,_e));return ue*ue*(3-2*ue)},O=[],Y=[],k=[],wt=[],kt=[],qt=[],Bt=[],re=[],ne=new y,fe=new y,Ie=new y(0,1,0),Ae=.252;let he=0;for(const _e of tt){if(_e.isChair||_e.type==="rope_tow"||_e.isGhost||_e.isInactive)continue;const ue=_e.isReversed?.042:-.042,te=_e.upCable.totalLen,Ue=_e.id===3?1.75:_e.id===1||_e.id===5?.95:_e.id===8?.8:.55+(_e.botExtendU||0),be=te-(_e.rampStartOffsetU>0?_e.rampStartOffsetU+.45:.7);if(be<=Ue+.5)continue;const en=Math.max(2,Math.ceil((be-Ue)/.65));for(let Bn=0;Bn<=en;Bn++){const Gn=Ue+(be-Ue)*Bn/en;Sn(_e.upCable,Gn/Math.max(te,1e-4),ne,fe);const fi=Math.hypot(fe.x,fe.z)||1,$e=fe.x/fi,Zn=fe.z/fi,hn=-Zn,nn=$e,ei=R((Gn-Ue)/.75)*R((be-Gn)/.75);for(let ni=0;ni<3;ni++){const An=ni*.5,on=ue+(An-.5)*2*Ae,xe=ne.x+hn*on,yn=ne.z+nn*on,gi=(e?e(xe,yn):ne.y)+.015;o?o(xe,yn,Ie):Ie.set(0,1,0),O.push(xe,gi,yn),Y.push(Ie.x,Ie.y,Ie.z),k.push(An,Gn),wt.push(Gn),kt.push(ei),qt.push($e,0,Zn),Bt.push(hn,0,nn)}if(Bn<en){const ni=he+Bn*3,An=ni+3;re.push(ni,ni+1,An+1,ni,An+1,An),re.push(ni+1,ni+2,An+2,ni+1,An+2,An+1)}}he+=(en+1)*3}if(re.length>0){const _e=new Dn;_e.setAttribute("position",new qn(O,3)),_e.setAttribute("normal",new qn(Y,3)),_e.setAttribute("uv",new qn(k,2)),_e.setAttribute("aAlong",new qn(wt,1)),_e.setAttribute("aFade",new qn(kt,1)),_e.setAttribute("aTangent",new qn(qt,3)),_e.setAttribute("aRight",new qn(Bt,3)),_e.setIndex(re),On=Gx({sunDirUniform:a,snowMixUniform:r});const ue=new ye(_e,On);ue.name="TbarCompactedTracks",ue.renderOrder=-1,ue.frustumCulled=!1,v.add(ue)}}const Un=new y,Ze=new y,Yn=new y,ti=new y,pn=new y,mn=new mi,xn=new y(1,1,1),_n=new Ye,tn=new y(0,1,0);{let R=!1,O=!1,Y=!1,k=!1,wt=!1,kt=!1;for(let qt=0;qt<tt.length;qt++){const Bt=tt[qt];if(Bt.active)continue;for(const ne of Bt.carriers){if(Bt.isInactive&&Bt.type==="t-bar"){ne.wasVisible=!0,Ve(Bt,ne,Un,Ze),k=!0;continue}ne.wasVisible=!1,Bt.isChair?(Qt(ne.instIdx,$n),kt=!0):Bt.isGhost?($.setMatrixAt(ne.instIdx,$n),Ct.setMatrixAt(ne.instIdx,$n),Rt.setMatrixAt(ne.instIdx,$n),wt=!0):(lt.setMatrixAt(ne.instIdx,$n),et.setMatrixAt(ne.instIdx,$n),vt.setMatrixAt(ne.instIdx,$n),k=!0)}const re=(ne,fe)=>{let Ie=!1;for(let Ae=0;Ae<ne.length;Ae++){const he=ne[Ae];he.liftIdx===qt&&(mn.setFromAxisAngle(tn,0),xn.set(he.radius,1,he.radius),_n.compose(he.pos,mn,xn),fe.setMatrixAt(Ae,_n),Ie=!0)}return Ie};re(H,pt)&&(R=!0),re(z,At)&&(O=!0),re(X,ot)&&(Y=!0)}R&&(pt.instanceMatrix.needsUpdate=!0),O&&(At.instanceMatrix.needsUpdate=!0),Y&&(ot.instanceMatrix.needsUpdate=!0),k&&(lt.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0),wt&&($.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0),kt&&Me()}function Ve(R,O,Y,k){const wt=(O.baseU+R.phase)%1,kt=O.side==="up"?R.upCable:R.downCable;if(Sn(kt,wt,Y,k),R.isChair){const he=Math.atan2(k.x,k.z);return mn.setFromAxisAngle(tn,he),xn.set(1,1,1),_n.compose(Y,mn,xn),Qt(O.instIdx,_n),"chair"}let qt;O.isOccupied?(Yn.copy(O.barPos),qt=O.barYaw):(Yn.set(Y.x,Y.y-.32,Y.z),qt=Math.atan2(k.x,k.z)),pn.subVectors(Y,Yn);const Bt=Math.max(.05,pn.length());pn.multiplyScalar(1/Bt);const re=O.isOccupied?Math.min(.28,Bt*.4):Math.min(.18,Bt*.55),ne=Math.max(.02,Bt-re);mn.setFromUnitVectors(tn,pn);const fe=R.isGhost?$:lt,Ie=R.isGhost?Ct:et,Ae=R.isGhost?Rt:vt;return xn.set(1,re,1),_n.compose(Yn,mn,xn),Ie.setMatrixAt(O.instIdx,_n),ti.copy(Yn).addScaledVector(pn,re),xn.set(1,ne,1),_n.compose(ti,mn,xn),fe.setMatrixAt(O.instIdx,_n),mn.setFromAxisAngle(tn,qt),xn.set(1,1,1),_n.compose(Yn,mn,xn),Ae.setMatrixAt(O.instIdx,_n),R.isGhost?"ghostTbar":"tbar"}function Oi(R){for(const O of tt)!O.active||O.speedU===0||(O.phase=(O.phase+R*O.speedU/O.upCable.totalLen)%1)}function as(R,O,{hideCarriers:Y=!0}={}){const k=tt.find(re=>re.id===R);if(!k)return!1;const wt=!!O;if(k.active===wt&&(wt||!Y))return wt;k.active=wt,k.speedU=wt?k.activeSpeedU:0;let kt=!1,qt=!1,Bt=!1;for(const re of k.carriers)if(wt)re.wasVisible=!1;else if(re.isOccupied=!1,re.riders.length=0,Y)re.wasVisible=!1,k.isChair?(Qt(re.instIdx,$n),kt=!0):k.isGhost?($.setMatrixAt(re.instIdx,$n),Ct.setMatrixAt(re.instIdx,$n),Rt.setMatrixAt(re.instIdx,$n),Bt=!0):(lt.setMatrixAt(re.instIdx,$n),et.setMatrixAt(re.instIdx,$n),vt.setMatrixAt(re.instIdx,$n),qt=!0);else{re.wasVisible=!0;const ne=Ve(k,re,Un,Ze);ne==="chair"?kt=!0:ne==="ghostTbar"?Bt=!0:qt=!0}return kt&&Me(),qt&&(lt.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0),Bt&&($.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0),wt}function Ms(R){const O=!!R;ft&&(ft.visible=O),bt&&(bt.visible=O),Gt.value=O?1:0}function ls(R){const O=R==="summer";for(const Y of tt)Y.isInactive||Y.type==="t-bar"&&(O?as(Y.id,!1,{hideCarriers:!1}):as(Y.id,!0))}function Ss(R=null){let O=!1,Y=!1,k=!1,wt=!1,kt=!1,qt=!1,Bt=0,re=0;const ne=(he,_e)=>{he.isChair?(Qt(_e.instIdx,$n),O=!0):he.isGhost?($.setMatrixAt(_e.instIdx,$n),Ct.setMatrixAt(_e.instIdx,$n),Rt.setMatrixAt(_e.instIdx,$n),k=!0):(lt.setMatrixAt(_e.instIdx,$n),et.setMatrixAt(_e.instIdx,$n),vt.setMatrixAt(_e.instIdx,$n),Y=!0)};for(const he of tt){if(!he.active){if(he.isChair||he.isGhost)for(const ue of he.carriers)ue.wasVisible&&(he.isChair?Bt++:re++);continue}if(!(!R||(he.isChair?R.isBoxInForestView(he.bounds):R.isBoxInVisualView(he.bounds)))){for(const ue of he.carriers)ue.wasVisible&&(ne(he,ue),ue.wasVisible=!1),R&&R.stats.carriersCulled++;continue}for(const ue of he.carriers){const te=(ue.baseU+he.phase)%1,Ue=ue.side==="up"?he.upCable:he.downCable;if(Sn(Ue,te,Un,Ze),!(!R||(he.isChair?R.isInForestView(Un,2.5):R.isInVisualView(Un,1.4)))){ue.wasVisible&&(ne(he,ue),ue.wasVisible=!1),R&&R.stats.carriersCulled++;continue}ue.wasVisible=!0,he.isChair?Bt++:he.isGhost&&re++,R&&R.stats.carriersVisible++;const en=Ve(he,ue,Un,Ze);en==="chair"?O=!0:en==="ghostTbar"?k=!0:Y=!0}}const fe=Bt>0;de.visible=fe,Xt.visible=fe;const Ie=re>0;$.visible=Ie,Ct.visible=Ie,Rt.visible=Ie;const Ae=(he,_e)=>{let ue=!1;for(let te=0;te<he.length;te++){const Ue=he[te],be=tt[Ue.liftIdx];if(!be||!be.active)continue;if(!(!R||R.isInVisualView(Ue.pos,1))){Ue.wasVisible&&(_e.setMatrixAt(te,$n),ue=!0,Ue.wasVisible=!1),R&&R.stats.wheelsCulled++;continue}Ue.wasVisible=!0,R&&R.stats.wheelsVisible++;const Bn=(be.isReversed?-1:1)*be.phase*be.upCable.totalLen/Ue.radius;mn.setFromAxisAngle(tn,Bn),xn.set(Ue.radius,1,Ue.radius),_n.compose(Ue.pos,mn,xn),_e.setMatrixAt(te,_n),ue=!0}return ue};wt=Ae(H,pt),kt=Ae(z,At),qt=Ae(X,ot),wt&&(pt.instanceMatrix.needsUpdate=!0),kt&&(At.instanceMatrix.needsUpdate=!0),qt&&(ot.instanceMatrix.needsUpdate=!0),Y&&(lt.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,vt.instanceMatrix.needsUpdate=!0),k&&($.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0),O&&Me()}function Hn(R,O,Y,k){const wt=(O.baseU+R.phase)%1,kt=O.side==="up"?R.upCable:R.downCable;return Sn(kt,wt,Y,k),wt}function A(R,O,Y){On&&(R&&On.uniforms.uFogColor.value.copy(R),O&&On.uniforms.uTint.value.copy(O),typeof Y=="number"&&(On.uniforms.uSunIntensity.value=Y))}return{group:v,centerConfig:l,liftSimData:tt,advanceLifts:Oi,updateCarrierVisuals:Ss,getCarrierPoseInto:Hn,sampleCableInto:Sn,setLiftActive:as,setSnowVisible:Ms,setSeason:ls,setTimeColors:A}}function Ka(i,t=null){let e=0,n=0;for(const m of i)e+=m.geo.attributes.position.count,n+=m.geo.index?m.geo.index.count:m.geo.attributes.position.count;const s=new Float32Array(e*3),o=new Float32Array(e*3),r=t?new Float32Array(e*3):null,a=t?new Float32Array(e*3):null,l=new Float32Array(e),c=new Uint32Array(n);let u=0,h=0;for(let m=0;m<i.length;m++){const _=i[m],v=_.geo,g=v.attributes.position.count;if(s.set(v.attributes.position.array,u*3),o.set(v.attributes.normal.array,u*3),t){const f=t[m].geo;r.set(f.attributes.position.array,u*3),a.set(f.attributes.normal.array,u*3)}if(l.fill(_.part,u,u+g),v.index){const f=v.index.array;for(let T=0;T<f.length;T++)c[h+T]=f[T]+u;h+=f.length}else{for(let f=0;f<g;f++)c[h+f]=u+f;h+=g}u+=g}const p=new Dn;return p.setAttribute("position",new Te(s,3)),p.setAttribute("normal",new Te(o,3)),r&&a&&(p.setAttribute("aSitPos",new Te(r,3)),p.setAttribute("aSitNormal",new Te(a,3))),p.setAttribute("aPart",new Te(l,1)),p.setIndex(new Te(c,1)),p}function al(i,t,e){const n=new hi(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function hc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=al(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,r=t?.105:e?.135:.13,a=new ze(o,r,o);a.rotateZ(-.14),a.rotateX(-.58),a.translate(-.07,.205,.016),n.push({geo:a,part:1});const l=new ze(o,r,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,u=e?.04:.038,h=new ze(c,.092,u);h.rotateX(Math.PI*.5-.06),h.translate(-.032,.146,.02),n.push({geo:h,part:0});const p=new ze(c,.092,u);p.rotateX(Math.PI*.5-.06),p.translate(.032,.146,.02),n.push({geo:p,part:0});const m=new ze(c,.092,u);m.rotateX(-.14),m.translate(-.032,.096,.068),n.push({geo:m,part:0});const _=new ze(c,.092,u);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const g=t?.25:.22,f=new hi(t?.0055:.006,.0045,g,3,1,!0);f.rotateX(1.18),f.translate(-.084,.162,.035),n.push({geo:f,part:0});const T=new hi(t?.0055:.006,.0045,g,3,1,!0);T.rotateX(1.18),T.translate(.084,.162,.035),n.push({geo:T,part:0})}const v=new Sr(.044,0);return v.translate(0,.345,-.015),n.push({geo:v,part:2}),n}function Hx(){const i=new ze(.026,.012,.34);i.translate(-.034,.008,.02);const t=new ze(.026,.012,.34);t.translate(.034,.008,.02);const e=Ka([{geo:i,part:0},{geo:t,part:0}]),n=new ze(.095,.014,.35);n.translate(0,.009,0);const s=[],o=al(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const r=new ze(.03,.13,.03);r.rotateZ(-.26),r.rotateX(-.65),r.translate(-.072,.213,.039),s.push({geo:r,part:1});const a=new ze(.03,.13,.03);a.rotateZ(.26),a.rotateX(-.65),a.translate(.072,.213,.039),s.push({geo:a,part:1});const l=new ze(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new ze(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const u=new ze(.036,.076,.038);u.translate(-.032,.048,0),s.push({geo:u,part:0});const h=new ze(.036,.076,.038);h.translate(.032,.048,0),s.push({geo:h,part:0});const p=new hi(.006,.0045,.22,3,1,!0);p.rotateX(.22),p.translate(-.088,.115,.068),s.push({geo:p,part:0});const m=new hi(.006,.0045,.22,3,1,!0);m.rotateX(.22),m.translate(.088,.115,.068),s.push({geo:m,part:0});const _=new Sr(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const v=[],g=al(.046,.06,.15);g.rotateX(.58),g.translate(0,.185,.03),v.push({geo:g,part:1});const f=new ze(.028,.105,.028);f.rotateZ(-.2),f.rotateX(.6),f.translate(-.068,.212,.045),v.push({geo:f,part:1});const T=new ze(.028,.105,.028);T.rotateZ(.2),T.rotateX(.6),T.translate(.068,.212,.045),v.push({geo:T,part:1});const C=new ze(.036,.072,.038);C.rotateX(-.24),C.translate(-.032,.106,-.014),v.push({geo:C,part:0});const x=new ze(.036,.072,.038);x.rotateX(-.24),x.translate(.032,.106,-.014),v.push({geo:x,part:0});const F=new ze(.036,.072,.038);F.rotateX(-.1),F.translate(-.032,.044,-.002),v.push({geo:F,part:0});const U=new ze(.036,.072,.038);U.rotateX(-.1),U.translate(.032,.044,-.002),v.push({geo:U,part:0});const L=new hi(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(-.082,.195,-.09),v.push({geo:L,part:0});const D=new hi(.0055,.0045,.25,3,1,!0);D.rotateX(Math.PI*.5+.09),D.translate(.082,.195,-.09),v.push({geo:D,part:0});const w=new Sr(.044,0);w.translate(0,.292,.095),v.push({geo:w,part:2});const S=[],N=al(.048,.062,.155);N.rotateY(1.32),N.translate(0,.2,0),S.push({geo:N,part:1});const H=new ze(.028,.135,.028);H.rotateX(-1.12),H.translate(.024,.228,.092),S.push({geo:H,part:1});const z=new ze(.028,.135,.028);z.rotateX(1.12),z.translate(-.024,.228,-.092),S.push({geo:z,part:1});const X=new ze(.038,.076,.04);X.rotateX(-.24),X.translate(.006,.106,.062),S.push({geo:X,part:0});const j=new ze(.038,.076,.04);j.rotateX(.24),j.translate(-.006,.106,-.062),S.push({geo:j,part:0});const W=new ze(.038,.076,.04);W.rotateX(-.1),W.translate(.006,.044,.076),S.push({geo:W,part:0});const st=new ze(.038,.076,.04);st.rotateX(.1),st.translate(-.006,.044,-.076),S.push({geo:st,part:0});const q=new Sr(.044,0);return q.translate(0,.322,.016),S.push({geo:q,part:2}),{skisGeo:e,boardGeo:n,stdBodyGeo:Ka(s,hc({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:Ka(v,hc({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:Ka(S,hc({hasPoles:!1,isAero:!1,isSnowboarder:!0}))}}function Wx(){const i=new Tn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_v1",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function Ji(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Rs(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function dr(i,t,e){return i+Rs(t-i)*e}function Xx(i,t,e,n,s=null,o=!1,r=null,a=null,l=null){var bs,no,ji,Or,Br,zs;const{liftSimData:c,getCarrierPoseInto:u,sampleCableInto:h}=i,p=i.centerConfig||{CENTER_1:!0,CENTER_2:!1},m=t.routes,_=.58,v=.73,g=1.35,f=1.08,T=.85,C=1.05,x=.75,F=.55,U=1.28,L=.52,D=.085,w=10;for(const E of c)E.boardOffsetU=E.isChair?0:E.id===5?C:E.id===1?f:E.id===8?T:E.id===2?v+(E.botExtendU||0):E.id===3?g+(E.botExtendU||0):_+(E.botExtendU||0),E.boardU=E.isChair?0:Math.min(.08,E.boardOffsetU/Math.max(1,E.upCable.totalLen)),E.disembarkOffsetU=E.isChair?U:E.rampStartOffsetU>0?E.rampStartOffsetU+F:x,E.disembarkU=1-E.disembarkOffsetU/Math.max(1,E.upCable.totalLen),E.tbarBatch={riders:[],slots:[],soloLocked:!1};const S=new Map(c.map(E=>[E.id,E])),N=S.get(1),H=S.get(8),z=!!(p.CENTER_1&&N),X=!!(p.CENTER_2&&H),j=E=>E===1?z:E===8?X:E!==4&&E!==7,W=[...z?[1]:[],...X?[8]:[],2,3,5,6],st=[...z?[1]:[],...X?[8]:[],5,6],q=N?N.upCable.samples[0]:null,K=N?new y().set(N.upCable.samples[1].x-q.x,0,N.upCable.samples[1].z-q.z).normalize():null,Mt=K?new y(-K.z,0,K.x).normalize():null,It=N&&q&&Mt?new y().copy(q).addScaledVector(Mt,-N.crossHalf):null,jt=(E,rt)=>{const _t=It.x+K.x*E+Mt.x*rt,dt=It.z+K.z*E+Mt.z*rt;return new y(_t,e(_t,dt),dt)},ce=S.get(5),ct=ce?ce.upCable.samples[0]:null,Gt=ce?new y().subVectors(ce.upCable.samples[1],ct).normalize():null,it=Gt?new y(-Gt.z,0,Gt.x).normalize():null,tt=S.get(2),ut=tt?tt.upCable.samples[0]:null,Tt=tt?new y().subVectors(tt.upCable.samples[1],ut).normalize():null,Pt=Tt?new y(-Tt.z,0,Tt.x).normalize():null,zt=S.get(3),ft=zt?zt.upCable.samples[0]:null,Ot=zt?new y().subVectors(zt.upCable.samples[1],ft).normalize():null,P=Ot?new y(-Ot.z,0,Ot.x).normalize():null,J=zt?zt.upCable.samples:null,pt=J?J[J.length-1]:null,At=J?J[J.length-2]:null,ht=pt&&At?new y(pt.x-At.x,0,pt.z-At.z).normalize():null,bt=ht?new y(-ht.z,0,ht.x).normalize():null,ot=pt&&bt?pt.x-bt.x*zt.crossHalf:0,b=pt&&bt?pt.z-bt.z*zt.crossHalf:0,M=(E,rt,_t,dt)=>{const mt=[0];let Yt=0;for(let Nt=1;Nt<rt.length;Nt++)Yt+=rt[Nt-1].distanceTo(rt[Nt]),mt.push(Yt);const se=rt.length,xt=new Float32Array(se),Ut=new Float32Array(se);for(let Nt=0;Nt<se;Nt++){let Vt=0,Dt=0;if(Nt>0){const Kt=rt[Nt].x-rt[Nt-1].x,oe=rt[Nt].z-rt[Nt-1].z,we=Math.hypot(Kt,oe);we>1e-5&&(Vt+=Kt/we,Dt+=oe/we)}if(Nt<se-1){const Kt=rt[Nt+1].x-rt[Nt].x,oe=rt[Nt+1].z-rt[Nt].z,we=Math.hypot(Kt,oe);we>1e-5&&(Vt+=Kt/we,Dt+=oe/we)}const le=Math.hypot(Vt,Dt)||1;Vt/=le,Dt/=le,xt[Nt]=-Dt,Ut[Nt]=Vt}return{...E,pts:rt,leftWidths:_t,rightWidths:dt,cumLens:mt,rightX:xt,rightZ:Ut,totalLen:Yt}},V=(E,rt,_t,dt)=>{const mt=rt.slice(),Yt=_t.slice(),se=dt.slice(),xt=mt.length-9,Ut=mt[xt],Nt=mt[xt-1],Vt=Ut.x-Nt.x,Dt=Ut.z-Nt.z,le=Math.hypot(Vt,Dt)||1,Kt=Vt/le,oe=Dt/le,we=It.x+K.x*N.boardOffsetU+Mt.x*.64,$t=It.z+K.z*N.boardOffsetU+Mt.z*.64,I=-Mt.x,Z=-Mt.z,Et=.75*Math.hypot(we-Ut.x,$t-Ut.z),G=Yt[xt],d=se[xt];for(let gt=1;gt<=8;gt++){const Ht=gt/8,me=Ht*Ht,De=me*Ht,gn=2*De-3*me+1,nt=De-2*me+Ht,ve=-2*De+3*me,ae=De-me,Ee=gn*Ut.x+nt*Kt*Et+ve*we+ae*I*Et,Re=gn*Ut.z+nt*oe*Et+ve*$t+ae*Z*Et;mt[xt+gt]=new y(Ee,e(Ee,Re),Re),Yt[xt+gt]=G*(1-Ht)+.24*Ht,se[xt+gt]=d*(1-Ht)+.24*Ht}return M({...E,to_lift:1},mt,Yt,se)},Q=(E,rt,_t,dt)=>{const mt=rt.length-9,Yt=rt[mt],se=rt.slice(0,mt+1),xt=_t.slice(0,mt+1),Ut=dt.slice(0,mt+1),Nt=[Yt.clone(),jt(.45,1.55),jt(-.95,1.25),jt(-1.85,.95),jt(-2.2,-.35),jt(-2.25,-1.75),jt(-1.45,-2.55),jt(-.25,-2.4),jt(.85,-2.05),jt(1.35,-1.75)],Vt=new b0(Nt,!1,"centripetal",.35),Dt=26,le=xt[mt],Kt=Ut[mt];for(let oe=1;oe<=Dt;oe++){const we=oe/Dt,$t=Vt.getPoint(we);$t.y=e($t.x,$t.z),se.push($t);const I=Math.min(1,we*2.5);xt.push(le*(1-I)+.22*I),Ut.push(Kt*(1-I)+.22*I)}return M({...E,to_lift:8},se,xt,Ut)},lt=(E,rt,_t)=>{if(!H||E.length<4)return{pts:E,leftWidths:rt,rightWidths:_t};const dt=new y,mt=new y;h(H.upCable,H.disembarkU,dt,mt),dt.y=e(dt.x,dt.z);const Yt=new y(mt.x,0,mt.z).normalize(),se=new y(-Yt.z,0,Yt.x).normalize(),xt=H.upCable.samples[H.upCable.samples.length-1],Ut=H.isReversed?-1:1,Nt=xt.x-se.x*H.crossHalf*Ut,Vt=xt.z-se.z*H.crossHalf*Ut;if((E[2].x-Nt)*se.x+(E[2].z-Vt)*se.z>1){const le=(Kt,oe)=>{const we=new y(Nt+Yt.x*Kt+se.x*oe,0,Vt+Yt.z*Kt+se.z*oe);return we.y=e(we.x,we.z),we};return{pts:[dt,le(-2.15,1.05),le(-1.65,1.75),...E.slice(2)],leftWidths:[.24,.24,.24,...rt.slice(2)],rightWidths:[.24,.24,.24,..._t.slice(2)]}}return{pts:[dt,...E.slice(2)],leftWidths:[.24,...rt.slice(2)],rightWidths:[.24,..._t.slice(2)]}},$=new Map;for(const E of c)$.set(E.id,[]);for(const E of m){const rt=E.points.map(Yt=>new y(Yt[0],Yt[1],Yt[2])),_t=E.points.map(Yt=>Yt[3]),dt=E.points.map(Yt=>Yt.length>4?Yt[4]:Yt[3]),mt=[];E.from_lift===1?(z&&mt.push({fromLift:1,baseRoute:E}),X&&mt.push({fromLift:8,baseRoute:{...E,from_lift:8}})):mt.push({fromLift:E.from_lift,baseRoute:E});for(const{fromLift:Yt,baseRoute:se}of mt){let xt=rt.map(Dt=>Dt.clone()),Ut=_t.slice(),Nt=dt.slice();const Vt=S.get(Yt);if(Vt&&Vt.isChair&&xt.length>=7){const Dt=new y,le=new y;h(Vt.upCable,Vt.disembarkU,Dt,le),Dt.y=e(Dt.x,Dt.z);const Kt=new y(le.x,0,le.z).normalize(),oe=new y(-Kt.z,0,Kt.x).normalize(),we=Vt.upCable.samples[Vt.upCable.samples.length-1],$t=we.x-oe.x*Vt.crossHalf,I=we.z-oe.z*Vt.crossHalf,Z=(G,d)=>{const gt=new y($t+Kt.x*G+oe.x*d,0,I+Kt.z*G+oe.z*d);return gt.y=e(gt.x,gt.z),gt};(xt[4].x-$t)*Kt.x+(xt[4].z-I)*Kt.z<-1?(xt=[Dt,Z(-1,1.45),Z(-1.45,2.15),Z(-2.3,2.3),Z(-3.1,2.25),...xt.slice(6)],Ut=[.22,.22,.22,.22,.22,...Ut.slice(6)],Nt=[.22,.22,.22,.22,.22,...Nt.slice(6)]):(xt=[Dt,Z(-.35,.55),Z(.4,1.15),...xt.slice(3)],Ut=[.22,.22,.22,...Ut.slice(3)],Nt=[.22,.22,.22,...Nt.slice(3)])}else if(Vt&&!Vt.isChair&&Vt.type==="t-bar"&&xt.length>=4)if(Yt===8){const Dt=lt(xt,Ut,Nt);xt=Dt.pts,Ut=Dt.leftWidths,Nt=Dt.rightWidths}else{const Dt=new y,le=new y;h(Vt.upCable,Vt.disembarkU,Dt,le),Dt.y=e(Dt.x,Dt.z);const Kt=new y(le.x,0,le.z).normalize(),oe=new y(-Kt.z,0,Kt.x).normalize(),we=Vt.upCable.samples[Vt.upCable.samples.length-1],$t=we.x-oe.x*Vt.crossHalf,I=we.z-oe.z*Vt.crossHalf,Z=xt[2].x-$t,Et=xt[2].z-I,G=Z*Kt.x+Et*Kt.z,d=Z*oe.x+Et*oe.z;if(se.from_lift===3){const gt=(Dt.x-$t)*Kt.x+(Dt.z-I)*Kt.z;let Ht=2;for(;Ht<xt.length-2;){const De=xt[Ht].x-$t,gn=xt[Ht].z-I,nt=De*Kt.x+gn*Kt.z,ve=Math.hypot(xt[Ht].x-Dt.x,xt[Ht].z-Dt.z);if(nt<gt-.75&&ve>1.35)break;Ht++}const me=(xt[Ht].x-$t)*oe.x+(xt[Ht].z-I)*oe.z;if(Math.abs(me)<.65){const De=new y($t+Kt.x*(gt-.55)+oe.x*.68,0,I+Kt.z*(gt-.55)+oe.z*.68);De.y=e(De.x,De.z),xt=[Dt,De,...xt.slice(Ht)],Ut=[.24,.24,...Ut.slice(Ht)],Nt=[.24,.24,...Nt.slice(Ht)]}else if(me>.65){const De=new y($t+Kt.x*(gt-.25)+oe.x*1.3,0,I+Kt.z*(gt-.25)+oe.z*1.3);De.y=e(De.x,De.z),xt=[Dt,De,...xt.slice(Ht)],Ut=[.24,.24,...Ut.slice(Ht)],Nt=[.24,.24,...Nt.slice(Ht)]}else{const De=new y($t+Kt.x*(gt-.35)+oe.x*-.72,0,I+Kt.z*(gt-.35)+oe.z*-.72);De.y=e(De.x,De.z),xt=[Dt,De,...xt.slice(Ht)],Ut=[.24,.24,...Ut.slice(Ht)],Nt=[.24,.24,...Nt.slice(Ht)]}}else if(se.from_lift===6&&G>0&&d<-.5){const gt=new y($t+Kt.x*-.75+oe.x*-.78,0,I+Kt.z*-.75+oe.z*-.78);gt.y=e(gt.x,gt.z),xt=[Dt,gt,...xt.slice(2)],Ut=[.24,.24,...Ut.slice(2)],Nt=[.24,.24,...Nt.slice(2)]}else xt=[Dt,...xt.slice(2)],Ut=[.24,...Ut.slice(2)],Nt=[.24,...Nt.slice(2)]}if(ce&&se.to_lift===5&&xt.length>=6){const Dt=[-2.25,-1.65,-1.15,-.72],le=[1.02,1.03,1.04,ce.boardOffsetU];for(let Kt=0;Kt<4;Kt++){const oe=new y().copy(ct).addScaledVector(Gt,le[Kt]).addScaledVector(it,Dt[Kt]);oe.y=e(oe.x,oe.z),xt[xt.length-4+Kt]=oe,Ut[Ut.length-4+Kt]=.24,Nt[Nt.length-4+Kt]=.24}}if(tt&&se.to_lift===2&&xt.length>=6){const Dt=[-3.1,-2.35,-1.6,-.92],le=[1.85,1.68,1.5,tt.boardOffsetU+.08];for(let Kt=0;Kt<4;Kt++){const oe=new y().copy(ut).addScaledVector(Tt,le[Kt]).addScaledVector(Pt,Dt[Kt]);oe.y=e(oe.x,oe.z),xt[xt.length-4+Kt]=oe,Ut[Ut.length-4+Kt]=.24,Nt[Nt.length-4+Kt]=.24}}if(zt&&se.to_lift===3&&xt.length>=7){xt=xt.slice(0,xt.length-3),Ut=Ut.slice(0,Ut.length-3),Nt=Nt.slice(0,Nt.length-3);const Dt=new y().copy(ft).addScaledVector(Ot,zt.boardOffsetU+.33).addScaledVector(P,.44);Dt.y=e(Dt.x,Dt.z),xt[xt.length-1]=Dt;for(let le=Math.max(0,xt.length-3);le<xt.length;le++)Ut[le]=.22,Nt[le]=.22}if(zt&&ht&&se.from_lift!==3)for(let Dt=0;Dt<xt.length;Dt++){const le=xt[Dt].x-ot,Kt=xt[Dt].z-b,oe=le*ht.x+Kt*ht.z;if(oe<-4.8||oe>-3.45)continue;const we=le*bt.x+Kt*bt.z;if(we>=-.15&&we<=.9){const $t=ot+ht.x*oe+bt.x*.92,I=b+ht.z*oe+bt.z*.92;xt[Dt]=new y($t,e($t,I),I),Nt[Dt]=Math.min(Nt[Dt],.18)}}if(N&&It&&se.to_lift===1&&xt.length>=10){const Dt=xt.length-9;if(z&&X){const le=V(se,xt,Ut,Nt),Kt=Q(se,xt,Ut,Nt);le.isCenterBound=Kt.isCenterBound=!0,le.centerDecisionDist=Kt.centerDecisionDist=le.cumLens[Dt],le.centerRoute1=Kt.centerRoute1=le,le.centerRoute2=Kt.centerRoute2=Kt,(bs=$.get(Yt))==null||bs.push(le)}else X?(no=$.get(Yt))==null||no.push(Q(se,xt,Ut,Nt)):z&&((ji=$.get(Yt))==null||ji.push(V(se,xt,Ut,Nt)));continue}(Or=$.get(Yt))==null||Or.push(M(se,xt,Ut,Nt))}}const Lt=[];for(const E of c){if(E.isChair||E.type!=="t-bar"||!E.active)continue;const rt=E.upCable.samples;if(!rt||rt.length<2)continue;const _t=rt[0],dt=rt[rt.length-1],mt=dt.x-_t.x,Yt=dt.z-_t.z,se=Math.hypot(mt,Yt);if(se<2)continue;const xt=mt/se,Ut=Yt/se,Nt=-Ut,Vt=xt,Dt=E.isReversed?-1:1,le=_t.x-Nt*E.crossHalf*Dt,Kt=_t.z-Vt*E.crossHalf*Dt,oe=dt.x-Nt*E.crossHalf*Dt,we=dt.z-Vt*E.crossHalf*Dt;Lt.push({id:E.id,ax:le,az:Kt,bx:oe,bz:we,ux:xt,uz:Ut,len:se,minX:Math.min(le,oe)-1.4,maxX:Math.max(le,oe)+1.4,minZ:Math.min(Kt,we)-1.4,maxZ:Math.max(Kt,we)+1.4})}const et=Hx(),Ct=Wx(),Jt=new Tn({color:16777215,roughness:.4,metalness:.14}),vt=l||Ct,Rt=o?144:288,Wt=Rt-(o?3:6),Zt=o?9:18,de=o?4:6,pe=3,Se=o?["std","snb","aero"]:["std","snb","aero","std","snb","std"],B=new Array(Rt),Ft=new Uint8Array(Rt);let at=0,St=0,Xt=0,Qt=0,Me=0,He=0;for(let E=0;E<Rt;E++){const rt=E>=Wt;Ft[E]=rt?1:0;let _t;if(rt)_t=Se[E-Wt],_t==="snb"?He++:_t==="aero"?Me++:Qt++;else{const dt=E%12,mt=E<Zt&&(dt===3||dt===11),Yt=E>=Zt+de+pe&&(dt===3||dt===7||dt===11);_t=mt||Yt?"snb":dt===2||dt===5||dt===9?"aero":"std",_t==="snb"?Xt++:_t==="aero"?St++:at++}B[E]=_t}const dn=at+St,We=Xt,vn=Qt+Me,Sn=He,On=new Jn(et.skisGeo,Jt,dn),Un=new Jn(et.boardGeo,Jt,We);On.castShadow=!1,Un.castShadow=!1;const Ze=new Jn(et.stdBodyGeo,Ct,at),Yn=new Jn(et.aeroBodyGeo,Ct,St),ti=new Jn(et.snbBodyGeo,Ct,Xt);for(const E of[Ze,Yn,ti])E.castShadow=!0;const pn=new Jn(et.skisGeo,vt,Math.max(1,vn));pn.count=vn;const mn=new Jn(et.boardGeo,vt,Math.max(1,Sn));mn.count=Sn;const xn=new Jn(et.stdBodyGeo,vt,Math.max(1,Qt));xn.count=Qt;const _n=new Jn(et.aeroBodyGeo,vt,Math.max(1,Me));_n.count=Me;const tn=new Jn(et.snbBodyGeo,vt,Math.max(1,He));tn.count=He;for(const E of[pn,mn,xn,_n,tn])E.castShadow=!1,E.receiveShadow=!1;const Ve=c[0],Oi=[];if(Ve)for(let E=0;E<Ve.carriers.length;E+=5)Oi.push(Ve.carriers[E]);const as=Math.max(1,Oi.length),Ms=et.snbBodyGeo.clone(),ls=new Float32Array(as).fill(1),Ss=new Float32Array(as*3);Ms.setAttribute("aSit",new rs(ls,1)),Ms.setAttribute("aHelmetColor",new rs(Ss,3));const Hn=new Jn(Ms,Ct,as);Hn.count=Oi.length,Hn.castShadow=!0,Hn.visible=!1;const A=[new yt("#2a8c6c"),new yt("#e05a2b"),new yt("#2c6fb8"),new yt("#d9a326"),new yt("#b83b4a"),new yt("#4a7c59"),new yt("#5a5f6b")],R=[new yt("#2b211b"),new yt("#5c402c"),new yt("#8c6745"),new yt("#d94b38"),new yt("#2e5c94")],O=[];for(let E=0;E<Oi.length;E++){const rt=Oi[E],_t=A[E%A.length],dt=R[E*3%R.length];Hn.setColorAt(E,_t),Ss[E*3]=dt.r,Ss[E*3+1]=dt.g,Ss[E*3+2]=dt.b,O.push({id:E,slot:E,liftId:0,baseU:rt.baseU,side:rt.side,prevU:(rt.baseU+((Ve==null?void 0:Ve.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new y,yaw:0,wasVisible:!0})}Hn.instanceColor&&(Hn.instanceColor.needsUpdate=!0);const Y=new bi;Y.add(On,Un,Ze,Yn,ti,pn,mn,xn,_n,tn,Hn);const k=[new yt("#e21d24"),new yt("#e21d24"),new yt("#c81922"),new yt("#f03a2f"),new yt("#ff5a1f"),new yt("#1d63dc"),new yt("#f2b705"),new yt("#239c88")],wt=[new yt("#aeb7c2"),new yt("#bac2cc"),new yt("#a3acb8"),new yt("#202630"),new yt("#d9232a")],kt=[new yt("#ff5a1f"),new yt("#1e88e5"),new yt("#fdd835"),new yt("#8e24aa"),new yt("#00acc1")],qt=new Float32Array(at*3),Bt=new Float32Array(St*3),re=new Float32Array(Xt*3),ne=new Float32Array(at),fe=new Float32Array(St),Ie=new Float32Array(Xt),Ae=new rs(ne,1),he=new rs(fe,1),_e=new rs(Ie,1);Ae.setUsage(Os),he.setUsage(Os),_e.setUsage(Os),et.stdBodyGeo.setAttribute("aSit",Ae),et.aeroBodyGeo.setAttribute("aSit",he),et.snbBodyGeo.setAttribute("aSit",_e);const ue=c.map(()=>[]),te=c.map(()=>[]),Ue=[];function be(E,rt){if(E.isChair)return;const _t=E.tbarBatch;if(_t.riders.length>0){let dt=_t.riders.length<=rt.length;for(let mt=0;dt&&mt<_t.riders.length;mt++)rt[mt]!==_t.riders[mt]&&(dt=!1);dt||(_t.riders.length=0,_t.slots.length=0,_t.soloLocked=!1)}if(_t.riders.length===0&&rt.length>0){const dt=Math.floor(Math.random()*w)===0,mt=E.id===3&&!dt?-D:(E.id===2||E.id===8)&&!dt?D:Math.random()<.5?-D:D;_t.riders.push(rt[0]),_t.slots.push(mt),_t.soloLocked=dt,!dt&&rt.length>=2&&(_t.riders.push(rt[1]),_t.slots.push(-mt))}else _t.riders.length===1&&!_t.soloLocked&&rt.length>=2&&(_t.riders.push(rt[1]),_t.slots.push(-_t.slots[0]))}const en={std:new Int32Array(at),aero:new Int32Array(St),snb:new Int32Array(Xt)},Bn=new Int32Array(dn),Gn=new Int32Array(We),fi={std:new Int32Array(Qt),aero:new Int32Array(Me),snb:new Int32Array(He)},$e=new Int32Array(vn),Zn=new Int32Array(Sn),hn=(E,rt=!1,_t=!1)=>{if(_t||E===4){const mt=$.get(4)||[];if(mt.length>0)return mt[Math.floor(Math.random()*mt.length)]}const dt=($.get(E)||[]).filter(mt=>mt.to_lift!==4&&(mt.to_mid_station||j(mt.to_lift)));if(dt.length===0)return $.get(5)[0];if(rt){const mt=dt.filter(Yt=>!Yt.to_mid_station&&Yt.to_lift!==7);if(mt.length>0)return mt[Math.floor(Math.random()*mt.length)]}else if(E===0){const mt=dt.find(Yt=>Yt.to_mid_station);if(mt&&Math.random()<.3)return mt}return dt[Math.floor(Math.random()*dt.length)]};let nn=0,ei=0,ni=0,An=0,on=0,xe=0,yn=0,gi=0,Pi=0,cs=0;const Di=[],Xe=W.map(E=>{const rt=S.get(E);if(!rt||!rt.active)return[];const _t=rt.carriers.filter(mt=>mt.side==="up"&&mt.baseU>=rt.boardU+.015&&mt.baseU<rt.disembarkU-.015),dt=Math.max(2,Math.floor(_t.length/(o?7:14)));return _t.filter((mt,Yt)=>Yt%dt===0).map(mt=>({lid:E,car:mt}))});let sn=!0,Cn=0;for(;sn;){sn=!1;for(const E of Xe)Cn<E.length&&(Di.push(E[Cn]),sn=!0);Cn++}let Ce=0;function rn(E){E.laneBias=(Math.random()*2-1)*.82,E.driftAmp=.18+Math.random()*.24,E.driftFreq=.045+Math.random()*.065,E.driftPhase=Math.random()*Math.PI*2}const jn=c[4],ii=jn?jn.carriers.filter(E=>E.side==="up"&&E.baseU>=jn.boardU+.015):[],Be=ii.length>0?ii[Math.floor(ii.length*.5)]:null;for(let E=0;E<Rt;E++){const rt=Ft[E]===1,_t=B[E],dt=_t==="snb",mt=_t==="aero",Yt=dt?.45+Math.random()*.48:mt?.05+Math.random()*.14:.1+Math.random()*.88,se=k[E%k.length],xt=wt[E%wt.length];let Ut=0,Nt=0;rt?_t==="snb"?(Ut=gi++,Nt=cs++,fi.snb[Ut]=E,Zn[Nt]=E):(Nt=Pi++,$e[Nt]=E,_t==="aero"?(Ut=yn++,fi.aero[Ut]=E):(Ut=xe++,fi.std[Ut]=E)):_t==="snb"?(Ut=ni++,Nt=on++,en.snb[Ut]=E,Gn[Nt]=E,ti.setColorAt(Ut,se),re[Ut*3]=xt.r,re[Ut*3+1]=xt.g,re[Ut*3+2]=xt.b,Un.setColorAt(Nt,kt[E%kt.length])):(Nt=An++,Bn[Nt]=E,On.setColorAt(Nt,mt?new yt("#d4242b"):new yt("#1a2029")),_t==="aero"?(Ut=ei++,en.aero[Ut]=E,Yn.setColorAt(Ut,se),Bt[Ut*3]=xt.r,Bt[Ut*3+1]=xt.g,Bt[Ut*3+2]=xt.b):(Ut=nn++,en.std[Ut]=E,Ze.setColorAt(Ut,se),qt[Ut*3]=xt.r,qt[Ut*3+1]=xt.g,qt[Ut*3+2]=xt.b));let Vt,Dt,le,Kt,oe,we;if(mt)Vt=1.65+Math.random()*.42,Dt=.05+Math.random()*.25,le=.85+Math.random()*.3,Kt=.55+Math.random()*.35,oe=.68+Math.random()*.2,we=.03+Math.random()*.04;else if(dt)Vt=.92+(1-Yt)*.44+Math.random()*.14,Dt=.25+Math.random()*.75,le=.58+Math.random()*.36,Kt=.48+Math.random()*.34,oe=1.1+Math.random()*.16,we=.12+Math.random()*.14;else{const G=Math.random();G<.35?(Vt=.85+Math.random()*.5,Dt=1.4+Math.random()*1.5,le=1.05+Math.random()*.35,Kt=.9+Math.random()*.45,oe=1.16+Math.random()*.12,we=.22+Math.random()*.14):G<.7?(Vt=.88+Math.random()*.52,Dt=.05+Math.random()*.35,le=.46+Math.random()*.26,Kt=.68+Math.random()*.38,oe=1.12+Math.random()*.12,we=.06+Math.random()*.08):(Vt=.64+Math.random()*.28,Dt=2.6+Math.random()*1.4,le=.55+Math.random()*.3,Kt=.38+Math.random()*.24,oe=1.25+Math.random()*.1,we=.15+Math.random()*.12)}const $t={id:E,role:_t,isAero:mt,isSnowboarder:dt,isGhost:rt,swivelTrait:Yt,modelSlot:Ut,gearSlot:Nt,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:Vt,turnHold:Dt,turnAgility:le,traverseFreq:Kt,maxTraverseRad:oe,skidFactor:we,curSpeed:Vt*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:dt?.55+Yt*.65:mt?.1+Yt*.45:.2+Yt*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:dt?.52+Yt*.48:mt?.5+Yt*.4:.62+Yt*.88,rollGain:dt?.26+Yt*.16:mt?.08:.14+Yt*.24,pos:new y,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,centerDecided:!1,queueSnap:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new y,lastTrailWidth:dt?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new y,lastTrailRight:new y,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};rn($t);const I=Zt+de+pe,Z=I+Math.min(Di.length,o?42:84),Et=Wt-(o?15:34);if(rt){const G=E-Wt,d=o?1:2,gt=o?2:3;if(G<d&&Be)$t.state="RIDING",$t.liftId=4,$t.carrier=Be,$t.slotOffset=G===0?-D:D,Be.riders.push($t);else if(G<d+gt){const Ht=G-d,me=hn(4,dt,!0);$t.state="SKIING",$t.liftId=4,$t.route=me,$t.dist=(Ht+.5)/gt*me.totalLen*.88}else $t.state="QUEUE",$t.liftId=4,$t.queueSnap=!0,ue[4].push($t)}else if(E<Zt){const d=c[0].carriers.filter(Ht=>Ht.side==="up"),gt=d[Math.floor(E*d.length/Zt)%d.length];$t.state="RIDING",$t.liftId=0,$t.carrier=gt,$t.slotOffset=0,gt.riders.push($t)}else if(E<Zt+de){const G=($.get(0)||[]).find(d=>d.to_mid_station)||hn(0,!1);$t.state="SKIING",$t.route=G,$t.dist=((E-Zt)/de+.08)*G.totalLen*.8}else if(E<I&&((Br=c[0])!=null&&Br.midStation))$t.state="QUEUE_MID",$t.liftId=0,$t.queueSnap=!0,te[0].push($t);else if(E<Z){const G=Di[Ce],d=Math.random()<.5?-D:D;G.car.riders.length===0?($t.slotOffset=d,G.car.riders.push($t),Math.floor(Math.random()*w)!==0&&E+1<Z||Ce++):($t.slotOffset=-G.car.riders[0].slotOffset,G.car.riders.push($t),Ce++),$t.state="RIDING",$t.liftId=G.lid,$t.carrier=G.car}else if(E<Et){const G=W,d=[0,...W],gt=dt?G[E%G.length]:d[E%d.length],Ht=hn(gt,dt);$t.state="SKIING",$t.route=Ht,$t.centerDecided=!1;const me=E*.6180339887%1*Ht.totalLen*.88;$t.dist=Ht.isCenterBound&&Ht.centerDecisionDist>0?Math.min(me,Ht.centerDecisionDist*.95):me}else{const G=W[E%W.length];$t.state="QUEUE",$t.liftId=G,$t.queueSnap=!0,ue[G].push($t)}Ue.push($t)}for(const E of c)be(E,ue[E.id]);et.stdBodyGeo.setAttribute("aHelmetColor",new rs(qt,3)),et.aeroBodyGeo.setAttribute("aHelmetColor",new rs(Bt,3)),et.snbBodyGeo.setAttribute("aHelmetColor",new rs(re,3));for(const E of[On,Un,Ze,Yn,ti])E.instanceColor&&(E.instanceColor.needsUpdate=!0);const qe=new y,Mn=new y,kn=new y,Kn=new y,li=new y,Oe=new y,Fn=new y,_i=new y,oi={leftW:.5,rightW:.5,segIdx:0},Ei={leftW:.5,rightW:.5,segIdx:0},si={segIdx:0,dist:0,t:0},Li={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function Bi(E,rt,_t,dt,mt=oi,Yt=null,se=-1){const xt=E.cumLens,Ut=xt.length-1,Nt=Math.max(0,Math.min(E.totalLen,rt));let Vt=0,Dt=Ut;if(se>=0&&se<Ut&&Nt>=xt[se]){const oe=Math.min(Ut-1,se+3);let we=!1;for(let $t=se;$t<=oe;$t++)if(Nt<=xt[$t+1]||$t===Ut-1){Vt=$t,Dt=$t+1,we=!0;break}if(!we)for(;Vt+1<Dt;){const $t=Vt+Dt>>1;xt[$t]<=Nt?Vt=$t:Dt=$t}}else for(;Vt+1<Dt;){const oe=Vt+Dt>>1;xt[oe]<=Nt?Vt=oe:Dt=oe}const le=Math.max(xt[Dt]-xt[Vt],1e-5),Kt=(Nt-xt[Vt])/le;if(_t.lerpVectors(E.pts[Vt],E.pts[Dt],Kt),dt.subVectors(E.pts[Dt],E.pts[Vt]).normalize(),mt.leftW=E.leftWidths[Vt]*(1-Kt)+E.leftWidths[Dt]*Kt,mt.rightW=E.rightWidths[Vt]*(1-Kt)+E.rightWidths[Dt]*Kt,mt.segIdx=Vt,Yt&&E.rightX){const oe=E.rightX[Vt]*(1-Kt)+E.rightX[Dt]*Kt,we=E.rightZ[Vt]*(1-Kt)+E.rightZ[Dt]*Kt,$t=Math.hypot(oe,we)||1;Yt.set(oe/$t,0,we/$t)}return .5*(mt.leftW+mt.rightW)}function ys(E,rt,_t,dt,mt=si){const Yt=E.pts,se=E.cumLens,xt=Yt.length-2,Ut=Math.max(0,Math.min(xt,dt)),Nt=Math.min(xt,Ut+2);let Vt=Ut,Dt=1/0,le=0;for(let oe=Ut;oe<=Nt;oe++){const we=Yt[oe].x,$t=Yt[oe].z,I=Yt[oe+1].x-we,Z=Yt[oe+1].z-$t,Et=I*I+Z*Z,G=Et>1e-8?Math.max(0,Math.min(1,((rt-we)*I+(_t-$t)*Z)/Et)):0,d=we+I*G-rt,gt=$t+Z*G-_t,Ht=d*d+gt*gt;Ht<=Dt&&(Dt=Ht,Vt=oe,le=G)}const Kt=se[Vt+1]-se[Vt];return mt.segIdx=Vt,mt.t=le,mt.dist=se[Vt]+le*Kt,mt}function us(E,rt,_t,dt,mt,Yt=Li){const se=Math.min(1,Math.min(_t/3.2,(rt.totalLen-_t)/3.2)),xt=Ji(.08,.35,dt),Ut=.5*(mt.rightW-mt.leftW),Nt=ie.clamp(E.laneBias+E.driftAmp*Math.sin(_t*E.driftFreq+E.driftPhase),-.82,.82),Vt=(Ut+Nt*dt*.68)*xt*se,Dt=Math.max(0,mt.leftW-.16)*se*xt,le=Math.max(0,mt.rightW-.16)*se*xt;return Yt.lat=ie.clamp(Vt,-Dt,le),Yt.maxLeft=Dt,Yt.maxRight=le,Yt.edgeFade=se,Yt.narrowScale=xt,Yt}const Bo=[];for(const E of(a==null?void 0:a.huts)||[]){const rt=E.yaw||0,_t=Math.cos(rt),dt=Math.sin(rt),mt=E.length_u*.5+.24,Yt=E.width_u*.5+.24,se=Math.hypot(mt,Yt);if(Bo.push({x:E.pos[0],z:E.pos[2],cos:_t,sin:dt,halfL:mt,halfW:Yt,minX:E.pos[0]-se,maxX:E.pos[0]+se,minZ:E.pos[2]-se,maxZ:E.pos[2]+se}),E.roof_style==="inverted"){const xt=E.length_u*.48+.23-.03,Ut=-E.width_u*.08,Nt=E.pos[0]+xt*_t+Ut*dt,Vt=E.pos[2]-xt*dt+Ut*_t,Dt=.23+.22,le=E.width_u*.36+.22,Kt=Math.hypot(Dt,le);Bo.push({x:Nt,z:Vt,cos:_t,sin:dt,halfL:Dt,halfW:le,minX:Nt-Kt,maxX:Nt+Kt,minZ:Vt-Kt,maxZ:Vt+Kt})}}function yi(E){for(let rt=0;rt<Bo.length;rt++){const _t=Bo[rt];if(E.x<_t.minX||E.x>_t.maxX||E.z<_t.minZ||E.z>_t.maxZ)continue;const dt=E.x-_t.x,mt=E.z-_t.z,Yt=dt*_t.cos-mt*_t.sin,se=dt*_t.sin+mt*_t.cos,xt=_t.halfL-Math.abs(Yt),Ut=_t.halfW-Math.abs(se);if(xt>0&&Ut>0){let Nt=Yt,Vt=se;xt<Ut?Nt=Yt>=0?_t.halfL:-_t.halfL:Vt=se>=0?_t.halfW:-_t.halfW,E.x=_t.x+Nt*_t.cos+Vt*_t.sin,E.z=_t.z-Nt*_t.sin+Vt*_t.cos}}}function Ir(E,rt,_t,dt,mt,Yt,se){const xt=E+_t*mt,Ut=rt+dt*mt;for(let Nt=0;Nt<Lt.length;Nt++){const Vt=Lt[Nt];if(xt<Vt.minX||xt>Vt.maxX||Ut<Vt.minZ||Ut>Vt.maxZ)continue;const Dt=xt-Vt.ax,le=Ut-Vt.az,Kt=Dt*Vt.ux+le*Vt.uz;if(Kt<2.5||Kt>Vt.len-2.5)continue;const oe=-Vt.uz,we=Vt.ux,$t=oe*_t+we*dt;if(Math.abs($t)<=.25)continue;const I=Dt*oe+le*we,Z=Math.abs(I);if(Z>=1.15)continue;const Et=(1.15-Z)*.95;let G;if(Z>=.15)G=I>=0?1:-1;else{const gt=$t>=0?se-mt:mt+Yt,Ht=$t>=0?mt+Yt:se-mt;G=gt>=Ht?1:-1}const d=G*($t>=0?1:-1)*Et;return ie.clamp(mt+d,-Yt,se)}return mt}const Wn=new y,ci=new y,Ii=new y,Gi=new y,wn=new y,Xn=new y,Rn=new y,ri=new y,la=new y,ks=new mi,hs=new ts(0,0,0,"YXZ"),Go=new y(1,1,1),ds=new Ye,ui={y:0,pitch:0,terrainRoll:0};function ws(E,rt,_t,dt=ui){const mt=Math.sin(_t),Yt=Math.cos(_t),se=Yt,xt=-mt,Ut=e(E,rt),Nt=e(E+mt*.16,rt+Yt*.16),Vt=e(E-mt*.16,rt-Yt*.16),Dt=e(E+se*.048,rt+xt*.048),le=e(E-se*.048,rt-xt*.048);return dt.pitch=Math.atan2(Vt-Nt,.32),dt.terrainRoll=Math.atan2(Dt-le,.096),dt.y=Math.max(Ut,.5*(Nt+Vt),.5*(le+Dt))+.016,dt}for(const E of c){if(E.midCableU=-1,E.midApproachRoute=($.get(E.id)||[]).find(xt=>xt.to_mid_station)||null,!((zs=E.midStation)!=null&&zs.board_pos))continue;const[rt,,_t]=E.midStation.board_pos,dt=E.upCable.samples,mt=E.upCable.cumLens;let Yt=1/0,se=0;for(let xt=0;xt<dt.length;xt++){const Ut=dt[xt].x-rt,Nt=dt[xt].z-_t,Vt=Ut*Ut+Nt*Nt;Vt<Yt&&(Yt=Vt,se=xt)}E.midCableU=mt[se]/Math.max(E.upCable.totalLen,1e-4)}function ko(E,rt,_t){if(rt===0||!E.midApproachRoute){const Yt=Math.max(.02,E.midCableU-4e-4);h(E.upCable,Yt,Ii,Gi);const se=Math.hypot(Gi.x,Gi.z)||1,xt=Gi.x/se,Ut=Gi.z/se;return _t.set(Ii.x,e(Ii.x,Ii.z),Ii.z),Math.atan2(xt,Ut)}const dt=E.midApproachRoute,mt=Math.max(.5,dt.totalLen-.35-(rt-1)*.32);return Bi(dt,mt,qe,Mn),_t.set(qe.x,e(qe.x,qe.z),qe.z),Math.atan2(Mn.x,Mn.z)}function ki(E,rt,_t){const dt=E.upCable.samples[0];return wn.subVectors(E.upCable.samples[1],dt).normalize(),Xn.set(-wn.z,0,wn.x).normalize(),_t.copy(dt).addScaledVector(wn,E.boardOffsetU).addScaledVector(Xn,rt),Math.atan2(wn.x,wn.z)}function Mo(E,rt,_t,dt,mt=null){if(!s||E.isGhost)return;if(!E.hasLastTrail){E.lastTrailPos.copy(E.pos),E.lastTrailWidth=rt,E.lastTrailSlip=0,E.lastTrailAlpha=0,E.lastTrailBirth=dt,E.hasLastTrail=!0,E.hasLastTrailEdge=!1;return}const Yt=E.pos.x-E.lastTrailPos.x,se=E.pos.z-E.lastTrailPos.z,xt=Yt*Yt+se*se;if(xt>=.045){if(xt>3.5*3.5){E.lastTrailPos.copy(E.pos),E.lastTrailWidth=rt,E.lastTrailSlip=0,E.lastTrailAlpha=0,E.lastTrailBirth=dt,E.hasLastTrailEdge=!1;return}const Ut=Math.atan2(Yt,se),Nt=Math.min(Math.abs(Rs(E.yaw-Ut)),Math.PI*.5),Vt=Math.sin(Nt),Dt=Math.cos(Nt),le=Math.abs(E.roll),Kt=E.isSnowboarder?.38:.36,oe=Math.max(rt,Math.min(E.isSnowboarder?.4:.38,rt*Dt+Kt*Vt+le*.05)),we=Math.min(1,Vt*1.35+le*.25),$t=s.addTrailSegment(E.lastTrailPos.x,E.lastTrailPos.y,E.lastTrailPos.z,E.pos.x,E.pos.y,E.pos.z,E.lastTrailWidth,oe,E.lastTrailAlpha,_t,E.lastTrailBirth,dt,E.isSnowboarder,E.lastTrailSlip,we,E.hasLastTrailEdge?E.lastTrailLeft:null,E.hasLastTrailEdge?E.lastTrailRight:null,E.lastTrailLeft,E.lastTrailRight,mt);E.lastTrailPos.copy(E.pos),E.lastTrailWidth=oe,E.lastTrailSlip=we,E.lastTrailAlpha=_t,E.lastTrailBirth=dt,E.hasLastTrailEdge=!!$t}}const ca=r?r.maxDist:0,vl=ca*ca;function ua(E,rt,_t,dt,mt,Yt,se=0,xt=.25){if(!r||!dt||E.isGhost)return;const Ut=E.pos.x-dt.x,Nt=E.pos.y-dt.y,Vt=E.pos.z-dt.z;if(Ut*Ut+Nt*Nt+Vt*Vt>vl)return;const Dt=se>0?Ji(.55,1.3,mt):Ji(.92,1.78,mt),le=se>0?1:Ji(.07,.22,xt),Kt=Math.pow(Dt,1.35)*(.12+.88*le),oe=Yt+Math.abs(E.roll)*.65,we=se>0?Math.max(.75,Ji(.15,.65,oe)):Math.pow(Ji(.24,.78,oe),1.45),$t=Kt*(.04+1.25*we+se*.75);if($t<.1)return;E.sprayAccum+=rt*(26+84*$t),E.sprayAccum>10&&(E.sprayAccum=10);const I=Math.floor(E.sprayAccum);if(I<=0)return;E.sprayAccum-=I;const Z=Math.sin(E.yaw),Et=Math.cos(E.yaw),G=Et,d=-Z,gt=Math.cos(E.skiPitch),Ht=Math.sin(E.skiPitch),me=-gt*Z,De=Ht,gn=-gt*Et,nt=E.isSnowboarder?.178:.155,ve=Math.min(1.6,mt/1.35);for(let ae=0;ae<I;ae++){const Ee=(ae+.5)/I,Re=mt*rt*Ee,Ge=_t-rt*Ee,an=nt+Math.random()*.018+Re,ln=E.isSnowboarder?(Math.random()-.5)*.075:((ae&1)===0?-.034:.034)+(Math.random()-.5)*.018,cn=E.pos.x+me*an+G*ln,Fe=E.pos.z+gn*an+d*ln,ke=e(cn,Fe)+.008,Je=(.14+Math.random()*.14+.18*$t)*ve,Pn=(Math.random()-.5)*.03,Ne=me*Je+G*Pn,fn=De*Je,Vn=gn*Je+d*Pn,Ti=.03+.024*Math.min(1.2,$t),vi=.26+.28*Math.min(1.2,$t),bn=Math.min(.64,.28+.34*$t);r.emit(cn,ke,Fe,Ne,fn,Vn,Ti,vi,bn,Ge)}}let es="winter";function Ur(E=null,rt=-1){if(!Ve)return;let _t=!1;for(let dt=0;dt<O.length;dt++){const mt=O[dt],Yt=(mt.baseU+Ve.phase)%1;Yt<mt.prevU&&(mt.side=mt.side==="up"?"down":"up"),mt.prevU=Yt;const se=mt.side==="up"?Ve.upCable:Ve.downCable;if(h(se,Yt,Wn,ci),mt.pos.set(Wn.x,Wn.y-.688,Wn.z),!(mt.id===rt||!E||E.isInForestView(Wn,2.5))){mt.wasVisible&&(Hn.setMatrixAt(mt.slot,$n),mt.wasVisible=!1,_t=!0),E&&E.stats.skiersCulled++;continue}mt.wasVisible=!0,E&&E.stats.skiersVisible++,mt.yaw=Math.atan2(ci.x,ci.z),hs.set(0,mt.yaw,0,"YXZ"),ks.setFromEuler(hs),ds.compose(mt.pos,ks,Go),Hn.setMatrixAt(mt.slot,ds),_t=!0}_t&&(Hn.instanceMatrix.needsUpdate=!0)}function Fr(E){es=E==="summer"?"summer":"winter";const rt=es==="summer";if(On.visible=!rt,Un.visible=!rt,Ze.visible=!rt,Yn.visible=!rt,ti.visible=!rt,pn.visible=!rt,mn.visible=!rt,xn.visible=!rt,_n.visible=!rt,tn.visible=!rt,Hn.visible=rt,rt&&Ve)for(let _t=0;_t<O.length;_t++)O[_t].wasVisible=!1,O[_t].prevU=(O[_t].baseU+Ve.phase)%1;else for(let _t=0;_t<Ue.length;_t++)Ue[_t].wasVisible=!1}function ha(E,rt=0,_t=null,dt=null,mt=-1){var Z,Et;if(es==="summer"){Ur(dt,mt);return}let Yt=!1,se=!1,xt=!1,Ut=!1,Nt=!1,Vt=!1,Dt=!1,le=!1,Kt=!1,oe=!1;const we=(G,d)=>{if(G.isGhost){G.isSnowboarder?(mn.setMatrixAt(G.gearSlot,d),Dt=!0):(pn.setMatrixAt(G.gearSlot,d),Vt=!0);return}G.isSnowboarder?(Un.setMatrixAt(G.gearSlot,d),se=!0):(On.setMatrixAt(G.gearSlot,d),Yt=!0)},$t=(G,d,gt)=>{if(G.isGhost){G.role==="snb"?(tn.setMatrixAt(G.modelSlot,d),oe=!0):G.role==="aero"?(_n.setMatrixAt(G.modelSlot,d),Kt=!0):(xn.setMatrixAt(G.modelSlot,d),le=!0);return}G.role==="snb"?(ti.setMatrixAt(G.modelSlot,d),Ie[G.modelSlot]=gt,Nt=!0):G.role==="aero"?(Yn.setMatrixAt(G.modelSlot,d),fe[G.modelSlot]=gt,Ut=!0):(Ze.setMatrixAt(G.modelSlot,d),ne[G.modelSlot]=gt,xt=!0)},I=G=>{we(G,$n),$t(G,$n,0)};for(const G of c)for(const d of G.carriers)d.isOccupied=!1;for(const G of c){if(!G.active)continue;const d=ue[G.id],gt=te[G.id],Ht=G.midCableU;if(!(d.length===0&&gt.length===0))for(const me of G.carriers){if(me.side!=="up"||me.riders.length>0)continue;const De=u(G,me,Wn,ci),gn=Math.min(.028,(G.isChair?.85:.28)/Math.max(1,G.upCable.totalLen));if(d.length>0&&(G.isChair?De<.045:De>=G.boardU&&De<=G.boardU+gn)){if(G.isChair){const nt=d.shift();nt.state="RIDING",nt.liftId=G.id,nt.carrier=me,nt.slotOffset=0,nt.posInitialized=!1,nt.hasLastTrail=!1,nt.queueSnap=!1,me.riders.push(nt)}else if(be(G,d),G.tbarBatch.riders.length>0){const nt=G.tbarBatch.riders[0];ki(G,G.tbarBatch.slots[0],Rn);const ve=Math.hypot(nt.pos.x-Rn.x,nt.pos.z-Rn.z);if(nt.queueSnap||ve<.42){let Ee=1;if(G.tbarBatch.riders.length===2&&d.length>=2){const Re=G.tbarBatch.riders[1];ki(G,G.tbarBatch.slots[1],Rn);const Ge=Math.hypot(Re.pos.x-Rn.x,Re.pos.z-Rn.z),an=Re.queueSnap||Ge<.65;if(!an&&De<G.boardU+gn*.78)continue;an&&(Ee=2)}for(let Re=0;Re<Ee&&d.length>0;Re++){const Ge=d.shift();Ge.state="RIDING",Ge.liftId=G.id,Ge.carrier=me,Ge.slotOffset=G.tbarBatch.slots[Re],Ge.posInitialized=!1,Ge.hasLastTrail=!1,Ge.queueSnap=!1,me.riders.push(Ge)}G.tbarBatch.riders.length=0,G.tbarBatch.slots.length=0,G.tbarBatch.soloLocked=!1,be(G,d)}}}else if(gt.length>0&&Ht>0&&De>=Ht-6e-4&&De<=Ht+.0011){const nt=gt[0];ko(G,0,Rn);const ve=Math.hypot(nt.pos.x-Rn.x,nt.pos.z-Rn.z);if(nt.queueSnap||ve<.25){const ae=gt.shift();ae.state="RIDING",ae.liftId=G.id,ae.carrier=me,ae.slotOffset=0,ae.posInitialized=!1,ae.hasLastTrail=!1,ae.queueSnap=!1,me.riders.push(ae)}}if(d.length===0&&gt.length===0)break}}for(let G=0;G<Ue.length;G++){const d=Ue[G],gt=d.id===mt;let Ht=!0,me=0,De=d.yaw,gn=0;if(d.state==="QUEUE"){const nt=c[d.liftId],ve=ue[d.liftId];be(nt,ve);const ae=Math.max(0,ve.indexOf(d)),Ee=nt.upCable.samples[0];wn.subVectors(nt.upCable.samples[1],Ee).normalize(),Xn.set(-wn.z,0,wn.x).normalize();let Re=Math.atan2(wn.x,wn.z);const Ge=nt.isChair?-1:nt.tbarBatch.riders.indexOf(d);if(nt.isChair)Rn.copy(Ee).addScaledVector(wn,-.35-ae*.22).addScaledVector(Xn,ae%2===0?-.07:.07);else if(Ge>=0)Rn.copy(Ee).addScaledVector(wn,nt.boardOffsetU).addScaledVector(Xn,nt.tbarBatch.slots[Ge]);else{const Fe=Math.max(0,ae-nt.tbarBatch.riders.length);if(nt.id===3){const ke=Math.floor(Fe/2),Je=Fe%2,Pn=nt.boardOffsetU+.33+ke*.3,Ne=.44+ke*.055+(Je===0?-.1:.1);Rn.copy(Ee).addScaledVector(wn,Pn).addScaledVector(Xn,Ne),Re=ke===0?Math.atan2(-wn.x*.62-Xn.x*.78,-wn.z*.62-Xn.z*.78):Math.atan2(-wn.x*.96-Xn.x*.28,-wn.z*.96-Xn.z*.28)}else if(nt.id===2){const ke=Math.floor(Fe/2),Je=Fe%2,Pn=-(.78+ke*.34),Ne=nt.boardOffsetU+.08+ke*.09+(Je===0?.13:-.13);Rn.copy(Ee).addScaledVector(wn,Ne).addScaledVector(Xn,Pn),Re=ke===0?Math.atan2(wn.x*.55+Xn.x*.84,wn.z*.55+Xn.z*.84):Math.atan2(wn.x*.22+Xn.x*.97,wn.z*.22+Xn.z*.97)}else if(nt.id===8){const ke=Math.floor(Fe/2),Je=Fe%2,Pn=-(.52+ke*.22),Ne=nt.boardOffsetU+(Je===0?.09:-.09)-ke*.18;Rn.copy(Ee).addScaledVector(wn,Ne).addScaledVector(Xn,Pn),Re=Math.atan2(wn.x*.84+Xn.x*.54,wn.z*.84+Xn.z*.54)}else{const ke=nt.id===5,Je=ke?-1:1,Pn=ke?.68:.52,Ne=Math.floor(Fe/2),fn=Fe%2,Vn=Je*(Pn+Ne*.24),Ti=nt.boardOffsetU+(fn===0?.09:-.09)-Ne*.025;Rn.copy(Ee).addScaledVector(wn,Ti).addScaledVector(Xn,Vn),Re=Math.atan2(wn.x*.88-Je*Xn.x*.48,wn.z*.88-Je*Xn.z*.48)}}const an=Rn.x-d.pos.x,ln=Rn.z-d.pos.z,cn=Math.hypot(an,ln);if(d.queueSnap||cn<.012)d.pos.copy(Rn),d.yaw=Re,d.queueSnap=!1;else if(nt.isChair){const Fe=Math.min(1,E*6);d.pos.lerp(Rn,Fe),d.yaw=dr(d.yaw,Re,Fe)}else{const Fe=Ge>=0?1.45:1.15,ke=Math.min(cn,E*Fe);d.pos.x+=an/cn*ke,d.pos.z+=ln/cn*ke,yi(d.pos),d.yaw=dr(d.yaw,Re,Math.min(1,E*7.5))}if(d.bodyYaw=d.yaw,d.roll=0,d.hasLastTrail=!1,Ht=gt||!dt||dt.isInVisualView(d.pos,1.2),Ht){ws(d.pos.x,d.pos.z,d.yaw),d.pos.y=ui.y,d.skiPitch=ui.pitch,d.terrainRoll=ui.terrainRoll;const Fe=nt.midStation;if(Fe!=null&&Fe.platform_pos){const[ke,,Je]=Fe.platform_pos,Pn=Fe.platform_width_u||1,Ne=Fe.platform_depth_u||.72,fn=Fe.platform_yaw??.29,Vn=d.pos.x-ke,Ti=d.pos.z-Je,vi=Math.cos(fn),bn=Math.sin(fn),ns=Vn*vi-Ti*bn,Vi=Vn*bn+Ti*vi;if(Math.abs(ns)<=Pn*.5+.04&&Math.abs(Vi)<=Ne*.5+.04){const Es=e(ke,Je)+.14;Es+.012>d.pos.y&&(d.pos.y=Es+.012,d.skiPitch=0,d.terrainRoll=0)}}}}else if(d.state==="QUEUE_MID"){const nt=c[d.liftId],ve=Math.max(0,te[d.liftId].indexOf(d)),ae=ko(nt,ve,Rn);if(d.queueSnap||d.pos.distanceToSquared(Rn)<1e-4)d.pos.copy(Rn),d.yaw=ae,d.queueSnap=!1;else{const Ee=Math.min(1,E*4.5);d.pos.lerp(Rn,Ee),d.yaw=dr(d.yaw,ae,Ee)}if(d.bodyYaw=d.yaw,d.roll=0,d.hasLastTrail=!1,Ht=gt||!dt||dt.isInVisualView(d.pos,1.2),Ht){ws(d.pos.x,d.pos.z,d.yaw),d.pos.y=ui.y,d.skiPitch=ui.pitch,d.terrainRoll=ui.terrainRoll;const Ee=nt.midStation;if(Ee!=null&&Ee.platform_pos){const[Re,,Ge]=Ee.platform_pos,an=Ee.platform_width_u||1,ln=Ee.platform_depth_u||.72,cn=Ee.platform_yaw??.29,Fe=d.pos.x-Re,ke=d.pos.z-Ge,Je=Math.cos(cn),Pn=Math.sin(cn),Ne=Fe*Je-ke*Pn,fn=Fe*Pn+ke*Je;if(Math.abs(Ne)<=an*.5+.04&&Math.abs(fn)<=ln*.5+.04){const Vn=e(Re,Ge)+.14;Vn+.012>d.pos.y&&(d.pos.y=Vn+.012,d.skiPitch=0,d.terrainRoll=0)}}}}else if(d.state==="RIDING"){const nt=c[d.liftId],ve=d.carrier,ae=u(nt,ve,Wn,ci);if(ae>nt.disembarkU)ve.riders=ve.riders.filter(Ee=>Ee!==d),d.carrier=null,d.state="SKIING",d.route=hn(d.isGhost?4:nt.id,d.isSnowboarder,d.isGhost),d.centerDecided=!1,d.dist=0,d.segIdx=0,d.slalomPhase=Math.random()*Math.PI*2,d.carvePhase=Math.random()*Math.PI*2,d.carveEffort=0,d.curSpeed=nt.isChair?d.desiredSpeed*.25:d.desiredSpeed*.55,d.pauseCooldown=10+Math.random()*20,d.hasLastTrail=!1,d.hasLastGrade=!1,rn(d),nt.isChair?(d.pos.set(Wn.x,e(Wn.x,Wn.z),Wn.z),d.moveYaw=Math.atan2(ci.x,ci.z),d.yaw=d.moveYaw,d.bodyYaw=d.moveYaw,d.posInitialized=!0,d.accelStart=.25,d.accelDuration=1.8,d.accelTimer=1.8,d.resumeBlend=.85):(d.moveYaw=d.yaw,d.posInitialized=!0,d.accelStart=.45,d.accelDuration=1.4,d.accelTimer=1,d.resumeBlend=.9),Ht=gt||!dt||dt.isInVisualView(d.pos,1.2);else if(Ht=gt||!dt||(nt.isChair?dt.isInForestView(Wn,2.5):dt.isInVisualView(Wn,1.8)),!Ht)d.pos.copy(Wn),d.hasLastTrail=!1;else if(nt.isChair){gn=1;const Ee=Math.atan2(ci.x,ci.z),Re=Math.sin(Ee),Ge=Math.cos(Ee);d.yaw=Ee,d.bodyYaw=Ee,De=d.isSnowboarder?Ee+Math.PI*.47:Ee,d.skiPitch=d.isSnowboarder?.05:.18,d.terrainRoll=d.isSnowboarder?.22:0,d.roll=0,d.pos.set(Wn.x+Re*.072,Wn.y-.635,Wn.z+Ge*.072),la.set(Wn.x,Wn.y-.688,Wn.z),d.hasLastTrail=!1}else{const Ee=Ji(nt.boardU,nt.boardU+.035,ae)*(1-Ji(nt.disembarkU-.015,nt.disembarkU,ae)),Re=L*Ee/nt.upCable.totalLen,Ge=Math.max(0,ae-Re);h(nt.upCable,Ge,Ii,Gi);const an=Math.hypot(Gi.x,Gi.z)||1,ln=Gi.x/an,cn=Gi.z/an,Fe=-cn,ke=ln,Je=Ii.x+Fe*d.slotOffset,Pn=Ii.z+ke*d.slotOffset;if(d.yaw=Math.atan2(ln,cn),d.bodyYaw=d.yaw,ws(Je,Pn,d.yaw),d.pos.set(Je,ui.y,Pn),d.skiPitch=ui.pitch,d.terrainRoll=ui.terrainRoll,d.roll=0,!ve.isOccupied){const Ne=Ii.x-ln*.055,fn=Ii.z-cn*.055,Vn=e(Ne,fn);ve.barPos.set(Ne,Vn+.19,fn),ve.barYaw=d.yaw,ve.isOccupied=!0}}}else if(d.state==="BRAKING"){const nt=d.route,ve=.7;d.stateTimer-=E;const ae=Math.max(0,Math.min(1,1-d.stateTimer/ve)),Ee=Ji(0,1,ae),Re=Math.max(.55,d.curSpeed)*.48*(1-Ee);d.pos.x+=Math.sin(d.moveYaw)*Re*E,d.pos.z+=Math.cos(d.moveYaw)*Re*E,ys(nt,d.pos.x,d.pos.z,d.segIdx,si),d.segIdx=si.segIdx,d.dist=Math.min(nt.totalLen-.5,Math.max(d.dist,si.dist));const Ge=d.pos.x,an=d.pos.z;Ht=gt||!dt||dt.isInVisualView(d.pos,1.2);const ln=Ht||!dt||dt.isInTrailView(d.pos,1.5);if(Ht||ln){d.yaw=dr(d.brakeStartYaw,d.brakeTargetYaw,Ee),d.bodyYaw=d.yaw;const cn=Math.sign(Rs(d.brakeTargetYaw-d.brakeStartYaw))||1;if(d.roll=-cn*.34*Math.sin(ae*Math.PI),Ht){ws(Ge,an,d.yaw),d.pos.y=ui.y,d.skiPitch=ui.pitch,d.terrainRoll=ui.terrainRoll,Mo(d,d.isSnowboarder?.18:.14,.78,rt,d.moveYaw),n(Ge,an,ri);const Fe=Math.hypot(ri.x,ri.z);let ke=.85;if(Fe>.04){const Je=ri.x/Fe,Pn=ri.z/Fe;ke=Math.abs(Math.sin(d.yaw)*Pn-Math.cos(d.yaw)*Je)}ua(d,E,rt,_t,Math.max(.55,d.curSpeed)*Math.max(.25,1-Ee),ke,.55)}else d.pos.y=e(Ge,an)+.016,Mo(d,d.isSnowboarder?.18:.14,.78,rt,d.moveYaw),dt&&dt.stats.skiersTrailOnly++}else d.hasLastTrail=!1;d.stateTimer<=0&&(d.state="RESTING",d.stateTimer=3+Math.random()*2.5,d.yaw=d.brakeTargetYaw,d.bodyYaw=d.yaw,d.roll=0)}else if(d.state==="RESTING")d.stateTimer-=E,Ht=gt||!dt||dt.isInVisualView(d.pos,1.2),Ht&&(ws(d.pos.x,d.pos.z,d.yaw),d.pos.y=ui.y,d.skiPitch=ui.pitch,d.terrainRoll=ui.terrainRoll,d.roll=0,d.bodyYaw=d.yaw+Math.sin(rt*1.15+d.slalomPhase)*.18,d.isSnowboarder&&(me=-.045)),d.stateTimer<=0&&(d.state="SKIING",d.posInitialized=!0,d.moveYaw=d.preBrakeMoveYaw,d.resumeBlend=.9,d.accelStart=.12,d.accelDuration=2.6,d.accelTimer=2.6,d.pauseCooldown=28+Math.random()*26,d.hasLastTrail=!1,d.hasLastGrade=!1,d.curSpeed=d.desiredSpeed*.22,d.carveEffort=0);else{if(z&&X&&((Z=d.route)!=null&&Z.isCenterBound)&&!d.centerDecided&&d.dist>=d.route.centerDecisionDist){d.centerDecided=!0;const un=ue[1].length,Ai=ue[8].length,Ki=Ai<un?d.route.centerRoute2:un<Ai||Math.random()<.5?d.route.centerRoute1:d.route.centerRoute2;Ki&&Ki!==d.route&&(d.route=Ki)}const nt=d.route;if(!d.posInitialized){const un=Bi(nt,d.dist,kn,Kn,Ei,li),Ai=us(d,nt,d.dist,un,Ei,Li).lat;d.curLat=Ai,d.pos.set(kn.x+li.x*Ai,kn.y,kn.z+li.z*Ai),d.moveYaw=Math.atan2(Kn.x,Kn.z),d.yaw=d.moveYaw,d.bodyYaw=d.moveYaw,d.segIdx=Ei.segIdx,d.curSpeed=d.desiredSpeed*.85,d.carveEffort=0,d.hasLastGrade=!1,d.posInitialized=!0}const ve=nt.pts.length-2;for(;d.segIdx<ve&&d.dist>=nt.cumLens[d.segIdx+1];)d.segIdx++;const ae=Math.max(0,Math.min(ve,d.segIdx)),Ee=Math.max(nt.cumLens[ae+1]-nt.cumLens[ae],1e-5),Re=Math.max(0,Math.min(1,(d.dist-nt.cumLens[ae])/Ee)),Ge=nt.leftWidths[ae]+(nt.leftWidths[ae+1]-nt.leftWidths[ae])*Re,an=nt.rightWidths[ae]+(nt.rightWidths[ae+1]-nt.rightWidths[ae])*Re,ln=.5*(Ge+an),cn=nt.pts[ae].x+(nt.pts[ae+1].x-nt.pts[ae].x)*Re,Fe=nt.pts[ae].y+(nt.pts[ae+1].y-nt.pts[ae].y)*Re,ke=nt.pts[ae].z+(nt.pts[ae+1].z-nt.pts[ae].z)*Re,Je=nt.rightX[ae]+(nt.rightX[ae+1]-nt.rightX[ae])*Re,Pn=nt.rightZ[ae]+(nt.rightZ[ae+1]-nt.rightZ[ae])*Re,Ne=(d.pos.x-cn)*Je+(d.pos.z-ke)*Pn,fn=Math.min(1,d.dist/3.2),Vn=Math.min(1,(nt.totalLen-d.dist)/5.5),Ti=Ji(.26,.72,ln)*fn*Vn,vi=ln<.28||nt.totalLen-d.dist<4.5?.85:Math.min(3.1,1.45+ln*.38+d.turnHold*.18),bn=Math.min(nt.totalLen,d.dist+vi),ns=Bi(nt,bn,Oe,Fn,oi,_i,d.segIdx),Vi=Math.min(Ge,oi.leftW),Es=Math.min(an,oi.rightW),is=us(d,nt,bn,ns,oi,Li);let io=is.lat;d.avoidLiftTrack&&bn>2.8&&nt.totalLen-bn>2.8&&ln>.35&&(io=Ir(Oe.x,Oe.z,_i.x,_i.z,io,is.maxLeft,is.maxRight)),d.curLat=io;const Vs=Oe.x+_i.x*io,Gr=Oe.z+_i.z*io,So=Math.atan2(Vs-d.pos.x,Gr-d.pos.z),Ui=Math.max(0,-Fn.y),fa=.45+Ui*4.8,so=Math.max(0,(fa-d.desiredSpeed)/Math.max(.45,d.desiredSpeed)),Eu=Math.max(0,(d.curSpeed-d.desiredSpeed*.88)/Math.max(.4,d.desiredSpeed)),Sf=d.isAero?.55:1,yf=ie.clamp((.12*d.swivelTrait+so*.78+Eu*1.15)*Sf,0,1)*Ti;d.carveEffort+=(yf-d.carveEffort)*Math.min(1,E*3.2);const wf=ln<.8?1.35:1,bf=d.turnHold>1.5&&d.curSpeed<d.desiredSpeed*.56?1.65:1,Ef=(.7+d.traverseFreq*1.15)*(.72+.55*d.carveEffort)*wf*bf;d.carvePhase+=E*Ef;let Vo=Math.sin(d.carvePhase);const Tf=-Math.max(0,Vi-.24),Af=Math.max(0,Es-.24),Tu=.58+Math.max(0,1.2-d.turnAgility)*.45,pa=ie.clamp((Af-Ne)/Tu,0,1),ma=ie.clamp((Ne-Tf)/Tu,0,1);Vo>.08&&pa<.35?(d.carvePhase+=E*(4.6+3.2*(1-pa)),Vo=Math.sin(d.carvePhase)):Vo<-.08&&ma<.35&&(d.carvePhase+=E*(4.6+3.2*(1-ma)),Vo=Math.sin(d.carvePhase));const Au=Vo*(1+d.turnHold)/(1+d.turnHold*Math.abs(Vo)),Cf=Au>=0?pa:ma,Ml=-Au*(d.maxTraverseRad*d.carveEffort)*Cf,Cu=Math.atan2(Fn.x,Fn.z),Sl=Rs(So-Cu),Ru=Math.min(1.36,d.maxTraverseRad+.04),Rf=ie.clamp(Sl+Ml,Math.min(-Ru,Sl),Math.max(Ru,Sl)),Pf=Rs(Cu+Rf),yl=Rs(Pf-d.moveYaw),Pu=Math.abs(yl),Du=ln<.3||d.dist<2.2||nt.totalLen-d.dist<4.5||pa<.15||ma<.15,Lu=2.9*d.turnAgility,Iu=Du?Math.max(Lu,4.2):Lu,Uu=Pu>.8?Math.max(Iu,5.6):Iu,Df=Du?7.5:2.2+4.8*d.turnAgility,wl=ie.clamp(yl*Math.min(1,E*Df),-Uu*E,Uu*E);d.moveYaw=Rs(d.moveYaw+wl);const Fu=Math.abs(wl)/Math.max(E,1e-4),bl=Math.sin(d.moveYaw),El=Math.cos(d.moveYaw);d.pos.y=Fe,Ht=gt||!dt||dt.isInVisualView(d.pos,1.2);const Lf=Ht||!dt||dt.isInTrailView(d.pos,1.5),If=Math.hypot(Fn.x,Fn.z)||1,Nu=ie.clamp((bl*Fn.x+El*Fn.z)/If,-1,1),ga=d.hasLastGrade?d.lastGrade:Fn.y,Uf=d.hasLastGrade?ga<0?-ga:0:Fn.y<0?-Fn.y*Math.max(0,Nu):0,Tl=ga>0?ga:0,Ff=4.4*Uf,Nf=6.5*Tl,zu=1-Math.max(0,Nu),zf=((.72+d.skidFactor*1.05)*zu+(.14+d.skidFactor*.95)*Math.min(2.6,Fu))*d.curSpeed,Of=(.34+.17*d.curSpeed)*d.curSpeed,Ou=Tl>.01?d.desiredSpeed*Math.max(.24,1-Ji(.01,.2,Tl)*.76):d.desiredSpeed*.62*(1-zu*.45),Bf=d.curSpeed<Ou?(Ou-d.curSpeed)*1.4:0;d.curSpeed=ie.clamp(d.curSpeed+(Ff+Bf-Nf-Of-zf)*E,.2,2.4);const Gf=Math.max(.25,1-Ji(.58,1.48,Pu)*.75),kf=nt.to_lift===3?Math.floor(Math.max(0,ue[3].length-2)/2):0,Al=nt.to_mid_station?Math.max(nt.totalLen-4.2,nt.totalLen-(te[nt.to_lift].length>0?.35+(te[nt.to_lift].length-1)*.32:0)):nt.to_lift===3?Math.max(nt.totalLen-4,nt.totalLen-kf*.3):nt.totalLen,Vf=.5+.5*Ji(0,2.4,Al-d.dist);let Bu=1;if(d.accelTimer>0){d.accelTimer=Math.max(0,d.accelTimer-E);const un=1-d.accelTimer/Math.max(.01,d.accelDuration);Bu=d.accelStart+(1-d.accelStart)*Ji(0,1,un)}const _a=d.curSpeed*Gf*Vf*Bu;if(d.pos.x+=bl*_a*E,d.pos.z+=El*_a*E,ys(nt,d.pos.x,d.pos.z,d.segIdx,si),d.segIdx=si.segIdx,d.dist=Math.max(d.dist+_a*E*.1,Math.min(nt.totalLen,si.dist)),ln<.28||Ne<-Ge||Ne>an){const un=d.segIdx,Ai=si.t,Ki=nt.pts[un].x+(nt.pts[un+1].x-nt.pts[un].x)*Ai,Hs=nt.pts[un].z+(nt.pts[un+1].z-nt.pts[un].z)*Ai,yo=nt.rightX[un]+(nt.rightX[un+1]-nt.rightX[un])*Ai,Xo=nt.rightZ[un]+(nt.rightZ[un+1]-nt.rightZ[un])*Ai,Cl=nt.leftWidths[un]+(nt.leftWidths[un+1]-nt.leftWidths[un])*Ai,xa=nt.rightWidths[un]+(nt.rightWidths[un+1]-nt.rightWidths[un])*Ai,kr=d.pos.x-Ki,Ma=d.pos.z-Hs,oo=kr*yo+Ma*Xo,qo=-(Cl+.02),Yu=xa+.02;if(oo<qo||oo>Yu){const Zu=(ie.clamp(oo,qo,Yu)-oo)*Math.min(1,E*10);d.pos.x+=yo*Zu,d.pos.z+=Xo*Zu}}yi(d.pos);const Gu=nt.pts.length-1,va=nt.pts[Gu],ku=nt.pts[Gu-1],Vu=va.x-ku.x,Hu=va.z-ku.z,Hf=Math.hypot(Vu,Hu)||1,Wu=d.pos.x-va.x,Xu=d.pos.z-va.z,qu=Math.hypot(Wu,Xu),Wf=(Wu*Vu+Xu*Hu)/Hf>-.15,Xf=!nt.to_mid_station&&nt.to_lift!==3&&d.dist>Al-1.6&&(qu<.95||qu<1.8&&Wf);if(d.dist>=Al||Xf){if(d.hasLastTrail=!1,d.hasLastGrade=!1,d.posInitialized=!1,d.isGhost){d.state="QUEUE",d.liftId=4,d.queueSnap=!1,ue[4].push(d),be(c[4],ue[4]);continue}if(!d.isSnowboarder&&nt.to_mid_station&&((Et=c[nt.to_lift])!=null&&Et.midStation)){d.state="QUEUE_MID",d.liftId=nt.to_lift,d.queueSnap=!1,te[nt.to_lift].push(d);continue}let un=nt.to_lift;if(un===4)un=W[G%W.length];else if(d.isSnowboarder&&un===7)un=st[G%st.length];else if(d.id<Zt&&!d.isSnowboarder){const Ki=c[0].carriers.find(Hs=>Hs.side==="up"&&Hs.riders.length===0);if(Ki){d.state="RIDING",d.liftId=0,d.carrier=Ki,d.slotOffset=0,Ki.riders.push(d);continue}}d.state="QUEUE",d.liftId=un,d.queueSnap=!1,ue[un].push(d),be(c[un],ue[un]);continue}const Ho=d.pos.x,Wo=d.pos.z;if(d.resumeBlend>0&&(d.resumeBlend=Math.max(0,d.resumeBlend-E)),Ht||Lf){const un=d.isAero?.22:d.isSnowboarder?.62:.42+d.swivelTrait*.32,Ai=Ml*(.04+d.skidFactor*.85),Ki=ie.clamp(yl*un+Ai,-.65,.65),Hs=Rs(d.moveYaw+Ki);d.yaw=dr(d.yaw,Hs,Math.min(1,E*10)),d.bodyYaw=d.isSnowboarder?d.yaw:dr(d.moveYaw,d.yaw,.58);const yo=wl/Math.max(E,1e-4),Xo=ie.clamp((-yo*.55-Ml*.65)*d.rollGain,-.5,.5);d.roll+=(Xo-d.roll)*Math.min(1,E*9);const Cl=Math.abs(Rs(d.yaw-d.moveYaw)),xa=Math.min(1,Math.sin(Math.min(Cl,Math.PI*.5))*1.4+Math.abs(d.roll)*1.6);if(Ht){if(ln<.1){const oo=e(Ho,Wo);d.pos.y=Math.max(oo+.014,Fe);const qo=(nt.pts[ae+1].y-nt.pts[ae].y)/Ee;d.skiPitch=-Math.asin(ie.clamp(qo,-.5,.5)),d.terrainRoll=0}else ws(Ho,Wo,d.yaw),d.pos.y=ui.y,d.skiPitch=ui.pitch,d.terrainRoll=ui.terrainRoll;Mo(d,d.isSnowboarder?.15:.11,.34+xa*.35,rt,d.moveYaw),n(Ho,Wo,ri),d.lastGrade=-(ri.x*bl+ri.z*El)/Math.max(.2,ri.y),d.hasLastGrade=!0;const kr=Math.hypot(ri.x,ri.z);let Ma=Math.min(.65,Fu*.25);if(kr>.04){const oo=ri.x/kr,qo=ri.z/kr;Ma=Math.abs(Math.sin(d.yaw)*qo-Math.cos(d.yaw)*oo)}ua(d,E,rt,_t,_a,Ma,0,Ui)}else d.hasLastGrade=!1,d.pos.y=ln<.1?Math.max(e(Ho,Wo)+.014,Fe):e(Ho,Wo)+.016,Mo(d,d.isSnowboarder?.15:.11,.34+xa*.35,rt,d.moveYaw),dt&&dt.stats.skiersTrailOnly++}else d.hasLastGrade=!1,d.hasLastTrail=!1;if(d.pauseCooldown-=E,d.pauseCooldown<=0&&d.resumeBlend<=0&&ln>.35&&d.dist>5&&d.dist<nt.totalLen-16){const un=d.isAero?.012:.032;if(Math.random()<un*E&&(n(Ho,Wo,ri),Math.hypot(ri.x,ri.z)>.08)){const Ki=Math.atan2(ri.x,ri.z),Hs=Ki+Math.PI*.5,yo=Ki-Math.PI*.5,Xo=Math.abs(Rs(Hs-d.yaw))<=Math.abs(Rs(yo-d.yaw));d.preBrakeMoveYaw=d.moveYaw,d.brakeStartYaw=d.yaw,d.brakeTargetYaw=Xo?Hs:yo,d.state="BRAKING",d.stateTimer=.7}}}if(!Ht){d.wasVisible&&(I(d),d.wasVisible=!1),dt&&dt.stats.skiersCulled++;continue}d.wasVisible=!0,dt&&dt.stats.skiersVisible++,hs.set(d.skiPitch,gn?De:d.yaw,d.terrainRoll+d.roll*.25,"YXZ"),ks.setFromEuler(hs),ds.compose(d.pos,ks,Go),we(d,ds),hs.set(0,d.bodyYaw,d.roll*.65,"YXZ"),ks.setFromEuler(hs),gn?ds.compose(la,ks,Go):(Rn.set(d.pos.x,d.pos.y+me,d.pos.z),ds.compose(Rn,ks,Go)),$t(d,ds,gn)}Yt&&(On.instanceMatrix.needsUpdate=!0),se&&(Un.instanceMatrix.needsUpdate=!0),xt&&(Ze.instanceMatrix.needsUpdate=!0,Ae.needsUpdate=!0),Ut&&(Yn.instanceMatrix.needsUpdate=!0,he.needsUpdate=!0),Nt&&(ti.instanceMatrix.needsUpdate=!0,_e.needsUpdate=!0),Vt&&(pn.instanceMatrix.needsUpdate=!0),Dt&&(mn.instanceMatrix.needsUpdate=!0),le&&(xn.instanceMatrix.needsUpdate=!0),Kt&&(_n.instanceMatrix.needsUpdate=!0),oe&&(tn.instanceMatrix.needsUpdate=!0)}const da=new Fs(new y(0,35,0),320);for(const E of[On,Un,Ze,Yn,ti,pn,mn,xn,_n,tn,Hn])E.boundingSphere=da;const Ns=[Ze,Yn,ti,On,Un,xn,_n,tn,pn,mn,Hn];function xl(E,rt){return rt==null||rt<0?-1:E===Hn?es==="summer"&&rt<O.length?rt:-1:es==="summer"?-1:E===Ze?en.std[rt]??-1:E===Yn?en.aero[rt]??-1:E===ti?en.snb[rt]??-1:E===On?Bn[rt]??-1:E===Un?Gn[rt]??-1:E===xn?fi.std[rt]??-1:E===_n?fi.aero[rt]??-1:E===tn?fi.snb[rt]??-1:E===pn?$e[rt]??-1:E===mn?Zn[rt]??-1:-1}function Nr(){return es==="summer"?O:Ue}function zr(E){var _t,dt,mt;if(es==="summer")return O[E]?`Riding ${((_t=c[0])==null?void 0:_t.name)||"Lift"}`:"";const rt=Ue[E];return rt?rt.state==="RIDING"?`Riding ${((dt=c[rt.liftId])==null?void 0:dt.name)||"Lift"}`:rt.state==="QUEUE_MID"?"Waiting at 12-та станція":rt.state==="QUEUE"?`Queuing at ${((mt=c[rt.liftId])==null?void 0:mt.name)||"Lift"}`:rt.state==="BRAKING"?"Braking":rt.state==="RESTING"?"Resting":rt.isSnowboarder?"Snowboarding":"Skiing":""}return{group:Y,updateSkiers:ha,skiers:Ue,summerRiders:O,getActivePeople:Nr,setSeason:Fr,pickableMeshes:Ns,resolveSkierId:xl,getSkierStatus:zr}}function rd(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new fl(e);return o.colorSpace=zi,o}function qx(i,t,e=!1){const n=new bi,s=rd(.24),o=new bi,r=[],a=new zd({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let D=0;D<l;D++){const w=D/l*Math.PI*2+D%3*.19,S=165+D%5*45,N=new v0(a),H=90+D%4*35;N.scale.set(H*1.8,H*.55,1);const z=Math.cos(w)*S,X=Math.sin(w)*S,j=6+D%4*3.5;N.position.set(z,j,X),o.add(N),r.push({sp:N,x0:z,z0:X,phase:D*.7,speed:.14+D%3*.04})}n.add(o);const c=e?900:2200,u=new Float32Array(c*3),h=new Float32Array(c),p=new Float32Array(c),m=i*1.15,_=t*1.15;for(let D=0;D<c;D++)u[D*3+0]=(Math.random()-.5)*m,u[D*3+1]=2+Math.random()*88,u[D*3+2]=(Math.random()-.5)*_,h[D]=1.8+Math.random()*1.6,p[D]=Math.random()*Math.PI*2;const v=new Dn;v.setAttribute("position",new Te(u,3)),v.setAttribute("aVel",new Te(h,1)),v.setAttribute("aPhase",new Te(p,1));const g={value:0},f={value:new y(m,90,_)},T=new Bd({map:rd(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});T.customProgramCacheKey=()=>"winter_snow_gpu_v1",T.onBeforeCompile=D=>{D.uniforms.uTime=g,D.uniforms.uSnowSpan=f,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const C=new Gd(v,T);C.frustumCulled=!1,n.add(C);let x=0;function F(D){x+=D;for(const w of r)w.sp.position.x=w.x0+Math.sin(x*w.speed+w.phase)*14,w.sp.position.z=w.z0+Math.cos(x*w.speed*.8+w.phase)*10;g.value=x}function U(D,w,S){D&&a.color.copy(D),typeof S=="number"&&(a.opacity=S),w&&T.color.copy(w)}function L(D){const w=Math.max(0,Math.min(1,D));T.opacity=.78*w,C.visible=w>.005}return{group:n,updateAtmosphere:F,setTimeColors:U,setSnowOpacity:L}}const Yx=`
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
`,Zx=`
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
`;function jx(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),r=new Float32Array(n*2),a=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n);a.fill(-1e3);const h=new Uint16Array(s);for(let z=0;z<e;z++){const X=z*4,j=z*6;h[j]=X,h[j+1]=X+1,h[j+2]=X+2,h[j+3]=X,h[j+4]=X+2,h[j+5]=X+3}const p=new Dn,m=new Te(o,3);m.setUsage(Os);const _=new Te(r,2);_.setUsage(Os);const v=new Te(a,1);v.setUsage(Os);const g=new Te(l,1);g.setUsage(Os);const f=new Te(c,1);f.setUsage(Os);const T=new Te(u,1);T.setUsage(Os),p.setAttribute("position",m),p.setAttribute("aUvW",_),p.setAttribute("aBirth",v),p.setAttribute("aAlpha",g),p.setAttribute("aMode",f),p.setAttribute("aSlip",T),p.setIndex(new Te(h,1)),p.boundingSphere=new Fs(new y(0,30,0),340);const C=new Zi({vertexShader:Yx,fragmentShader:Zx,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!1,blending:ud,blendEquation:Ks,blendSrc:cl,blendDst:ea,blendEquationAlpha:Ks,blendSrcAlpha:hd,blendDstAlpha:ea,depthTest:!0,depthWrite:!1,side:Ds,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),x=new ye(p,C);x.name="CarvedSkiTrails",x.frustumCulled=!1,x.renderOrder=-1;let F=0,U=-1,L=0;const D=[m,_,v,g,f,T];function w(z,X,j,W){return t?t(z,X)+.014+W:j+.014}function S(z,X,j,W,st,q,K,Mt,It,jt,ce,ct,Gt=!1,it=0,tt=0,ut=null,Tt=null,Pt=null,zt=null,ft=null){const Ot=W-z,P=q-j,J=Math.hypot(Ot,P);if(J<.02||J>3.5)return!1;const pt=1/J,At=Ot*pt,ht=P*pt,bt=-ht,ot=At;let b=bt,M=ot;if(ft!==null&&Number.isFinite(ft)){const He=Math.sin(ft),dn=Math.cos(ft);He*At+dn*ht>.85&&(b=-dn,M=He)}const V=Mt*.5,Q=W-b*V,lt=q-M*V,$=W+b*V,Lt=q+M*V,et=t?t(W,q):st,Ct=t?Math.max(0,st-et-.016):0,Jt=w(Q,lt,st,Ct),vt=w($,Lt,st,Ct);let Rt=!!(ut&&Tt),ee=0,Wt=0,Zt=0,de=0,pe=0,Se=0;if(Rt){ee=ut.x,Wt=ut.y,Zt=ut.z,de=Tt.x,pe=Tt.y,Se=Tt.z;const He=(Q-ee)*At+(lt-Zt)*ht,dn=($-de)*At+(Lt-Se)*ht;(He<=.005||dn<=.005)&&(Rt=!1)}if(!Rt){const He=K*.5;ee=z-bt*He,Zt=j-ot*He,de=z+bt*He,Se=j+ot*He;const dn=t?t(z,j):X,We=t?Math.max(0,X-dn-.016):0;Wt=w(ee,Zt,X,We),pe=w(de,Se,X,We)}const B=F*4,Ft=B*3,at=B*2;o[Ft]=ee,o[Ft+1]=Wt,o[Ft+2]=Zt,o[Ft+3]=de,o[Ft+4]=pe,o[Ft+5]=Se,o[Ft+6]=$,o[Ft+7]=vt,o[Ft+8]=Lt,o[Ft+9]=Q,o[Ft+10]=Jt,o[Ft+11]=lt;const St=Math.max(.01,Math.hypot(de-ee,Se-Zt)),Xt=Math.max(.01,Mt);r[at]=0,r[at+1]=St,r[at+2]=St,r[at+3]=St,r[at+4]=Xt,r[at+5]=Xt,r[at+6]=0,r[at+7]=Xt,a[B]=ce,a[B+1]=ce,a[B+2]=ct,a[B+3]=ct;const Qt=Rt?It:0;l[B]=Qt,l[B+1]=Qt,l[B+2]=jt,l[B+3]=jt;const Me=Gt?1:0;return c[B]=Me,c[B+1]=Me,c[B+2]=Me,c[B+3]=Me,u[B]=it,u[B+1]=it,u[B+2]=tt,u[B+3]=tt,Pt&&Pt.set(Q,Jt,lt),zt&&zt.set($,vt,Lt),L===0&&(U=F),L=Math.min(e,L+1),F=(F+1)%e,!0}function N(z){if(C.uniforms.uTime.value=z,L>0){const X=L>=e,j=X?0:U,W=X?e:Math.min(L,e-U),st=X?0:L-W;for(let q=0;q<D.length;q++){const K=D[q],Mt=4*K.itemSize;K.clearUpdateRanges(),K.addUpdateRange(j*Mt,W*Mt),st>0&&K.addUpdateRange(0,st*Mt),K.needsUpdate=!0}L=0,U=-1}}function H(z,X){z&&C.uniforms.uFogColor.value.copy(z),X&&C.uniforms.uTint.value.copy(X)}return{mesh:x,addTrailSegment:S,update:N,setTimeColors:H}}const Kx=`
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
`,$x=`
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
`;function Jx(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);r.fill(-1e3),a.fill(.5);const u=new Dn,h=(N,H)=>{const z=new Te(N,H);return z.setUsage(Os),z},p=h(s,3),m=h(o,3),_=h(r,1),v=h(a,1),g=h(l,1),f=h(c,1);u.setAttribute("position",p),u.setAttribute("aVel",m),u.setAttribute("aBirth",_),u.setAttribute("aLife",v),u.setAttribute("aSize",g),u.setAttribute("aAlpha",f),u.boundingSphere=new Fs(new y(0,35,0),340);const T=new Zi({vertexShader:Kx,fragmentShader:$x,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!0,depthWrite:!1}),C=new Gd(u,T);C.name="SnowSprayParticles",C.frustumCulled=!1,C.renderOrder=3;let x=0,F=-1,U=0;const L=[p,m,_,v,g,f];function D(N,H,z,X,j,W,st,q,K,Mt){const It=x,jt=It*3;s[jt]=N,s[jt+1]=H,s[jt+2]=z,o[jt]=X,o[jt+1]=j,o[jt+2]=W,r[It]=Mt,a[It]=q,l[It]=st,c[It]=K,U===0&&(F=x),U=Math.min(t,U+1),x=(x+1)%t}function w(N,H){if(T.uniforms.uTime.value=N,H>0&&(T.uniforms.uViewportH.value=H),U>0){const z=U>=t,X=z?0:F,j=z?t:Math.min(U,t-F),W=z?0:U-j;for(let st=0;st<L.length;st++){const q=L[st],K=q.itemSize;q.clearUpdateRanges(),q.addUpdateRange(X*K,j*K),W>0&&q.addUpdateRange(0,W*K),q.needsUpdate=!0}U=0,F=-1}}function S(N,H){N&&T.uniforms.uFogColor.value.copy(N),H&&T.uniforms.uTint.value.copy(H)}return{points:C,emit:D,update:w,setTimeColors:S,maxDist:e}}function Ro(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let r=0,a=0;for(const c of i){const u=c.attributes.position.count;if(n.set(c.attributes.position.array,r*3),s.set(c.attributes.normal.array,r*3),c.index){const h=c.index.array;for(let p=0;p<h.length;p++)o[a+p]=h[p]+r;a+=h.length}else{for(let h=0;h<u;h++)o[a+h]=r+h;a+=u}r+=u}const l=new Dn;return l.setAttribute("position",new Te(n,3)),l.setAttribute("normal",new Te(s,3)),l.setIndex(new Te(o,1)),l}function dc(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Uint32Array(e);let a=0,l=0;for(const u of i){const h=u.attributes.position.count;if(n.set(u.attributes.position.array,a*3),s.set(u.attributes.normal.array,a*3),o.set(u.attributes.color.array,a*3),u.index){const p=u.index.array;for(let m=0;m<p.length;m++)r[l+m]=p[m]+a;l+=p.length}else{for(let p=0;p<h;p++)r[l+p]=a+p;l+=h}a+=h}const c=new Dn;return c.setAttribute("position",new Te(n,3)),c.setAttribute("normal",new Te(s,3)),c.setAttribute("color",new Te(o,3)),c.setIndex(new Te(r,1)),c}function Qx(i,t,e,n,s,o){const r=new ze(t,e,n);r.applyMatrix4(o);const a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;r.setAttribute("color",new Te(l,3)),i.push(r)}function aa(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;return i.setAttribute("color",new Te(n,3)),i}function Po(i,t,e,n,s,o=null){const r=new ze(t,e,n);r.applyMatrix4(s),o&&aa(r,o),i.push(r)}function tM(i,t,e,n,s,o,r=null){const a=t*.5,l=e*.5,c=s+n,u=new Float32Array([-a,s,l,-a,c,0,-a,s,-l,a,s,-l,a,c,0,a,s,l]),h=new Dn;h.setAttribute("position",new Te(u,3)),h.computeVertexNormals(),h.applyMatrix4(o),r&&aa(h,r),i.push(h)}function eM(i,t,e,n,s,o,r,a=null){const l=[[0,e,s],[t,e,o],[t,0,s],[t,-e,o],[0,-e,s],[-t,-e,o],[-t,0,s],[-t,e,o]],c=[];for(let h=0;h<8;h++){const[p,m,_]=l[h],[v,g,f]=l[(h+1)%8];c.push(p,n,m,v,n,g,v,f,g,p,n,m,v,f,g,p,_,m)}const u=new Dn;u.setAttribute("position",new qn(c,3)),u.computeVertexNormals(),u.applyMatrix4(r),a&&aa(u,a),i.push(u)}function ad(i,t,e,n,s,o,r,a,l=null){const c=n+o,u=c+r,h=n,p=n+r,m=n+s,_=m+r,v=[[0,e,h,p],[t,e,m,_],[t,0,h,p],[t,-e,m,_],[0,-e,h,p],[-t,-e,m,_],[-t,0,h,p],[-t,e,m,_]],g=[];for(let T=0;T<8;T++){const[C,x,F,U]=v[T],[L,D,w,S]=v[(T+1)%8];g.push(0,u,0,C,U,x,L,S,D),g.push(0,c,0,L,w,D,C,F,x),g.push(C,F,x,L,w,D,L,S,D,C,F,x,L,S,D,C,U,x)}const f=new Dn;f.setAttribute("position",new qn(g,3)),f.computeVertexNormals(),f.applyMatrix4(a),l&&aa(f,l),i.push(f)}function Do(i,t,e,n,s,o=5,r=null){const a=new y().subVectors(e,t),l=a.length();if(l<1e-4)return;const c=new hi(s,n,l,o),u=new y().addVectors(t,e).multiplyScalar(.5),h=new mi().setFromUnitVectors(new y(0,1,0),a.normalize());c.applyMatrix4(new Ye().compose(u,h,new y(1,1,1))),r&&aa(c,r),i.push(c)}const nM=`
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,iM=`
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
`;function sM(i,t){const e=i.points||[];if(e.length<2)return{mesh:null,mat:null};const n=(i.width_u||.28)*.5,s=e.length,o=new Float32Array(s*2*3),r=new Float32Array(s*2*2),a=new Uint16Array((s-1)*6);let l=0;for(let p=0;p<s;p++){const m=e[p],_=e[Math.max(0,p-1)],v=e[Math.min(s-1,p+1)];p>0&&(l+=Math.hypot(m[0]-_[0],m[2]-_[2]));const g=v[0]-_[0],f=v[2]-_[2],T=Math.hypot(g,f)||1,C=-f/T,x=g/T,F=m[0]-C*n,U=m[2]-x*n,L=m[0]+C*n,D=m[2]+x*n,w=t(m[0],m[2]),S=t(m[0]-C*n*.45,m[2]-x*n*.45),N=t(m[0]+C*n*.45,m[2]+x*n*.45),H=Math.max(m[1],w+.042,Math.max(S,N)+.015),z=p*2;if(o[z*3]=F,o[z*3+1]=H,o[z*3+2]=U,o[(z+1)*3]=L,o[(z+1)*3+1]=H,o[(z+1)*3+2]=D,r[z*2]=0,r[z*2+1]=l,r[(z+1)*2]=1,r[(z+1)*2+1]=l,p<s-1){const X=p*6;a[X]=z,a[X+1]=z+1,a[X+2]=z+3,a[X+3]=z,a[X+4]=z+3,a[X+5]=z+2}}const c=new Dn;c.setAttribute("position",new Te(o,3)),c.setAttribute("aUv",new Te(r,2)),c.setIndex(new Te(a,1)),c.computeVertexNormals();const u=new Zi({vertexShader:nM,fragmentShader:iM,uniforms:{uTime:{value:0},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!0,depthWrite:!1,side:Ds,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new ye(c,u);return h.name="MountainSpring",{mesh:h,mat:u}}const oM=`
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
`,rM=`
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
`;function aM(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new Dr(1,1),s=new I0;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e);let l=0;for(let h=0;h<i.length;h++){const p=i[h];for(let m=0;m<t;m++)o[l*3]=p.x,o[l*3+1]=p.y,o[l*3+2]=p.z,r[l]=(m/t+h*.173%1)%1,a[l]=(h*19+m*37)%97/97,l++}s.setAttribute("aOrigin",new rs(o,3)),s.setAttribute("aPhase",new rs(r,1)),s.setAttribute("aSeed",new rs(a,1)),s.boundingSphere=new Fs(new y(0,35,0),340);const c=new Zi({vertexShader:oM,fragmentShader:rM,uniforms:{uTime:{value:0},uFogColor:{value:new yt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new yt("#ffffff")}},transparent:!0,depthWrite:!1}),u=new ye(s,c);return u.name="HutChimneySmoke",u.frustumCulled=!1,u.renderOrder=3,{mesh:u,mat:c}}function lM(i,t,e,n=null){const s=new bi;s.name="TrostianLandmarks";const o=[],r=[],a=[],l=[],c=[],u=[],h=[],p=[],m=new mi,_=new y(1,1,1),v=new Ye;new y;const g=new ts,f=["#563d2b","#4d3727","#5f4430","#483426"].map(it=>new yt(it)),T=new yt("#3d3834"),C=new yt("#2e2118"),x=new yt,F=new yt,U=i.huts||[];for(let it=0;it<U.length;it++){const tt=U[it],[ut,,Tt]=tt.pos,Pt=e(ut,Tt),zt=tt.length_u,ft=tt.width_u,Ot=tt.height_u,P=tt.yaw||0;x.copy(f[it%f.length]),F.copy(x).multiplyScalar(.86);const J=new Ye().compose(new y(ut,Pt,Tt),m.setFromAxisAngle(new y(0,1,0),P),_),pt=(Jt,vt,Rt,ee,Wt,Zt,de,pe=0,Se=0,B=0,Ft=null)=>{g.set(pe,Se,B,"YXZ"),v.compose(new y(vt,Rt,ee),new mi().setFromEuler(g),_),v.premultiply(J),Po(Jt,Wt,Zt,de,v,Ft)};if(tt.roof_style==="inverted"){pt(o,0,-.24,0,zt*1.02,.58,ft*1.02,0,0,0,T),pt(o,0,Ot*.5+.03,0,zt*.96,Ot,ft*.96,0,0,0,x);const Jt=zt*.48,vt=ft*.48,Rt=1.18,ee=Jt*Rt,Wt=vt*Rt,Zt=Ot+.02,de=.32,pe=.09,Se=1/Rt,B=Zt+(1-Se)*pe,Ft=B+Se*de;eM(o,Jt,vt,Ot+.02,B,Ft,J,x),ad(o,ee,Wt,Zt-.01,de,pe,.045,J,F),ad(a,ee*1.03,Wt*1.03,Zt+.032,de,pe,.058,J);const at=.46,St=.36,Xt=ft*.72,Qt=zt*.48+at*.5-.03,Me=-ft*.08,He=.26,dn=(at+.12)/Math.cos(He),We=St+.05;pt(o,Qt,-.22,Me,at*1.04,.56,Xt*1.04,0,0,0,T),pt(o,Qt,St*.5+.03,Me,at,St,Xt,0,0,0,x),pt(o,Qt+.02,We,Me,dn,.036,Xt*1.12,0,0,-He,F),pt(a,Qt+.02,We+.036,Me,dn*1.04,.05,Xt*1.14,0,0,-He);const vn=Ot*.68+.03;for(const pn of[-zt*.31,-zt*.15])pt(l,pn,vn,ft*.485,.17,.14,.02);for(const pn of[zt*.11,zt*.24,zt*.37])pt(l,pn,vn,ft*.485,.11,.11,.02);for(const pn of[-zt*.28,0,zt*.28])pt(l,pn,vn,-ft*.485,.15,.13,.02);pt(o,-zt*.25,Ot*.26+.03,ft*.485,.38,Ot*.46,.03,0,0,0,C),pt(o,Qt,St*.38+.03,Me+Xt*.505,.14,St*.68,.025,0,0,0,C);const Sn=zt*.24,On=-ft*.2,Un=Math.abs(Sn)/ee,Ze=Math.abs(On)/Wt,ti=Zt+(1-Math.max(Un,Ze))*pe+Math.min(Un,Ze)*de+.16;pt(r,Sn,ti,On,.065,.28,.065),tt.has_smoke!==!1&&p.push(new y(Sn,ti+.16,On).applyMatrix4(J));continue}pt(o,0,-.22,0,zt*1.02,.56,ft*1.02,0,0,0,T),pt(o,0,Ot*.5+.03,0,zt*.96,Ot,ft*.96,0,0,0,x);const At=.5,ht=ft*.62,bt=Math.sin(At)*ht*.5,ot=Math.cos(At)*ht*.5,b=Ot+.02+bt;tM(o,zt*.96,ft*.96,bt*1.9,Ot+.02,J,x),pt(o,0,b,-ot,zt*1.12,.04,ht,-At,0,0,F),pt(o,0,b,ot,zt*1.12,.04,ht,At,0,0,F),pt(a,0,b+.038,-ot,zt*1.14,.055,ht*1.04,-At,0,0),pt(a,0,b+.038,ot,zt*1.14,.055,ht*1.04,At,0,0),pt(a,0,Ot+.05+bt*2,0,zt*1.14,.055,.1);const M=Math.min(.18,zt*.22),V=Math.min(.16,Ot*.34),Q=Ot*.55+.03,lt=zt>1.1?2:1;for(let Jt=0;Jt<lt;Jt++){const vt=lt===1?zt*.18:Jt===0?-zt*.24:zt*.24;pt(l,vt,Q,ft*.485,M,V,.02),pt(l,vt,Q,-ft*.485,M,V,.02)}const $=lt===2?0:-zt*.18;pt(o,$,Ot*.34+.03,ft*.485,Math.min(.16,zt*.18),Ot*.58,.025,0,0,0,C);const Lt=zt*.22,et=b+bt+.1,Ct=-ft*.14;pt(r,Lt,et,Ct,.065,.28,.065),tt.has_smoke!==!1&&p.push(new y(Lt,et+.16,Ct).applyMatrix4(J))}const L=i.mid_station;if(L!=null&&L.platform_pos||L!=null&&L.board_pos){const[it,,tt]=L.platform_pos||L.board_pos,ut=L.platform_width_u||1,Tt=L.platform_depth_u||.72,Pt=.48,zt=L.platform_yaw??.29,ft=e(it,tt)+.14,Ot=new ze(ut,Pt,Tt),P=zx(n),J=new ye(Ot,P);J.name="MidStationPlatform",J.position.set(it,ft-Pt*.5,tt),J.rotation.y=zt,J.castShadow=!0,J.receiveShadow=!0,s.add(J)}if(i.radio_tower){const it=i.radio_tower,[tt,,ut]=it.pos,Tt=e(tt,ut),Pt=it.height_u||5,zt=it.base_half_u||.34,ft=.09,Ot=6,P=(bt,ot,b)=>{const M=ie.lerp(zt,ft,bt);return new y(tt+ot*M,Tt+bt*Pt,ut+b*M)},J=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[bt,ot]of J){const b=new y(tt+bt*(zt+.03),Tt-.35,ut+ot*(zt+.03)),M=P(1,bt,ot);Do(c,b,M,.032,.02,5)}for(let bt=0;bt<Ot;bt++){const ot=bt/Ot,b=(bt+1)/Ot;for(let M=0;M<4;M++){const[V,Q]=J[M],[lt,$]=J[(M+1)%4],Lt=P(ot,V,Q),et=P(ot,lt,$),Ct=P(b,V,Q),Jt=P(b,lt,$);Do(c,Ct,Jt,.016,.016,4),Do(c,Lt,Jt,.012,.012,4),Do(c,et,Ct,.012,.012,4)}}for(const bt of[.78,.94]){const ot=Tt+Pt*bt,b=ie.lerp(zt,ft,bt)*2.55;v.makeTranslation(tt,ot,ut),Po(c,b,.03,b,v);const M=bt>.9?4:3;for(let V=0;V<M;V++){const Q=V/M*Math.PI*2+bt,lt=b*.52;v.compose(new y(tt+Math.cos(Q)*lt,ot+.14,ut+Math.sin(Q)*lt),m.setFromAxisAngle(new y(0,1,0),-Q),_),Po(u,.04,.24,.08,v)}}Do(c,new y(tt,Tt+Pt,ut),new y(tt,Tt+Pt+.68,ut),.018,.008,5),v.makeTranslation(tt+.56,Tt+.12,ut+.36),Po(c,.38,.34,.32,v);const pt=new ra(.036,8,6),At=new Tn({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),ht=new ye(pt,At);ht.position.set(tt,Tt+Pt+.69,ut),s.add(ht),s.userData.beaconMat=At}if(i.bridge){const it=i.bridge,tt=new y(...it.p0),ut=new y(...it.p1),Tt=new y().subVectors(ut,tt),Pt=Math.hypot(Tt.x,Tt.z),zt=new y(Tt.x/Pt,0,Tt.z/Pt),ft=new y(-zt.z,0,zt.x),Ot=Math.atan2(zt.x,zt.z),P=it.width_u||.3,J=P*.5,pt=Math.max(tt.y,ut.y),At=new y((tt.x+ut.x)*.5,pt,(tt.z+ut.z)*.5),ht=new mi().setFromAxisAngle(new y(0,1,0),Ot),bt=new yt("#5c4330");v.compose(new y(At.x,pt,At.z),ht,_),Po(o,P,.055,Pt,v,bt),v.compose(new y(At.x,pt+.042,At.z),ht,_),Po(a,P*.88,.032,Pt,v);const ot=(M,V=0,Q=0)=>new y(ie.lerp(tt.x,ut.x,M)+ft.x*V,pt+Q,ie.lerp(tt.z,ut.z,M)+ft.z*V),b=.14;for(const M of[-1,1]){const V=M*(J-.014);for(let Q=0;Q<5;Q++){const lt=.06+Q/4*.88;Do(o,ot(lt,V,-.02),ot(lt,V,b),.013,.013,4,bt)}Do(o,ot(.06,V,b),ot(.94,V,b),.012,.012,4,bt)}}const D=[],w=[],S=[],N=new yt,H=i.cars||[];for(let it=0;it<H.length;it++){const tt=H[it],ut=it===1||it===2,[Tt,,Pt]=tt.pos,zt=tt.yaw||0,ft=tt.length_u||.45,Ot=tt.width_u||.19,P=tt.height_u||.18,J=Math.sin(zt),pt=Math.cos(zt),At=pt,ht=-J,bt=e(Tt,Pt),ot=e(Tt+J*.18,Pt+pt*.18),b=e(Tt-J*.18,Pt-pt*.18),M=e(Tt+At*.08,Pt+ht*.08),V=e(Tt-At*.08,Pt-ht*.08),Q=Math.atan2(b-ot,.36),lt=Math.atan2(M-V,.16),$=Math.max(bt,.5*(ot+b),.5*(V+M));g.set(Q,zt,lt,"YXZ");const Lt=new Ye().compose(new y(Tt,$,Pt),m.setFromEuler(g),_),et=(ee,Wt,Zt,de,pe,Se,B,Ft=!1)=>{v.makeTranslation(Wt,Zt,de),v.premultiply(Lt),Ft?Qx(ee,pe,Se,B,N,v):Po(ee,pe,Se,B,v)},Ct=ut?D:h,Jt=ut?w:r,vt=ut?S:l;N.set(tt.color||"#4a5d42"),et(Ct,0,P*.42,0,Ot,P*.48,ft,!0),et(Ct,0,P*.8,-ft*.07,Ot*.88,P*.38,ft*.54,!0),et(Jt,0,P*.78,-ft*.07,Ot*.9,P*.24,ft*.5);const Rt=P*.36;for(const ee of[-1,1])for(const Wt of[-1,1])et(Jt,ee*(Ot*.46),Rt*.44,Wt*(ft*.31),Ot*.14,Rt,Rt*1.15);et(a,0,P*1.005,-ft*.07,Ot*.82,.018,ft*.48);for(const ee of[-1,1])et(vt,ee*(Ot*.32),P*.44,ft*.505,Ot*.18,P*.14,.015)}if(o.length>0){const it=new Tn({color:16777215,vertexColors:!0,roughness:.86,metalness:.02}),tt=new ye(dc(o),it);tt.castShadow=!0,tt.receiveShadow=!0,s.add(tt)}let z=null;if(r.length>0){z=new Tn({color:2959654,roughness:.88,metalness:.12});const it=new ye(Ro(r),z);it.castShadow=!0,it.receiveShadow=!0,s.add(it)}let X=null;if(a.length>0){const it=new Tn({color:15857404,roughness:.62,metalness:.02});X=new ye(Ro(a),it),X.castShadow=!0,X.receiveShadow=!0,s.add(X)}let j=null;if(l.length>0){j=new Tn({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3});const it=new ye(Ro(l),j);s.add(it)}if(c.length>0){const it=t||new Tn({color:8423826,roughness:.62,metalness:.45}),tt=new ye(Ro(c),it);tt.castShadow=!0,tt.receiveShadow=!0,s.add(tt)}if(u.length>0){const it=new Tn({color:13357786,roughness:.45,metalness:.2}),tt=new ye(Ro(u),it);tt.castShadow=!0,s.add(tt)}let W=null;if(h.length>0){W=new Tn({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const it=new ye(dc(h),W);it.castShadow=!0,it.receiveShadow=!0,s.add(it)}const st=new bi;if(st.name="WinterOnlyCars",D.length>0&&W){const it=new ye(dc(D),W);it.castShadow=!0,it.receiveShadow=!0,st.add(it)}if(w.length>0&&z){const it=new ye(Ro(w),z);it.castShadow=!0,it.receiveShadow=!0,st.add(it)}if(S.length>0&&j){const it=new ye(Ro(S),j);st.add(it)}s.add(st);let q=null;if(i.stream){const it=sM(i.stream,e);it.mesh&&(s.add(it.mesh),q=it.mat)}let K=null,Mt=null;if(p.length>0){const it=aM(p);it.mesh&&(s.add(it.mesh),Mt=it.mesh,K=it.mat)}function It(it){if(q&&(q.uniforms.uTime.value=it),K&&(K.uniforms.uTime.value=it),s.userData.beaconMat){const tt=.7+1.3*Math.max(0,Math.sin(it*2.8));s.userData.beaconMat.emissiveIntensity=tt}}function jt(it){j&&(j.emissiveIntensity=it)}function ce(it,tt){q&&(it&&q.uniforms.uFogColor.value.copy(it),tt&&q.uniforms.uTint.value.copy(tt)),K&&(it&&K.uniforms.uFogColor.value.copy(it),tt&&K.uniforms.uTint.value.copy(tt))}function ct(it){X&&(X.visible=!!it)}function Gt(it){const tt=it==="summer";Mt&&(Mt.visible=!tt),st.visible=!tt}return{group:s,updateLandmarks:It,setNightGlow:jt,setTimeColors:ce,setSnowVisible:ct,setSeason:Gt}}function cM(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function uM(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function ld(i,t,e){return i+uM(t-i)*e}function $a(i,t,e,n,s,o){const r=new bi;r.position.set(e,s,n);const a=o?.054:.058,l=new ze(.028,a,o?.03:.038);l.translate(0,-a*.5,0);const c=new ye(l,i);c.castShadow=!0,c.receiveShadow=!0,r.add(c);const u=new bi;u.position.set(0,-a,o?0:-.004),r.add(u);const h=o?.048:.05,p=new ze(.022,h,.024);p.translate(0,-h*.5,0);const m=new ye(p,t);m.castShadow=!0,m.receiveShadow=!0,u.add(m);const _=new ze(.025,.016,.034);_.translate(0,-h-.004,.008);const v=new ye(_,t);return v.castShadow=!0,u.add(v),{hip:r,knee:u,meshes:[c,m,v]}}function hM(){const i=new bi;i.name="MountainDog";const t=new Tn({color:"#b87c3c",roughness:.78,metalness:.03}),e=new Tn({color:"#4b311d",roughness:.8,metalness:.03}),n=new Tn({color:"#e0c294",roughness:.82,metalness:.02}),s=new Tn({color:"#121114",roughness:.45,metalness:.08}),o=new Tn({color:"#8c1f1f",roughness:.55,metalness:.08}),r=new oa({colorWrite:!1,depthWrite:!1}),a=.108,l=new bi;l.position.set(0,a,0),i.add(l);const c=[],u=Ot=>(Ot.castShadow=!0,Ot.receiveShadow=!0,c.push(Ot),Ot),h=new ye(new ra(.24,8,6),r);h.position.set(0,.035,.01),l.add(h),c.push(h);const p=new ze(.098,.086,.132),m=u(new ye(p,t));m.position.set(0,.006,.048),l.add(m);const _=new ze(.09,.07,.052),v=u(new ye(_,n));v.position.set(0,-.005,.098),l.add(v);const g=new ze(.084,.076,.122),f=u(new ye(g,t));f.position.set(0,.008,-.058),l.add(f);const T=new ze(.092,.02,.142),C=u(new ye(T,e));C.position.set(0,.044,-.008),l.add(C);const x=new bi;x.position.set(0,.038,.096),l.add(x);const F=new hi(.034,.046,.068,6);F.rotateX(.42);const U=u(new ye(F,t));U.position.set(0,.022,.015),x.add(U);const L=new hi(.039,.042,.018,7);L.rotateX(.42);const D=u(new ye(L,o));D.position.set(0,.02,.016),x.add(D);const w=new ze(.07,.06,.072),S=u(new ye(w,t));S.position.set(0,.06,.038),x.add(S);const N=new ze(.042,.022,.06),H=u(new ye(N,n));H.position.set(0,.042,.088),x.add(H);const z=new ze(.04,.022,.058),X=u(new ye(z,e));X.position.set(0,.056,.088),x.add(X);const j=u(new ye(new ze(.021,.016,.016),s));j.position.set(0,.056,.118),x.add(j);const W=new Ps(.022,.056,3);W.scale(1,1,.45),W.rotateZ(.2),W.rotateX(.14);const st=u(new ye(W,t));st.position.set(-.025,.11,.03),x.add(st);const q=new Ps(.013,.026,3);q.scale(1,1,.45),q.rotateZ(.2),q.rotateX(.14);const K=u(new ye(q,e));K.position.set(-.029,.126,.032),x.add(K);const Mt=new Ps(.022,.056,3);Mt.scale(1,1,.45),Mt.rotateZ(-.2),Mt.rotateX(.14);const It=u(new ye(Mt,t));It.position.set(.025,.11,.03),x.add(It);const jt=new Ps(.013,.026,3);jt.scale(1,1,.45),jt.rotateZ(-.2),jt.rotateX(.14);const ce=u(new ye(jt,e));ce.position.set(.029,.126,.032),x.add(ce);const ct=new bi;ct.position.set(0,.032,-.112),l.add(ct);const Gt=new Ps(.022,.105,5);Gt.rotateX(-Math.PI*.5+.55),Gt.translate(0,.025,-.042);const it=u(new ye(Gt,t));ct.add(it);const tt=new Ps(.015,.046,5);tt.rotateX(-Math.PI*.5+.72),tt.translate(0,.052,-.088);const ut=u(new ye(tt,e));ct.add(ut);const Tt=$a(t,n,-.036,.08,-.012,!0),Pt=$a(t,n,.036,.08,-.012,!0),zt=$a(t,n,-.033,-.084,-.01,!1),ft=$a(t,n,.033,-.084,-.01,!1);for(const Ot of[Tt,Pt,zt,ft])l.add(Ot.hip),c.push(...Ot.meshes);return{root:i,bodyPivot:l,headPivot:x,tailPivot:ct,legs:{fl:Tt,fr:Pt,bl:zt,br:ft},pickableMeshes:c,baseBodyY:a}}function dM({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:r=null}){var zt,ft,Ot;const l=new Map,c=(P,J)=>P+2048<<14^J+2048;if(n&&n.length>=3)for(let P=0;P<n.length;P+=3){const J=n[P],pt=n[P+1],At=Math.max(.24,n[P+2]*.56),ht=Math.floor(J/2),bt=Math.floor(pt/2),ot=c(ht,bt);let b=l.get(ot);b||(b=[],l.set(ot,b)),b.push({x:J,z:pt,r:At})}const u=[];if(e!=null&&e.huts)for(const P of e.huts){if(!P.pos)continue;const J=Math.hypot(P.length_u||1,P.width_u||.7)*.5+.28;u.push({x:P.pos[0],z:P.pos[2],r:J})}if((zt=e==null?void 0:e.radio_tower)!=null&&zt.pos){const P=e.radio_tower.pos;u.push({x:P[0],z:P[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((ft=e==null?void 0:e.mid_station)!=null&&ft.board_pos){const P=e.mid_station.board_pos;u.push({x:P[0],z:P[2],r:.65})}if(t)for(const P of t)for(const J of P.pylons||[])J.pos&&u.push({x:J.pos[0],z:J.pos[2],r:J.is_station?.65:.34});function h(P,J,pt=.2){const At=Math.floor(P/2),ht=Math.floor(J/2);for(let bt=-1;bt<=1;bt++)for(let ot=-1;ot<=1;ot++){const b=l.get(c(At+bt,ht+ot));if(b)for(let M=0;M<b.length;M++){const V=b[M];if(Math.hypot(P-V.x,J-V.z)<V.r+pt)return!1}}for(let bt=0;bt<u.length;bt++){const ot=u[bt];if(Math.hypot(P-ot.x,J-ot.z)<ot.r+pt)return!1}return!0}const p=[];for(const P of t||[]){const J=P.id===1?!iu.CENTER_1:P.id===8?!iu.CENTER_2:!!P.inactive;if(P.type!=="chair_lift"&&P.type!=="rope_tow"&&!J&&P.bot_3&&p.push(new y(P.bot_3[0],P.bot_3[1],P.bot_3[2])),(Ot=P.mid_station)!=null&&Ot.board_pos){const pt=P.mid_station.board_pos;p.push(new y(pt[0],pt[1],pt[2]))}}const m=[];for(const P of(i==null?void 0:i.routes)||[]){if(P.from_lift!==1&&P.to_lift!==1)continue;const J=P.points||[];for(let pt=0;pt<J.length;pt+=2){const At=J[pt];if(At[1]>=55.5&&At[0]>=-80.5&&At[0]<=-60&&At[2]>=50&&At[2]<=63){const ht=pt>0?J[pt-1]:J[Math.min(J.length-1,pt+1)],bt=pt+1<J.length?J[pt+1]:At,ot=bt[0]-ht[0],b=bt[2]-ht[2],M=Math.hypot(ot,b)||1,V=-b/M,Q=ot/M,lt=At[3]??.24,$=At[4]??lt,Lt=[0];(lt>.6||$>.6)&&Lt.push(-Math.min(lt*.55,1.4),Math.min($*.55,1));for(const et of Lt){const Ct=At[0]+V*et,Jt=At[2]+Q*et,vt=s(Ct,Jt);vt>=55.5&&h(Ct,Jt,.25)&&m.push(new y(Ct,vt,Jt))}}}}if(m.length===0){const P=s(-69,56.8);m.push(new y(-69,P,56.8))}let _=m[0],v=1/0;for(const P of m){const J=(P.x+71.5)*(P.x+71.5)+(P.z-57.5)*(P.z-57.5);J<v&&(v=J,_=P)}const g=hM(),f=_.clone();f.y=s(f.x,f.z),g.root.position.copy(f);const T=1.22,C=T*.25,x=T*.5,F=4,U=6,L=7.5;let D="PATROLLING",w=C,S=1.2,N=0,H=0,z=0,X=0,j=0,W=m[Math.floor(Math.random()*m.length)].clone(),st=0,q=0,K=null;const Mt=new y;function It(P,J,pt=null){let At=null,ht=J*J;for(let bt=0;bt<P.length;bt++){const ot=P[bt];if(ot===pt||ot.state!=="SKIING"||ot.isGhost)continue;const b=ot.pos.x-f.x,M=ot.pos.z-f.z,V=b*b+M*M;V<ht&&(ht=V,At=ot)}return At}function jt(){let P=m[Math.floor(Math.random()*m.length)];for(let J=0;J<6;J++){const pt=m[Math.floor(Math.random()*m.length)];if(pt.distanceToSquared(f)>4){P=pt;break}}W.copy(P),q=0}function ce(){if(f.y<25.5)return!0;for(let P=0;P<p.length;P++){const J=p[P],pt=f.x-J.x,At=f.z-J.z;if(pt*pt+At*At<L*L)return!0}return!1}function ct(P,J){let pt=P-f.x,At=J-f.z;const ht=Math.hypot(pt,At)||1;let bt=pt/ht,ot=At/ht,b=0,M=0;const V=(Lt,et,Ct)=>{const Jt=f.x-Lt,vt=f.z-et,Rt=Math.hypot(Jt,vt)||.001,ee=Ct+.16,Wt=ee+.85;if(Rt<Wt){const Zt=Jt/Rt,de=vt/Rt,pe=Math.pow((Wt-Rt)/(Wt-ee+.25),1.6)*2.2,Se=-de,B=Zt,Ft=Se*bt+B*ot>=0?1:-1;b+=Zt*pe+Se*Ft*pe*1.15,M+=de*pe+B*Ft*pe*1.15}},Q=Math.floor(f.x/2),lt=Math.floor(f.z/2);for(let Lt=-1;Lt<=1;Lt++)for(let et=-1;et<=1;et++){const Ct=l.get(c(Q+Lt,lt+et));if(Ct)for(let Jt=0;Jt<Ct.length;Jt++)V(Ct[Jt].x,Ct[Jt].z,Ct[Jt].r)}for(let Lt=0;Lt<u.length;Lt++)V(u[Lt].x,u[Lt].z,u[Lt].r);bt+=b,ot+=M;const $=Math.hypot(bt,ot)||1;return[bt/$,ot/$]}function Gt(){const P=(At,ht,bt)=>{const ot=f.x-At,b=f.z-ht,M=Math.hypot(ot,b),V=bt+.12;if(M<V){const Q=M>1e-4?ot/M:1,lt=M>1e-4?b/M:0;f.x=At+Q*V,f.z=ht+lt*V}},J=Math.floor(f.x/2),pt=Math.floor(f.z/2);for(let At=-1;At<=1;At++)for(let ht=-1;ht<=1;ht++){const bt=l.get(c(J+At,pt+ht));if(bt)for(let ot=0;ot<bt.length;ot++)P(bt[ot].x,bt[ot].z,bt[ot].r)}for(let At=0;At<u.length;At++)P(u[At].x,u[At].z,u[At].r)}function it(P,J,pt){if(!r||!pt)return;const At=f.x-pt.x,ht=f.y-pt.y,bt=f.z-pt.z,ot=r.maxDist;if(At*At+ht*ht+bt*bt>ot*ot)return;const b=.72+.72*Math.max(0,Math.sin(H)),M=Math.min(1.45,w/T*1.25*b);j+=P*(42+110*M),j>14&&(j=14);const V=Math.floor(j);if(V<=0)return;j-=V;const Q=Math.sin(S),lt=Math.cos(S),$=lt,Lt=-Q,et=Math.cos(N),Ct=Math.sin(N),Jt=-et*Q,vt=Ct,Rt=-et*lt;for(let ee=0;ee<V;ee++){const Wt=(ee+.5)/V,Zt=w*P*Wt,de=J-P*Wt,pe=.065+(Math.random()-.5)*.03,B=((ee&1)===0?-.045:.045)+(Math.random()-.5)*.045,Ft=f.x+Q*pe+Jt*Zt+$*B,at=f.z+lt*pe+Rt*Zt+Lt*B,St=s(Ft,at)+.012+Math.random()*.016,Xt=.24+Math.random()*.22+.24*M,Qt=(Math.random()-.5)*.1,Me=Jt*Xt+$*Qt,He=vt*Xt+.06+Math.random()*.05,dn=Rt*Xt+Lt*Qt,We=.058+.048*Math.min(1.2,M),vn=.36+.36*Math.min(1.2,M),Sn=Math.min(.56,.26+.26*M);r.emit(Ft,St,at,Me,He,dn,We,vn,Sn,de)}}function tt(P,J,pt){const At=Math.min(1,pt/T),bt=D==="CHASING"&&At>.35?1:0,ot=D==="FORCE_RETURN"?1:0;z+=(bt-z)*Math.min(1,P*7),X+=(ot-X)*Math.min(1,P*6);const b=ie.lerp(7.5,16.5,z+X*.35);pt>.02&&(H+=P*b*(.45+.75*At));const M=cM(.02,.12,pt),V=(1-z)*Math.min(1,pt/Math.max(.05,C))*M,Q=z*M,lt=Math.max(0,Math.sin(H))*.088*Q,$=Math.abs(Math.sin(H*2))*.012*V*(1-X*.3),Lt=Math.abs(Math.sin(H))*.024*X*(1-Q);g.bodyPivot.position.y=g.baseBodyY+lt+$+Lt;const et=-Math.cos(H)*.25*Q;g.bodyPivot.rotation.x=et;const Ct=D==="PATROLLING"?.16+Math.sin(J*2.1)*.06:0;g.headPivot.rotation.x=-et*.62+Ct,g.headPivot.rotation.y=D==="PATROLLING"?Math.sin(J*1.4)*.14:0;const Jt=D==="CHASING"?13:4.5,vt=D==="CHASING"?.42:.2;g.tailPivot.rotation.y=Math.sin(J*Jt)*vt,g.tailPivot.rotation.x=ie.lerp(.15,-.28,Q)+Math.sin(H)*.18*Q;const Rt={fl:H,br:H+.35,fr:H+Math.PI,bl:H+Math.PI+.35},ee={fl:H,fr:H+.48,bl:H+Math.PI+.15,br:H+Math.PI+.62},Wt=(Zt,de,pe)=>{const Se=Rt[de],B=ee[de],Ft=Math.sin(Se)*(X>.3?.52:.36)*V,at=Math.sin(B)*.88*Q;Zt.hip.rotation.x=-(Ft+at);const St=Math.max(0,Math.cos(Se))*.45*V,Xt=Math.max(0,Math.cos(B))*(pe?.85:.72)*Q;Zt.knee.rotation.x=pe?St+Xt:-(St*.7+Xt*.6)};Wt(g.legs.fl,"fl",!0),Wt(g.legs.fr,"fr",!0),Wt(g.legs.bl,"bl",!1),Wt(g.legs.br,"br",!1)}function ut(P,J,pt,At=null){let ht=C,bt=W.x,ot=W.z,b=2;if(D==="PATROLLING"){const Lt=It(pt,F);if(Lt)K=Lt,D="CHASING",st=0;else{ht=C,q+=P;const et=Math.hypot(W.x-f.x,W.z-f.z),Ct=Math.max(18,et/C+10);st>0?(st-=P,ht=0):(et<.5||q>Ct)&&(st=.4+Math.random()*.9,jt(),ht=0)}}if(D==="CHASING")if(b=2.8,ce())K=null,D="FORCE_RETURN",jt();else if(!K||K.state==="RIDING"||K.state==="QUEUE"||K.state==="QUEUE_MID")K=null,D="PATROLLING",jt();else{const Lt=Math.hypot(K.pos.x-f.x,K.pos.z-f.z);if(Lt>U)K=null,D="PATROLLING",jt();else if(K.state==="RESTING"||K.state==="BRAKING"){const et=It(pt,F,K);et?(K=et,ht=T,bt=et.pos.x+Math.sin(et.yaw)*.35,ot=et.pos.z+Math.cos(et.yaw)*.35):Lt<=.72?(ht=0,bt=K.pos.x,ot=K.pos.z):(ht=Lt>1.2?T*.65:C*1.4,bt=K.pos.x,ot=K.pos.z)}else ht=Lt<.55?T*.55:T,bt=K.pos.x+Math.sin(K.yaw)*.35,ot=K.pos.z+Math.cos(K.yaw)*.35}if(D==="FORCE_RETURN"){ht=x,b=2.2;const Lt=Math.hypot(W.x-f.x,W.z-f.z);q+=P,(Lt<1.2||q>95)&&(D="PATROLLING",jt()),bt=W.x,ot=W.z}if(w<ht?w=Math.min(ht,w+P*b):w=Math.max(ht,w-P*Math.max(b,3)),w>.015){const[Lt,et]=ct(bt,ot),Ct=Math.atan2(Lt,et);S=ld(S,Ct,Math.min(1,P*(D==="CHASING"?9.5:6))),f.x+=Math.sin(S)*w*P,f.z+=Math.cos(S)*w*P,Gt()}else if(D==="CHASING"&&K){const Lt=Math.atan2(K.pos.x-f.x,K.pos.z-f.z);S=ld(S,Lt,Math.min(1,P*6))}f.y=s(f.x,f.z);const M=Math.sin(S),V=Math.cos(S),Q=s(f.x+M*.16,f.z+V*.16),lt=s(f.x-M*.16,f.z-V*.16),$=Math.atan2(lt-Q,.32);N+=($-N)*Math.min(1,P*10),o(f.x,f.z,Mt),g.root.position.copy(f),g.root.rotation.order="YXZ",g.root.rotation.set(N,S,0),tt(P,J,w),D==="CHASING"&&w>T*.45&&it(P,J,At)}function Tt(){return D==="CHASING"&&K?K.state!=="SKIING"&&w<.08?`Waiting by Skier #${K.id+1}`:`Chasing Skier #${K.id+1}`:D==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function Pt(){return{state:D,speed:w,speedPct:Math.round(w/T*100),pos:f.toArray(),preyId:K?K.id:null,preyDist:K?Math.hypot(K.pos.x-f.x,K.pos.z-f.z):null}}return{group:g.root,pos:f,get yaw(){return S},pickableMeshes:g.pickableMeshes,update:ut,getStatusText:Tt,getStateSummary:Pt}}function fM(i){const t=i?4:5,e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(r*2.3+.7)));e.push(Math.sin(a)*c,-.18,Math.cos(a)*c)}for(let r=0;r<t;r++){const a=r/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(r*2.7+1.1)));e.push(Math.sin(a)*c,.5,Math.cos(a)*c)}const s=t*2;e.push(0,1,0);for(let r=0;r<t;r++){const a=(r+1)%t,l=r,c=a,u=t+r,h=t+a;n.push(l,c,h),n.push(l,h,u),n.push(u,h,s)}const o=new Dn;return o.setAttribute("position",new qn(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function pM(){const i={value:0},t=new Tn({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function fc(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function fr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function mM(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-8){const _=i-e,v=t-n;return _*_+v*v}const c=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l)),u=e+r*c,h=n+a*c,p=i-u,m=t-h;return p*p+m*m}function gM({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,widthU:s,heightU:o,sampleTerrainY:r,sampleTerrainNormal:a=null,isMobile:l=!1}){var it,tt;const c=i.naturalWidth||i.width||1180,u=i.naturalHeight||i.height||1025,h=fc(i,c,u),p=fc(t,c,u),m=fc(e,c,u),_=((n==null?void 0:n.huts)||[]).map(ut=>({x:ut.pos[0],z:ut.pos[2],r2:Math.pow(Math.hypot(ut.length_u||1,ut.width_u||.7)*.56+.18,2)})),v=((it=n==null?void 0:n.stream)==null?void 0:it.points)||[],g=Math.pow((((tt=n==null?void 0:n.stream)==null?void 0:tt.width_u)||.28)*.5+.18,2),f=(ut,Tt)=>{for(let Pt=0;Pt<_.length;Pt++){const zt=_[Pt],ft=ut-zt.x,Ot=Tt-zt.z;if(ft*ft+Ot*Ot<zt.r2)return!0}for(let Pt=0;Pt<v.length-1;Pt++){const zt=v[Pt],ft=v[Pt+1];if(mM(ut,Tt,zt[0],zt[2],ft[0],ft[2])<g)return!0}return!1},T=8,C=8,x=s*.5,F=o*.5,U=s/T,L=o/C,D=Array.from({length:T*C},(ut,Tt)=>({id:`shrub_chunk_${Tt%T}_${Math.floor(Tt/T)}`,items:[],bounds:new Us})),w=l?1.8:1.25,S=Math.floor((s-2)/w),N=Math.floor((o-2)/w);for(let ut=0;ut<N;ut++)for(let Tt=0;Tt<S;Tt++){const Pt=(fr(Tt,ut)-.5)*w*.9,zt=(fr(Tt+97,ut+53)-.5)*w*.9,ft=-x+1+(Tt+.5)*w+Pt,Ot=-F+1+(ut+.5)*w+zt,P=Math.max(0,Math.min(c-1,Math.round((ft/s+.5)*(c-1)))),pt=(Math.max(0,Math.min(u-1,Math.round((Ot/o+.5)*(u-1))))*c+P)*4;if(p[pt+1]>71||p[pt+2]>199||m[pt]>20)continue;const At=h[pt],ht=h[pt+1],bt=h[pt+2];if((2*ht-At-bt)/(At+ht+bt+.001)<=.12||ht<=At+14)continue;const b=.5+.25*Math.sin(ft*.23+Ot*.17)+.25*Math.cos(ft*.37-Ot*.29+1.4),M=Math.max(-.08,Math.min(.12,(.45-(At+ht+bt)/765)*.4));if(b+M<=.46||f(ft,Ot))continue;const V=Math.max(0,Math.min(T-1,Math.floor((ft+x)/U))),Q=Math.max(0,Math.min(C-1,Math.floor((Ot+F)/L))),lt=r(ft,Ot),$=fr(Tt*3+11,ut*5+17),Lt=fr(Tt*7+29,ut*2+41),et=fr(Tt*5+61,ut*11+73),Ct=fr(Tt*13+3,ut*17+9)*Math.PI*2,Jt=.165+Lt*.12,vt=.082+$*.06,Rt=D[Q*T+V];Rt.items.push({x:ft,y:lt,z:Ot,rad:Jt,ht:vt,yaw:Ct,r:At,g:ht,b:bt,cRand:et}),Rt.bounds.expandByPoint(new y(ft-Jt,lt-.05,Ot-Jt)),Rt.bounds.expandByPoint(new y(ft+Jt,lt+vt+.05,Ot+Jt))}const H=fM(l),z=pM(),X=new bi;X.name="BilberryShrubs",X.visible=!1;const j=new di,W=new y(0,1,0),st=new y(0,1,0),q=new mi,K=new mi,Mt=new yt,It=new yt("#234729"),jt=[];let ce=0;for(const ut of D){const Tt=ut.items.length;if(Tt===0)continue;ce+=Tt;const Pt=new Jn(H,z,Tt);Pt.name=ut.id,Pt.castShadow=!1,Pt.receiveShadow=!0,Pt.frustumCulled=!1;for(let zt=0;zt<Tt;zt++){const ft=ut.items[zt];j.position.set(ft.x,ft.y-.008,ft.z),a?(a(ft.x,ft.z,st),q.setFromUnitVectors(W,st),K.setFromAxisAngle(W,ft.yaw),j.quaternion.copy(q).multiply(K)):j.rotation.set(0,ft.yaw,0),j.scale.set(ft.rad,ft.ht,ft.rad*(.86+ft.cRand*.28)),j.updateMatrix(),Pt.setMatrixAt(zt,j.matrix),Mt.setRGB(ft.r/255,ft.g/255,ft.b/255,zi),Mt.lerp(It,.1+ft.cRand*.08),Mt.multiplyScalar(.84+ft.cRand*.14),Pt.setColorAt(zt,Mt)}Pt.instanceMatrix.needsUpdate=!0,Pt.instanceColor&&(Pt.instanceColor.needsUpdate=!0),X.add(Pt),jt.push({id:ut.id,mesh:Pt,count:Tt,bounds:ut.bounds.clone().expandByScalar(.25)})}function ct(ut){const Tt=Math.max(0,Math.min(1,ut));z.userData.shrubScaleUniform.value=Tt,X.visible=Tt>.001}function Gt(ut){if(X.visible)for(let Tt=0;Tt<jt.length;Tt++){const Pt=jt[Tt];Pt.mesh.visible=ut.isBoxInVisualView(Pt.bounds)}}return{group:X,shrubMat:z,chunks:jt,totalShrubs:ce,setGrowth:ct,updateVisibility:Gt}}function _M(i){if(i){const _=new Ps(1,1,5,1,!0);return _.translate(0,.5,0),_}const t=new Ps(1,.72,5,1,!0);t.translate(0,.36,0);const e=new Ps(.68,.56,5,1,!0);e.translate(0,.72,0);const n=t.attributes.position.array,s=t.attributes.normal.array,o=t.index.array,r=e.attributes.position.array,a=e.attributes.normal.array,l=e.index.array,c=t.attributes.position.count,u=new Float32Array(n.length+r.length),h=new Float32Array(s.length+a.length),p=new Uint32Array(o.length+l.length);u.set(n,0),u.set(r,n.length),h.set(s,0),h.set(a,s.length),p.set(o,0);for(let _=0;_<l.length;_++)p[o.length+_]=l[_]+c;const m=new Dn;return m.setAttribute("position",new Te(u,3)),m.setAttribute("normal",new Te(h,3)),m.setIndex(new Te(p,1)),m}const Ja=i=>i-Math.floor(i);function vM({chunksMeta:i,treesU16:t,isMobile:e}){const n=new bi;n.name="ChunkedForest";const s=_M(e),o=Nx(),r=i.ranges,a=(_,v)=>r[v][0]+_/65535*(r[v][1]-r[v][0]),l=new Float32Array(i.totalTrees*3),c=new di,u=new yt,h=new Us,p=[];for(const _ of i.chunks){const v=new Jn(s,o,_.count);v.name=_.id,v.castShadow=!1,v.receiveShadow=!0,v.frustumCulled=!1;for(let T=0;T<_.count;T++){const C=_.offset+T,x=C*6,F=a(t[x+0],0),U=a(t[x+1],1),L=a(t[x+2],2),D=a(t[x+3],3),w=a(t[x+4],4),S=a(t[x+5],5),N=Ja(Math.sin(F*12.9898+L*78.233+S*37.719)*43758.5453),H=Ja(Math.sin(F*39.3467+L*11.135+S*83.155)*24634.6345),z=Ja(Math.sin(F*73.156+L*52.235+S*19.417)*61293.1234),X=Ja(Math.sin(F*27.482+L*91.714+S*61.903)*19283.7465),j=D*(.7+N*.62)+.08,W=w*(.72+H*.58),st=W*(.94+X*.12),q=W*(1.06-X*.12);l[C*3+0]=F,l[C*3+1]=L,l[C*3+2]=W,c.position.set(F,U-.16,L),c.rotation.set(0,S*Math.PI*2,0),c.scale.set(st,j,q),c.updateMatrix(),v.setMatrixAt(T,c.matrix);const K=.33+z*.11,Mt=.3+X*.28,It=.075+(.55*S+.45*(1-z))*.125;u.setHSL(K,Mt,It),v.setColorAt(T,u)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v);const g=new Us(new y(_.boundsMin[0],_.boundsMin[1]-.1,_.boundsMin[2]),new y(_.boundsMax[0],_.boundsMax[1],_.boundsMax[2]));h.union(g);const f=g.clone().expandByScalar(4);p.push({id:_.id,mesh:v,count:_.count,baseCount:_.baseCount,extraCount:_.extraCount,bounds:g,cullBounds:f})}function m(_){for(let v=0;v<p.length;v++){const g=p[v],f=_.isBoxInForestView(g.cullBounds);g.mesh.visible=f,f?(_.stats.treeChunksVisible+=1,_.stats.treesVisible+=g.count):(_.stats.treeChunksCulled+=1,_.stats.treesCulled+=g.count)}}return{group:n,treeMat:o,chunks:p,forestBounds:h,treeObstacles:l,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:m}}const xM=new Ye().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),MM="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",SM="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",yM=new y(0,1,0),wM=new y(0,0,1);function bM({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?2048:4096,r=s?2048:4096,a=n.clone().normalize(),l=new y;function c(W){if(l.copy(W).normalize(),l.y<.22){const st=Math.hypot(l.x,l.z)||1e-5,q=Math.sqrt(1-.22*.22);l.x=l.x/st*q,l.z=l.z/st*q,l.y=.22}}c(a);const u=new eo(o,o,{format:vs,type:Is,minFilter:Ci,magFilter:Ci,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});u.texture.name="StaticTreeShadowMap";const h=new kd({depthPacking:bd,side:xs}),p=new gl(-200,200,200,-200,10,500),m={uStaticTreeShadowMap:{value:u.texture},uStaticTreeShadowMatrix:{value:new Ye},uStaticTreeShadowMapSize:{value:new Pe(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,v=new y,g=new y,f=new y,T=new y(0,26,0),C=new y,x=new y,F=new yt,U={staticRes:o,dynamicRes:r,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:215,dynamicTexelU:0,dynamicNear:20,dynamicFar:600,sunDir:a.toArray()};function L(W,{normalBias:st=.02,depthBias:q=-25e-5}={}){if(!W||!W.isMeshStandardMaterial||_.has(W))return;_.add(W);const K=W.onBeforeCompile,It=typeof W.customProgramCacheKey=="function"&&W.customProgramCacheKey!==xo.prototype.customProgramCacheKey?W.customProgramCacheKey:null,jt=K?K.toString():"std";W.customProgramCacheKey=function(){return`${It?It.call(this):jt}|static_tree_shadow_v1`},W.onBeforeCompile=function(ce,ct){K&&K.call(this,ce,ct),ce.uniforms.uStaticTreeShadowMap=m.uStaticTreeShadowMap,ce.uniforms.uStaticTreeShadowMatrix=m.uStaticTreeShadowMatrix,ce.uniforms.uStaticTreeShadowMapSize=m.uStaticTreeShadowMapSize,ce.uniforms.uStaticTreeShadowStrength=m.uStaticTreeShadowStrength,ce.uniforms.uStaticTreeNormalBias={value:st},ce.uniforms.uStaticTreeShadowBias={value:q},ce.vertexShader=ce.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const Gt=je.lights_fragment_begin.replace(MM,SM);ce.fragmentShader=ce.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
          }`).replace("#include <lights_fragment_begin>",Gt)},W.needsUpdate=!0}function D(W,{skipObjects:st=[],spruceMat:q=null}={}){const K=new Set(st.filter(Boolean)),Mt=It=>{if(!K.has(It)){if(It.material){const jt=Array.isArray(It.material)?It.material:[It.material];for(let ce=0;ce<jt.length;ce++){const ct=jt[ce];if(!ct)continue;L(ct,ct===q?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let jt=0;jt<It.children.length;jt++)Mt(It.children[jt])}};Mt(W)}function w(W){if(!W||!W.forestBounds)return;const st=performance.now(),q=W.forestBounds;q.getCenter(v),p.position.copy(v).addScaledVector(l,320),p.up.set(0,1,0),p.lookAt(v),p.updateMatrixWorld(),p.matrixWorldInverse.copy(p.matrixWorld).invert();let K=1/0,Mt=-1/0,It=1/0,jt=-1/0,ce=1/0,ct=-1/0;for(let ft=0;ft<2;ft++)for(let Ot=0;Ot<2;Ot++)for(let P=0;P<2;P++)g.set(ft?q.max.x:q.min.x,Ot?q.max.y:q.min.y,P?q.max.z:q.min.z),g.applyMatrix4(p.matrixWorldInverse),g.x<K&&(K=g.x),g.x>Mt&&(Mt=g.x),g.y<It&&(It=g.y),g.y>jt&&(jt=g.y),g.z<ce&&(ce=g.z),g.z>ct&&(ct=g.z);p.left=K-4,p.right=Mt+4,p.bottom=It-4,p.top=jt+4,p.near=Math.max(5,-ct-6),p.far=-ce+6,p.updateProjectionMatrix(),m.uStaticTreeShadowMatrix.value.copy(xM).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),U.staticNear=Number(p.near.toFixed(2)),U.staticFar=Number(p.far.toFixed(2)),U.staticSpan=Number(Math.max(p.right-p.left,p.top-p.bottom).toFixed(2));const Gt=i.getRenderTarget();i.getClearColor(F);const it=i.getClearAlpha(),tt=i.shadowMap.enabled,ut=i.autoClear,Tt=t.overrideMaterial,Pt=new Array(t.children.length);for(let ft=0;ft<t.children.length;ft++)Pt[ft]=t.children[ft].visible,t.children[ft].visible=t.children[ft]===W.group;const zt=new Array(W.chunks.length);for(let ft=0;ft<W.chunks.length;ft++)zt[ft]=W.chunks[ft].mesh.visible,W.chunks[ft].mesh.visible=!0;try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=h,i.setRenderTarget(u),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,p)}finally{t.overrideMaterial=Tt;for(let ft=0;ft<t.children.length;ft++)t.children[ft].visible=Pt[ft];for(let ft=0;ft<W.chunks.length;ft++)W.chunks[ft].mesh.visible=zt[ft];i.setRenderTarget(Gt),i.setClearColor(F,it),i.shadowMap.enabled=tt,i.autoClear=ut}U.bakeCount+=1,U.lastBakeMs=Number((performance.now()-st).toFixed(2))}let S=-1;function N(W,st){const q=W.position.distanceTo(st),K=ie.clamp(q*.9,26,215);(S<0||Math.abs(K-S)>1.5)&&(S=ie.clamp(Math.round(K/2)*2,26,215));const Mt=S,It=2*Mt/r,jt=ie.smoothstep(Mt,130,195);f.lerpVectors(st,T,jt);const ce=Math.abs(l.y)>.98?wM:yM;C.crossVectors(ce,l).normalize(),x.crossVectors(l,C).normalize();const ct=f.dot(C),Gt=f.dot(x),it=Math.round(ct/It)*It-ct,tt=Math.round(Gt/It)*It-Gt;f.addScaledVector(C,it).addScaledVector(x,tt),e.target.position.copy(f),e.position.copy(f).addScaledVector(l,300),e.target.updateMatrixWorld();const ut=Math.min(260,Mt*1.15+95),Tt=e.shadow.camera;Tt.left=-Mt,Tt.right=Mt,Tt.top=Mt,Tt.bottom=-Mt,Tt.near=Math.max(15,300-ut),Tt.far=300+ut,Tt.updateProjectionMatrix(),e.shadow.bias=-8e-5,e.shadow.normalBias=Math.max(.012,It*.45),U.dynamicHalfSize=Number(Mt.toFixed(2)),U.dynamicTexelU=Number(It.toFixed(4)),U.dynamicNear=Number(Tt.near.toFixed(2)),U.dynamicFar=Number(Tt.far.toFixed(2))}const H=new y;function z(W,{forestCtrl:st=null,skyDome:q=null,terrainMat:K=null}={}){var Mt,It,jt;a.copy(W).normalize(),c(a),U.sunDir=a.toArray(),(It=(Mt=q==null?void 0:q.material)==null?void 0:Mt.uniforms)!=null&&It.uSunDir&&q.material.uniforms.uSunDir.value.copy(a),(jt=K==null?void 0:K.userData)!=null&&jt.sunDirUniform&&K.userData.sunDirUniform.value.copy(a),st&&(U.bakeCount===0||H.angleTo(l)>=.003)&&(w(st),H.copy(l))}function X(W){m.uStaticTreeShadowStrength.value=ie.clamp(W,0,1)}function j(){return{...U,staticTreeShadowStrength:m.uStaticTreeShadowStrength.value}}return{attachToMaterial:L,attachToScene:D,bakeForestShadows:w,updateDynamicShadow:N,setSunDirection:z,setStaticShadowStrength:X,getStats:j}}const EM=2.39996323,TM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function AM(i){return`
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
          float ang = baseAngle + fi * ${EM};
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
  `}function CM({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?Pr:Is,s=!t&&e?4:0,o=new Pe;i.getDrawingBufferSize(o);let r=Math.max(1,o.x),a=Math.max(1,o.y),l=null,c=null,u=null,h=null,p=null;function m(){if(c)return;l=new xu(r,a,vo),l.format=zo,l.minFilter=Ci,l.magFilter=Ci,c=new eo(r,a,{type:n,minFilter:Qi,magFilter:Qi,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const F=new Dn;F.setAttribute("position",new Te(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),F.setAttribute("uv",new Te(new Float32Array([0,0,2,0,0,2]),2)),u=new gl(-1,1,1,-1,0,1);const U=t?14:24;h=new Zi({vertexShader:TM,fragmentShader:AM(U),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new Pe(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),p=new Nd,p.add(new ye(F,h))}let _=0,v=12,g=!1,f=0;function T(F,U){const L=i.getPixelRatio();r=Math.max(1,Math.round(F*L)),a=Math.max(1,Math.round(U*L)),c&&c.setSize(r,a)}function C(F,U,{active:L=!1,focusDist:D=12,isDog:w=!1,dt:S=.016}={}){g=!!L;const N=g?1:0,H=_;if(_+=(N-_)*Math.min(1,S*4.2),!g&&_<.002&&(_=0),g&&(H<=.001?v=D:v+=(D-v)*Math.min(1,S*14)),_<=.001){f=0,i.render(F,U);return}m();const z=w?.64:.78,X=a/800*(t?4.8:6.2)*_;f=X,h.uniforms.uCameraNear.value=U.near,h.uniforms.uCameraFar.value=U.far,h.uniforms.uFocusDist.value=Math.max(.5,v),h.uniforms.uFocusRange.value=z,h.uniforms.uMaxBlurUv.value.set(X/r,X/a),h.uniforms.uStrength.value=_;const j=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(F,U),i.setRenderTarget(j),i.render(p,u)}finally{i.getRenderTarget()!==j&&i.setRenderTarget(j)}}function x(){return{active:g,strength:Number(_.toFixed(3)),focusDist:Number(v.toFixed(2)),maxBlurPx:Number(f.toFixed(2))}}return{setSize:T,render:C,getState:x}}const _s=6,yr=21,ll=14.5,Qa=ie.degToRad(48.857),RM=23.39,PM=30,pc=ie.degToRad(-12.7),DM=-14.2,su=new y(.38,.62,.68).normalize(),jd=new yt,Kd=new yt,$d=new yt,Jd=new yt,Qd=new yt,tf=new yt,ef=new yt,nf=new yt,sf=new yt,of=new yt,rf=new yt,af=new yt,lf=new yt,cf=new yt,uf=new yt,hf=new yt,df=new yt,ff=new yt,pf=new yt,mf=new yt,gf=new yt,_f=new yt,mo=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#6c7c9c",hemiInt:.68,fillCol:"#6d82ab",fillInt:.22,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8a4a",sunInt:1.25,hemiSky:"#9f96b8",hemiGnd:"#bda3a6",hemiInt:.82,fillCol:"#c7a9ab",fillInt:.3,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffe2d1",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffb36e",sunInt:1.95,hemiSky:"#bdc0d9",hemiGnd:"#d9cbc4",hemiInt:.96,fillCol:"#dfd0c7",fillInt:.34,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff5ee",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.62,dynShadowInt:.66,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe4c2",sunInt:2.65,hemiSky:"#b4d0ee",hemiGnd:"#dce4ed",hemiInt:1.12,fillCol:"#ccdcf0",fillInt:.38,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff9ef",sunInt:3,hemiSky:"#b6d3f0",hemiGnd:"#e4ebf2",hemiInt:1.2,fillCol:"#d0dff0",fillInt:.42,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.72,dynShadowInt:.76,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#fff1db",sunInt:2.85,hemiSky:"#b8d1eb",hemiGnd:"#dfe6ee",hemiInt:1.14,fillCol:"#cfddf0",fillInt:.4,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffbf7",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb86c",sunInt:2.35,hemiSky:"#b8b6d1",hemiGnd:"#d8c6be",hemiInt:.98,fillCol:"#dfc6b8",fillInt:.36,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffefe1",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.62,dynShadowInt:.66,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff8445",sunInt:1.25,hemiSky:"#9c93b4",hemiGnd:"#b89fa3",hemiInt:.82,fillCol:"#c4a4a6",fillInt:.3,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffe0d4",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#687899",hemiInt:.68,fillCol:"#6980ab",fillInt:.22,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],tl=new y,pr=new y,Le={hours:ll,formatted:"14:30",sunDir:new y,lightDir:new y,sunAltitudeDeg:23.9,sunColor:new yt,sunIntensity:2.8,hemiSkyColor:new yt,hemiGroundColor:new yt,hemiIntensity:.96,fillColor:new yt,fillIntensity:.34,zenithColor:new yt,horizonColor:new yt,sunGlowColor:new yt,fogColor:new yt,mistColor:new yt,snowColor:new yt,trailTint:new yt,mistOpacity:.34,staticShadowStrength:.7,dynamicShadowIntensity:.74,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function vf(i){const t=ie.clamp(i,_s,yr);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function xf(i,t=new y){const e=i*60+DM+4*(RM-PM),n=ie.degToRad(e/4-180),s=Math.sin(Qa)*Math.sin(pc)+Math.cos(Qa)*Math.cos(pc)*Math.cos(n),o=Math.asin(ie.clamp(s,-1,1)),r=Math.max(1e-5,Math.cos(o)),a=(Math.sin(pc)-Math.sin(o)*Math.sin(Qa))/(r*Math.cos(Qa));let l=Math.acos(ie.clamp(a,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(r*Math.sin(l),Math.sin(o),-r*Math.cos(l)).normalize(),t}const Mf=new yt("#5a6b44");function ai(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function ou(i,t=0){const e=ie.clamp(i,_s,yr);let n=0;for(let m=0;m<mo.length-1;m++)e>=mo[m].h&&(n=m);const s=Math.min(mo.length-1,n+1),o=mo[n],r=mo[s],a=n===s?0:(e-o.h)/Math.max(1e-4,r.h-o.h),l=a*a*(3-2*a);xf(e,tl),Le.hours=e,Le.formatted=vf(e),Le.sunDir.copy(tl),Le.sunAltitudeDeg=ie.radToDeg(Math.asin(ie.clamp(tl.y,-1,1)));const c=ie.lerp(o.moonMix,r.moonMix,l);pr.copy(tl),pr.y<.05&&(pr.y=.05,pr.normalize()),pr.lerp(su,c).normalize(),Le.lightDir.copy(pr),ai(Le.sunColor,jd,Kd,o.sunCol,r.sunCol,l),ai(Le.hemiSkyColor,$d,Jd,o.hemiSky,r.hemiSky,l),ai(Le.hemiGroundColor,Qd,tf,o.hemiGnd,r.hemiGnd,l),t>0&&Le.hemiGroundColor.lerp(Mf,Math.min(1,t)*.65),ai(Le.fillColor,ef,nf,o.fillCol,r.fillCol,l),ai(Le.zenithColor,sf,of,o.zenCol,r.zenCol,l),ai(Le.horizonColor,rf,af,o.horCol,r.horCol,l),ai(Le.sunGlowColor,lf,cf,o.glowCol,r.glowCol,l),ai(Le.fogColor,uf,hf,o.fogCol,r.fogCol,l),ai(Le.mistColor,df,ff,o.mistCol,r.mistCol,l),ai(Le.snowColor,pf,mf,o.snowCol,r.snowCol,l),ai(Le.trailTint,gf,_f,o.trailTint,r.trailTint,l),Le.sunIntensity=ie.lerp(o.sunInt,r.sunInt,l),Le.hemiIntensity=ie.lerp(o.hemiInt,r.hemiInt,l),Le.fillIntensity=ie.lerp(o.fillInt,r.fillInt,l),Le.mistOpacity=ie.lerp(o.mistOpacity,r.mistOpacity,l);const u=Math.min(1,Math.max(0,t)),h=ie.lerp(o.staticShadow,r.staticShadow,l),p=ie.lerp(o.dynShadowInt,r.dynShadowInt,l);return Le.staticShadowStrength=ie.lerp(h,Math.min(.92,h+.16),u),Le.dynamicShadowIntensity=ie.lerp(p,Math.min(.95,p+.16),u),Le.dynamicShadowRadius=ie.lerp(o.dynRadius,r.dynRadius,l),Le.starAlpha=ie.lerp(o.starAlpha,r.starAlpha,l),Le.windowEmissive=ie.lerp(o.winEmissive,r.winEmissive,l),Le.exposure=ie.lerp(o.exposure,r.exposure,l),Le}const mc=new y,mr=new y;function LM(i,t=0){const e=(i%1+1)%1;if(e<=.75)return ou(_s+e/.75*(yr-_s),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=mo[mo.length-1],r=mo[0];xf(_s,mc),mr.copy(mc),mr.y<.05&&(mr.y=.05,mr.normalize()),mr.lerp(su,r.moonMix).normalize(),Le.hours=_s,Le.formatted=vf(_s),Le.sunDir.copy(mc),Le.lightDir.copy(su).lerp(mr,s).normalize(),Le.sunAltitudeDeg=ie.radToDeg(Math.asin(ie.clamp(Le.sunDir.y,-1,1))),ai(Le.sunColor,jd,Kd,o.sunCol,r.sunCol,s),ai(Le.hemiSkyColor,$d,Jd,o.hemiSky,r.hemiSky,s),ai(Le.hemiGroundColor,Qd,tf,o.hemiGnd,r.hemiGnd,s),t>0&&Le.hemiGroundColor.lerp(Mf,Math.min(1,t)*.65),ai(Le.fillColor,ef,nf,o.fillCol,r.fillCol,s),ai(Le.zenithColor,sf,of,o.zenCol,r.zenCol,s),ai(Le.horizonColor,rf,af,o.horCol,r.horCol,s),ai(Le.sunGlowColor,lf,cf,o.glowCol,r.glowCol,s),ai(Le.fogColor,uf,hf,o.fogCol,r.fogCol,s),ai(Le.mistColor,df,ff,o.mistCol,r.mistCol,s),ai(Le.snowColor,pf,mf,o.snowCol,r.snowCol,s),ai(Le.trailTint,gf,_f,o.trailTint,r.trailTint,s),Le.sunIntensity=ie.lerp(o.sunInt,r.sunInt,s),Le.hemiIntensity=ie.lerp(o.hemiInt,r.hemiInt,s),Le.fillIntensity=ie.lerp(o.fillInt,r.fillInt,s),Le.mistOpacity=ie.lerp(o.mistOpacity,r.mistOpacity,s);const a=Math.min(1,Math.max(0,t)),l=ie.lerp(o.staticShadow,r.staticShadow,s),c=ie.lerp(o.dynShadowInt,r.dynShadowInt,s);return Le.staticShadowStrength=ie.lerp(l,Math.min(.92,l+.16),a),Le.dynamicShadowIntensity=ie.lerp(c,Math.min(.95,c+.16),a),Le.dynamicShadowRadius=ie.lerp(o.dynRadius,r.dynRadius,s),Le.starAlpha=ie.lerp(o.starAlpha,r.starAlpha,s),Le.windowEmissive=ie.lerp(o.winEmissive,r.winEmissive,s),Le.exposure=ie.lerp(o.exposure,r.exposure,s),Le}async function $r(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function IM(){const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=document.getElementById("app"),n=new xx({antialias:!t,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=fd,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=t?au:cd,e.appendChild(n.domElement);const s=CM({renderer:n,isMobile:t}),o=new Nd;o.fog=new vu("#d2e2f2",68e-5);const r=new ps(42,window.innerWidth/window.innerHeight,.5,4e3);let a=ll;const l=ou(a),c=l.lightDir.clone(),u=Ux(l.sunDir);o.add(u);const h=new Ch("#ffefd6",l.sunIntensity);h.position.copy(c).multiplyScalar(300),h.castShadow=!0;const p=t?2048:4096;h.shadow.mapSize.set(p,p),h.shadow.camera.near=25,h.shadow.camera.far=560,h.shadow.camera.left=-215,h.shadow.camera.right=215,h.shadow.camera.top=215,h.shadow.camera.bottom=-215,h.shadow.bias=-8e-5,h.shadow.normalBias=.03,h.shadow.radius=l.dynamicShadowRadius,h.shadow.intensity=l.dynamicShadowIntensity,o.add(h),o.add(h.target);const m=new P0("#7caee5","#b0c7de",l.hemiIntensity);o.add(m);const _=new Ch("#b0cce9",l.fillIntensity);_.position.set(220,120,-210),o.add(_);const v=bM({renderer:n,scene:o,sun:h,sunDir:c,isMobile:t}),g=new R0,f=I=>`./assets/${I}`,T=15;let C=0;const x=I=>Promise.resolve(I).then(Z=>{var Et;return(Et=window.__loader)==null||Et.progress(++C/T),Z}),[F,U,L,D,w,S,N,H,z,X,j,W,st,q,K]=await Promise.all([x(fetch(f("sim_meta.json")).then(I=>I.json())),x($r(f("terrain_hi_u16.bin"),Uint16Array)),x($r(f("horizon_lo.bin"),Float32Array)),x($r(f("horizon_lo_idx.bin"),Uint32Array)),x(fetch(f("trees_chunks.json")).then(I=>I.json())),x($r(f("trees_chunks_u16.bin"),Uint16Array)),x(fetch(f("lifts_sim.json")).then(I=>I.json())),x(fetch(f("ski_graph.json")).then(I=>I.json())),x(fetch(f("landmarks.json")).then(I=>I.json())),x(g.loadAsync(f("terrain_normal_3m.png"))),x(g.loadAsync(f("terrain_surface_3m.png"))),x(g.loadAsync(f("terrain_road_3m.png"))),x(g.loadAsync(f("terrain_summer_3m.jpg"))),x($r(f("valley_hi_u16.bin"),Uint16Array).catch(()=>null)),x(g.loadAsync(f("valley_normal_1m.png")).catch(()=>null))]),{width_u:Mt,height_u:It,rows:jt,cols:ce,z_min_u:ct,z_max_u:Gt}=F.terrain,it=new Float32Array(jt*ce),tt=Gt-ct;for(let I=0;I<it.length;I++)it[I]=ct+U[I]/65535*tt;const ut=new y(F.summit_top_3[0],0,F.summit_top_3[2]),Tt=ie.degToRad(26),Pt=ie.degToRad(60),zt=ie.degToRad(40),ft=ie.degToRad(60),Ot=ut.clone(),P=ut.clone().add(new y(120,194,-144));r.position.copy(P);const J=new Sx(r,n.domElement);J.target.copy(Ot),J.enableDamping=!0,J.dampingFactor=.06,J.enablePan=!1,J.screenSpacePanning=!1,J.zoomToCursor=!1,J.minDistance=85,J.maxDistance=460,J.minPolarAngle=Tt,J.maxPolarAngle=Pt,J.update();const pt=new ts(0,0,0,"YXZ");function At(I,Z){const Et=I.x-ut.x,G=I.y-ut.y,d=I.z-ut.z,gt=Math.max(1e-4,Math.hypot(Et,G,d)),Ht=Math.acos(ie.clamp(G/gt,-1,1)),me=ie.clamp((Ht-Tt)/(Pt-Tt),0,1),De=ie.lerp(zt,ft,me),gn=Math.atan2(Et,d),nt=-(Math.PI*.5-De);return pt.set(nt,gn,0,"YXZ"),Z.setFromEuler(pt)}At(r.position,r.quaternion);const ht=t?2:1,bt=Math.floor((jt-1)/ht)+1,ot=Math.floor((ce-1)/ht)+1,b=F.valley||null,M=!!(b&&q&&K);let V=null,Q=0,lt=0,$=0,Lt=0,et=6,Ct=0,Jt=0,vt=null;const Rt=(I,Z)=>!V||I<0||I>=bt-1||Z<0||Z>=ot-1?!1:V[I*(ot-1)+Z]===1,ee=(I,Z)=>{const Et=Math.min(jt-1,I*ht),G=Math.min(ce-1,Z*ht);return it[Et*ce+G]},Wt=(I,Z)=>{const Et=Math.max(0,Math.min(1,I/Mt+.5))*(ot-1),G=Math.max(0,Math.min(1,Z/It+.5))*(bt-1),d=Math.min(ot-2,Math.floor(Et)),gt=Math.min(bt-2,Math.floor(G));if(vt&&Rt(gt,d)){const an=Math.max(0,Math.min(Jt-1.0001,(Et-$)*et)),ln=Math.max(0,Math.min(Ct-1.0001,(G-Q)*et)),cn=Math.min(Jt-2,Math.floor(an)),Fe=Math.min(Ct-2,Math.floor(ln)),ke=an-cn,Je=ln-Fe,Pn=vt[Fe*Jt+cn],Ne=vt[(Fe+1)*Jt+cn],fn=vt[(Fe+1)*Jt+cn+1],Vn=vt[Fe*Jt+cn+1];return ke+Je<=1?Pn+ke*(Vn-Pn)+Je*(Ne-Pn):fn+(1-ke)*(Ne-fn)+(1-Je)*(Vn-fn)}const Ht=Et-d,me=G-gt,De=Math.min(ce-1,d*ht),gn=Math.min(ce-1,(d+1)*ht),nt=Math.min(jt-1,gt*ht),ve=Math.min(jt-1,(gt+1)*ht),ae=it[nt*ce+De],Ee=it[ve*ce+De],Re=it[ve*ce+gn],Ge=it[nt*ce+gn];return Ht+me<=1?ae+Ht*(Ge-ae)+me*(Ee-ae):Re+(1-Ht)*(Ee-Re)+(1-me)*(Ge-Re)},Zt=(I,Z,Et)=>{const G=t?.9:.6,d=Wt(I-G,Z),gt=Wt(I+G,Z),Ht=Wt(I,Z-G),me=Wt(I,Z+G);return Et.set(d-gt,2*G,Ht-me).normalize()},de=new Dr(Mt,It,ot-1,bt-1);de.rotateX(-Math.PI/2);const pe=de.attributes.position.array;for(let I=0;I<bt;I++){const Z=Math.min(jt-1,I*ht);for(let Et=0;Et<ot;Et++){const G=Math.min(ce-1,Et*ht);pe[(I*ot+Et)*3+1]=it[Z*ce+G]}}de.computeVertexNormals();const Se=sd(X,j,W,st,c),B=new ye(de,Se);B.receiveShadow=!0,B.renderOrder=-2,o.add(B);let Ft=null;if(M){const I=b.rows,Z=b.cols,Et=new Float32Array(I*Z),G=b.z_max_y-b.z_min_y;for(let ve=0;ve<Et.length;ve++)Et[ve]=b.z_min_y+q[ve]/65535*G;const d=atob(b.cell_mask_b64);b.r1-b.r0;const gt=b.c1-b.c0,Ht=new Uint8Array(d.length);for(let ve=0;ve<d.length;ve++)Ht[ve]=d.charCodeAt(ve);const me=b.x_max_u-b.x_min_u,De=b.z_max_u-b.z_min_u,gn=(ve,ae)=>{const Ee=Math.max(0,Math.min(1,(ve-b.x_min_u)/me))*(Z-1),Re=Math.max(0,Math.min(1,(ae-b.z_min_u)/De))*(I-1),Ge=Math.min(Z-2,Math.floor(Ee)),an=Math.min(I-2,Math.floor(Re)),ln=Ee-Ge,cn=Re-an,Fe=Et[an*Z+Ge],ke=Et[(an+1)*Z+Ge],Je=Et[(an+1)*Z+Ge+1],Pn=Et[an*Z+Ge+1];return ln+cn<=1?Fe+ln*(Pn-Fe)+cn*(ke-Fe):Je+(1-ln)*(ke-Je)+(1-cn)*(Pn-Je)};V=new Uint8Array((bt-1)*(ot-1)),Q=bt,lt=0,$=ot,Lt=0;let nt=0;for(let ve=0;ve<bt-1;ve++)for(let ae=0;ae<ot-1;ae++){let Ee=!1;if(ht===1)ve>=b.r0&&ve<b.r1&&ae>=b.c0&&ae<b.c1&&(Ee=Ht[(ve-b.r0)*gt+(ae-b.c0)]===1);else{const Re=(ae/(ot-1)-.5)*Mt,Ge=((ae+1)/(ot-1)-.5)*Mt,an=(ve/(bt-1)-.5)*It,ln=((ve+1)/(bt-1)-.5)*It;if(Re>=b.x_min_u&&Ge<=b.x_max_u&&an>=b.z_min_u&&ln<=b.z_max_u){const cn=.5*(Re+Ge),Fe=.5*(an+ln),ke=Math.floor((cn/Mt+.5)*(ce-1)),Je=Math.floor((Fe/It+.5)*(jt-1));Je>=b.r0&&Je<b.r1&&ke>=b.c0&&ke<b.c1&&(Ee=Ht[(Je-b.r0)*gt+(ke-b.c0)]===1)}}Ee&&(V[ve*(ot-1)+ae]=1,nt++,ve<Q&&(Q=ve),ve+1>lt&&(lt=ve+1),ae<$&&($=ae),ae+1>Lt&&(Lt=ae+1))}if(nt>0){const ve=new Uint32Array(((bt-1)*(ot-1)-nt)*6);let ae=0;for(let Ne=0;Ne<bt-1;Ne++)for(let fn=0;fn<ot-1;fn++){if(V[Ne*(ot-1)+fn]===1)continue;const Vn=Ne*ot+fn,Ti=(Ne+1)*ot+fn,vi=(Ne+1)*ot+(fn+1),bn=Ne*ot+(fn+1);ve[ae++]=Vn,ve[ae++]=Ti,ve[ae++]=bn,ve[ae++]=Ti,ve[ae++]=vi,ve[ae++]=bn}de.setIndex(new Te(ve,1)),Ct=(lt-Q)*et+1,Jt=(Lt-$)*et+1,vt=new Float32Array(Ct*Jt);const Ee=new Uint8Array(Ct*Jt);for(let Ne=Q;Ne<lt;Ne++)for(let fn=$;fn<Lt;fn++){if(!Rt(Ne,fn))continue;const Vn=(Ne-Q)*et,Ti=(fn-$)*et;for(let vi=0;vi<=et;vi++){const bn=(Vn+vi)*Jt+Ti;for(let ns=0;ns<=et;ns++)Ee[bn+ns]=1}}const Re=new Int32Array(Ct*Jt).fill(-1);let Ge=0;for(let Ne=0;Ne<Ee.length;Ne++)Ee[Ne]&&(Re[Ne]=Ge++);const an=new Float32Array(Ge*3),ln=new Float32Array(Ge*2);for(let Ne=0;Ne<Ct;Ne++){const Vn=((Q+Ne/et)/(bt-1)-.5)*It,Ti=1-(Vn-b.z_min_u)/De,vi=Ne%et===0,bn=Q+Math.floor(Ne/et),ns=Ne%et/et;for(let Vi=0;Vi<Jt;Vi++){const Es=Ne*Jt+Vi,is=Re[Es];if(is<0)continue;const Vs=(($+Vi/et)/(ot-1)-.5)*Mt,Gr=(Vs-b.x_min_u)/me,So=Vi%et===0,Ui=$+Math.floor(Vi/et),fa=Vi%et/et;let so;vi&&So?so=Rt(bn-1,Ui-1)&&Rt(bn-1,Ui)&&Rt(bn,Ui-1)&&Rt(bn,Ui)?gn(Vs,Vn):ee(bn,Ui):vi&&Rt(bn-1,Ui)!==Rt(bn,Ui)?so=ee(bn,Ui)*(1-fa)+ee(bn,Ui+1)*fa:So&&Rt(bn,Ui-1)!==Rt(bn,Ui)?so=ee(bn,Ui)*(1-ns)+ee(bn+1,Ui)*ns:so=gn(Vs,Vn),vt[Es]=so,an[is*3+0]=Vs,an[is*3+1]=so,an[is*3+2]=Vn,ln[is*2+0]=Gr,ln[is*2+1]=Ti}}const cn=new Uint32Array(nt*et*et*6);let Fe=0;for(let Ne=Q;Ne<lt;Ne++)for(let fn=$;fn<Lt;fn++){if(!Rt(Ne,fn))continue;const Vn=(Ne-Q)*et,Ti=(fn-$)*et;for(let vi=0;vi<et;vi++){const bn=Vn+vi,ns=bn+1;for(let Vi=0;Vi<et;Vi++){const Es=Ti+Vi,is=Es+1,io=Re[bn*Jt+Es],Vs=Re[ns*Jt+Es],Gr=Re[ns*Jt+is],So=Re[bn*Jt+is];cn[Fe++]=io,cn[Fe++]=Vs,cn[Fe++]=So,cn[Fe++]=Vs,cn[Fe++]=Gr,cn[Fe++]=So}}}const ke=new Dn;ke.setAttribute("position",new Te(an,3)),ke.setAttribute("uv",new Te(ln,2)),ke.setIndex(new Te(cn,1)),ke.computeVertexNormals(),ke.computeBoundingBox(),ke.computeBoundingSphere();const Je=new Qn(me/Mt,De/It,b.x_min_u/Mt+.5,.5-b.z_max_u/It),Pn=sd(K,j,W,st,c,{sharedUniforms:Se.userData,surfUvTransform:Je});Ft=new ye(ke,Pn),Ft.name="RiverValleyLOD3",Ft.receiveShadow=!0,Ft.renderOrder=-2,o.add(Ft)}}const at=F.horizon.n_verts,St=new Float32Array(at*3),Xt=new Float32Array(at*3),Qt=new Float32Array(at*3),Me=new yt("#eef4fb"),He=new yt("#395047"),dn=new yt("#4f7039"),We=new yt("#28402d"),vn=new yt;for(let I=0;I<at;I++){const Z=I*4;St[I*3+0]=L[Z+0],St[I*3+1]=L[Z+1],St[I*3+2]=L[Z+2];const Et=L[Z+3],G=Math.min(1,Math.max(0,(L[Z+1]-10)/48));vn.copy(Me).lerp(He,Et*(.78-.28*G)),Xt[I*3+0]=vn.r,Xt[I*3+1]=vn.g,Xt[I*3+2]=vn.b,vn.copy(dn).lerp(We,Math.min(1,Et*1.15)),Qt[I*3+0]=vn.r,Qt[I*3+1]=vn.g,Qt[I*3+2]=vn.b}const Sn=new Dn;Sn.setAttribute("position",new Te(St,3)),Sn.setAttribute("color",new Te(Xt,3)),Sn.setAttribute("aSummerColor",new Te(Qt,3)),Sn.setIndex(new Te(D,1)),Sn.computeVertexNormals();const On=Fx(),Un=new ye(Sn,On);Un.receiveShadow=!0,o.add(Un);const Ze=vM({chunksMeta:w,treesU16:S,isMobile:t});o.add(Ze.group);const Yn=Ox(),ti=Bx(),pn=Vx(N,Yn,Wt,ti,{sampleTerrainNormal:Zt,snowMixUniform:Se.userData.snowMixUniform,sunDirUniform:Se.userData.sunDirUniform});o.add(pn.group);const mn=lM(z,Yn,Wt,Se.userData.snowMixUniform);o.add(mn.group);const xn=jx(t,Wt);o.add(xn.mesh);const _n=Jx(t);o.add(_n.points);const tn=Xx(pn,H,Wt,Zt,xn,t,_n,z,ti);o.add(tn.group);const Ve=dM({skiGraph:H,liftsData:N,landmarksData:z,treeObstacles:Ze.treeObstacles,sampleTerrainY:Wt,sampleTerrainNormal:Zt,sprayController:_n});o.add(Ve.group);const Oi=qx(Mt,It,t);o.add(Oi.group),v.attachToScene(o,{skipObjects:[u,Un,xn.mesh,_n.points,Oi.group],spruceMat:Ze.treeMat});const as=document.getElementById("top-bar"),Ms=document.getElementById("mode-slider"),ls=document.getElementById("mode-thumb"),Ss=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),Hn=document.querySelector('#mode-slider .mode-btn[data-mode="west"]'),A=document.getElementById("west-dropdown"),R=Array.from(document.querySelectorAll("#west-dropdown [data-west]")),O=document.getElementById("dof-toggle-btn"),Y=document.getElementById("menu-wrap"),k=document.getElementById("menu-toggle-btn"),wt=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),kt=document.querySelector('#menu-dropdown [data-action="switch-season"]'),qt=document.querySelector('#menu-dropdown [data-action="low-graphics"]'),Bt=document.getElementById("menu-fps"),re=document.getElementById("season-menu-label"),ne=document.getElementById("time-slider-wrap"),fe=document.getElementById("time-knob"),Ie=document.getElementById("time-label"),Ae=document.getElementById("follow-pill"),he=document.getElementById("follow-status"),_e=new y,ue=new yt;let te=0,Ue="winter",be="winter",en=!1,Bn=0;const Gn=2.2,fi=9;let $e=0,Zn=ll,hn=null,nn=!1;function ei(){return hn||(hn=gM({summerImg:st.image,surfaceImg:j.image,roadImg:W.image,landmarksData:z,widthU:Mt,heightU:It,sampleTerrainY:Wt,sampleTerrainNormal:Zt,isMobile:t}),v.attachToMaterial(hn.shrubMat,{normalBias:.02,depthBias:-15e-5}),o.add(hn.group),hn)}function ni(I){const Z=ie.clamp(I,0,1),Et=1-Z;Se.userData.snowMixUniform.value=Et,Ze.treeMat.userData.treeSnowUniform.value=Et,Ze.treeMat.userData.treeScaleUniform.value=1+.1*Z,On.userData.summerTUniform.value=Z;const G=ie.smoothstep(Z,0,.55);Oi.setSnowOpacity(1-G);const d=Et>.35;if(mn.setSnowVisible(d),pn.setSnowVisible(d),hn||Z>.74){const gt=ei(),Ht=ie.smoothstep(Z,.74,1);gt.setGrowth(Ht)}}function An(I,{immediateBake:Z=!1,skipForestBake:Et=!1,todOverride:G=null}={}){a=ie.clamp(I,_s,yr);const d=G||ou(a,$e);h.color.copy(d.sunColor),h.intensity=d.sunIntensity,h.shadow.radius=d.dynamicShadowRadius,h.shadow.intensity=nn?0:d.dynamicShadowIntensity,m.color.copy(d.hemiSkyColor),m.groundColor.copy(d.hemiGroundColor),m.intensity=d.hemiIntensity,_.color.copy(d.fillColor),_.intensity=d.fillIntensity,n.toneMappingExposure=d.exposure,o.fog.color.copy(d.fogColor),document.body.style.background=`#${d.fogColor.getHexString()}`;const gt=u.material.uniforms;gt.uZenith.value.copy(d.zenithColor),gt.uHorizon.value.copy(d.horizonColor),gt.uSunGlow.value.copy(d.sunGlowColor),gt.uStarAlpha.value=d.starAlpha,gt.uSunDir.value.copy(d.sunDir);const Ht=ie.clamp((d.sunIntensity*.24+d.hemiIntensity*.55)/1.28,.36,1);ue.copy(d.snowColor).multiplyScalar(Ht),Oi.setTimeColors(d.mistColor,d.snowColor,d.mistOpacity),xn.setTimeColors(d.fogColor,d.trailTint),pn.setTimeColors(d.fogColor,d.trailTint,d.sunIntensity),_n.setTimeColors(d.fogColor,ue),mn.setTimeColors(d.fogColor,ue),mn.setNightGlow(d.windowEmissive),v.setStaticShadowStrength(nn?0:d.staticShadowStrength);const me=(a-_s)/(yr-_s);fe&&(fe.style.left=`${me*100}%`),Ie&&(Ie.textContent=d.formatted),ne&&(ne.setAttribute("aria-valuenow",a.toFixed(2)),ne.setAttribute("aria-valuetext",d.formatted)),v.setSunDirection(d.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Se}),!(Et||nn)&&(Z?(te&&(cancelAnimationFrame(te),te=0),v.setSunDirection(d.lightDir,{forestCtrl:Ze,skyDome:null,terrainMat:Se})):(_e.copy(d.lightDir),te||(te=requestAnimationFrame(()=>{te=0,v.setSunDirection(_e,{forestCtrl:Ze,skyDome:null,terrainMat:Se})}))))}if(An(ll,{immediateBake:!0}),ne){let I=!1;const Z=G=>{const d=ne.getBoundingClientRect();if(d.width<=1)return;const gt=ie.clamp((G-d.left)/d.width,0,1);An(_s+gt*(yr-_s))};ne.addEventListener("pointerdown",G=>{G.stopPropagation(),G.preventDefault(),I=!0,ne.setPointerCapture(G.pointerId),ne.classList.add("is-dragging"),Z(G.clientX)}),ne.addEventListener("pointermove",G=>{I&&(G.stopPropagation(),Z(G.clientX))});const Et=G=>{I&&(G.stopPropagation(),I=!1,ne.classList.remove("is-dragging"),ne.hasPointerCapture(G.pointerId)&&ne.releasePointerCapture(G.pointerId))};ne.addEventListener("pointerup",Et),ne.addEventListener("pointercancel",Et),ne.addEventListener("keydown",G=>{const d=G.shiftKey?1:.25;G.key==="ArrowLeft"||G.key==="ArrowDown"?(G.preventDefault(),An(a-d,{immediateBake:!0})):(G.key==="ArrowRight"||G.key==="ArrowUp")&&(G.preventDefault(),An(a+d,{immediateBake:!0}))})}let on=!1,xe=null;const yn=document.getElementById("focus-ping"),gi=new y,Pi=new y;function cs(I,Z){yn&&(yn.style.left=`${I}px`,yn.style.top=`${Z}px`,yn.classList.remove("is-pinging"),yn.offsetWidth,yn.classList.add("is-pinging"))}function Di(I){on=!!I,on||(xe=null),O&&(O.classList.toggle("is-active",on),O.setAttribute("aria-pressed",on?"true":"false"))}O&&(O.addEventListener("pointerdown",I=>I.stopPropagation()),O.addEventListener("pointerup",I=>I.stopPropagation()),O.addEventListener("click",I=>{I.stopPropagation(),Di(!on)}));let Xe="mount",sn=null,Cn=!1,Ce=null;const rn=new y,jn=P.clone(),ii=Ot.clone();let Be="none",qe=0,Mn=.7;const kn=new y,Kn=new y,li=new y,Oe=new y,Fn=new mi,_i=new mi;let oi=0;function Ei(I){Ae&&(Ae.style.display=I?"inline-flex":"none")}let si="high",Li=!1;function Bi(I){if(Li=!!I,Li&&us(!1),A&&Hn&&as&&Li){const Z=as.getBoundingClientRect(),Et=Hn.getBoundingClientRect(),G=A.offsetWidth||130,d=Et.left-Z.left+(Et.width-G)*.5,gt=Math.max(0,Z.width-G);A.style.left=`${ie.clamp(d,0,gt)}px`}A&&A.classList.toggle("is-open",Li),Hn&&Hn.setAttribute("aria-expanded",Li?"true":"false")}let ys=!1;function us(I){ys=!!I,ys&&Li&&Bi(!1),Y&&Y.classList.toggle("is-open",ys),k&&(k.classList.toggle("is-active",ys),k.setAttribute("aria-expanded",ys?"true":"false"))}function Bo(){wt&&wt.classList.toggle("is-active",Cn);for(const I of R)I.classList.toggle("is-active",Xe==="west"&&I.dataset.west===si)}let yi=!1,Ir=0,Wn=0;const ci=new Set,Ii=new ts(0,0,0,"YXZ"),Gi=new y,wn=new y,Xn=new y,Rn=new y,ri=new y,la=1,ks=.2,hs=document.getElementById("fly-hint"),Go=document.getElementById("fly-joy"),ds=document.getElementById("fly-joy-knob"),ui=document.getElementById("fly-vert"),ws=document.getElementById("fly-vert-knob");let ko=0;const ki={jx:0,jy:0,v:0};t&&document.body.classList.add("is-fly-touch");function Mo(){t||!hs||window.matchMedia("(pointer: coarse)").matches||(hs.classList.add("is-visible"),clearTimeout(ko),ko=setTimeout(()=>hs.classList.remove("is-visible"),6e3))}function ca(){yi=!1,J.enabled=!0,ci.clear(),ki.jx=ki.jy=ki.v=0,clearTimeout(ko),hs&&hs.classList.remove("is-visible"),document.body.classList.remove("is-flying"),n.domElement.style.cursor="",ds&&(ds.style.transform=""),ws&&(ws.style.transform="")}function vl(){if(us(!1),Bi(!1),yi){Mo();return}sn===null&&!Cn&&Ce===null&&Be!=="to_mount"&&(jn.copy(r.position),ii.copy(ut)),sn=null,Cn=!1,Ce=null,xe=null,Be="none",Ei(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),Ii.setFromQuaternion(r.quaternion,"YXZ"),Ir=Ii.y,Wn=Ii.x,Rn.set(0,0,0),yi=!0,J.enabled=!1,document.body.classList.add("is-flying"),n.domElement.style.cursor="grab",Ns("fly"),Mo()}function ua(I){Wn=ie.clamp(Wn,-1.48,1.48),Ii.set(Wn,Ir,0,"YXZ"),r.quaternion.setFromEuler(Ii),Gi.set(0,0,-1).applyQuaternion(r.quaternion),wn.set(1,0,0).applyQuaternion(r.quaternion);let Z=(ci.has("KeyD")?1:0)-(ci.has("KeyA")?1:0)+ki.jx,Et=(ci.has("KeyW")?1:0)-(ci.has("KeyS")?1:0)-ki.jy,G=(ci.has("Space")?1:0)-(ci.has("ControlLeft")||ci.has("ControlRight")?1:0)+ki.v;const d=Math.hypot(Z,Et);d>1&&(Z/=d,Et/=d),G=ie.clamp(G,-1,1),Xn.set(0,0,0).addScaledVector(Gi,Et).addScaledVector(wn,Z),Xn.y+=G;const gt=Wt(r.position.x,r.position.z),Ht=Math.hypot(r.position.x-ut.x,r.position.y-30,r.position.z-ut.z),me=Math.min(Ht,Math.max(0,r.position.y-gt)*3+4),De=ie.clamp(2.5+.2*me,2.5,90);ri.subVectors(Xn,Rn);const gn=ri.length();if(gn>1e-6){const ve=1/(Xn.length()>Rn.length()+1e-4?la:ks);Rn.addScaledVector(ri,Math.min(1,ve*I/gn))}r.position.addScaledVector(Rn,De*I),r.position.y=ie.clamp(r.position.y,gt+.8,420),J.target.copy(r.position).addScaledVector(Gi,30)}window.addEventListener("keydown",I=>{!yi||I.metaKey||I.altKey||["KeyW","KeyA","KeyS","KeyD","Space","ControlLeft","ControlRight"].includes(I.code)&&(I.preventDefault(),ci.add(I.code))}),window.addEventListener("keyup",I=>ci.delete(I.code)),window.addEventListener("blur",()=>ci.clear());let es=null,Ur=0,Fr=0;n.domElement.addEventListener("pointerdown",I=>{if(!(!yi||es!==null)){es=I.pointerId,Ur=I.clientX,Fr=I.clientY;try{n.domElement.setPointerCapture(I.pointerId)}catch{}n.domElement.style.cursor="grabbing"}}),n.domElement.addEventListener("pointermove",I=>{if(!yi||I.pointerId!==es)return;const Z=t?.005:.0035;Ir-=(I.clientX-Ur)*Z,Wn-=(I.clientY-Fr)*Z,Ur=I.clientX,Fr=I.clientY});const ha=I=>{I.pointerId===es&&(es=null,yi&&(n.domElement.style.cursor="grab"))};n.domElement.addEventListener("pointerup",ha),n.domElement.addEventListener("pointercancel",ha);function da(I,Z,Et,G){if(!I)return;let d=null;const gt=me=>{const De=I.getBoundingClientRect();Et(me.clientX-(De.left+De.width/2),me.clientY-(De.top+De.height/2),De)};I.addEventListener("pointerdown",me=>{d===null&&(d=me.pointerId,I.setPointerCapture(me.pointerId),I.classList.add("is-dragging"),me.stopPropagation(),gt(me))}),I.addEventListener("pointermove",me=>{me.pointerId===d&&gt(me)});const Ht=me=>{me.pointerId===d&&(d=null,I.classList.remove("is-dragging"),Z.style.transform="",G())};I.addEventListener("pointerup",Ht),I.addEventListener("pointercancel",Ht)}da(Go,ds,(I,Z,Et)=>{const G=Et.width/2-23,d=Math.hypot(I,Z),gt=d>G?G/d:1;I*=gt,Z*=gt,ds.style.transform=`translate(${I}px, ${Z}px)`,ki.jx=I/G,ki.jy=Z/G},()=>{ki.jx=0,ki.jy=0}),da(ui,ws,(I,Z,Et)=>{const G=Et.height/2-19;Z=ie.clamp(Z,-G,G),ws.style.transform=`translate(0, ${Z}px)`,ki.v=-Z/G},()=>{ki.v=0});function Ns(I,Z=!0){Bo(),I!=="fly"&&yi&&ca(),Xe=I;let Et=null;for(const G of Ss){const d=G.dataset.mode===I;G.classList.toggle("is-active",d),G.setAttribute("aria-pressed",d?"true":"false"),d&&(Et=G)}ls&&Et&&(Z||(ls.style.transition="none"),ls.style.width=`${Et.offsetWidth}px`,ls.style.transform=`translateX(${Et.offsetLeft}px)`,Z||(ls.offsetWidth,ls.style.transition=""))}requestAnimationFrame(()=>Ns(Xe,!1)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>Ns(Xe,!1));function xl(I){const Z=tn.getActivePeople();if(Z.length===0)return-1;const Et=[],G=[];for(let gt=0;gt<Z.length;gt++)Z[gt].id!==I&&(G.push(Z[gt].id),(Z[gt].state==="SKIING"||Z[gt].state==="RIDING")&&Et.push(Z[gt].id));const d=Et.length>0?Et:G;return d.length===0?Z[0].id:d[Math.floor(Math.random()*d.length)]}function Nr(I){const Z=tn.getActivePeople()[I];if(!Z)return;!yi&&sn===null&&!Cn&&Ce===null&&Be!=="to_mount"&&(jn.copy(r.position),ii.copy(ut)),Ce=null,Cn=!1,xe=null,sn=I,rn.copy(Z.pos),J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=2.6,J.maxDistance=48,J.minPolarAngle=ie.degToRad(15),J.maxPolarAngle=ie.degToRad(82),Be="to_follow",qe=0,Mn=.72,kn.copy(r.position),Kn.copy(J.target),Fn.copy(r.quaternion),Oe.set(Z.pos.x,Z.pos.y+.25,Z.pos.z);const Et=-Math.sin(Z.yaw),G=-Math.cos(Z.yaw),d=9.5,gt=ie.degToRad(62),Ht=d*Math.sin(gt),me=d*Math.cos(gt);li.set(Oe.x+(Et*.85-G*.52)*Ht,Math.max(Wt(Oe.x,Oe.z)+2.5,Oe.y+me),Oe.z+(G*.85+Et*.52)*Ht),he&&(he.textContent=`Following #${I+1} - ${tn.getSkierStatus(I)}`),Ei(!0),Ns("follow")}function zr(){if(Ue==="summer")return;!yi&&sn===null&&!Cn&&Ce===null&&Be!=="to_mount"&&(jn.copy(r.position),ii.copy(ut)),Ce=null,sn=null,xe=null,Cn=!0,rn.copy(Ve.pos),J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=1.6,J.maxDistance=42,J.minPolarAngle=ie.degToRad(15),J.maxPolarAngle=ie.degToRad(82),Be="to_follow_dog",qe=0,Mn=.72,kn.copy(r.position),Kn.copy(J.target),Fn.copy(r.quaternion),Oe.set(Ve.pos.x,Ve.pos.y+.16,Ve.pos.z);const I=-Math.sin(Ve.yaw),Z=-Math.cos(Ve.yaw),Et=6.2,G=ie.degToRad(62),d=Et*Math.sin(G),gt=Et*Math.cos(G);li.set(Oe.x+(I*.85-Z*.52)*d,Math.max(Wt(Oe.x,Oe.z)+1.8,Oe.y+gt),Oe.z+(Z*.85+I*.52)*d),he&&(he.textContent=`Following Dog - ${Ve.getStatusText()}`),Ei(!0),Ns("follow")}function bs(I,Z,Et,G,d,gt,Ht,me){!yi&&sn===null&&!Cn&&Ce===null&&Be!=="to_mount"&&(jn.copy(r.position),ii.copy(ut)),sn=null,Cn=!1,xe=null,Ce=new y(Et,G,d),J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=4.5,J.maxDistance=120,J.minPolarAngle=ie.degToRad(18),J.maxPolarAngle=ie.degToRad(82),Be="to_inspect",qe=0,Mn=.72,kn.copy(r.position),Kn.copy(J.target),Oe.copy(Ce),li.set(Et+gt,Math.max(Wt(Et+gt,d+me)+2,G+Ht),d+me),Ei(!1),Ns(I)}function no(){const I=yi;Ei(!1),Ns("mount"),!(!I&&sn===null&&!Cn&&Ce===null&&Be==="none")&&(sn=null,Cn=!1,Ce=null,xe=null,J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=85,J.maxDistance=460,J.minPolarAngle=Tt,J.maxPolarAngle=Pt,Be="to_mount",qe=0,Mn=.65,kn.copy(r.position),Kn.copy(J.target),Fn.copy(r.quaternion),li.copy(jn),Oe.copy(ut),At(jn,_i))}function ji(I,Z="high"){var Et,G;if(us(!1),Bi(!1),I==="mount")no();else if(I==="top"){const d=Wt(-82,56);bs("top","Summit Huts & 50m Radio Tower",-82,d+1.2,56,14,10,-14)}else if(I==="seat"){const d=((Et=z.mid_station)==null?void 0:Et.platform_pos)||((G=z.bridge)==null?void 0:G.p1)||[51,13.1,96.3],gt=Wt(d[0]+1.5,d[2]+1);bs("seat","Chairlift Spring, Bridge & 12-та станція",d[0]+1,gt+.5,d[2]+1,9,7,-10)}else if(I==="center"){const d=Wt(30.5,35.5);bs("center","Center Бугель Base Huts",30.5,d+.5,35.5,11,7.5,-11)}else if(I==="north"){const d=Wt(-24.5,-47.5);bs("north","North Бугель Base Huts",-24.5,d+.5,-47.5,10,7,-11)}else if(I==="west")if(si=Z==="mid"||Z==="low"?Z:"high",si==="mid"){const d=Wt(-149.2,-80.4);bs("west","Mid West Бугель",-149.2,d+.5,-80.4,11,8,-12)}else if(si==="low"){const d=Wt(-131.6,-128.3);bs("west","Low West Бугель",-131.6,d+.5,-128.3,11,8,-12)}else{const d=Wt(-122,-49.5);bs("west","High West Бугель",-122,d+.5,-49.5,11,8,-12)}else if(I==="fly")vl();else if(I==="follow"){const d=xl(sn);d>=0&&Nr(d)}}Ms&&(Ms.addEventListener("pointerdown",I=>I.stopPropagation()),Ms.addEventListener("pointerup",I=>I.stopPropagation()));for(const I of Ss)I.addEventListener("click",Z=>{if(Z.stopPropagation(),I.dataset.mode==="west"){Bi(!Li);return}ji(I.dataset.mode)});A&&(A.addEventListener("pointerdown",I=>I.stopPropagation()),A.addEventListener("pointerup",I=>I.stopPropagation()));for(const I of R)I.addEventListener("click",Z=>{Z.stopPropagation(),ji("west",I.dataset.west)});Y&&(Y.addEventListener("pointerdown",I=>I.stopPropagation()),Y.addEventListener("pointerup",I=>I.stopPropagation())),k&&k.addEventListener("click",I=>{I.stopPropagation(),us(!ys)});function Or(){en||(be=Ue==="winter"?"summer":"winter",Zn=a,en=!0,Bn=0,be==="summer"?(ei(),Ue="summer",pn.setSeason("summer"),tn.setSeason("summer"),mn.setSeason("summer"),Ve.group.visible=!1,xn.mesh.visible=!1,wt&&(wt.style.display="none"),(Cn||sn!==null)&&no()):sn!==null&&no(),re&&(re.textContent=be==="summer"?"Switch to Winter":"Switch to Summer"))}wt&&wt.addEventListener("click",I=>{I.stopPropagation(),us(!1),zr()}),kt&&kt.addEventListener("click",I=>{I.stopPropagation(),us(!1),Or()});function Br(I){nn=!!I,n.shadowMap.enabled=!nn,h.castShadow=!nn,qt&&(qt.classList.toggle("is-active",nn),qt.setAttribute("aria-checked",nn?"true":"false")),An(a,{immediateBake:!nn,skipForestBake:nn})}qt&&qt.addEventListener("click",I=>{I.stopPropagation(),us(!1),Br(!nn)}),window.addEventListener("pointerdown",I=>{ys&&Y&&!Y.contains(I.target)&&us(!1),Li&&A&&!A.contains(I.target)&&!(Hn!=null&&Hn.contains(I.target))&&Bi(!1)}),window.addEventListener("keydown",I=>{if(I.key==="Escape"&&(ys||Li)){us(!1),Bi(!1);return}I.key==="Escape"||I.key==="1"?ji("mount"):I.key==="2"?ji("top"):I.key==="3"?ji("seat"):I.key==="4"?ji("center"):I.key==="5"?ji("north"):I.key==="6"?ji("west"):I.key==="7"?ji("follow"):I.key==="8"&&ji("fly")}),J.addEventListener("start",()=>{Be!=="none"&&(Be="none")});const zs=new F0,E=new Pe,rt=new y,_t=tn.pickableMeshes,dt=Ve.pickableMeshes;function mt(I,Z,Et=28){const G=n.domElement.getBoundingClientRect(),d=I-G.left,gt=Z-G.top;if(E.set(d/G.width*2-1,-(gt/G.height)*2+1),zs.setFromCamera(E,r),Ue==="winter"&&!en&&zs.intersectObjects(dt,!1).length>0)return{type:"dog"};const Ht=zs.intersectObjects(_t,!1);if(Ht.length>0&&Ht[0].instanceId!==void 0){const nt=tn.resolveSkierId(Ht[0].object,Ht[0].instanceId);if(nt>=0)return{type:"skier",id:nt}}let me=null,De=1/0;if(Ue==="winter"&&!en&&(rt.set(Ve.pos.x,Ve.pos.y+.14,Ve.pos.z).project(r),rt.z>=-1&&rt.z<=1)){const nt=(rt.x*.5+.5)*G.width,ve=(-rt.y*.5+.5)*G.height,ae=Math.hypot(nt-d,ve-gt);ae<=Et&&(De=ae+rt.z*2,me={type:"dog"})}const gn=tn.getActivePeople();for(let nt=0;nt<gn.length;nt++){const ve=gn[nt].pos;if(rt.set(ve.x,ve.y+.22,ve.z).project(r),rt.z<-1||rt.z>1)continue;const ae=(rt.x*.5+.5)*G.width,Ee=(-rt.y*.5+.5)*G.height,Re=Math.hypot(ae-d,Ee-gt);if(Re<=Et){const Ge=Re+rt.z*2;Ge<De&&(De=Ge,me={type:"skier",id:nt})}}return me}function Yt(I,Z){const Et=n.domElement.getBoundingClientRect(),G=I-Et.left,d=Z-Et.top;E.set(G/Et.width*2-1,-(d/Et.height)*2+1),zs.setFromCamera(E,r);const gt=[B,mn.group,pn.group];Ft&&gt.push(Ft);for(let gn=0;gn<Ze.chunks.length;gn++){const nt=Ze.chunks[gn];nt.mesh.visible&&zs.ray.intersectsBox(nt.bounds)&&gt.push(nt.mesh)}const me=zs.intersectObjects(gt,!0).find(gn=>!gn.object.isPoints);if(me)return me.point.clone();const De=zs.intersectObject(Un,!1);return De.length>0?De[0].point.clone():null}let se=0,xt=0,Ut=!1;n.domElement.addEventListener("pointerdown",I=>{se=I.clientX,xt=I.clientY,Ut=!0}),n.domElement.addEventListener("pointermove",I=>{if(t||Ut)return;const Z=mt(I.clientX,I.clientY,20);n.domElement.style.cursor=Z?"pointer":"grab"}),n.domElement.addEventListener("pointerup",I=>{if(Ut=!1,Math.hypot(I.clientX-se,I.clientY-xt)>6||I.button===2)return;const Et=yi?null:mt(I.clientX,I.clientY,28);if((Et==null?void 0:Et.type)==="dog")zr();else if((Et==null?void 0:Et.type)==="skier")Nr(Et.id);else if(on&&sn===null&&!Cn){const G=Yt(I.clientX,I.clientY);G&&(xe=G,cs(I.clientX,I.clientY))}}),window.addEventListener("resize",()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),s.setSize(window.innerWidth,window.innerHeight),Ns(Xe,!1)});function Nt(I,Z,Et,G,d,gt){Be="none",sn=null,Cn=!1,xe=null,Ei(!1),J.target.set(I,Z,Et);const Ht=new eu(G,ie.degToRad(d),ie.degToRad(gt)),me=new y().setFromSpherical(Ht);r.position.copy(J.target).add(me),J.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:r,controls:J,nTrees:Ze.totalTrees,forestInfo:{totalTrees:Ze.totalTrees,baseTrees:Ze.baseTrees,extraTrees:Ze.extraTrees,chunkCount:Ze.chunks.length},nRoutes:H.routes.length,nLifts:N.length,setLiftActive:pn.setLiftActive,switchSeason:Or,getSeason:()=>Ue,getShrubCount:()=>(hn==null?void 0:hn.totalShrubs)??0,nSkiers:tn.skiers.length,landmarks:z,enterFollowMode:Nr,enterFollowDogMode:zr,getCullingStats:()=>Vt.getStats(),getShadowStats:()=>v.getStats(),getMacroDofState:()=>s.getState(),setDofEnabled:Di,isDofEnabled:()=>on,setLowGraphics:Br,isLowGraphics:()=>nn,getCustomFocusPoint:()=>xe?xe.toArray():null,setTimeOfDay:I=>An(I,{immediateBake:!0}),getTimeOfDay:()=>a,setSunDirection:(I,Z,Et)=>v.setSunDirection(new y(I,Z,Et),{forestCtrl:Ze,skyDome:u,terrainMat:Se}),getDogState:()=>Ve.getStateSummary(),getDogScreenPos:()=>{const I=new y(Ve.pos.x,Ve.pos.y+.14,Ve.pos.z).project(r),Z=n.domElement.getBoundingClientRect();return{x:Z.left+(I.x*.5+.5)*Z.width,y:Z.top+(-I.y*.5+.5)*Z.height,ndcZ:I.z}},enterInspectLandmark:bs,returnToMountView:no,selectViewMode:ji,getActiveMode:()=>Xe,focusPoint:Nt,getSkierSummary:I=>{const Z=tn.getActivePeople()[I];return Z?{id:Z.id,isAero:Z.isAero,state:Z.state,yaw:Z.yaw,skiPitch:Z.skiPitch}:null},findSkierByFilter:I=>{var Z;return((Z=tn.getActivePeople().find(I))==null?void 0:Z.id)??-1},getMountAngles:()=>{const I=r.position.x-ut.x,Z=r.position.y-ut.y,Et=r.position.z-ut.z,G=Math.hypot(I,Z,Et)||1,d=ie.radToDeg(Math.acos(ie.clamp(Z/G,-1,1))),gt=new y(0,0,-1).applyQuaternion(r.quaternion),Ht=ie.radToDeg(Math.acos(ie.clamp(-gt.y,-1,1)));return{target:J.target.toArray(),camPos:r.position.toArray(),orbitPolarDeg:d,lookFromVertDeg:Ht}},getFollowedSkierId:()=>sn,getSkierScreenPos:I=>{const Z=tn.getActivePeople()[I];if(!Z)return null;const Et=new y(Z.pos.x,Z.pos.y+.22,Z.pos.z).project(r),G=n.domElement.getBoundingClientRect();return{x:G.left+(Et.x*.5+.5)*G.width,y:G.top+(-Et.y*.5+.5)*G.height,ndcZ:Et.z}},getVisibleSkiers:()=>{const I=n.domElement.getBoundingClientRect(),Z=[],Et=tn.getActivePeople();for(let G=0;G<Et.length;G++){const d=Et[G],gt=new y(d.pos.x,d.pos.y+.22,d.pos.z).project(r);gt.z>=-1&&gt.z<=1&&Math.abs(gt.x)<=.85&&Math.abs(gt.y)<=.85&&Z.push({id:G,x:I.left+(gt.x*.5+.5)*I.width,y:I.top+(-gt.y*.5+.5)*I.height,dist:r.position.distanceTo(d.pos)})}return Z.sort((G,d)=>G.dist-d.dist),Z}};const Vt=kx({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Dt=new y,le=new y;let Kt=performance.now(),oe=0,we=Kt;function $t(I){requestAnimationFrame($t);const Z=Math.min(.05,(I-Kt)/1e3);Kt=I,oe++;const Et=I-we;if(Et>=1e3&&(Bt&&(Bt.textContent=`${Math.round(oe*1e3/Et)} fps`),oe=0,we=I),Vt.updateFromCamera(r),Ze.updateVisibility(Vt),hn&&hn.group.visible&&hn.updateVisibility(Vt),en){Bn+=Z;const d=Math.min(1,Bn/Gn),gt=d*d*(3-2*d);$e=be==="summer"?gt:1-gt,ni($e);const Ht=d*fi%1,me=LM(Ht,$e);An(me.hours,{skipForestBake:!0,todOverride:me}),d>=1&&(en=!1,$e=be==="summer"?1:0,ni($e),be==="winter"&&(Ue="winter",pn.setSeason("winter"),tn.setSeason("winter"),mn.setSeason("winter"),Ve.group.visible=!0,xn.mesh.visible=!0,wt&&(wt.style.display="")),An(Zn,{immediateBake:!0}))}if(ti.userData.timeUniform.value=I*.001,pn.advanceLifts(Z),tn.updateSkiers(Z,I*.001,r.position,Vt,sn),Ue==="winter"&&(Ve.update(Z,I*.001,tn.skiers,r.position),xn.update(I*.001),_n.update(I*.001,n.domElement.height)),mn.updateLandmarks(I*.001),pn.updateCarrierVisuals(Vt),Oi.updateAtmosphere(Z),yi)ua(Z);else if(Be!=="none"){qe+=Z;const d=Math.min(1,qe/Mn),gt=1-Math.pow(1-d,3);if(Be==="to_follow"&&sn!==null){const Ht=tn.getActivePeople()[sn];Ht&&(Dt.subVectors(Ht.pos,rn),Oe.add(Dt),li.add(Dt),rn.copy(Ht.pos))}else Be==="to_follow_dog"&&Cn&&(Dt.subVectors(Ve.pos,rn),Oe.add(Dt),li.add(Dt),rn.copy(Ve.pos));J.target.lerpVectors(Kn,Oe,gt),r.position.lerpVectors(kn,li,gt),Be==="to_mount"?r.quaternion.slerpQuaternions(Fn,_i,gt):J.update(),d>=1&&(Be==="to_mount"&&(J.target.copy(ut),J.update(),At(r.position,r.quaternion)),Be="none")}else if(sn!==null){const d=tn.getActivePeople()[sn];if(!d)no();else{le.set(d.pos.x,d.pos.y+.25,d.pos.z),Dt.subVectors(le,J.target),J.target.addScaledVector(Dt,Math.min(1,Z*12)),r.position.addScaledVector(Dt,Math.min(1,Z*12)),rn.copy(d.pos),J.update();const gt=Wt(r.position.x,r.position.z);r.position.y<gt+1.1&&(r.position.y=gt+1.1,r.lookAt(J.target)),I-oi>180&&he&&(oi=I,he.textContent=`Following #${sn+1} - ${tn.getSkierStatus(sn)}`)}}else if(Cn){le.set(Ve.pos.x,Ve.pos.y+.16,Ve.pos.z),Dt.subVectors(le,J.target),J.target.addScaledVector(Dt,Math.min(1,Z*12)),r.position.addScaledVector(Dt,Math.min(1,Z*12)),rn.copy(Ve.pos),J.update();const d=Wt(r.position.x,r.position.z);r.position.y<d+1&&(r.position.y=d+1,r.lookAt(J.target)),I-oi>180&&he&&(oi=I,he.textContent=`Following Dog - ${Ve.getStatusText()}`)}else if(Ce!==null){J.target.copy(Ce),J.update();const d=Wt(r.position.x,r.position.z);r.position.y<d+1.5&&(r.position.y=d+1.5,r.lookAt(J.target))}else{J.target.copy(ut),J.update();const d=Wt(r.position.x,r.position.z);r.position.y<d+2.5&&(r.position.y=d+2.5),At(r.position,r.quaternion)}if(nn||v.updateDynamicShadow(r,J.target),sn!==null){const d=tn.getActivePeople()[sn];d?le.set(d.pos.x,d.pos.y+.25,d.pos.z):le.copy(J.target)}else Cn?le.set(Ve.pos.x,Ve.pos.y+.16,Ve.pos.z):xe!==null?le.copy(xe):Ce!==null?le.copy(J.target):yi?le.copy(r.position).addScaledVector(Gi,20):le.set(ut.x,38,ut.z);gi.set(0,0,-1).applyQuaternion(r.quaternion);const G=Math.max(r.near+.1,Pi.subVectors(le,r.position).dot(gi));s.render(o,r,{active:on,focusDist:G,isDog:Cn,dt:Z})}requestAnimationFrame($t),requestAnimationFrame(()=>requestAnimationFrame(()=>{var I;return(I=window.__loader)==null?void 0:I.finish()}))}IM().catch(i=>{var t;console.error("Trostian 3D init failed:",i),(t=window.__loader)==null||t.finish()});

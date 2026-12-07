(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="174",vr={ROTATE:0,DOLLY:1,PAN:2},gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qf=0,Hh=1,Yf=2,eh=1,id=2,js=3,xs=0,Zi=1,Ps=2,mo=0,Uo=1,Wh=2,Xh=3,qh=4,sd=5,Ks=100,Zf=101,jf=102,Kf=103,$f=104,Jf=200,od=201,Qf=202,tp=203,el=204,Kr=205,ep=206,np=207,ip=208,sp=209,op=210,rp=211,ap=212,lp=213,cp=214,hc=0,uc=1,dc=2,wr=3,fc=4,pc=5,mc=6,gc=7,rd=0,hp=1,up=2,go=0,dp=1,fp=2,pp=3,ad=4,mp=5,gp=6,_p=7,ld=300,br=301,Er=302,_c=303,vc=304,rl=306,$s=1e3,Yi=1001,xc=1002,Ii=1003,vp=1004,fa=1005,ns=1006,wl=1007,Io=1008,Ls=1009,cd=1010,hd=1011,$r=1012,nh=1013,_o=1014,Bs=1015,Pr=1016,ih=1017,sh=1018,Tr=1020,ud=35902,dd=1021,fd=1022,vs=1023,pd=1024,md=1025,Fo=1026,Ar=1027,oh=1028,rh=1029,gd=1030,ah=1031,lh=1033,Ya=33776,Za=33777,ja=33778,Ka=33779,Mc=35840,Sc=35841,yc=35842,wc=35843,bc=36196,Ec=37492,Tc=37496,Ac=37808,Cc=37809,Rc=37810,Pc=37811,Dc=37812,Lc=37813,Ic=37814,Uc=37815,Fc=37816,Nc=37817,zc=37818,Oc=37819,Bc=37820,Gc=37821,$a=36492,kc=36494,Vc=36495,_d=36283,Hc=36284,Wc=36285,Xc=36286,xp=3200,vd=3201,xd=0,Md=1,ms="",Vi="srgb",Cr="srgb-linear",nl="linear",Nn="srgb",Yo=7680,Yh=519,Mp=512,Sp=513,yp=514,Sd=515,wp=516,bp=517,Ep=518,Tp=519,qc=35044,zs=35048,Zh="300 es",Js=2e3,il=2001;class No{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jh=1234567;const Zr=Math.PI/180,Jr=180/Math.PI;function Qs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gi[i&255]+Gi[i>>8&255]+Gi[i>>16&255]+Gi[i>>24&255]+"-"+Gi[t&255]+Gi[t>>8&255]+"-"+Gi[t>>16&15|64]+Gi[t>>24&255]+"-"+Gi[e&63|128]+Gi[e>>8&255]+"-"+Gi[e>>16&255]+Gi[e>>24&255]+Gi[n&255]+Gi[n>>8&255]+Gi[n>>16&255]+Gi[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function ch(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cp(i,t,e){return i!==t?(e-i)/(t-i):0}function jr(i,t,e){return(1-e)*i+e*t}function Rp(i,t,e,n){return jr(i,t,1-Math.exp(-e*n))}function Pp(i,t=1){return t-Math.abs(ch(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ip(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Up(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function Np(i){i!==void 0&&(jh=i);let t=jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zp(i){return i*Zr}function Op(i){return i*Jr}function Bp(i){return(i&i-1)===0&&i!==0}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),f=r((t-n)/2),p=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ae={DEG2RAD:Zr,RAD2DEG:Jr,generateUUID:Qs,clamp:je,euclideanModulo:ch,mapLinear:Ap,inverseLerp:Cp,lerp:jr,damp:Rp,pingpong:Pp,smoothstep:Dp,smootherstep:Lp,randInt:Ip,randFloat:Up,randFloatSpread:Fp,seededRandom:Np,degToRad:zp,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:Gp,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Vp,normalize:Ln,denormalize:Ds};class Re{constructor(t=0,e=0){Re.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=je(this.x,t.x,e.x),this.y=je(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=je(this.x,t,e),this.y=je(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(t,e,n,s,o,r,a,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],_=n[8],v=s[0],m=s[3],d=s[6],T=s[1],C=s[4],x=s[7],U=s[2],I=s[5],L=s[8];return o[0]=r*v+a*T+l*U,o[3]=r*m+a*C+l*I,o[6]=r*d+a*x+l*L,o[1]=c*v+h*T+u*U,o[4]=c*m+h*C+u*I,o[7]=c*d+h*x+u*L,o[2]=f*v+p*T+_*U,o[5]=f*m+p*C+_*I,o[8]=f*d+p*x+_*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*o,p=c*o-r*l,_=e*u+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new qe;function yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){const i=Qr("canvas");return i.style.display="block",i}const Kh={};function Po(i){i in Kh||(Kh[i]=!0,console.warn(i))}function Wp(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Xp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $h=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Nn&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nn&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?nl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:nl,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:t,whitePoint:n,transfer:Nn,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),i}const wn=Yp();function to(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zo;class Zp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zo===void 0&&(Zo=Qr("canvas")),Zo.width=t.width,Zo.height=t.height;const n=Zo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=to(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(to(e[n]/255)*255):e[n]=to(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jp=0;class hh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(El(s[r].image)):o.push(El(s[r]))}else o=El(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kp=0;class Ui extends No{constructor(t=Ui.DEFAULT_IMAGE,e=Ui.DEFAULT_MAPPING,n=Yi,s=Yi,o=ns,r=Io,a=vs,l=Ls,c=Ui.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Qs(),this.name="",this.source=new hh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ui.DEFAULT_IMAGE=null;Ui.DEFAULT_MAPPING=ld;Ui.DEFAULT_ANISOTROPY=1;class ni{constructor(t=0,e=0,n=0,s=1){ni.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],_=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,x=(p+1)/2,U=(d+1)/2,I=(h+f)/4,L=(u+v)/4,D=(_+m)/4;return C>x&&C>U?C<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(C),s=I/n,o=L/n):x>U?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=I/s,o=D/s):U<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),n=L/o,s=D/o),this.set(n,s,o,e),this}let T=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=je(this.x,t.x,e.x),this.y=je(this.y,t.y,e.y),this.z=je(this.z,t.z,e.z),this.w=je(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=je(this.x,t,e),this.y=je(this.y,t,e),this.z=je(this.z,t,e),this.w=je(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $p extends No{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ni(0,0,t,e),this.scissorTest=!1,this.viewport=new ni(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ns,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ui(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class eo extends $p{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wd extends Ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends Ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=o[r+0],p=o[r+1],_=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==_){let m=1-a;const d=l*f+c*p+h*_+u*v,T=d>=0?1:-1,C=1-d*d;if(C>Number.EPSILON){const U=Math.sqrt(C),I=Math.atan2(U,d*T);m=Math.sin(m*I)/U,a=Math.sin(a*I)/U}const x=a*T;if(l=l*m+f*x,c=c*m+p*x,h=h*m+_*x,u=u*m+v*x,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],f=o[r+1],p=o[r+2],_=o[r+3];return t[e]=a*_+h*u+l*p-c*f,t[e+1]=l*_+h*f+c*u-a*p,t[e+2]=c*_+h*p+a*f-l*u,t[e+3]=h*_-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),f=l(n/2),p=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"YZX":this._x=f*h*u+c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u-f*p*_;break;case"XZY":this._x=f*h*u-c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{constructor(t=0,e=0,n=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=je(this.x,t.x,e.x),this.y=je(this.y,t.y,e.y),this.z=je(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=je(this.x,t,e),this.y=je(this.y,t,e),this.z=je(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tl=new y,Qh=new Mi;class Is{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Es):Es.fromBufferAttribute(o,r),Es.applyMatrix4(t.matrixWorld),this.expandByPoint(Es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Es),Es.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),ma.subVectors(this.max,zr),jo.subVectors(t.a,zr),Ko.subVectors(t.b,zr),$o.subVectors(t.c,zr),oo.subVectors(Ko,jo),ro.subVectors($o,Ko),So.subVectors(jo,$o);let e=[0,-oo.z,oo.y,0,-ro.z,ro.y,0,-So.z,So.y,oo.z,0,-oo.x,ro.z,0,-ro.x,So.z,0,-So.x,-oo.y,oo.x,0,-ro.y,ro.x,0,-So.y,So.x,0];return!Al(e,jo,Ko,$o,ma)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,jo,Ko,$o,ma))?!1:(ga.crossVectors(oo,ro),e=[ga.x,ga.y,ga.z],Al(e,jo,Ko,$o,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ws=[new y,new y,new y,new y,new y,new y,new y,new y],Es=new y,pa=new Is,jo=new y,Ko=new y,$o=new y,oo=new y,ro=new y,So=new y,zr=new y,ma=new y,ga=new y,yo=new y;function Al(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){yo.fromArray(i,o);const a=s.x*Math.abs(yo.x)+s.y*Math.abs(yo.y)+s.z*Math.abs(yo.z),l=t.dot(yo),c=e.dot(yo),h=n.dot(yo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Qp=new Is,Or=new y,Cl=new y;class Us{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Cl)),this.expandByPoint(Or.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xs=new y,Rl=new y,_a=new y,ao=new y,Pl=new y,va=new y,Dl=new y;class al{constructor(t=new y,e=new y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xs.copy(this.origin).addScaledVector(this.direction,e),Xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Rl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(_a),a=ao.dot(this.direction),l=-ao.dot(_a),c=ao.lengthSq(),h=Math.abs(1-r*r);let u,f,p,_;if(h>0)if(u=r*l-a,f=r*a-l,_=o*h,u>=0)if(f>=-_)if(f<=_){const v=1/h;u*=v,f*=v,p=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=o,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*l)+c;else f=-o,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+f*(f+2*l)+c);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(_a,f),p}intersectSphere(t,e){Xs.subVectors(t.center,this.origin);const n=Xs.dot(this.direction),s=Xs.dot(Xs)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xs)!==null}intersectTriangle(t,e,n,s,o){Pl.subVectors(e,t),va.subVectors(n,t),Dl.crossVectors(Pl,va);let r=this.direction.dot(Dl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ao.subVectors(this.origin,t);const l=a*this.direction.dot(va.crossVectors(ao,va));if(l<0)return null;const c=a*this.direction.dot(Pl.cross(ao));if(c<0||l+c>r)return null;const h=-a*ao.dot(Dl);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(t,e,n,s,o,r,a,l,c,h,u,f,p,_,v,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,u,f,p,_,v,m)}set(t,e,n,s,o,r,a,l,c,h,u,f,p,_,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Jo.setFromMatrixColumn(t,0).length(),o=1/Jo.setFromMatrixColumn(t,1).length(),r=1/Jo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,p=r*u,_=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+_*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=_+p*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,_=c*h,v=c*u;e[0]=f+v*a,e[4]=_*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-_,e[6]=v+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,_=c*h,v=c*u;e[0]=f-v*a,e[4]=-r*u,e[8]=_+p*a,e[1]=p+_*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,p=r*u,_=a*h,v=a*u;e[0]=l*h,e[4]=_*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,p=r*c,_=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=_*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+_,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,p=r*c,_=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,n){const s=this.elements;return rs.subVectors(t,e),rs.lengthSq()===0&&(rs.z=1),rs.normalize(),lo.crossVectors(n,rs),lo.lengthSq()===0&&(Math.abs(n.z)===1?rs.x+=1e-4:rs.z+=1e-4,rs.normalize(),lo.crossVectors(n,rs)),lo.normalize(),xa.crossVectors(rs,lo),s[0]=lo.x,s[4]=xa.x,s[8]=rs.x,s[1]=lo.y,s[5]=xa.y,s[9]=rs.y,s[2]=lo.z,s[6]=xa.z,s[10]=rs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],_=n[2],v=n[6],m=n[10],d=n[14],T=n[3],C=n[7],x=n[11],U=n[15],I=s[0],L=s[4],D=s[8],b=s[12],S=s[1],F=s[5],k=s[9],N=s[13],W=s[2],Z=s[6],H=s[10],nt=s[14],X=s[3],j=s[7],vt=s[11],Ut=s[15];return o[0]=r*I+a*S+l*W+c*X,o[4]=r*L+a*F+l*Z+c*j,o[8]=r*D+a*k+l*H+c*vt,o[12]=r*b+a*N+l*nt+c*Ut,o[1]=h*I+u*S+f*W+p*X,o[5]=h*L+u*F+f*Z+p*j,o[9]=h*D+u*k+f*H+p*vt,o[13]=h*b+u*N+f*nt+p*Ut,o[2]=_*I+v*S+m*W+d*X,o[6]=_*L+v*F+m*Z+d*j,o[10]=_*D+v*k+m*H+d*vt,o[14]=_*b+v*N+m*nt+d*Ut,o[3]=T*I+C*S+x*W+U*X,o[7]=T*L+C*F+x*Z+U*j,o[11]=T*D+C*k+x*H+U*vt,o[15]=T*b+C*N+x*nt+U*Ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],_=t[3],v=t[7],m=t[11],d=t[15];return _*(+o*l*u-s*c*u-o*a*f+n*c*f+s*a*p-n*l*p)+v*(+e*l*p-e*c*f+o*r*f-s*r*p+s*c*h-o*l*h)+m*(+e*c*u-e*a*p-o*r*u+n*r*p+o*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],_=t[12],v=t[13],m=t[14],d=t[15],T=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,C=_*f*c-h*m*c-_*l*p+r*m*p+h*l*d-r*f*d,x=h*v*c-_*u*c+_*a*p-r*v*p-h*a*d+r*u*d,U=_*u*l-h*v*l-_*a*f+r*v*f+h*a*m-r*u*m,I=e*T+n*C+s*x+o*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/I;return t[0]=T*L,t[1]=(v*f*o-u*m*o-v*s*p+n*m*p+u*s*d-n*f*d)*L,t[2]=(a*m*o-v*l*o+v*s*c-n*m*c-a*s*d+n*l*d)*L,t[3]=(u*l*o-a*f*o-u*s*c+n*f*c+a*s*p-n*l*p)*L,t[4]=C*L,t[5]=(h*m*o-_*f*o+_*s*p-e*m*p-h*s*d+e*f*d)*L,t[6]=(_*l*o-r*m*o-_*s*c+e*m*c+r*s*d-e*l*d)*L,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*p+e*l*p)*L,t[8]=x*L,t[9]=(_*u*o-h*v*o-_*n*p+e*v*p+h*n*d-e*u*d)*L,t[10]=(r*v*o-_*a*o+_*n*c-e*v*c-r*n*d+e*a*d)*L,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*p-e*a*p)*L,t[12]=U*L,t[13]=(h*v*s-_*u*s+_*n*f-e*v*f-h*n*m+e*u*m)*L,t[14]=(_*a*s-r*v*s-_*n*l+e*v*l+r*n*m-e*a*m)*L,t[15]=(r*u*s-h*a*s+h*n*l-e*u*l-r*n*f+e*a*f)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,f=o*c,p=o*h,_=o*u,v=r*h,m=r*u,d=a*u,T=l*c,C=l*h,x=l*u,U=n.x,I=n.y,L=n.z;return s[0]=(1-(v+d))*U,s[1]=(p+x)*U,s[2]=(_-C)*U,s[3]=0,s[4]=(p-x)*I,s[5]=(1-(f+d))*I,s[6]=(m+T)*I,s[7]=0,s[8]=(_+C)*L,s[9]=(m-T)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Jo.set(s[0],s[1],s[2]).length();const r=Jo.set(s[4],s[5],s[6]).length(),a=Jo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ts.copy(this);const c=1/o,h=1/r,u=1/a;return Ts.elements[0]*=c,Ts.elements[1]*=c,Ts.elements[2]*=c,Ts.elements[4]*=h,Ts.elements[5]*=h,Ts.elements[6]*=h,Ts.elements[8]*=u,Ts.elements[9]*=u,Ts.elements[10]*=u,e.setFromRotationMatrix(Ts),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Js){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,_;if(a===Js)p=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===il)p=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Js){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-o),f=(e+t)*c,p=(n+s)*h;let _,v;if(a===Js)_=(r+o)*u,v=-2*u;else if(a===il)_=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Jo=new y,Ts=new He,t0=new y(0,0,0),e0=new y(1,1,1),lo=new y,xa=new y,rs=new y,tu=new He,eu=new Mi;class cs{constructor(t=0,e=0,n=0,s=cs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cs.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let n0=0;const nu=new y,Qo=new Mi,qs=new He,Ma=new y,Br=new y,i0=new y,s0=new Mi,iu=new y(1,0,0),su=new y(0,1,0),ou=new y(0,0,1),ru={type:"added"},o0={type:"removed"},tr={type:"childadded",child:null},Ll={type:"childremoved",child:null};class gi extends No{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gi.DEFAULT_UP.clone();const t=new y,e=new cs,n=new Mi,s=new y(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new qe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=gi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qo.setFromAxisAngle(t,e),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(t,e){return Qo.setFromAxisAngle(t,e),this.quaternion.premultiply(Qo),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(Br,Ma,this.up):qs.lookAt(Ma,Br,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Qo.setFromRotationMatrix(qs),this.quaternion.premultiply(Qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),p=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}gi.DEFAULT_UP=new y(0,1,0);gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const As=new y,Ys=new y,Il=new y,Zs=new y,er=new y,nr=new y,au=new y,Ul=new y,Fl=new y,Nl=new y,zl=new ni,Ol=new ni,Bl=new ni;class gs{constructor(t=new y,e=new y,n=new y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),As.subVectors(t,e),s.cross(As);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){As.subVectors(s,e),Ys.subVectors(n,e),Il.subVectors(t,e);const r=As.dot(As),a=As.dot(Ys),l=As.dot(Il),c=Ys.dot(Ys),h=Ys.dot(Il),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,_=(r*h-a*l)*f;return o.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zs.x),l.addScaledVector(r,Zs.y),l.addScaledVector(a,Zs.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return zl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),zl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,n),Bl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(zl,o.x),r.addScaledVector(Ol,o.y),r.addScaledVector(Bl,o.z),r}static isFrontFacing(t,e,n,s){return As.subVectors(n,e),Ys.subVectors(t,e),As.cross(Ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return As.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),As.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gs.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return gs.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return gs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;er.subVectors(s,n),nr.subVectors(o,n),Ul.subVectors(t,n);const l=er.dot(Ul),c=nr.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,s);const h=er.dot(Fl),u=nr.dot(Fl);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(er,r);Nl.subVectors(t,o);const p=er.dot(Nl),_=nr.dot(Nl);if(_>=0&&p<=_)return e.copy(o);const v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(nr,a);const m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return au.subVectors(o,s),a=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(au,a);const d=1/(m+v+f);return r=v*d,a=f*d,e.copy(n).addScaledVector(er,r).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},co={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,wn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=wn.workingColorSpace){return this.r=t,this.g=e,this.b=n,wn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=wn.workingColorSpace){if(t=ch(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Gl(r,o,t+1/3),this.g=Gl(r,o,t),this.b=Gl(r,o,t-1/3)}return wn.toWorkingColorSpace(this,s),this}setStyle(t,e=Vi){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vi){const n=bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vi){return wn.fromWorkingColorSpace(ki.copy(this),t),Math.round(je(ki.r*255,0,255))*65536+Math.round(je(ki.g*255,0,255))*256+Math.round(je(ki.b*255,0,255))}getHexString(t=Vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=wn.workingColorSpace){wn.fromWorkingColorSpace(ki.copy(this),e);const n=ki.r,s=ki.g,o=ki.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=wn.workingColorSpace){return wn.fromWorkingColorSpace(ki.copy(this),e),t.r=ki.r,t.g=ki.g,t.b=ki.b,t}getStyle(t=Vi){wn.fromWorkingColorSpace(ki.copy(this),t);const e=ki.r,n=ki.g,s=ki.b;return t!==Vi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(co),this.setHSL(co.h+t,co.s+e,co.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(co),t.getHSL(Sa);const n=jr(co.h,Sa.h,e),s=jr(co.s,Sa.s,e),o=jr(co.l,Sa.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ki=new Mt;Mt.NAMES=bd;let r0=0;class vo extends No{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Uo,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=Kr,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Uo&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ta extends vo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xi=new y,ya=new Re;let a0=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=Bs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array),o=Ln(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qc&&(t.usage=this.usage),t}}class Ed extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Td extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qn extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let l0=0;const fs=new He,kl=new gi,ir=new y,as=new Is,Gr=new Is,Pi=new y;class Cn extends No{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?Td:Ed)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new qe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fs.makeRotationFromQuaternion(t),this.applyMatrix4(fs),this}rotateX(t){return fs.makeRotationX(t),this.applyMatrix4(fs),this}rotateY(t){return fs.makeRotationY(t),this.applyMatrix4(fs),this}rotateZ(t){return fs.makeRotationZ(t),this.applyMatrix4(fs),this}translate(t,e,n){return fs.makeTranslation(t,e,n),this.applyMatrix4(fs),this}scale(t,e,n){return fs.makeScale(t,e,n),this.applyMatrix4(fs),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,as.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){const n=this.boundingSphere.center;if(as.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pi.addVectors(as.min,Gr.min),as.expandByPoint(Pi),Pi.addVectors(as.max,Gr.max),as.expandByPoint(Pi)):(as.expandByPoint(Gr.min),as.expandByPoint(Gr.max))}as.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Pi.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Pi));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pi.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),Pi.add(ir)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new y,l[D]=new y;const c=new y,h=new y,u=new y,f=new Re,p=new Re,_=new Re,v=new y,m=new y;function d(D,b,S){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(o,D),p.fromBufferAttribute(o,b),_.fromBufferAttribute(o,S),h.sub(c),u.sub(c),p.sub(f),_.sub(f);const F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(F),a[D].add(v),a[b].add(v),a[S].add(v),l[D].add(m),l[b].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,b=T.length;D<b;++D){const S=T[D],F=S.start,k=S.count;for(let N=F,W=F+k;N<W;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const C=new y,x=new y,U=new y,I=new y;function L(D){U.fromBufferAttribute(s,D),I.copy(U);const b=a[D];C.copy(b),C.sub(U.multiplyScalar(U.dot(b))).normalize(),x.crossVectors(I,b);const F=x.dot(l[D])<0?-1:1;r.setXYZW(D,C.x,C.y,C.z,F)}for(let D=0,b=T.length;D<b;++D){const S=T[D],F=S.start,k=S.count;for(let N=F,W=F+k;N<W;N+=3)L(t.getX(N+0)),L(t.getX(N+1)),L(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new y,o=new y,r=new y,a=new y,l=new y,c=new y,h=new y,u=new y;if(t)for(let f=0,p=t.count;f<p;f+=3){const _=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,_=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[_++]=c[p++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Cn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lu=new He,wo=new al,wa=new Us,cu=new y,ba=new y,Ea=new y,Ta=new y,Vl=new y,Aa=new y,hu=new y,Ca=new y;class ye extends gi{constructor(t=new Cn,e=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Aa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Vl.fromBufferAttribute(u,t),r?Aa.addScaledVector(Vl,h):Aa.addScaledVector(Vl.sub(e),h))}e.add(Aa)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(o),wo.copy(t.ray).recast(t.near),!(wa.containsPoint(wo.origin)===!1&&(wo.intersectSphere(wa,cu)===null||wo.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(o).invert(),wo.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&wo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,v=f.length;_<v;_++){const m=f[_],d=r[m.materialIndex],T=Math.max(m.start,p.start),C=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,U=C;x<U;x+=3){const I=a.getX(x),L=a.getX(x+1),D=a.getX(x+2);s=Ra(this,d,t,n,c,h,u,I,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=_,d=v;m<d;m+=3){const T=a.getX(m),C=a.getX(m+1),x=a.getX(m+2);s=Ra(this,r,t,n,c,h,u,T,C,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=f.length;_<v;_++){const m=f[_],d=r[m.materialIndex],T=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,U=C;x<U;x+=3){const I=x,L=x+1,D=x+2;s=Ra(this,d,t,n,c,h,u,I,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=_,d=v;m<d;m+=3){const T=m,C=m+1,x=m+2;s=Ra(this,r,t,n,c,h,u,T,C,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function c0(i,t,e,n,s,o,r,a){let l;if(t.side===Zi?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===xs,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Ra(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,ba),i.getVertexPosition(l,Ea),i.getVertexPosition(c,Ta);const h=c0(i,t,e,n,ba,Ea,Ta,hu);if(h){const u=new y;gs.getBarycoord(hu,ba,Ea,Ta,u),s&&(h.uv=gs.getInterpolatedAttribute(s,a,l,c,u,new Re)),o&&(h.uv1=gs.getInterpolatedAttribute(o,a,l,c,u,new Re)),r&&(h.normal=gs.getInterpolatedAttribute(r,a,l,c,u,new y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new y,materialIndex:0};gs.getNormal(ba,Ea,Ta,f.normal),h.face=f,h.barycoord=u}return h}class Ue extends Cn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,p=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new qn(c,3)),this.setAttribute("normal",new qn(h,3)),this.setAttribute("uv",new qn(u,2));function _(v,m,d,T,C,x,U,I,L,D,b){const S=x/L,F=U/D,k=x/2,N=U/2,W=I/2,Z=L+1,H=D+1;let nt=0,X=0;const j=new y;for(let vt=0;vt<H;vt++){const Ut=vt*F-N;for(let $t=0;$t<Z;$t++){const le=$t*S-k;j[v]=le*T,j[m]=Ut*C,j[d]=W,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[d]=I>0?1:-1,h.push(j.x,j.y,j.z),u.push($t/L),u.push(1-vt/D),nt+=1}}for(let vt=0;vt<D;vt++)for(let Ut=0;Ut<L;Ut++){const $t=f+Ut+Z*vt,le=f+Ut+Z*(vt+1),ut=f+(Ut+1)+Z*(vt+1),Ht=f+(Ut+1)+Z*vt;l.push($t,le,Ht),l.push(le,ut,Ht),X+=6}a.addGroup(p,X,b),p+=X,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qi(i){const t={};for(let e=0;e<i.length;e++){const n=Rr(i[e]);for(const s in n)t[s]=n[s]}return t}function h0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wn.workingColorSpace}const u0={clone:Rr,merge:qi};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends vo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=h0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cd extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Js}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ho=new y,uu=new Re,du=new Re;class ps extends Cd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ho.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ho.x,ho.y).multiplyScalar(-t/ho.z),ho.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ho.x,ho.y).multiplyScalar(-t/ho.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const sr=-90,or=1;class p0 extends gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ps(sr,or,t,e);s.layers=this.layers,this.add(s);const o=new ps(sr,or,t,e);o.layers=this.layers,this.add(o);const r=new ps(sr,or,t,e);r.layers=this.layers,this.add(r);const a=new ps(sr,or,t,e);a.layers=this.layers,this.add(a);const l=new ps(sr,or,t,e);l.layers=this.layers,this.add(l);const c=new ps(sr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Js)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===il)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Rd extends Ui{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:br,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m0 extends eo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ns}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),o=new ji({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zi,blending:mo});o.uniforms.tEquirect.value=e;const r=new ye(s,o),a=e.minFilter;return e.minFilter===Io&&(e.minFilter=ns),new p0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Di extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g0={type:"move"};class Hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class dh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new dh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pd extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wi=new y;class sl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.applyMatrix4(t),this.setXYZ(e,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.applyNormalMatrix(t),this.setXYZ(e,Wi.x,Wi.y,Wi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.transformDirection(t),this.setXYZ(e,Wi.x,Wi.y,Wi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ln(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ds(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ds(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ds(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ds(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array),o=Ln(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dd extends vo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const kr=new y,ar=new y,lr=new y,cr=new Re,Vr=new Re,Ld=new He,Pa=new y,Hr=new y,Da=new y,fu=new Re,Wl=new Re,pu=new Re;class v0 extends gi{constructor(t=new Dd){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Cn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _0(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new sl(n,3,0,!1)),rr.setAttribute("uv",new sl(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new Re(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-lr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;La(Pa.set(-.5,-.5,0),lr,r,ar,s,o),La(Hr.set(.5,-.5,0),lr,r,ar,s,o),La(Da.set(.5,.5,0),lr,r,ar,s,o),fu.set(0,0),Wl.set(1,0),pu.set(1,1);let a=t.ray.intersectTriangle(Pa,Hr,Da,!1,kr);if(a===null&&(La(Hr.set(-.5,.5,0),lr,r,ar,s,o),Wl.set(0,1),a=t.ray.intersectTriangle(Pa,Da,Hr,!1,kr),a===null))return;const l=t.ray.origin.distanceTo(kr);l<t.near||l>t.far||e.push({distance:l,point:kr.clone(),uv:gs.getInterpolation(kr,Pa,Hr,Da,fu,Wl,pu,new Re),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function La(i,t,e,n,s,o){cr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=o*cr.x-s*cr.y,Vr.y=s*cr.x+o*cr.y):Vr.copy(cr),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(Ld)}class x0 extends Ui{constructor(t=null,e=1,n=1,s,o,r,a,l,c=Ii,h=Ii,u,f){super(null,r,a,l,c,h,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hr=new He,mu=new He,Ia=[],gu=new Is,M0=new He,Wr=new ye,Xr=new Us;class ei extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),gu.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(gu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Xr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,hr),mu.multiplyMatrices(n,hr),Wr.matrixWorld=mu,Wr.raycast(t,Ia);for(let r=0,a=Ia.length;r<a;r++){const l=Ia[r];l.instanceId=o,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new x0(new Float32Array(s*this.count),s,this.count,oh,Bs));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xl=new y,S0=new y,y0=new qe;class fo{constructor(t=new y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Xl.subVectors(n,e).cross(S0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||y0.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bo=new Us,Ua=new y;class Mr{constructor(t=new fo,e=new fo,n=new fo,s=new fo,o=new fo,r=new fo){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Js){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],_=s[9],v=s[10],m=s[11],d=s[12],T=s[13],C=s[14],x=s[15];if(n[0].setComponents(l-o,f-c,m-p,x-d).normalize(),n[1].setComponents(l+o,f+c,m+p,x+d).normalize(),n[2].setComponents(l+r,f+h,m+_,x+T).normalize(),n[3].setComponents(l-r,f-h,m-_,x-T).normalize(),n[4].setComponents(l-a,f-u,m-v,x-C).normalize(),e===Js)n[5].setComponents(l+a,f+u,m+v,x+C).normalize();else if(e===il)n[5].setComponents(a,u,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bo)}intersectsSprite(t){return bo.center.set(0,0,0),bo.radius=.7071067811865476,bo.applyMatrix4(t.matrixWorld),this.intersectsSphere(bo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Id extends vo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _u=new He,Yc=new al,Fa=new Us,Na=new y;class Ud extends gi{constructor(t=new Cn,e=new Id){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=o,t.ray.intersectsSphere(Fa)===!1)return;_u.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(_u);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let _=f,v=p;_<v;_++){const m=c.getX(_);Na.fromBufferAttribute(u,m),vu(Na,m,l,s,t,e,this)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let _=f,v=p;_<v;_++)Na.fromBufferAttribute(u,_),vu(Na,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function vu(i,t,e,n,s,o,r){const a=Yc.distanceSqToPoint(i);if(a<e){const l=new y;Yc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ol extends Ui{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fh extends Ui{constructor(t,e,n,s,o,r,a,l,c,h=Fo){if(h!==Fo&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fo&&(n=_o),n===void 0&&h===Ar&&(n=Tr),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ii,this.minFilter=l!==void 0?l:Ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class w0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,p=(r-h)/f;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Re:new y);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new y,s=[],o=[],r=[],a=new y,l=new He;for(let p=0;p<=t;p++){const _=p/t;s[p]=this.getTangentAt(_,new y)}o[0]=new y,r[0]=new y;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(je(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,_))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(je(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),r[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function ph(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,p*=h,s(r,a,f,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const za=new y,ql=new ph,Yl=new ph,Zl=new ph;class b0 extends w0{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new y){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(za.subVectors(s[0],s[1]).add(s[0]),c=za);const u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(za.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),ql.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,v,m),Yl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,v,m),Zl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ql.calc(l),Yl.calc(l),Zl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class mi extends Cn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],f=[],p=[];let _=0;const v=[],m=n/2;let d=0;T(),r===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new qn(u,3)),this.setAttribute("normal",new qn(f,3)),this.setAttribute("uv",new qn(p,2));function T(){const x=new y,U=new y;let I=0;const L=(e-t)/n;for(let D=0;D<=o;D++){const b=[],S=D/o,F=S*(e-t)+t;for(let k=0;k<=s;k++){const N=k/s,W=N*l+a,Z=Math.sin(W),H=Math.cos(W);U.x=F*Z,U.y=-S*n+m,U.z=F*H,u.push(U.x,U.y,U.z),x.set(Z,L,H).normalize(),f.push(x.x,x.y,x.z),p.push(N,1-S),b.push(_++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<o;b++){const S=v[b][D],F=v[b+1][D],k=v[b+1][D+1],N=v[b][D+1];(t>0||b!==0)&&(h.push(S,F,N),I+=3),(e>0||b!==o-1)&&(h.push(F,k,N),I+=3)}c.addGroup(d,I,0),d+=I}function C(x){const U=_,I=new Re,L=new y;let D=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),_++;const F=_;for(let k=0;k<=s;k++){const W=k/s*l+a,Z=Math.cos(W),H=Math.sin(W);L.x=b*H,L.y=m*S,L.z=b*Z,u.push(L.x,L.y,L.z),f.push(0,S,0),I.x=Z*.5+.5,I.y=H*.5*S+.5,p.push(I.x,I.y),_++}for(let k=0;k<s;k++){const N=U+k,W=F+k;x===!0?h.push(W,W+1,N):h.push(W+1,W,N),D+=3}c.addGroup(d,D,x===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rs extends mi{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Rs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mh extends Cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new qn(o,3)),this.setAttribute("normal",new qn(o.slice(),3)),this.setAttribute("uv",new qn(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const C=new y,x=new y,U=new y;for(let I=0;I<e.length;I+=3)p(e[I+0],C),p(e[I+1],x),p(e[I+2],U),l(C,x,U,T)}function l(T,C,x,U){const I=U+1,L=[];for(let D=0;D<=I;D++){L[D]=[];const b=T.clone().lerp(x,D/I),S=C.clone().lerp(x,D/I),F=I-D;for(let k=0;k<=F;k++)k===0&&D===I?L[D][k]=b:L[D][k]=b.clone().lerp(S,k/F)}for(let D=0;D<I;D++)for(let b=0;b<2*(I-D)-1;b++){const S=Math.floor(b/2);b%2===0?(f(L[D][S+1]),f(L[D+1][S]),f(L[D][S])):(f(L[D][S+1]),f(L[D+1][S+1]),f(L[D+1][S]))}}function c(T){const C=new y;for(let x=0;x<o.length;x+=3)C.x=o[x+0],C.y=o[x+1],C.z=o[x+2],C.normalize().multiplyScalar(T),o[x+0]=C.x,o[x+1]=C.y,o[x+2]=C.z}function h(){const T=new y;for(let C=0;C<o.length;C+=3){T.x=o[C+0],T.y=o[C+1],T.z=o[C+2];const x=m(T)/2/Math.PI+.5,U=d(T)/Math.PI+.5;r.push(x,1-U)}_(),u()}function u(){for(let T=0;T<r.length;T+=6){const C=r[T+0],x=r[T+2],U=r[T+4],I=Math.max(C,x,U),L=Math.min(C,x,U);I>.9&&L<.1&&(C<.2&&(r[T+0]+=1),x<.2&&(r[T+2]+=1),U<.2&&(r[T+4]+=1))}}function f(T){o.push(T.x,T.y,T.z)}function p(T,C){const x=T*3;C.x=t[x+0],C.y=t[x+1],C.z=t[x+2]}function _(){const T=new y,C=new y,x=new y,U=new y,I=new Re,L=new Re,D=new Re;for(let b=0,S=0;b<o.length;b+=9,S+=6){T.set(o[b+0],o[b+1],o[b+2]),C.set(o[b+3],o[b+4],o[b+5]),x.set(o[b+6],o[b+7],o[b+8]),I.set(r[S+0],r[S+1]),L.set(r[S+2],r[S+3]),D.set(r[S+4],r[S+5]),U.copy(T).add(C).add(x).divideScalar(3);const F=m(U);v(I,S+0,T,F),v(L,S+2,C,F),v(D,S+4,x,F)}}function v(T,C,x,U){U<0&&T.x===1&&(r[C]=T.x-1),x.x===0&&x.z===0&&(r[C]=U/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mh(t.vertices,t.indices,t.radius,t.details)}}class Sr extends mh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class Dr extends Cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],_=[],v=[],m=[];for(let d=0;d<h;d++){const T=d*f-r;for(let C=0;C<c;C++){const x=C*u-o;_.push(x,-T,0),v.push(0,0,1),m.push(C/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<a;T++){const C=T+c*d,x=T+c*(d+1),U=T+1+c*(d+1),I=T+1+c*d;p.push(C,x,I),p.push(x,U,I)}this.setIndex(p),this.setAttribute("position",new qn(_,3)),this.setAttribute("normal",new qn(v,3)),this.setAttribute("uv",new qn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.width,t.height,t.widthSegments,t.heightSegments)}}class ea extends Cn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new y,f=new y,p=[],_=[],v=[],m=[];for(let d=0;d<=n;d++){const T=[],C=d/n;let x=0;d===0&&r===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){const I=U/e;u.x=-t*Math.cos(s+I*o)*Math.sin(r+C*a),u.y=t*Math.cos(r+C*a),u.z=t*Math.sin(s+I*o)*Math.sin(r+C*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-C),T.push(c++)}h.push(T)}for(let d=0;d<n;d++)for(let T=0;T<e;T++){const C=h[d][T+1],x=h[d][T],U=h[d+1][T],I=h[d+1][T+1];(d!==0||r>0)&&p.push(C,x,I),(d!==n-1||l<Math.PI)&&p.push(x,U,I)}this.setIndex(p),this.setAttribute("position",new qn(_,3)),this.setAttribute("normal",new qn(v,3)),this.setAttribute("uv",new qn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends vo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fd extends vo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class E0 extends vo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class T0{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}}const A0=new T0;class gh{constructor(t){this.manager=t!==void 0?t:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}gh.DEFAULT_MATERIAL_NAME="__DEFAULT";class C0 extends gh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=xu.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Qr("img");function l(){h(),xu.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(u){h(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class R0 extends gh{constructor(t){super(t)}load(t,e,n,s){const o=new Ui,r=new C0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Nd extends gi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class P0 extends Nd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jl=new He,Mu=new y,Su=new y;class D0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new ni(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ll extends Cd{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class L0 extends D0{constructor(){super(new ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yu extends Nd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new L0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class I0 extends Cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class U0 extends ps{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const wu=new He;class F0{constructor(t,e,n=0,s=1/0){this.ray=new al(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new uh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Zc(t[s],this,n,e);return n.sort(bu),n}}function bu(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Zc(o[r],t,e,!0)}}class jc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(je(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class N0 extends No{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Eu(i,t,e,n){const s=z0(n);switch(e){case dd:return i*t;case pd:return i*t;case md:return i*t*2;case oh:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case gd:return i*t*2/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case fd:return i*t*3/s.components*s.byteLength;case vs:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case kc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _d:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(i){switch(i){case Ls:case cd:return{byteLength:1,components:1};case $r:case hd:case Pr:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case _o:case nh:case Bs:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function O0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){const _=u[f],v=u[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var B0=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,Xe={alphahash_fragment:B0,alphahash_pars_fragment:G0,alphamap_fragment:k0,alphamap_pars_fragment:V0,alphatest_fragment:H0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:j0,beginnormal_vertex:K0,bsdfs:$0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:om,color_pars_vertex:rm,color_vertex:am,common:lm,cube_uv_reflection_fragment:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:_m,envmap_common_pars_fragment:vm,envmap_pars_fragment:xm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:ym,fog_pars_vertex:wm,fog_fragment:bm,fog_pars_fragment:Em,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Im,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Nm,lights_physical_pars_fragment:zm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:Gm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:$m,morphcolor_vertex:Jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:og,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:yg,shadowmask_pars_fragment:wg,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Cg,specularmap_pars_fragment:Rg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Dg,transmission_fragment:Lg,transmission_pars_fragment:Ig,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Ng,worldpos_vertex:zg,background_vert:Og,background_frag:Bg,backgroundCube_vert:Gg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Hg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Yg,equirect_vert:Zg,equirect_frag:jg,linedashed_vert:Kg,linedashed_frag:$g,meshbasic_vert:Jg,meshbasic_frag:Qg,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:o_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:__},pe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Os={basic:{uniforms:qi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qi([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qi([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qi([pe.points,pe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qi([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qi([pe.common,pe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qi([pe.sprite,pe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:qi([pe.common,pe.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:qi([pe.lights,pe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Os.physical={uniforms:qi([Os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Oa={r:0,b:0,g:0},Eo=new cs,v_=new He;function x_(i,t,e,n,s,o,r){const a=new Mt(0);let l=o===!0?0:1,c,h,u=null,f=0,p=null;function _(C){let x=C.isScene===!0?C.background:null;return x&&x.isTexture&&(x=(C.backgroundBlurriness>0?e:t).get(x)),x}function v(C){let x=!1;const U=_(C);U===null?d(a,l):U&&U.isColor&&(d(U,1),x=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(C,x){const U=_(x);U&&(U.isCubeTexture||U.mapping===rl)?(h===void 0&&(h=new ye(new Ue(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:Rr(Os.backgroundCube.uniforms),vertexShader:Os.backgroundCube.vertexShader,fragmentShader:Os.backgroundCube.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Eo.copy(x.backgroundRotation),Eo.x*=-1,Eo.y*=-1,Eo.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Eo.y*=-1,Eo.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(Eo)),h.material.toneMapped=wn.getTransfer(U.colorSpace)!==Nn,(u!==U||f!==U.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=U,f=U.version,p=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new ye(new Dr(2,2),new ji({name:"BackgroundMaterial",uniforms:Rr(Os.background.uniforms),vertexShader:Os.background.vertexShader,fragmentShader:Os.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=wn.getTransfer(U.colorSpace)!==Nn,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(u!==U||f!==U.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=U,f=U.version,p=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function d(C,x){C.getRGB(Oa,Ad(i)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,x,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,x=1){a.set(C),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,d(a,l)},render:v,addToRenderList:m,dispose:T}}function M_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(S,F,k,N,W){let Z=!1;const H=u(N,k,F);o!==H&&(o=H,c(o.object)),Z=p(S,N,k,W),Z&&_(S,N,k,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,x(S,F,k,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,F,k){const N=k.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let Z=W[F.id];Z===void 0&&(Z={},W[F.id]=Z);let H=Z[N];return H===void 0&&(H=f(l()),Z[N]=H),H}function f(S){const F=[],k=[],N=[];for(let W=0;W<e;W++)F[W]=0,k[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:N,object:S,attributes:{},index:null}}function p(S,F,k,N){const W=o.attributes,Z=F.attributes;let H=0;const nt=k.getAttributes();for(const X in nt)if(nt[X].location>=0){const vt=W[X];let Ut=Z[X];if(Ut===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Ut=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Ut=S.instanceColor)),vt===void 0||vt.attribute!==Ut||Ut&&vt.data!==Ut.data)return!0;H++}return o.attributesNum!==H||o.index!==N}function _(S,F,k,N){const W={},Z=F.attributes;let H=0;const nt=k.getAttributes();for(const X in nt)if(nt[X].location>=0){let vt=Z[X];vt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor));const Ut={};Ut.attribute=vt,vt&&vt.data&&(Ut.data=vt.data),W[X]=Ut,H++}o.attributes=W,o.attributesNum=H,o.index=N}function v(){const S=o.newAttributes;for(let F=0,k=S.length;F<k;F++)S[F]=0}function m(S){d(S,0)}function d(S,F){const k=o.newAttributes,N=o.enabledAttributes,W=o.attributeDivisors;k[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),W[S]!==F&&(i.vertexAttribDivisor(S,F),W[S]=F)}function T(){const S=o.newAttributes,F=o.enabledAttributes;for(let k=0,N=F.length;k<N;k++)F[k]!==S[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function C(S,F,k,N,W,Z,H){H===!0?i.vertexAttribIPointer(S,F,k,W,Z):i.vertexAttribPointer(S,F,k,N,W,Z)}function x(S,F,k,N){v();const W=N.attributes,Z=k.getAttributes(),H=F.defaultAttributeValues;for(const nt in Z){const X=Z[nt];if(X.location>=0){let j=W[nt];if(j===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){const vt=j.normalized,Ut=j.itemSize,$t=t.get(j);if($t===void 0)continue;const le=$t.buffer,ut=$t.type,Ht=$t.bytesPerElement,et=ut===i.INT||ut===i.UNSIGNED_INT||j.gpuType===nh;if(j.isInterleavedBufferAttribute){const Q=j.data,gt=Q.stride,Tt=j.offset;if(Q.isInstancedInterleavedBuffer){for(let Dt=0;Dt<X.locationSize;Dt++)d(X.location+Dt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Dt=0;Dt<X.locationSize;Dt++)C(X.location+Dt,Ut/X.locationSize,ut,vt,gt*Ht,(Tt+Ut/X.locationSize*Dt)*Ht,et)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q,j.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<X.locationSize;Q++)m(X.location+Q);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Q=0;Q<X.locationSize;Q++)C(X.location+Q,Ut/X.locationSize,ut,vt,Ut*Ht,Ut/X.locationSize*Q*Ht,et)}}else if(H!==void 0){const vt=H[nt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(X.location,vt);break;case 3:i.vertexAttrib3fv(X.location,vt);break;case 4:i.vertexAttrib4fv(X.location,vt);break;default:i.vertexAttrib1fv(X.location,vt)}}}}T()}function U(){D();for(const S in n){const F=n[S];for(const k in F){const N=F[k];for(const W in N)h(N[W].object),delete N[W];delete F[k]}delete n[S]}}function I(S){if(n[S.id]===void 0)return;const F=n[S.id];for(const k in F){const N=F[k];for(const W in N)h(N[W].object),delete N[W];delete F[k]}delete n[S.id]}function L(S){for(const F in n){const k=n[F];if(k[S.id]===void 0)continue;const N=k[S.id];for(const W in N)h(N[W].object),delete N[W];delete k[S.id]}}function D(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function S_(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)r(c[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*f[v];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y_(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==vs&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const D=L===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ls&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Bs&&!D)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:x,vertexTextures:U,maxSamples:I}}function w_(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new fo,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||o&&!m)o?h(null):c();else{const T=o?0:n,C=T*4;let x=d.clippingState||null;l.value=x,x=h(_,f,C,p);for(let U=0;U!==C;++U)x[U]=e[U];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,_){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const d=p+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let C=0,x=p;C!==v;++C,x+=4)r.copy(u[C]).applyMatrix4(T,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function b_(i){let t=new WeakMap;function e(r,a){return a===_c?r.mapping=br:a===vc&&(r.mapping=Er),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===_c||a===vc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new m0(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const _r=4,Tu=[.125,.215,.35,.446,.526,.582],Lo=20,Kl=new ll,Au=new Mt;let $l=null,Jl=0,Ql=0,tc=!1;const Do=(1+Math.sqrt(5))/2,ur=1/Do,Cu=[new y(-Do,ur,0),new y(Do,ur,0),new y(-ur,0,Do),new y(ur,0,Do),new y(0,Do,-ur),new y(0,Do,ur),new y(-1,1,-1),new y(1,1,-1),new y(-1,1,1),new y(1,1,1)],E_=new y;class Ru{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=E_}=o;$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l,Jl,Ql),this._renderer.xr.enabled=tc,t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ns,minFilter:ns,generateMipmaps:!1,type:Pr,format:vs,colorSpace:Cr,depthBuffer:!1},s=Pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T_(o)),this._blurMaterial=A_(o,t,e)}return s}_compileMaterial(t){const e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Kl)}_sceneToCubeUV(t,e,n,s,o){const l=new ps(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Au),u.toneMapping=go,u.autoClear=!1;const _=new ta({name:"PMREM.Background",side:Zi,depthWrite:!1,depthTest:!1}),v=new ye(new Ue,_);let m=!1;const d=t.background;d?d.isColor&&(_.color.copy(d),t.background=null,m=!0):(_.color.copy(Au),m=!0);for(let T=0;T<6;T++){const C=T%3;C===0?(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[T],o.y,o.z)):C===1?(l.up.set(0,0,c[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[T],o.z)):(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[T]));const x=this._cubeSize;Ba(s,C*x,T>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===br||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ye(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ba(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Kl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Cu[(s-o-1)%Cu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ye(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Lo-1),v=o/_,m=isFinite(o)?1+Math.floor(h*v):Lo;m>Lo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lo}`);const d=[];let T=0;for(let L=0;L<Lo;++L){const D=L/v,b=Math.exp(-D*D/2);d.push(b),L===0?T+=b:L<m&&(T+=2*b)}for(let L=0;L<d.length;L++)d[L]=d[L]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:C}=this;f.dTheta.value=_,f.mipInt.value=C-n;const x=this._sizeLods[s],U=3*x*(s>C-_r?s-C+_r:0),I=4*(this._cubeSize-x);Ba(e,U,I,3*x,2*x),l.setRenderTarget(e),l.render(u,Kl)}}function T_(i){const t=[],e=[],n=[];let s=i;const o=i-_r+1+Tu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-_r?l=Tu[r-i+_r-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,v=3,m=2,d=1,T=new Float32Array(v*_*p),C=new Float32Array(m*_*p),x=new Float32Array(d*_*p);for(let I=0;I<p;I++){const L=I%3*2/3-1,D=I>2?0:-1,b=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];T.set(b,v*_*I),C.set(f,m*_*I);const S=[I,I,I,I,I,I];x.set(S,d*_*I)}const U=new Cn;U.setAttribute("position",new Te(T,v)),U.setAttribute("uv",new Te(C,m)),U.setAttribute("faceIndex",new Te(x,d)),t.push(U),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pu(i,t,e){const n=new eo(i,t,e);return n.texture.mapping=rl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A_(i,t,e){const n=new Float32Array(Lo),s=new y(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:Lo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:mo,depthTest:!1,depthWrite:!1})}function Du(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:mo,depthTest:!1,depthWrite:!1})}function Lu(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mo,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function C_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===_c||l===vc,h=l===br||l===Er;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ru(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ru(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function R_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){const s={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete s[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,_=u.attributes.position;let v=0;if(p!==null){const T=p.array;v=p.version;for(let C=0,x=T.length;C<x;C+=3){const U=T[C+0],I=T[C+1],L=T[C+2];f.push(U,I,I,L,L,U)}}else if(_!==void 0){const T=_.array;v=_.version;for(let C=0,x=T.length/3-1;C<x;C+=3){const U=C+0,I=C+1,L=C+2;f.push(U,I,I,L,L,U)}}else return;const m=new(yd(f)?Td:Ed)(f,1);m.version=v;const d=o.get(u);d&&t.remove(d),o.set(u,m)}function h(u){const f=o.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function D_(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,p){i.drawElements(n,p,o,f*r),e.update(p,n,1)}function c(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,o,f*r,_),e.update(p,n,_))}function h(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,f,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];e.update(m,n,1)}function u(f,p,_,v){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/r,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,f,0,v,0,_);let d=0;for(let T=0;T<_;T++)d+=p[T]*v[T];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,t,e){const n=new WeakMap,s=new ni;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let U=a.attributes.position.count*x,I=1;U>t.maxTextureSize&&(I=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const L=new Float32Array(U*I*4*u),D=new wd(L,U,I,u);D.type=Bs,D.needsUpdate=!0;const b=x*4;for(let F=0;F<u;F++){const k=d[F],N=T[F],W=C[F],Z=U*I*4*F;for(let H=0;H<k.count;H++){const nt=H*b;_===!0&&(s.fromBufferAttribute(k,H),L[Z+nt+0]=s.x,L[Z+nt+1]=s.y,L[Z+nt+2]=s.z,L[Z+nt+3]=0),v===!0&&(s.fromBufferAttribute(N,H),L[Z+nt+4]=s.x,L[Z+nt+5]=s.y,L[Z+nt+6]=s.z,L[Z+nt+7]=0),m===!0&&(s.fromBufferAttribute(W,H),L[Z+nt+8]=s.x,L[Z+nt+9]=s.y,L[Z+nt+10]=s.z,L[Z+nt+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new Re(U,I)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function U_(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Od=new Ui,Iu=new fh(1,1),Bd=new wd,Gd=new Jp,kd=new Rd,Uu=[],Fu=[],Nu=new Float32Array(16),zu=new Float32Array(9),Ou=new Float32Array(4);function Lr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Uu[s];if(o===void 0&&(o=new Float32Array(s),Uu[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ti(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ai(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cl(i,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;i.uniform2fv(this.addr,t),Ai(e,t)}}function z_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ti(e,t))return;i.uniform3fv(this.addr,t),Ai(e,t)}}function O_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;i.uniform4fv(this.addr,t),Ai(e,t)}}function B_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ai(e,t)}else{if(Ti(e,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),Ai(e,n)}}function G_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ai(e,t)}else{if(Ti(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Ai(e,n)}}function k_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ai(e,t)}else{if(Ti(e,n))return;Nu.set(n),i.uniformMatrix4fv(this.addr,!1,Nu),Ai(e,n)}}function V_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;i.uniform2iv(this.addr,t),Ai(e,t)}}function W_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ti(e,t))return;i.uniform3iv(this.addr,t),Ai(e,t)}}function X_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;i.uniform4iv(this.addr,t),Ai(e,t)}}function q_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;i.uniform2uiv(this.addr,t),Ai(e,t)}}function Z_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ti(e,t))return;i.uniform3uiv(this.addr,t),Ai(e,t)}}function j_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;i.uniform4uiv(this.addr,t),Ai(e,t)}}function K_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Iu.compareFunction=Sd,o=Iu):o=Od,e.setTexture2D(t||o,s)}function $_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function J_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kd,s)}function Q_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bd,s)}function tv(i){switch(i){case 5126:return F_;case 35664:return N_;case 35665:return z_;case 35666:return O_;case 35674:return B_;case 35675:return G_;case 35676:return k_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Q_}}function ev(i,t){i.uniform1fv(this.addr,t)}function nv(i,t){const e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function iv(i,t){const e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function sv(i,t){const e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function ov(i,t){const e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){const e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function av(i,t){const e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lv(i,t){i.uniform1iv(this.addr,t)}function cv(i,t){i.uniform2iv(this.addr,t)}function hv(i,t){i.uniform3iv(this.addr,t)}function uv(i,t){i.uniform4iv(this.addr,t)}function dv(i,t){i.uniform1uiv(this.addr,t)}function fv(i,t){i.uniform2uiv(this.addr,t)}function pv(i,t){i.uniform3uiv(this.addr,t)}function mv(i,t){i.uniform4uiv(this.addr,t)}function gv(i,t,e){const n=this.cache,s=t.length,o=cl(e,s);Ti(n,o)||(i.uniform1iv(this.addr,o),Ai(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Od,o[r])}function _v(i,t,e){const n=this.cache,s=t.length,o=cl(e,s);Ti(n,o)||(i.uniform1iv(this.addr,o),Ai(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Gd,o[r])}function vv(i,t,e){const n=this.cache,s=t.length,o=cl(e,s);Ti(n,o)||(i.uniform1iv(this.addr,o),Ai(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||kd,o[r])}function xv(i,t,e){const n=this.cache,s=t.length,o=cl(e,s);Ti(n,o)||(i.uniform1iv(this.addr,o),Ai(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Bd,o[r])}function Mv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return ov;case 35675:return rv;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}class Sv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}}class yv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}}class wv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function Bu(i,t){i.seq.push(t),i.map[t.id]=t}function bv(i,t,e){const n=i.name,s=n.length;for(ec.lastIndex=0;;){const o=ec.exec(n),r=ec.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Bu(e,c===void 0?new Sv(a,i,t):new yv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wv(a),Bu(e,u)),e=u}}}class Ja{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);bv(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Gu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ev=37297;let Tv=0;function Av(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const ku=new qe;function Cv(i){wn._getMatrix(ku,wn.workingColorSpace,i);const t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(wn.getTransfer(i)){case nl:return[t,"LinearTransferOETF"];case Nn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Av(i.getShaderSource(t),r)}else return s}function Rv(i,t){const e=Cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pv(i,t){let e;switch(t){case dp:e="Linear";break;case fp:e="Reinhard";break;case pp:e="Cineon";break;case ad:e="ACESFilmic";break;case gp:e="AgX";break;case _p:e="Neutral";break;case mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ga=new y;function Dv(){wn.getLuminanceCoefficients(Ga);const i=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Iv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Yr(i){return i!==""}function Hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(Fv,zv)}const Nv=new Map;function zv(i,t){let e=Xe[t];if(e===void 0){const n=Nv.get(t);if(n!==void 0)e=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}const Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(i){return i.replace(Ov,Bv)}function Bv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function qu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===js&&(t="SHADOWMAP_TYPE_VSM"),t}function kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Er:t="ENVMAP_TYPE_CUBE";break;case rl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Er:t="ENVMAP_MODE_REFRACTION";break}return t}function Hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rd:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function Wv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Gv(e),c=kv(e),h=Vv(e),u=Hv(e),f=Wv(e),p=Lv(e),_=Iv(o),v=s.createProgram();let m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Yr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Yr).join(`
`),d.length>0&&(d+=`
`)):(m=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),d=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==go?"#define TONE_MAPPING":"",e.toneMapping!==go?Xe.tonemapping_pars_fragment:"",e.toneMapping!==go?Pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),r=Kc(r),r=Hu(r,e),r=Wu(r,e),a=Kc(a),a=Hu(a,e),a=Wu(a,e),r=Xu(r),a=Xu(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const C=T+m+r,x=T+d+a,U=Gu(s,s.VERTEX_SHADER,C),I=Gu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,U),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(F){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(U).trim(),W=s.getShaderInfoLog(I).trim();let Z=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,I);else{const nt=Vu(s,U,"vertex"),X=Vu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+k+`
`+nt+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||W==="")&&(H=!1);H&&(F.diagnostics={runnable:Z,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(U),s.deleteShader(I),D=new Ja(s,v),b=Uv(s,v)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Ev)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=I,this}let qv=0;class Yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zv(t),e.set(t,n)),n}}class Zv{constructor(t){this.id=qv++,this.code=t,this.usedTimes=0}}function jv(i,t,e,n,s,o,r){const a=new uh,l=new Yv,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,F,k,N){const W=k.fog,Z=N.geometry,H=b.isMeshStandardMaterial?k.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),X=nt&&nt.mapping===rl?nt.image.height:null,j=_[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ut=vt!==void 0?vt.length:0;let $t=0;Z.morphAttributes.position!==void 0&&($t=1),Z.morphAttributes.normal!==void 0&&($t=2),Z.morphAttributes.color!==void 0&&($t=3);let le,ut,Ht,et;if(j){const Be=Os[j];le=Be.vertexShader,ut=Be.fragmentShader}else le=b.vertexShader,ut=b.fragmentShader,l.update(b),Ht=l.getVertexShaderID(b),et=l.getFragmentShaderID(b);const Q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,Gt=!!b.map,pt=!!b.matcap,kt=!!nt,P=!!b.aoMap,J=!!b.lightMap,mt=!!b.bumpMap,At=!!b.normalMap,ft=!!b.displacementMap,wt=!!b.emissiveMap,it=!!b.metalnessMap,E=!!b.roughnessMap,M=b.anisotropy>0,G=b.clearcoat>0,$=b.dispersion>0,rt=b.iridescence>0,K=b.sheen>0,It=b.transmission>0,tt=M&&!!b.anisotropyMap,Ct=G&&!!b.clearcoatMap,te=G&&!!b.clearcoatNormalMap,_t=G&&!!b.clearcoatRoughnessMap,Rt=rt&&!!b.iridescenceMap,ie=rt&&!!b.iridescenceThicknessMap,Zt=K&&!!b.sheenColorMap,jt=K&&!!b.sheenRoughnessMap,ue=!!b.specularMap,fe=!!b.specularColorMap,Se=!!b.specularIntensityMap,O=It&&!!b.transmissionMap,Ot=It&&!!b.thicknessMap,ot=!!b.gradientMap,xt=!!b.alphaMap,qt=b.alphaTest>0,ee=!!b.alphaHash,Me=!!b.extensions;let Oe=go;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const hn={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:ut,defines:b.defines,customVertexShaderID:Ht,customFragmentShaderID:et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Dt,batchingColor:Dt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Cr,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:pt,envMap:kt,envMapMode:kt&&nt.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:J,bumpMap:mt,normalMap:At,displacementMap:f&&ft,emissiveMap:wt,normalMapObjectSpace:At&&b.normalMapType===Md,normalMapTangentSpace:At&&b.normalMapType===xd,metalnessMap:it,roughnessMap:E,anisotropy:M,anisotropyMap:tt,clearcoat:G,clearcoatMap:Ct,clearcoatNormalMap:te,clearcoatRoughnessMap:_t,dispersion:$,iridescence:rt,iridescenceMap:Rt,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:Zt,sheenRoughnessMap:jt,specularMap:ue,specularColorMap:fe,specularIntensityMap:Se,transmission:It,transmissionMap:O,thicknessMap:Ot,gradientMap:ot,opaque:b.transparent===!1&&b.blending===Uo&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:qt,alphaHash:ee,combine:b.combine,mapUv:Gt&&v(b.map.channel),aoMapUv:P&&v(b.aoMap.channel),lightMapUv:J&&v(b.lightMap.channel),bumpMapUv:mt&&v(b.bumpMap.channel),normalMapUv:At&&v(b.normalMap.channel),displacementMapUv:ft&&v(b.displacementMap.channel),emissiveMapUv:wt&&v(b.emissiveMap.channel),metalnessMapUv:it&&v(b.metalnessMap.channel),roughnessMapUv:E&&v(b.roughnessMap.channel),anisotropyMapUv:tt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:jt&&v(b.sheenRoughnessMap.channel),specularMapUv:ue&&v(b.specularMap.channel),specularColorMapUv:fe&&v(b.specularColorMap.channel),specularIntensityMapUv:Se&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:Ot&&v(b.thicknessMap.channel),alphaMapUv:xt&&v(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(At||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(Gt||xt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:$t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&wn.getTransfer(b.map.colorSpace)===Nn,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&wn.getTransfer(b.emissiveMap.colorSpace)===Nn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ps,flipSided:b.side===Zi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)S.push(F),S.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(T(S,b),C(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function T(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function C(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=_[b.type];let F;if(S){const k=Os[S];F=u0.clone(k.uniforms)}else F=b.uniforms;return F}function U(b,S){let F;for(let k=0,N=h.length;k<N;k++){const W=h[k];if(W.cacheKey===S){F=W,++F.usedTimes;break}}return F===void 0&&(F=new Xv(i,S,b,o),h.push(F)),F}function I(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function L(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:U,releaseProgram:I,releaseShaderCache:L,programs:h,dispose:D}}function Kv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zu(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,p,_,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,f,p,_,v,m){const d=r(u,f,p,_,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,_,v,m){const d=r(u,f,p,_,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||$v),n.length>1&&n.sort(f||Yu),s.length>1&&s.sort(f||Yu)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Jv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Zu,i.set(n,[r])):s>=o.length?(r=new Zu,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new y,color:new Mt};break;case"SpotLight":e={position:new y,direction:new y,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new y,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new y,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new y,halfWidth:new y,halfHeight:new y};break}return i[t.id]=e,e}}}function tx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){const t=new Qv,e=tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new y);const s=new y,o=new He,r=new He;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,_=0,v=0,m=0,d=0,T=0,C=0,x=0,U=0,I=0,L=0;c.sort(nx);for(let b=0,S=c.length;b<S;b++){const F=c[b],k=F.color,N=F.intensity,W=F.distance,Z=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=k.r*N,u+=k.g*N,f+=k.b*N;else if(F.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(F.sh.coefficients[H],N);L++}else if(F.isDirectionalLight){const H=t.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const nt=F.shadow,X=e.get(F);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=F.shadow.matrix,T++}n.directional[p]=H,p++}else if(F.isSpotLight){const H=t.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(k).multiplyScalar(N),H.distance=W,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[v]=H;const nt=F.shadow;if(F.map&&(n.spotLightMap[U]=F.map,U++,nt.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[v]=nt.matrix,F.castShadow){const X=e.get(F);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=Z,x++}v++}else if(F.isRectAreaLight){const H=t.get(F);H.color.copy(k).multiplyScalar(N),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=H,m++}else if(F.isPointLight){const H=t.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){const nt=F.shadow,X=e.get(F);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,X.shadowCameraNear=nt.camera.near,X.shadowCameraFar=nt.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=F.shadow.matrix,C++}n.point[_]=H,_++}else if(F.isHemisphereLight){const H=t.get(F);H.skyColor.copy(F.color).multiplyScalar(N),H.groundColor.copy(F.groundColor).multiplyScalar(N),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==p||D.pointLength!==_||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==T||D.numPointShadows!==C||D.numSpotShadows!==x||D.numSpotMaps!==U||D.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=x+U-I,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,D.directionalLength=p,D.pointLength=_,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=T,D.numPointShadows=C,D.numSpotShadows=x,D.numSpotMaps=U,D.numLightProbes=L,n.version=ex++)}function l(c,h){let u=0,f=0,p=0,_=0,v=0;const m=h.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){const C=c[d];if(C.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(C.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(C.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(C.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(C.width*.5,0,0),x.halfHeight.set(0,C.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),_++}else if(C.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(m),f++}else if(C.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(C.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function ju(i){const t=new ix(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function sx(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ju(i),t.set(s,[a])):o>=r.length?(a=new ju(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ox=`void main() {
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
}`;function ax(i,t,e){let n=new Mr;const s=new Re,o=new Re,r=new ni,a=new Fd({depthPacking:vd}),l=new E0,c={},h=e.maxTextureSize,u={[xs]:Zi,[Zi]:xs,[Ps]:Ps},f=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:ox,fragmentShader:rx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new Cn;_.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ye(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let d=this.type;this.render=function(I,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(mo),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=d!==js&&this.type===js,W=d===js&&this.type!==js;for(let Z=0,H=I.length;Z<H;Z++){const nt=I[Z],X=nt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const j=X.getFrameExtents();if(s.multiply(j),o.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/j.x),s.x=o.x*j.x,X.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/j.y),s.y=o.y*j.y,X.mapSize.y=o.y)),X.map===null||N===!0||W===!0){const Ut=this.type!==js?{minFilter:Ii,magFilter:Ii}:{};X.map!==null&&X.map.dispose(),X.map=new eo(s.x,s.y,Ut),X.map.texture.name=nt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const vt=X.getViewportCount();for(let Ut=0;Ut<vt;Ut++){const $t=X.getViewport(Ut);r.set(o.x*$t.x,o.y*$t.y,o.x*$t.z,o.y*$t.w),k.viewport(r),X.updateMatrices(nt,Ut),n=X.getFrustum(),x(L,D,X.camera,nt,this.type)}X.isPointLightShadow!==!0&&this.type===js&&T(X,D),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,F)};function T(I,L){const D=t.update(v);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new eo(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(L,null,D,f,v,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(L,null,D,p,v,null)}function C(I,L,D,b){let S=null;const F=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)S=F;else if(S=D.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const k=S.uuid,N=L.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let Z=W[N];Z===void 0&&(Z=S.clone(),W[N]=Z,L.addEventListener("dispose",U)),S=Z}if(S.visible=L.visible,S.wireframe=L.wireframe,b===js?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:u[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=i.properties.get(S);k.light=D}return S}function x(I,L,D,b,S){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&S===js)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);const N=t.update(I),W=I.material;if(Array.isArray(W)){const Z=N.groups;for(let H=0,nt=Z.length;H<nt;H++){const X=Z[H],j=W[X.materialIndex];if(j&&j.visible){const vt=C(I,j,b,S);I.onBeforeShadow(i,I,L,D,N,vt,X),i.renderBufferDirect(D,null,N,vt,I,X),I.onAfterShadow(i,I,L,D,N,vt,X)}}}else if(W.visible){const Z=C(I,W,b,S);I.onBeforeShadow(i,I,L,D,N,Z,null),i.renderBufferDirect(D,null,N,Z,I,null),I.onAfterShadow(i,I,L,D,N,Z,null)}}const k=I.children;for(let N=0,W=k.length;N<W;N++)x(k[N],L,D,b,S)}function U(I){I.target.removeEventListener("dispose",U);for(const D in c){const b=c[D],S=I.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const lx={[hc]:uc,[dc]:mc,[fc]:gc,[wr]:pc,[uc]:hc,[mc]:dc,[gc]:fc,[pc]:wr};function cx(i,t){function e(){let O=!1;const Ot=new ni;let ot=null;const xt=new ni(0,0,0,0);return{setMask:function(qt){ot!==qt&&!O&&(i.colorMask(qt,qt,qt,qt),ot=qt)},setLocked:function(qt){O=qt},setClear:function(qt,ee,Me,Oe,hn){hn===!0&&(qt*=Oe,ee*=Oe,Me*=Oe),Ot.set(qt,ee,Me,Oe),xt.equals(Ot)===!1&&(i.clearColor(qt,ee,Me,Oe),xt.copy(Ot))},reset:function(){O=!1,ot=null,xt.set(-1,0,0,0)}}}function n(){let O=!1,Ot=!1,ot=null,xt=null,qt=null;return{setReversed:function(ee){if(Ot!==ee){const Me=t.get("EXT_clip_control");Ot?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);const Oe=qt;qt=null,this.setClear(Oe)}Ot=ee},getReversed:function(){return Ot},setTest:function(ee){ee?Q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(ee){ot!==ee&&!O&&(i.depthMask(ee),ot=ee)},setFunc:function(ee){if(Ot&&(ee=lx[ee]),xt!==ee){switch(ee){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=ee}},setLocked:function(ee){O=ee},setClear:function(ee){qt!==ee&&(Ot&&(ee=1-ee),i.clearDepth(ee),qt=ee)},reset:function(){O=!1,ot=null,xt=null,qt=null,Ot=!1}}}function s(){let O=!1,Ot=null,ot=null,xt=null,qt=null,ee=null,Me=null,Oe=null,hn=null;return{setTest:function(Be){O||(Be?Q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Be){Ot!==Be&&!O&&(i.stencilMask(Be),Ot=Be)},setFunc:function(Be,gn,Sn){(ot!==Be||xt!==gn||qt!==Sn)&&(i.stencilFunc(Be,gn,Sn),ot=Be,xt=gn,qt=Sn)},setOp:function(Be,gn,Sn){(ee!==Be||Me!==gn||Oe!==Sn)&&(i.stencilOp(Be,gn,Sn),ee=Be,Me=gn,Oe=Sn)},setLocked:function(Be){O=Be},setClear:function(Be){hn!==Be&&(i.clearStencil(Be),hn=Be)},reset:function(){O=!1,Ot=null,ot=null,xt=null,qt=null,ee=null,Me=null,Oe=null,hn=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],_=null,v=!1,m=null,d=null,T=null,C=null,x=null,U=null,I=null,L=new Mt(0,0,0),D=0,b=!1,S=null,F=null,k=null,N=null,W=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,nt=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=nt>=2);let j=null,vt={};const Ut=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),le=new ni().fromArray(Ut),ut=new ni().fromArray($t);function Ht(O,Ot,ot,xt){const qt=new Uint8Array(4),ee=i.createTexture();i.bindTexture(O,ee),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<ot;Me++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(Ot+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return ee}const et={};et[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),r.setFunc(wr),mt(!1),At(Hh),Q(i.CULL_FACE),P(mo);function Q(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function gt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Tt(O,Ot){return u[O]!==Ot?(i.bindFramebuffer(O,Ot),u[O]=Ot,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ot),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Dt(O,Ot){let ot=p,xt=!1;if(O){ot=f.get(Ot),ot===void 0&&(ot=[],f.set(Ot,ot));const qt=O.textures;if(ot.length!==qt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Me=qt.length;ee<Me;ee++)ot[ee]=i.COLOR_ATTACHMENT0+ee;ot.length=qt.length,xt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ot)}function Gt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}const pt={[Ks]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};pt[Kf]=i.MIN,pt[$f]=i.MAX;const kt={[Jf]:i.ZERO,[od]:i.ONE,[Qf]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,Ot,ot,xt,qt,ee,Me,Oe,hn,Be){if(O===mo){v===!0&&(gt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),O!==sd){if(O!==m||Be!==b){if((d!==Ks||x!==Ks)&&(i.blendEquation(i.FUNC_ADD),d=Ks,x=Ks),Be)switch(O){case Uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}T=null,C=null,U=null,I=null,L.set(0,0,0),D=0,m=O,b=Be}return}qt=qt||Ot,ee=ee||ot,Me=Me||xt,(Ot!==d||qt!==x)&&(i.blendEquationSeparate(pt[Ot],pt[qt]),d=Ot,x=qt),(ot!==T||xt!==C||ee!==U||Me!==I)&&(i.blendFuncSeparate(kt[ot],kt[xt],kt[ee],kt[Me]),T=ot,C=xt,U=ee,I=Me),(Oe.equals(L)===!1||hn!==D)&&(i.blendColor(Oe.r,Oe.g,Oe.b,hn),L.copy(Oe),D=hn),m=O,b=!1}function J(O,Ot){O.side===Ps?gt(i.CULL_FACE):Q(i.CULL_FACE);let ot=O.side===Zi;Ot&&(ot=!ot),mt(ot),O.blending===Uo&&O.transparent===!1?P(mo):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const xt=O.stencilWrite;a.setTest(xt),xt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function At(O){O!==qf?(Q(i.CULL_FACE),O!==F&&(O===Hh?i.cullFace(i.BACK):O===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),F=O}function ft(O){O!==k&&(H&&i.lineWidth(O),k=O)}function wt(O,Ot,ot){O?(Q(i.POLYGON_OFFSET_FILL),(N!==Ot||W!==ot)&&(i.polygonOffset(Ot,ot),N=Ot,W=ot)):gt(i.POLYGON_OFFSET_FILL)}function it(O){O?Q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function E(O){O===void 0&&(O=i.TEXTURE0+Z-1),j!==O&&(i.activeTexture(O),j=O)}function M(O,Ot,ot){ot===void 0&&(j===null?ot=i.TEXTURE0+Z-1:ot=j);let xt=vt[ot];xt===void 0&&(xt={type:void 0,texture:void 0},vt[ot]=xt),(xt.type!==O||xt.texture!==Ot)&&(j!==ot&&(i.activeTexture(ot),j=ot),i.bindTexture(O,Ot||et[O]),xt.type=O,xt.texture=Ot)}function G(){const O=vt[j];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(O){le.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),le.copy(O))}function jt(O){ut.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ut.copy(O))}function ue(O,Ot){let ot=c.get(Ot);ot===void 0&&(ot=new WeakMap,c.set(Ot,ot));let xt=ot.get(O);xt===void 0&&(xt=i.getUniformBlockIndex(Ot,O.name),ot.set(O,xt))}function fe(O,Ot){const xt=c.get(Ot).get(O);l.get(Ot)!==xt&&(i.uniformBlockBinding(Ot,xt,O.__bindingPointIndex),l.set(Ot,xt))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,vt={},u={},f=new WeakMap,p=[],_=null,v=!1,m=null,d=null,T=null,C=null,x=null,U=null,I=null,L=new Mt(0,0,0),D=0,b=!1,S=null,F=null,k=null,N=null,W=null,le.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:gt,bindFramebuffer:Tt,drawBuffers:Dt,useProgram:Gt,setBlending:P,setMaterial:J,setFlipSided:mt,setCullFace:At,setLineWidth:ft,setPolygonOffset:wt,setScissorTest:it,activeTexture:E,bindTexture:M,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:rt,texImage2D:Rt,texImage3D:ie,updateUBOMapping:ue,uniformBlockBinding:fe,texStorage2D:te,texStorage3D:_t,texSubImage2D:K,texSubImage3D:It,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ct,scissor:Zt,viewport:jt,reset:Se}}function hx(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,M){return p?new OffscreenCanvas(E,M):Qr("canvas")}function v(E,M,G){let $=1;const rt=it(E);if((rt.width>G||rt.height>G)&&($=G/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor($*rt.width),It=Math.floor($*rt.height);u===void 0&&(u=_(K,It));const tt=M?_(K,It):u;return tt.width=K,tt.height=It,tt.getContext("2d").drawImage(E,0,0,K,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+It+")."),tt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(E,M,G,$,rt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=M;if(M===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),M===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),M===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){const It=rt?nl:wn.getTransfer($);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=It===Nn?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(E,M){let G;return E?M===null||M===_o||M===Tr?G=i.DEPTH24_STENCIL8:M===Bs?G=i.DEPTH32F_STENCIL8:M===$r&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_o||M===Tr?G=i.DEPTH_COMPONENT24:M===Bs?G=i.DEPTH_COMPONENT32F:M===$r&&(G=i.DEPTH_COMPONENT16),G}function U(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ii&&E.minFilter!==ns?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function I(E){const M=E.target;M.removeEventListener("dispose",I),D(M),M.isVideoTexture&&h.delete(M)}function L(E){const M=E.target;M.removeEventListener("dispose",L),S(M)}function D(E){const M=n.get(E);if(M.__webglInit===void 0)return;const G=E.source,$=f.get(G);if($){const rt=$[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(E),Object.keys($).length===0&&f.delete(G)}n.remove(E)}function b(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const G=E.source,$=f.get(G);delete $[M.__cacheKey],r.memory.textures--}function S(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let rt=0;rt<M.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=E.textures;for(let $=0,rt=G.length;$<rt;$++){const K=n.get(G[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(G[$])}n.remove(E)}let F=0;function k(){F=0}function N(){const E=F;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),F+=1,E}function W(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Z(E,M){const G=n.get(E);if(E.isVideoTexture&&ft(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(G,E,M);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function H(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){ut(G,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function nt(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){ut(G,E,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function X(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){Ht(G,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}const j={[$s]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},vt={[Ii]:i.NEAREST,[vp]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[ns]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[Io]:i.LINEAR_MIPMAP_LINEAR},Ut={[Mp]:i.NEVER,[Tp]:i.ALWAYS,[Sp]:i.LESS,[Sd]:i.LEQUAL,[yp]:i.EQUAL,[Ep]:i.GEQUAL,[wp]:i.GREATER,[bp]:i.NOTEQUAL};function $t(E,M){if(M.type===Bs&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ns||M.magFilter===wl||M.magFilter===fa||M.magFilter===Io||M.minFilter===ns||M.minFilter===wl||M.minFilter===fa||M.minFilter===Io)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,j[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,j[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,j[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,vt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ii||M.minFilter!==fa&&M.minFilter!==Io||M.type===Bs&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(E,M){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",I));const $=M.source;let rt=f.get($);rt===void 0&&(rt={},f.set($,rt));const K=W(M);if(K!==E.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),rt[K].usedTimes++;const It=rt[E.__cacheKey];It!==void 0&&(rt[E.__cacheKey].usedTimes--,It.usedTimes===0&&b(M)),E.__cacheKey=K,E.__webglTexture=rt[K].texture}return G}function ut(E,M,G){let $=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=i.TEXTURE_3D);const rt=le(E,M),K=M.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+G);const It=n.get(K);if(K.version!==It.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);const tt=wn.getPrimaries(wn.workingColorSpace),Ct=M.colorSpace===ms?null:wn.getPrimaries(M.colorSpace),te=M.colorSpace===ms||tt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let _t=v(M.image,!1,s.maxTextureSize);_t=wt(M,_t);const Rt=o.convert(M.format,M.colorSpace),ie=o.convert(M.type);let Zt=C(M.internalFormat,Rt,ie,M.colorSpace,M.isVideoTexture);$t($,M);let jt;const ue=M.mipmaps,fe=M.isVideoTexture!==!0,Se=It.__version===void 0||rt===!0,O=K.dataReady,Ot=U(M,_t);if(M.isDepthTexture)Zt=x(M.format===Ar,M.type),Se&&(fe?e.texStorage2D(i.TEXTURE_2D,1,Zt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Zt,_t.width,_t.height,0,Rt,ie,null));else if(M.isDataTexture)if(ue.length>0){fe&&Se&&e.texStorage2D(i.TEXTURE_2D,Ot,Zt,ue[0].width,ue[0].height);for(let ot=0,xt=ue.length;ot<xt;ot++)jt=ue[ot],fe?O&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,jt.width,jt.height,Rt,ie,jt.data):e.texImage2D(i.TEXTURE_2D,ot,Zt,jt.width,jt.height,0,Rt,ie,jt.data);M.generateMipmaps=!1}else fe?(Se&&e.texStorage2D(i.TEXTURE_2D,Ot,Zt,_t.width,_t.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Rt,ie,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,_t.width,_t.height,0,Rt,ie,_t.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Zt,ue[0].width,ue[0].height,_t.depth);for(let ot=0,xt=ue.length;ot<xt;ot++)if(jt=ue[ot],M.format!==vs)if(Rt!==null)if(fe){if(O)if(M.layerUpdates.size>0){const qt=Eu(jt.width,jt.height,M.format,M.type);for(const ee of M.layerUpdates){const Me=jt.data.subarray(ee*qt/jt.data.BYTES_PER_ELEMENT,(ee+1)*qt/jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,ee,jt.width,jt.height,1,Rt,Me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,jt.width,jt.height,_t.depth,Rt,jt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Zt,jt.width,jt.height,_t.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,jt.width,jt.height,_t.depth,Rt,ie,jt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Zt,jt.width,jt.height,_t.depth,0,Rt,ie,jt.data)}else{fe&&Se&&e.texStorage2D(i.TEXTURE_2D,Ot,Zt,ue[0].width,ue[0].height);for(let ot=0,xt=ue.length;ot<xt;ot++)jt=ue[ot],M.format!==vs?Rt!==null?fe?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,jt.width,jt.height,Rt,jt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Zt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?O&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,jt.width,jt.height,Rt,ie,jt.data):e.texImage2D(i.TEXTURE_2D,ot,Zt,jt.width,jt.height,0,Rt,ie,jt.data)}else if(M.isDataArrayTexture)if(fe){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Zt,_t.width,_t.height,_t.depth),O)if(M.layerUpdates.size>0){const ot=Eu(_t.width,_t.height,M.format,M.type);for(const xt of M.layerUpdates){const qt=_t.data.subarray(xt*ot/_t.data.BYTES_PER_ELEMENT,(xt+1)*ot/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,_t.width,_t.height,1,Rt,ie,qt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Rt,ie,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,_t.width,_t.height,_t.depth,0,Rt,ie,_t.data);else if(M.isData3DTexture)fe?(Se&&e.texStorage3D(i.TEXTURE_3D,Ot,Zt,_t.width,_t.height,_t.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Rt,ie,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,_t.width,_t.height,_t.depth,0,Rt,ie,_t.data);else if(M.isFramebufferTexture){if(Se)if(fe)e.texStorage2D(i.TEXTURE_2D,Ot,Zt,_t.width,_t.height);else{let ot=_t.width,xt=_t.height;for(let qt=0;qt<Ot;qt++)e.texImage2D(i.TEXTURE_2D,qt,Zt,ot,xt,0,Rt,ie,null),ot>>=1,xt>>=1}}else if(ue.length>0){if(fe&&Se){const ot=it(ue[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Zt,ot.width,ot.height)}for(let ot=0,xt=ue.length;ot<xt;ot++)jt=ue[ot],fe?O&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Rt,ie,jt):e.texImage2D(i.TEXTURE_2D,ot,Zt,Rt,ie,jt);M.generateMipmaps=!1}else if(fe){if(Se){const ot=it(_t);e.texStorage2D(i.TEXTURE_2D,Ot,Zt,ot.width,ot.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,ie,_t)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Rt,ie,_t);m(M)&&d($),It.__version=K.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ht(E,M,G){if(M.image.length!==6)return;const $=le(E,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);const K=n.get(rt);if(rt.version!==K.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const It=wn.getPrimaries(wn.workingColorSpace),tt=M.colorSpace===ms?null:wn.getPrimaries(M.colorSpace),Ct=M.colorSpace===ms||It===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const te=M.isCompressedTexture||M.image[0].isCompressedTexture,_t=M.image[0]&&M.image[0].isDataTexture,Rt=[];for(let xt=0;xt<6;xt++)!te&&!_t?Rt[xt]=v(M.image[xt],!0,s.maxCubemapSize):Rt[xt]=_t?M.image[xt].image:M.image[xt],Rt[xt]=wt(M,Rt[xt]);const ie=Rt[0],Zt=o.convert(M.format,M.colorSpace),jt=o.convert(M.type),ue=C(M.internalFormat,Zt,jt,M.colorSpace),fe=M.isVideoTexture!==!0,Se=K.__version===void 0||$===!0,O=rt.dataReady;let Ot=U(M,ie);$t(i.TEXTURE_CUBE_MAP,M);let ot;if(te){fe&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ue,ie.width,ie.height);for(let xt=0;xt<6;xt++){ot=Rt[xt].mipmaps;for(let qt=0;qt<ot.length;qt++){const ee=ot[qt];M.format!==vs?Zt!==null?fe?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,ee.width,ee.height,Zt,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,ue,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,ee.width,ee.height,Zt,jt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,ue,ee.width,ee.height,0,Zt,jt,ee.data)}}}else{if(ot=M.mipmaps,fe&&Se){ot.length>0&&Ot++;const xt=it(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ue,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(_t){fe?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Rt[xt].width,Rt[xt].height,Zt,jt,Rt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ue,Rt[xt].width,Rt[xt].height,0,Zt,jt,Rt[xt].data);for(let qt=0;qt<ot.length;qt++){const Me=ot[qt].image[xt].image;fe?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,Me.width,Me.height,Zt,jt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,ue,Me.width,Me.height,0,Zt,jt,Me.data)}}else{fe?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Zt,jt,Rt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ue,Zt,jt,Rt[xt]);for(let qt=0;qt<ot.length;qt++){const ee=ot[qt];fe?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,Zt,jt,ee.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,ue,Zt,jt,ee.image[xt])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),K.__version=rt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function et(E,M,G,$,rt,K){const It=o.convert(G.format,G.colorSpace),tt=o.convert(G.type),Ct=C(G.internalFormat,It,tt,G.colorSpace),te=n.get(M),_t=n.get(G);if(_t.__renderTarget=M,!te.__hasExternalTextures){const Rt=Math.max(1,M.width>>K),ie=Math.max(1,M.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Ct,Rt,ie,M.depth,0,It,tt,null):e.texImage2D(rt,K,Ct,Rt,ie,0,It,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,_t.__webglTexture,0,mt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,_t.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(E,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const $=M.depthTexture,rt=$&&$.isDepthTexture?$.type:null,K=x(M.stencilBuffer,rt),It=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=mt(M);At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,K,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,E)}else{const $=M.textures;for(let rt=0;rt<$.length;rt++){const K=$[rt],It=o.convert(K.format,K.colorSpace),tt=o.convert(K.type),Ct=C(K.internalFormat,It,tt,K.colorSpace),te=mt(M);G&&At(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Ct,M.width,M.height):At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);const rt=$.__webglTexture,K=mt(M);if(M.depthTexture.format===Fo)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Ar)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Tt(E){const M=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=$}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");gt(M.__webglFramebuffer,E)}else if(G){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=i.createRenderbuffer(),Q(M.__webglDepthbuffer[$],E,!1);else{const rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Q(M.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(E,M,G){const $=n.get(E);M!==void 0&&et($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Tt(E)}function Gt(E){const M=E.texture,G=n.get(E),$=n.get(M);E.addEventListener("dispose",L);const rt=E.textures,K=E.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=M.version,r.memory.textures++),K){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)G.__webglFramebuffer[tt][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(It)for(let tt=0,Ct=rt.length;tt<Ct;tt++){const te=n.get(rt[tt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),r.memory.textures++)}if(E.samples>0&&At(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){const Ct=rt[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);const te=o.convert(Ct.format,Ct.colorSpace),_t=o.convert(Ct.type),Rt=C(Ct.internalFormat,te,_t,Ct.colorSpace,E.isXRRenderTarget===!0),ie=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Rt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),$t(i.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)et(G.__webglFramebuffer[tt][Ct],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct);else et(G.__webglFramebuffer[tt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);m(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let tt=0,Ct=rt.length;tt<Ct;tt++){const te=rt[tt],_t=n.get(te);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),$t(i.TEXTURE_2D,te),et(G.__webglFramebuffer,E,te,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,0),m(te)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(tt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,$.__webglTexture),$t(tt,M),M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)et(G.__webglFramebuffer[Ct],E,M,i.COLOR_ATTACHMENT0,tt,Ct);else et(G.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,tt,0);m(M)&&d(tt),e.unbindTexture()}E.depthBuffer&&Tt(E)}function pt(E){const M=E.textures;for(let G=0,$=M.length;G<$;G++){const rt=M[G];if(m(rt)){const K=T(E),It=n.get(rt).__webglTexture;e.bindTexture(K,It),d(K),e.unbindTexture()}}}const kt=[],P=[];function J(E){if(E.samples>0){if(At(E)===!1){const M=E.textures,G=E.width,$=E.height;let rt=i.COLOR_BUFFER_BIT;const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(E),tt=M.length>1;if(tt)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);const te=n.get(M[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,rt,i.NEAREST),l===!0&&(kt.length=0,P.length=0,kt.push(i.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(kt.push(K),P.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);const te=n.get(M[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function At(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ft(E){const M=r.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function wt(E,M){const G=E.colorSpace,$=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Cr&&G!==ms&&(wn.getTransfer(G)===Nn?($!==vs||rt!==Ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function it(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=nt,this.setTextureCube=X,this.rebindTextures=Dt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=At}function ux(i,t){function e(n,s=ms){let o;const r=wn.getTransfer(s);if(n===Ls)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.BYTE;if(n===hd)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===_o)return i.UNSIGNED_INT;if(n===Bs)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===dd)return i.ALPHA;if(n===fd)return i.RGB;if(n===vs)return i.RGBA;if(n===pd)return i.LUMINANCE;if(n===md)return i.LUMINANCE_ALPHA;if(n===Fo)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===gd)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===ja||n===Ka)if(r===Nn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ya)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ya)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===yc||n===wc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Mc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Ec||n===Tc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===bc||n===Ec)return r===Nn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Tc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Cc||n===Rc||n===Pc||n===Dc||n===Lc||n===Ic||n===Uc||n===Fc||n===Nc||n===zc||n===Oc||n===Bc||n===Gc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ac)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return r===Nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===kc||n===Vc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===$a)return r===Nn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_d||n===Hc||n===Wc||n===Xc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===$a)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dx=`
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

}`;class px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ui,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ji({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mx extends No{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,_=null;const v=new px,m=e.getContextAttributes();let d=null,T=null;const C=[],x=[],U=new Re;let I=null;const L=new ps;L.viewport=new ni;const D=new ps;D.viewport=new ni;const b=[L,D],S=new U0;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Ht=C[ut];return Ht===void 0&&(Ht=new Hl,C[ut]=Ht),Ht.getTargetRaySpace()},this.getControllerGrip=function(ut){let Ht=C[ut];return Ht===void 0&&(Ht=new Hl,C[ut]=Ht),Ht.getGripSpace()},this.getHand=function(ut){let Ht=C[ut];return Ht===void 0&&(Ht=new Hl,C[ut]=Ht),Ht.getHandSpace()};function N(ut){const Ht=x.indexOf(ut.inputSource);if(Ht===-1)return;const et=C[Ht];et!==void 0&&(et.update(ut.inputSource,ut.frame,c||r),et.dispatchEvent({type:ut.type,data:ut.inputSource}))}function W(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let ut=0;ut<C.length;ut++){const Ht=x[ut];Ht!==null&&(x[ut]=null,C[ut].disconnect(Ht))}F=null,k=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,T=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){o=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,Q=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Ar:Fo,Q=m.stencil?Tr:_o);const Tt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:o};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new eo(f.textureWidth,f.textureHeight,{format:vs,type:Ls,depthTexture:new fh(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new eo(p.framebufferWidth,p.framebufferHeight,{format:vs,type:Ls,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(ut){for(let Ht=0;Ht<ut.removed.length;Ht++){const et=ut.removed[Ht],Q=x.indexOf(et);Q>=0&&(x[Q]=null,C[Q].disconnect(et))}for(let Ht=0;Ht<ut.added.length;Ht++){const et=ut.added[Ht];let Q=x.indexOf(et);if(Q===-1){for(let Tt=0;Tt<C.length;Tt++)if(Tt>=x.length){x.push(et),Q=Tt;break}else if(x[Tt]===null){x[Tt]=et,Q=Tt;break}if(Q===-1)break}const gt=C[Q];gt&&gt.connect(et)}}const H=new y,nt=new y;function X(ut,Ht,et){H.setFromMatrixPosition(Ht.matrixWorld),nt.setFromMatrixPosition(et.matrixWorld);const Q=H.distanceTo(nt),gt=Ht.projectionMatrix.elements,Tt=et.projectionMatrix.elements,Dt=gt[14]/(gt[10]-1),Gt=gt[14]/(gt[10]+1),pt=(gt[9]+1)/gt[5],kt=(gt[9]-1)/gt[5],P=(gt[8]-1)/gt[0],J=(Tt[8]+1)/Tt[0],mt=Dt*P,At=Dt*J,ft=Q/(-P+J),wt=ft*-P;if(Ht.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(wt),ut.translateZ(ft),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),gt[10]===-1)ut.projectionMatrix.copy(Ht.projectionMatrix),ut.projectionMatrixInverse.copy(Ht.projectionMatrixInverse);else{const it=Dt+ft,E=Gt+ft,M=mt-wt,G=At+(Q-wt),$=pt*Gt/E*it,rt=kt*Gt/E*it;ut.projectionMatrix.makePerspective(M,G,$,rt,it,E),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function j(ut,Ht){Ht===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Ht.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Ht=ut.near,et=ut.far;v.texture!==null&&(v.depthNear>0&&(Ht=v.depthNear),v.depthFar>0&&(et=v.depthFar)),S.near=D.near=L.near=Ht,S.far=D.far=L.far=et,(F!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),F=S.near,k=S.far),L.layers.mask=ut.layers.mask|2,D.layers.mask=ut.layers.mask|4,S.layers.mask=L.layers.mask|D.layers.mask;const Q=ut.parent,gt=S.cameras;j(S,Q);for(let Tt=0;Tt<gt.length;Tt++)j(gt[Tt],Q);gt.length===2?X(S,L,D):S.projectionMatrix.copy(L.projectionMatrix),vt(ut,S,Q)};function vt(ut,Ht,et){et===null?ut.matrix.copy(Ht.matrixWorld):(ut.matrix.copy(et.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Ht.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Ht.projectionMatrix),ut.projectionMatrixInverse.copy(Ht.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Jr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ut){l=ut,f!==null&&(f.fixedFoveation=ut),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ut)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Ut=null;function $t(ut,Ht){if(h=Ht.getViewerPose(c||r),_=Ht,h!==null){const et=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let Q=!1;et.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let Dt=0;Dt<et.length;Dt++){const Gt=et[Dt];let pt=null;if(p!==null)pt=p.getViewport(Gt);else{const P=u.getViewSubImage(f,Gt);pt=P.viewport,Dt===0&&(t.setRenderTargetTextures(T,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(T))}let kt=b[Dt];kt===void 0&&(kt=new ps,kt.layers.enable(Dt),kt.viewport=new ni,b[Dt]=kt),kt.matrix.fromArray(Gt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Gt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(pt.x,pt.y,pt.width,pt.height),Dt===0&&(S.matrix.copy(kt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push(kt)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Dt=u.getDepthInformation(et[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,s.renderState)}}for(let et=0;et<C.length;et++){const Q=x[et],gt=C[et];Q!==null&&gt!==void 0&&gt.update(Q,Ht,c||r)}Ut&&Ut(ut,Ht),Ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ht}),_=null}const le=new zd;le.setAnimationLoop($t),this.setAnimationLoop=function(ut){Ut=ut},this.dispose=function(){}}}const To=new cs,gx=new He;function _x(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ad(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,C,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),u(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d)):d.isMeshStandardMaterial?(o(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(o(m,d),_(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),v(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,T,C):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Zi&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Zi&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const T=t.get(d),C=T.envMap,x=T.envMapRotation;C&&(m.envMap.value=C,To.copy(x),To.x*=-1,To.y*=-1,To.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(To.y*=-1,To.z*=-1),m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(To)),m.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,C){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=C*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Zi&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,C){const x=C.program;n.uniformBlockBinding(T,x)}function c(T,C){let x=s[T.id];x===void 0&&(_(T),x=h(T),s[T.id]=x,T.addEventListener("dispose",m));const U=C.program;n.updateUBOMapping(T,U);const I=t.render.frame;o[T.id]!==I&&(f(T),o[T.id]=I)}function h(T){const C=u();T.__bindingPointIndex=C;const x=i.createBuffer(),U=T.__size,I=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,x),x}function u(){for(let T=0;T<a;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const C=s[T.id],x=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let I=0,L=x.length;I<L;I++){const D=Array.isArray(x[I])?x[I]:[x[I]];for(let b=0,S=D.length;b<S;b++){const F=D[b];if(p(F,I,b,U)===!0){const k=F.__offset,N=Array.isArray(F.value)?F.value:[F.value];let W=0;for(let Z=0;Z<N.length;Z++){const H=N[Z],nt=v(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+W,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,C,x,U){const I=T.value,L=C+"_"+x;if(U[L]===void 0)return typeof I=="number"||typeof I=="boolean"?U[L]=I:U[L]=I.clone(),!0;{const D=U[L];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return U[L]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function _(T){const C=T.uniforms;let x=0;const U=16;for(let L=0,D=C.length;L<D;L++){const b=Array.isArray(C[L])?C[L]:[C[L]];for(let S=0,F=b.length;S<F;S++){const k=b[S],N=Array.isArray(k.value)?k.value:[k.value];for(let W=0,Z=N.length;W<Z;W++){const H=N[W],nt=v(H),X=x%U,j=X%nt.boundary,vt=X+j;x+=j,vt!==0&&U-vt<nt.storage&&(x+=U-vt),k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=nt.storage}}}const I=x%U;return I>0&&(x+=U-I),T.__size=x,T.__cache={},this}function v(T){const C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=48,C.storage=48):T.isMatrix4?(C.boundary=64,C.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),C}function m(T){const C=T.target;C.removeEventListener("dispose",m);const x=r.indexOf(C.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function d(){for(const T in s)i.deleteBuffer(s[T]);r=[],s={},o={}}return{bind:l,update:c,dispose:d}}class xx{constructor(t={}){const{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const T=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vi,this.toneMapping=go,this.toneMappingExposure=1;const x=this;let U=!1,I=0,L=0,D=null,b=-1,S=null;const F=new ni,k=new ni;let N=null;const W=new Mt(0);let Z=0,H=e.width,nt=e.height,X=1,j=null,vt=null;const Ut=new ni(0,0,H,nt),$t=new ni(0,0,H,nt);let le=!1;const ut=new Mr;let Ht=!1,et=!1;this.transmissionResolutionScale=1;const Q=new He,gt=new He,Tt=new y,Dt=new ni,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function kt(){return D===null?X:1}let P=n;function J(A,R){return e.getContext(A,R)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",ee,!1),P===null){const R="webgl2";if(P=J(R,A),P===null)throw J(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let mt,At,ft,wt,it,E,M,G,$,rt,K,It,tt,Ct,te,_t,Rt,ie,Zt,jt,ue,fe,Se,O;function Ot(){mt=new R_(P),mt.init(),fe=new ux(P,mt),At=new y_(P,mt,t,fe),ft=new cx(P,mt),At.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),wt=new L_(P),it=new Kv,E=new hx(P,mt,ft,it,At,fe,wt),M=new b_(x),G=new C_(x),$=new O0(P),Se=new M_(P,$),rt=new P_(P,$,wt,Se),K=new U_(P,rt,$,wt),Zt=new I_(P,At,E),_t=new w_(it),It=new jv(x,M,G,mt,At,Se,_t),tt=new _x(x,it),Ct=new Jv,te=new sx(mt),ie=new x_(x,M,G,ft,K,p,l),Rt=new ax(x,K,At),O=new vx(P,wt,At,ft),jt=new S_(P,mt,wt),ue=new D_(P,mt,wt),wt.programs=It.programs,x.capabilities=At,x.extensions=mt,x.properties=it,x.renderLists=Ct,x.shadowMap=Rt,x.state=ft,x.info=wt}Ot();const ot=new mx(x,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(H,nt,!1))},this.getSize=function(A){return A.set(H,nt)},this.setSize=function(A,R,z=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,nt=R,e.width=Math.floor(A*X),e.height=Math.floor(R*X),z===!0&&(e.style.width=A+"px",e.style.height=R+"px"),this.setViewport(0,0,A,R)},this.getDrawingBufferSize=function(A){return A.set(H*X,nt*X).floor()},this.setDrawingBufferSize=function(A,R,z){H=A,nt=R,X=z,e.width=Math.floor(A*z),e.height=Math.floor(R*z),this.setViewport(0,0,A,R)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,R,z,q){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,R,z,q),ft.viewport(F.copy(Ut).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy($t)},this.setScissor=function(A,R,z,q){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,R,z,q),ft.scissor(k.copy($t).multiplyScalar(X).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(A){ft.setScissorTest(le=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(A=!0,R=!0,z=!0){let q=0;if(A){let B=!1;if(D!==null){const yt=D.texture.format;B=yt===lh||yt===ah||yt===rh}if(B){const yt=D.texture.type,Wt=yt===Ls||yt===_o||yt===$r||yt===Tr||yt===ih||yt===sh,Yt=ie.getClearColor(),Vt=ie.getClearAlpha(),re=Yt.r,se=Yt.g,de=Yt.b;Wt?(_[0]=re,_[1]=se,_[2]=de,_[3]=Vt,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=re,v[1]=se,v[2]=de,v[3]=Vt,P.clearBufferiv(P.COLOR,0,v))}else q|=P.COLOR_BUFFER_BIT}R&&(q|=P.DEPTH_BUFFER_BIT),z&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),ie.dispose(),Ct.dispose(),te.dispose(),it.dispose(),M.dispose(),G.dispose(),K.dispose(),Se.dispose(),O.dispose(),It.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",On),ot.removeEventListener("sessionend",In),We.stop()};function xt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const A=wt.autoReset,R=Rt.enabled,z=Rt.autoUpdate,q=Rt.needsUpdate,B=Rt.type;Ot(),wt.autoReset=A,Rt.enabled=R,Rt.autoUpdate=z,Rt.needsUpdate=q,Rt.type=B}function ee(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Me(A){const R=A.target;R.removeEventListener("dispose",Me),Oe(R)}function Oe(A){hn(A),it.remove(A)}function hn(A){const R=it.get(A).programs;R!==void 0&&(R.forEach(function(z){It.releaseProgram(z)}),A.isShaderMaterial&&It.releaseShaderCache(A))}this.renderBufferDirect=function(A,R,z,q,B,yt){R===null&&(R=Gt);const Wt=B.isMesh&&B.matrixWorld.determinant()<0,Yt=Hi(A,R,z,q,B);ft.setMaterial(q,Wt);let Vt=z.index,re=1;if(q.wireframe===!0){if(Vt=rt.getWireframeAttribute(z),Vt===void 0)return;re=2}const se=z.drawRange,de=z.attributes.position;let De=se.start*re,Ce=(se.start+se.count)*re;yt!==null&&(De=Math.max(De,yt.start*re),Ce=Math.min(Ce,(yt.start+yt.count)*re)),Vt!==null?(De=Math.max(De,0),Ce=Math.min(Ce,Vt.count)):de!=null&&(De=Math.max(De,0),Ce=Math.min(Ce,de.count));const he=Ce-De;if(he<0||he===1/0)return;Se.setup(B,q,Yt,z,Vt);let _e,ce=jt;if(Vt!==null&&(_e=$.get(Vt),ce=ue,ce.setIndex(_e)),B.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*kt()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(B.isLine){let ne=q.linewidth;ne===void 0&&(ne=1),ft.setLineWidth(ne*kt()),B.isLineSegments?ce.setMode(P.LINES):B.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else B.isPoints?ce.setMode(P.POINTS):B.isSprite&&ce.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ne=B._multiDrawStarts,Le=B._multiDrawCounts,Ee=B._multiDrawCount,$e=Vt?$.get(Vt).bytesPerElement:1,Bn=it.get(q).currentProgram.getUniforms();for(let Gn=0;Gn<Ee;Gn++)Bn.setValue(P,"_gl_DrawID",Gn),ce.render(ne[Gn]/$e,Le[Gn])}else if(B.isInstancedMesh)ce.renderInstances(De,he,B.count);else if(z.isInstancedBufferGeometry){const ne=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Le=Math.min(z.instanceCount,ne);ce.renderInstances(De,he,Le)}else ce.render(De,he)};function Be(A,R,z){A.transparent===!0&&A.side===Ps&&A.forceSinglePass===!1?(A.side=Zi,A.needsUpdate=!0,pn(A,R,z),A.side=xs,A.needsUpdate=!0,pn(A,R,z),A.side=Ps):pn(A,R,z)}this.compile=function(A,R,z=null){z===null&&(z=A),d=te.get(z),d.init(R),C.push(d),z.traverseVisible(function(B){B.isLight&&B.layers.test(R.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),A!==z&&A.traverseVisible(function(B){B.isLight&&B.layers.test(R.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();const q=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const yt=B.material;if(yt)if(Array.isArray(yt))for(let Wt=0;Wt<yt.length;Wt++){const Yt=yt[Wt];Be(Yt,z,B),q.add(Yt)}else Be(yt,z,B),q.add(yt)}),d=C.pop(),q},this.compileAsync=function(A,R,z=null){const q=this.compile(A,R,z);return new Promise(B=>{function yt(){if(q.forEach(function(Wt){it.get(Wt).currentProgram.isReady()&&q.delete(Wt)}),q.size===0){B(A);return}setTimeout(yt,10)}mt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let gn=null;function Sn(A){gn&&gn(A)}function On(){We.stop()}function In(){We.start()}const We=new zd;We.setAnimationLoop(Sn),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(A){gn=A,ot.setAnimationLoop(A),A===null?We.stop():We.start()},ot.addEventListener("sessionstart",On),ot.addEventListener("sessionend",In),this.render=function(A,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(R),R=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,R,D),d=te.get(A,C.length),d.init(R),C.push(d),gt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),ut.setFromProjectionMatrix(gt),et=this.localClippingEnabled,Ht=_t.init(this.clippingPlanes,et),m=Ct.get(A,T.length),m.init(),T.push(m),ot.enabled===!0&&ot.isPresenting===!0){const yt=x.xr.getDepthSensingMesh();yt!==null&&Yn(yt,R,-1/0,x.sortObjects)}Yn(A,R,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(j,vt),pt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,pt&&ie.addToRenderList(m,A),this.info.render.frame++,Ht===!0&&_t.beginShadows();const z=d.state.shadowsArray;Rt.render(z,A,R),Ht===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(d.setupLights(),R.isArrayCamera){const yt=R.cameras;if(B.length>0)for(let Wt=0,Yt=yt.length;Wt<Yt;Wt++){const Vt=yt[Wt];un(q,B,A,Vt)}pt&&ie.render(A);for(let Wt=0,Yt=yt.length;Wt<Yt;Wt++){const Vt=yt[Wt];ii(m,A,Vt,Vt.viewport)}}else B.length>0&&un(q,B,A,R),pt&&ie.render(A),ii(m,A,R);D!==null&&L===0&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(x,A,R),Se.resetDefaultState(),b=-1,S=null,C.pop(),C.length>0?(d=C[C.length-1],Ht===!0&&_t.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Yn(A,R,z,q){if(A.visible===!1)return;if(A.layers.test(R.layers)){if(A.isGroup)z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(R);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ut.intersectsSprite(A)){q&&Dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);const Wt=K.update(A),Yt=A.material;Yt.visible&&m.push(A,Wt,Yt,z,Dt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ut.intersectsObject(A))){const Wt=K.update(A),Yt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Dt.copy(A.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Dt.copy(Wt.boundingSphere.center)),Dt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Yt)){const Vt=Wt.groups;for(let re=0,se=Vt.length;re<se;re++){const de=Vt[re],De=Yt[de.materialIndex];De&&De.visible&&m.push(A,Wt,De,z,Dt.z,de)}}else Yt.visible&&m.push(A,Wt,Yt,z,Dt.z,null)}}const yt=A.children;for(let Wt=0,Yt=yt.length;Wt<Yt;Wt++)Yn(yt[Wt],R,z,q)}function ii(A,R,z,q){const B=A.opaque,yt=A.transmissive,Wt=A.transparent;d.setupLightsView(z),Ht===!0&&_t.setGlobalState(x.clippingPlanes,z),q&&ft.viewport(F.copy(q)),B.length>0&&dn(B,R,z),yt.length>0&&dn(yt,R,z),Wt.length>0&&dn(Wt,R,z),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function un(A,R,z,q){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new eo(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Pr:Ls,minFilter:Io,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wn.workingColorSpace}));const yt=d.state.transmissionRenderTarget[q.id],Wt=q.viewport||F;yt.setSize(Wt.z*x.transmissionResolutionScale,Wt.w*x.transmissionResolutionScale);const Yt=x.getRenderTarget();x.setRenderTarget(yt),x.getClearColor(W),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),pt&&ie.render(z);const Vt=x.toneMapping;x.toneMapping=go;const re=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),Ht===!0&&_t.setGlobalState(x.clippingPlanes,q),dn(A,z,q),E.updateMultisampleRenderTarget(yt),E.updateRenderTargetMipmap(yt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let de=0,De=R.length;de<De;de++){const Ce=R[de],he=Ce.object,_e=Ce.geometry,ce=Ce.material,ne=Ce.group;if(ce.side===Ps&&he.layers.test(q.layers)){const Le=ce.side;ce.side=Zi,ce.needsUpdate=!0,_n(he,z,q,_e,ce,ne),ce.side=Le,ce.needsUpdate=!0,se=!0}}se===!0&&(E.updateMultisampleRenderTarget(yt),E.updateRenderTargetMipmap(yt))}x.setRenderTarget(Yt),x.setClearColor(W,Z),re!==void 0&&(q.viewport=re),x.toneMapping=Vt}function dn(A,R,z){const q=R.isScene===!0?R.overrideMaterial:null;for(let B=0,yt=A.length;B<yt;B++){const Wt=A[B],Yt=Wt.object,Vt=Wt.geometry,re=q===null?Wt.material:q,se=Wt.group;Yt.layers.test(z.layers)&&_n(Yt,R,z,Vt,re,se)}}function _n(A,R,z,q,B,yt){A.onBeforeRender(x,R,z,q,B,yt),A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(x,R,z,q,A,yt),B.transparent===!0&&B.side===Ps&&B.forceSinglePass===!1?(B.side=Zi,B.needsUpdate=!0,x.renderBufferDirect(z,R,q,B,A,yt),B.side=xs,B.needsUpdate=!0,x.renderBufferDirect(z,R,q,B,A,yt),B.side=Ps):x.renderBufferDirect(z,R,q,B,A,yt),A.onAfterRender(x,R,z,q,B,yt)}function pn(A,R,z){R.isScene!==!0&&(R=Gt);const q=it.get(A),B=d.state.lights,yt=d.state.shadowsArray,Wt=B.state.version,Yt=It.getParameters(A,B.state,yt,R,z),Vt=It.getProgramCacheKey(Yt);let re=q.programs;q.environment=A.isMeshStandardMaterial?R.environment:null,q.fog=R.fog,q.envMap=(A.isMeshStandardMaterial?G:M).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?R.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",Me),re=new Map,q.programs=re);let se=re.get(Vt);if(se!==void 0){if(q.currentProgram===se&&q.lightsStateVersion===Wt)return Ne(A,Yt),se}else Yt.uniforms=It.getUniforms(A),A.onBeforeCompile(Yt,x),se=It.acquireProgram(Yt,Vt),re.set(Vt,se),q.uniforms=Yt.uniforms;const de=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(de.clippingPlanes=_t.uniform),Ne(A,Yt),q.needsLights=Ms(A),q.lightsStateVersion=Wt,q.needsLights&&(de.ambientLightColor.value=B.state.ambient,de.lightProbe.value=B.state.probe,de.directionalLights.value=B.state.directional,de.directionalLightShadows.value=B.state.directionalShadow,de.spotLights.value=B.state.spot,de.spotLightShadows.value=B.state.spotShadow,de.rectAreaLights.value=B.state.rectArea,de.ltc_1.value=B.state.rectAreaLTC1,de.ltc_2.value=B.state.rectAreaLTC2,de.pointLights.value=B.state.point,de.pointLightShadows.value=B.state.pointShadow,de.hemisphereLights.value=B.state.hemi,de.directionalShadowMap.value=B.state.directionalShadowMap,de.directionalShadowMatrix.value=B.state.directionalShadowMatrix,de.spotShadowMap.value=B.state.spotShadowMap,de.spotLightMatrix.value=B.state.spotLightMatrix,de.spotLightMap.value=B.state.spotLightMap,de.pointShadowMap.value=B.state.pointShadowMap,de.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=se,q.uniformsList=null,se}function Ke(A){if(A.uniformsList===null){const R=A.currentProgram.getUniforms();A.uniformsList=Ja.seqWithValue(R.seq,A.uniforms)}return A.uniformsList}function Ne(A,R){const z=it.get(A);z.outputColorSpace=R.outputColorSpace,z.batching=R.batching,z.batchingColor=R.batchingColor,z.instancing=R.instancing,z.instancingColor=R.instancingColor,z.instancingMorph=R.instancingMorph,z.skinning=R.skinning,z.morphTargets=R.morphTargets,z.morphNormals=R.morphNormals,z.morphColors=R.morphColors,z.morphTargetsCount=R.morphTargetsCount,z.numClippingPlanes=R.numClippingPlanes,z.numIntersection=R.numClipIntersection,z.vertexAlphas=R.vertexAlphas,z.vertexTangents=R.vertexTangents,z.toneMapping=R.toneMapping}function Hi(A,R,z,q,B){R.isScene!==!0&&(R=Gt),E.resetTextureUnits();const yt=R.fog,Wt=q.isMeshStandardMaterial?R.environment:null,Yt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Cr,Vt=(q.isMeshStandardMaterial?G:M).get(q.envMap||Wt),re=q.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,se=!!z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),de=!!z.morphAttributes.position,De=!!z.morphAttributes.normal,Ce=!!z.morphAttributes.color;let he=go;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(he=x.toneMapping);const _e=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ce=_e!==void 0?_e.length:0,ne=it.get(q),Le=d.state.lights;if(Ht===!0&&(et===!0||A!==S)){const Je=A===S&&q.id===b;_t.setState(q,A,Je)}let Ee=!1;q.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Le.state.version||ne.outputColorSpace!==Yt||B.isBatchedMesh&&ne.batching===!1||!B.isBatchedMesh&&ne.batching===!0||B.isBatchedMesh&&ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ne.instancing===!1||!B.isInstancedMesh&&ne.instancing===!0||B.isSkinnedMesh&&ne.skinning===!1||!B.isSkinnedMesh&&ne.skinning===!0||B.isInstancedMesh&&ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ne.instancingMorph===!1&&B.morphTexture!==null||ne.envMap!==Vt||q.fog===!0&&ne.fog!==yt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==_t.numPlanes||ne.numIntersection!==_t.numIntersection)||ne.vertexAlphas!==re||ne.vertexTangents!==se||ne.morphTargets!==de||ne.morphNormals!==De||ne.morphColors!==Ce||ne.toneMapping!==he||ne.morphTargetsCount!==ce)&&(Ee=!0):(Ee=!0,ne.__version=q.version);let $e=ne.currentProgram;Ee===!0&&($e=pn(q,R,B));let Bn=!1,Gn=!1,_i=!1;const Ye=$e.getUniforms(),Zn=ne.uniforms;if(ft.useProgram($e.program)&&(Bn=!0,Gn=!0,_i=!0),q.id!==b&&(b=q.id,Gn=!0),Bn||S!==A){ft.buffers.depth.getReversed()?(Q.copy(A.projectionMatrix),Xp(Q),qp(Q),Ye.setValue(P,"projectionMatrix",Q)):Ye.setValue(P,"projectionMatrix",A.projectionMatrix),Ye.setValue(P,"viewMatrix",A.matrixWorldInverse);const si=Ye.map.cameraPosition;si!==void 0&&si.setValue(P,Tt.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&Ye.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ye.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Gn=!0,_i=!0)}if(B.isSkinnedMesh){Ye.setOptional(P,B,"bindMatrix"),Ye.setOptional(P,B,"bindMatrixInverse");const Je=B.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ye.setValue(P,"boneTexture",Je.boneTexture,E))}B.isBatchedMesh&&(Ye.setOptional(P,B,"batchingTexture"),Ye.setValue(P,"batchingTexture",B._matricesTexture,E),Ye.setOptional(P,B,"batchingIdTexture"),Ye.setValue(P,"batchingIdTexture",B._indirectTexture,E),Ye.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Ye.setValue(P,"batchingColorTexture",B._colorsTexture,E));const an=z.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Zt.update(B,z,$e),(Gn||ne.receiveShadow!==B.receiveShadow)&&(ne.receiveShadow=B.receiveShadow,Ye.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Zn.envMap.value=Vt,Zn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&R.environment!==null&&(Zn.envMapIntensity.value=R.environmentIntensity),Gn&&(Ye.setValue(P,"toneMappingExposure",x.toneMappingExposure),ne.needsLights&&hs(Zn,_i),yt&&q.fog===!0&&tt.refreshFogUniforms(Zn,yt),tt.refreshMaterialUniforms(Zn,q,X,nt,d.state.transmissionRenderTarget[A.id]),Ja.upload(P,Ke(ne),Zn,E)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ja.upload(P,Ke(ne),Zn,E),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ye.setValue(P,"center",B.center),Ye.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ye.setValue(P,"normalMatrix",B.normalMatrix),Ye.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Je=q.uniformsGroups;for(let si=0,oi=Je.length;si<oi;si++){const En=Je[si];O.update(En,$e),O.bind(En,$e)}}return $e}function hs(A,R){A.ambientLightColor.needsUpdate=R,A.lightProbe.needsUpdate=R,A.directionalLights.needsUpdate=R,A.directionalLightShadows.needsUpdate=R,A.pointLights.needsUpdate=R,A.pointLightShadows.needsUpdate=R,A.spotLights.needsUpdate=R,A.spotLightShadows.needsUpdate=R,A.rectAreaLights.needsUpdate=R,A.hemisphereLights.needsUpdate=R}function Ms(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,R,z){it.get(A.texture).__webglTexture=R,it.get(A.depthTexture).__webglTexture=z;const q=it.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=z===void 0,q.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,R){const z=it.get(A);z.__webglFramebuffer=R,z.__useDefaultFramebuffer=R===void 0};const us=P.createFramebuffer();this.setRenderTarget=function(A,R=0,z=0){D=A,I=R,L=z;let q=!0,B=null,yt=!1,Wt=!1;if(A){const Vt=it.get(A);if(Vt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(Vt.__webglFramebuffer===void 0)E.setupRenderTarget(A);else if(Vt.__hasExternalTextures)E.rebindTextures(A,it.get(A.texture).__webglTexture,it.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const de=A.depthTexture;if(Vt.__boundDepthTexture!==de){if(de!==null&&it.has(de)&&(A.width!==de.image.width||A.height!==de.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Wt=!0);const se=it.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(se[R])?B=se[R][z]:B=se[R],yt=!0):A.samples>0&&E.useMultisampledRTT(A)===!1?B=it.get(A).__webglMultisampledFramebuffer:Array.isArray(se)?B=se[z]:B=se,F.copy(A.viewport),k.copy(A.scissor),N=A.scissorTest}else F.copy(Ut).multiplyScalar(X).floor(),k.copy($t).multiplyScalar(X).floor(),N=le;if(z!==0&&(B=us),ft.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&ft.drawBuffers(A,B),ft.viewport(F),ft.scissor(k),ft.setScissorTest(N),yt){const Vt=it.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+R,Vt.__webglTexture,z)}else if(Wt){const Vt=it.get(A.texture),re=R;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,z,re)}else if(A!==null&&z!==0){const Vt=it.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(A,R,z,q,B,yt,Wt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Yt=Yt[Wt]),Yt){ft.bindFramebuffer(P.FRAMEBUFFER,Yt);try{const Vt=A.texture,re=Vt.format,se=Vt.type;if(!At.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=A.width-q&&z>=0&&z<=A.height-B&&P.readPixels(R,z,q,B,fe.convert(re),fe.convert(se),yt)}finally{const Vt=D!==null?it.get(D).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,R,z,q,B,yt,Wt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Yt=Yt[Wt]),Yt){const Vt=A.texture,re=Vt.format,se=Vt.type;if(!At.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(R>=0&&R<=A.width-q&&z>=0&&z<=A.height-B){ft.bindFramebuffer(P.FRAMEBUFFER,Yt);const de=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,de),P.bufferData(P.PIXEL_PACK_BUFFER,yt.byteLength,P.STREAM_READ),P.readPixels(R,z,q,B,fe.convert(re),fe.convert(se),0);const De=D!==null?it.get(D).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,De);const Ce=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wp(P,Ce,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,de),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,yt),P.deleteBuffer(de),P.deleteSync(Ce),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,R=null,z=0){A.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),R=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-z),B=Math.floor(A.image.width*q),yt=Math.floor(A.image.height*q),Wt=R!==null?R.x:0,Yt=R!==null?R.y:0;E.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,Wt,Yt,B,yt),ft.unbindTexture()};const Ss=P.createFramebuffer(),Hn=P.createFramebuffer();this.copyTextureToTexture=function(A,R,z=null,q=null,B=0,yt=null){A.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],R=arguments[2],yt=arguments[3]||0,z=null),yt===null&&(B!==0?(Po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=B,B=0):yt=0);let Wt,Yt,Vt,re,se,de,De,Ce,he;const _e=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(z!==null)Wt=z.max.x-z.min.x,Yt=z.max.y-z.min.y,Vt=z.isBox3?z.max.z-z.min.z:1,re=z.min.x,se=z.min.y,de=z.isBox3?z.min.z:0;else{const an=Math.pow(2,-B);Wt=Math.floor(_e.width*an),Yt=Math.floor(_e.height*an),A.isDataArrayTexture?Vt=_e.depth:A.isData3DTexture?Vt=Math.floor(_e.depth*an):Vt=1,re=0,se=0,de=0}q!==null?(De=q.x,Ce=q.y,he=q.z):(De=0,Ce=0,he=0);const ce=fe.convert(R.format),ne=fe.convert(R.type);let Le;R.isData3DTexture?(E.setTexture3D(R,0),Le=P.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(E.setTexture2DArray(R,0),Le=P.TEXTURE_2D_ARRAY):(E.setTexture2D(R,0),Le=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,R.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,R.unpackAlignment);const Ee=P.getParameter(P.UNPACK_ROW_LENGTH),$e=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Bn=P.getParameter(P.UNPACK_SKIP_PIXELS),Gn=P.getParameter(P.UNPACK_SKIP_ROWS),_i=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,re),P.pixelStorei(P.UNPACK_SKIP_ROWS,se),P.pixelStorei(P.UNPACK_SKIP_IMAGES,de);const Ye=A.isDataArrayTexture||A.isData3DTexture,Zn=R.isDataArrayTexture||R.isData3DTexture;if(A.isDepthTexture){const an=it.get(A),Je=it.get(R),si=it.get(an.__renderTarget),oi=it.get(Je.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,si.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let En=0;En<Vt;En++)Ye&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.get(A).__webglTexture,B,de+En),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.get(R).__webglTexture,yt,he+En)),P.blitFramebuffer(re,se,Wt,Yt,De,Ce,Wt,Yt,P.DEPTH_BUFFER_BIT,P.NEAREST);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||it.has(A)){const an=it.get(A),Je=it.get(R);ft.bindFramebuffer(P.READ_FRAMEBUFFER,Ss),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hn);for(let si=0;si<Vt;si++)Ye?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,B,de+si):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,B),Zn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,yt,he+si):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,yt),B!==0?P.blitFramebuffer(re,se,Wt,Yt,De,Ce,Wt,Yt,P.COLOR_BUFFER_BIT,P.NEAREST):Zn?P.copyTexSubImage3D(Le,yt,De,Ce,he+si,re,se,Wt,Yt):P.copyTexSubImage2D(Le,yt,De,Ce,re,se,Wt,Yt);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Zn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Le,yt,De,Ce,he,Wt,Yt,Vt,ce,ne,_e.data):R.isCompressedArrayTexture?P.compressedTexSubImage3D(Le,yt,De,Ce,he,Wt,Yt,Vt,ce,_e.data):P.texSubImage3D(Le,yt,De,Ce,he,Wt,Yt,Vt,ce,ne,_e):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,yt,De,Ce,Wt,Yt,ce,ne,_e.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,yt,De,Ce,_e.width,_e.height,ce,_e.data):P.texSubImage2D(P.TEXTURE_2D,yt,De,Ce,Wt,Yt,ce,ne,_e);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$e),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_i),yt===0&&R.generateMipmaps&&P.generateMipmap(Le),ft.unbindTexture()},this.copyTextureToTexture3D=function(A,R,z=null,q=null,B=0){return A.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,q=arguments[1]||null,A=arguments[2],R=arguments[3],B=arguments[4]||0),Po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,R,z,q,B)},this.initRenderTarget=function(A){it.get(A).__webglFramebuffer===void 0&&E.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?E.setTextureCube(A,0):A.isData3DTexture?E.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?E.setTexture2DArray(A,0):E.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){I=0,L=0,D=null,ft.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Js}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=wn._getDrawingBufferColorSpace(t),e.unpackColorSpace=wn._getUnpackColorSpace()}}const Ku={type:"change"},vh={type:"start"},Vd={type:"end"},ka=new al,$u=new fo,Mx=Math.cos(70*ae.DEG2RAD),Ei=new y,ts=2*Math.PI,zn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nc=1e-6;class Sx extends N0{constructor(t,e=null){super(t,e),this.state=zn.NONE,this.enabled=!0,this.target=new y,this.cursor=new y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vr.ROTATE,MIDDLE:vr.DOLLY,RIGHT:vr.PAN},this.touches={ONE:gr.ROTATE,TWO:gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new y,this._lastQuaternion=new Mi,this._lastTargetPosition=new y,this._quat=new Mi().setFromUnitVectors(t.up,new y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jc,this._sphericalDelta=new jc,this._scale=1,this._panOffset=new y,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new y,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wx.bind(this),this._onPointerDown=yx.bind(this),this._onPointerUp=bx.bind(this),this._onContextMenu=Dx.bind(this),this._onMouseWheel=Ax.bind(this),this._onKeyDown=Cx.bind(this),this._onTouchStart=Rx.bind(this),this._onTouchMove=Px.bind(this),this._onMouseDown=Ex.bind(this),this._onMouseMove=Tx.bind(this),this._interceptControlDown=Lx.bind(this),this._interceptControlUp=Ix.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ku),this.update(),this.state=zn.NONE}update(t=null){const e=this.object.position;Ei.copy(e).sub(this.target),Ei.applyQuaternion(this._quat),this._spherical.setFromVector3(Ei),this.autoRotate&&this.state===zn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ts:n>Math.PI&&(n-=ts),s<-Math.PI?s+=ts:s>Math.PI&&(s-=ts),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ei.setFromSpherical(this._spherical),Ei.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ei),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ei.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Ei.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ka.origin.copy(this.object.position),ka.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ka.direction))<Mx?this.object.lookAt(this.target):($u.setFromNormalAndCoplanarPoint(this.object.up,this.target),ka.intersectPlane($u,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nc||this._lastTargetPosition.distanceToSquared(this.target)>nc?(this.dispatchEvent(Ku),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ts/60*this.autoRotateSpeed*t:ts/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ei.setFromMatrixColumn(e,0),Ei.multiplyScalar(-t),this._panOffset.add(Ei)}_panUp(t,e){this.screenSpacePanning===!0?Ei.setFromMatrixColumn(e,1):(Ei.setFromMatrixColumn(e,0),Ei.crossVectors(this.object.up,Ei)),Ei.multiplyScalar(t),this._panOffset.add(Ei)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ei.copy(s).sub(this.target);let o=Ei.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ts*this._rotateDelta.x/e.clientHeight),this._rotateUp(ts*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ts*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ts*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ts*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ts*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ts*this._rotateDelta.x/e.clientHeight),this._rotateUp(ts*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Re,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function yx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vd),this.state=zn.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ex(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=zn.DOLLY;break;case vr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zn.ROTATE}break;case vr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=zn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=zn.PAN}break;default:this.state=zn.NONE}this.state!==zn.NONE&&this.dispatchEvent(vh)}function Tx(i){switch(this.state){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case zn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ax(i){this.enabled===!1||this.enableZoom===!1||this.state!==zn.NONE||(i.preventDefault(),this.dispatchEvent(vh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vd))}function Cx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=zn.TOUCH_ROTATE;break;case gr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=zn.TOUCH_PAN;break;default:this.state=zn.NONE}break;case 2:switch(this.touches.TWO){case gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=zn.TOUCH_DOLLY_PAN;break;case gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=zn.TOUCH_DOLLY_ROTATE;break;default:this.state=zn.NONE}break;default:this.state=zn.NONE}this.state!==zn.NONE&&this.dispatchEvent(vh)}function Px(i){switch(this._trackPointer(i),this.state){case zn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case zn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case zn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case zn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=zn.NONE}}function Dx(i){this.enabled!==!1&&i.preventDefault()}function Lx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ix(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(i){const t=new ea(2200,32,24),e=new ji({side:Zi,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new Mt("#2e61ad")},uHorizon:{value:new Mt("#d2e2f2")},uSunGlow:{value:new Mt("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new ye(t,e)}function Ju(i,t,e,n,s,o={}){var h,u;i.colorSpace=ms,i.wrapS=Yi,i.wrapT=Yi,t.colorSpace=ms,t.wrapS=Yi,t.wrapT=Yi,e&&(e.colorSpace=ms,e.wrapS=Yi,e.wrapT=Yi),n&&(n.colorSpace=Vi,n.wrapS=Yi,n.wrapT=Yi);const r=((h=o.sharedUniforms)==null?void 0:h.sunDirUniform)||{value:s.clone().normalize()},a=((u=o.sharedUniforms)==null?void 0:u.snowMixUniform)||{value:1},l=o.surfUvTransform||new ni(1,1,0,0),c=new bn({color:16777215,normalMap:i,normalMapType:Md,normalScale:new Re(1,1),roughness:.58,metalness:.02});return c.userData.sunDirUniform=r,c.userData.snowMixUniform=a,c.customProgramCacheKey=()=>"snow_terrain_season_v2",c.onBeforeCompile=f=>{f.uniforms.uSurfaceMap={value:t},f.uniforms.uRoadMap={value:e},f.uniforms.uSummerMap={value:n},f.uniforms.uSunDir=r,f.uniforms.uSnowMix=a,f.uniforms.uSurfUvTransform={value:l},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},c}function Fx(){const i={value:0},t=new bn({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function Nx(){const i={value:1},t={value:1},e=new bn({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:xs});return e.userData.treeSnowUniform=i,e.userData.treeScaleUniform=t,e.customProgramCacheKey=()=>"spruce_season_v1",e.onBeforeCompile=n=>{n.uniforms.uTreeSnow=i,n.uniforms.uTreeScale=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},e}function zx(i=null){const t=i||{value:1},e=new bn({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function Ox(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const h=r()*256,u=r()*256,f=1+r()*5,p=4+r()*24;r()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):r()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(h,u,f,p),s.fillRect(h,u,f,p)}const a=new ol(t);a.wrapS=$s,a.wrapT=$s,a.colorSpace=Vi;const l=new ol(n);return l.wrapS=$s,l.wrapT=$s,new bn({map:a,roughnessMap:l,roughness:.72,metalness:.38})}function Bx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64),s=n.data,o=Math.PI*2;for(let c=0;c<64;c++){const h=c/64*o;for(let u=0;u<64;u++){const f=u/64*o,p=Math.sin(f*2+Math.sin(h*2)*1.1),_=Math.cos(f*3-h*2+.7),v=Math.sin(h*4+Math.cos(f*2)*1.3),m=.72+.14*p+.08*_+.06*v,d=Math.max(0,Math.min(255,Math.round(m*255))),T=(c*64+u)*4;s[T]=d,s[T+1]=d,s[T+2]=d,s[T+3]=255}}e.putImageData(n,0,0);const r=new ol(t);r.wrapS=$s,r.wrapT=$s,r.colorSpace=ms,r.magFilter=ns,r.minFilter=ns;const a={value:0},l=new ta({color:16777215,transparent:!0,opacity:.62,depthWrite:!1,side:xs,fog:!0});return l.userData.timeUniform=a,l.customProgramCacheKey=()=>"ghost_spectral_v1",l.onBeforeCompile=c=>{c.uniforms.uGhostTex={value:r},c.uniforms.uGhostTime=a,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`)},l}function Gx({sunDirUniform:i=null,snowMixUniform:t=null}={}){return new ji({uniforms:{uSunDir:i||{value:new y(.5,.7,.5).normalize()},uSunIntensity:{value:1.4},uSnowMix:t||{value:1},uFogColor:{value:new Mt("#d2e2f2")},uFogDensity:{value:68e-5},uTint:{value:new Mt("#ffffff")}},vertexShader:`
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
    `,transparent:!0,blending:Uo,depthTest:!0,depthWrite:!1,side:xs,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const Kn=new He().makeScale(0,0,0);function kx({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new Mr,o=new Mr,r=new Mr,a=new He,l=new He,c=new y,h=new Us,u={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function f(x){x.updateMatrixWorld(),x.matrixWorldInverse.copy(x.matrixWorld).invert(),c.setFromMatrixPosition(x.matrixWorld);const U=(I,L,D)=>{const b=Math.min(L,x.fov+I),S=x.near*Math.tan(ae.degToRad(.5*b))/x.zoom,F=2*S,k=x.aspect*F,N=-.5*k;a.makePerspective(N,N+k,S,S-F,x.near,x.far),l.multiplyMatrices(a,x.matrixWorldInverse),D.setFromProjectionMatrix(l)};U(i,135,s),U(t,145,o),U(e,162,r),u.skiersVisible=0,u.skiersCulled=0,u.skiersTrailOnly=0,u.carriersVisible=0,u.carriersCulled=0,u.wheelsVisible=0,u.wheelsCulled=0,u.treeChunksVisible=0,u.treeChunksCulled=0,u.treesVisible=0,u.treesCulled=0}function p(x,U=.6){return h.set(x,U),s.intersectsSphere(h)}function _(x,U=1.2){return h.set(x,U),o.intersectsSphere(h)}function v(x){return s.intersectsBox(x)}function m(x){return r.intersectsBox(x)||x.distanceToPoint(c)<=n}function d(x,U=1.4){return h.set(x,U),r.intersectsSphere(h)||T(x,n+U)}function T(x,U){const I=x.x-c.x,L=x.y-c.y,D=x.z-c.z;return I*I+L*L+D*D<=U*U}function C(){return{...u}}return{camPos:c,stats:u,updateFromCamera:f,isInVisualView:p,isInTrailView:_,isBoxInVisualView:v,isBoxInForestView:m,isInForestView:d,isWithinDist:T,getStats:C}}const $c={CENTER_1:!1,CENTER_2:!0};function Qu(i,t,e,n,s,o,r,a){const l=t.pos[0]-e.x*o,c=t.pos[2]-e.z*o,h=t.pos[0]-e.x*r,u=t.pos[2]-e.z*r,f=s+.18,p=l-n.x*f,_=c-n.z*f,v=l+n.x*f,m=c+n.z*f,d=h-n.x*f,T=u-n.z*f,C=h+n.x*f,x=u+n.z*f,U=a?a(p,_):t.pos[1],I=a?a(v,m):t.pos[1],L=a?a(d,T):t.pos[1],D=a?a(C,x):t.pos[1],b=Math.min(U,I)-.02,S=.5*(L+D)+.36,F=Math.min(L,D)-.26,k=[p,b,_],N=[v,b,m],W=[d,S,T],Z=[C,S,x],H=[d,F,T],nt=[C,F,x],X=new Float32Array([...k,...N,...Z,...k,...Z,...W,...H,...W,...Z,...H,...Z,...nt,...k,...W,...H,...N,...nt,...Z,...k,...nt,...N,...k,...H,...nt]),j=new Cn;j.setAttribute("position",new Te(X,3)),j.setAttribute("uv",new Te(new Float32Array(48),2)),j.computeVertexNormals(),i.push(j)}function Xi(i){let t=0,e=0;for(const h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),r=new Uint32Array(e);let a=0,l=0;for(const h of i){const u=h.attributes.position.array,f=h.attributes.normal.array,p=h.attributes.uv?h.attributes.uv.array:null,_=h.attributes.position.count;if(n.set(u,a*3),s.set(f,a*3),p&&o.set(p,a*2),h.index){const v=h.index.array;for(let m=0;m<v.length;m++)r[l+m]=v[m]+a;l+=v.length}else{for(let v=0;v<_;v++)r[l+v]=a+v;l+=_}a+=_}const c=new Cn;return c.setAttribute("position",new Te(n,3)),c.setAttribute("normal",new Te(s,3)),c.setAttribute("uv",new Te(o,2)),c.setIndex(new Te(r,1)),c}function Dn(i,t,e,n,s,o=6){const r=new y().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new mi(s,n,a,o),c=new y().addVectors(t,e).multiplyScalar(.5),h=new Mi().setFromUnitVectors(new y(0,1,0),r.clone().normalize()),u=new He().compose(c,h,new y(1,1,1));l.applyMatrix4(u),i.push(l)}function uo(i,t,e,n,s,o,r,a,l=0){const c=new Ue(o,r,a);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function ic(i,t,e,n,s,o){const r=new y().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=r.normalize(),c=o.clone().addScaledVector(l,-o.dot(l));c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();const h=new y().crossVectors(l,c).normalize();c.crossVectors(h,l).normalize();const u=new y().addVectors(t,e).multiplyScalar(.5),f=new He().makeBasis(h,l,c);f.setPosition(u);const p=new Ue(n,a,s);p.applyMatrix4(f),i.push(p)}function sc(i,t,e,n,s,o,r,a,l,c=!0){const h=t-o.x*r,u=e-o.z*r,f=t+o.x*r,p=e+o.z*r,_=t-o.x*a,v=e-o.z*a,m=t+o.x*a,d=e+o.z*a,T=l?l(_,v):n,C=l?l(m,d):n,x=new y(h,s,u),U=new y(f,s,p),I=new y(_,T-.32,v),L=new y(m,C-.32,d);if(Dn(i,I,x,.056,.042,4),Dn(i,L,U,.056,.042,4),Dn(i,x,U,.044,.044,4),c){const D=x.clone().lerp(U,.28),b=U.clone().lerp(x,.28),S=x.clone().lerp(I,Math.min(.45,.26/Math.max(.4,x.y-I.y))),F=U.clone().lerp(L,Math.min(.45,.26/Math.max(.4,U.y-L.y)));Dn(i,S,D,.02,.02,4),Dn(i,F,b,.02,.02,4)}return{lTop:x,rTop:U}}function Vx(i,t,e,n=null,s={}){const{sampleTerrainNormal:o=null,snowMixUniform:r=null,sunDirUniform:a=null,centerConfig:l=$c}=s,c=new Set([2,3,4,6]),h=.55,u=4.55,f=3.65,p=1.6,_=.7,v=new Di,m=[],d=[],T=[],C=[],x=[],U=[],I=[],L=[],D=[],b=[],S=[],F=[],k=[],N=[],W=[],Z=new bn({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),H=new bn({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),nt=new bn({color:4482634,roughness:.64,metalness:.28,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),X=new bn({color:9740186,roughness:.5,metalness:.48,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),j=new bn({color:2500910,roughness:.55,metalness:.65}),vt=new bn({color:3356477,roughness:.65,metalness:.45}),Ut=new bn({color:15231511,roughness:.48,metalness:.12}),$t=new bn({color:16777215,roughness:.46,metalness:.24}),le=new bn({color:5520426,roughness:.86,metalness:.03}),ut=new bn({color:15857404,roughness:.62,metalness:.02}),Ht={value:1},et=new bn({color:13216126,roughness:.84,metalness:.02,flatShading:!0});et.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",et.onBeforeCompile=R=>{R.uniforms.uRampSnow=Ht,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};const Q=[],gt=new y(0,1,0),Tt=new He,Dt=new He;for(const R of i){const z=R.type==="chair_lift",q=R.type==="rope_tow",B=R.style==="tilted_green",yt=R.id===1?!l.CENTER_1:R.id===8?!l.CENTER_2:!!R.inactive,Wt=R.id===4,Yt=!z&&!q&&c.has(R.id),Vt=Wt?S:m,re=Wt?S:x,se=Wt?F:U,de=Wt?S:L,De=Wt?W:k,Ce=z?1.85:q?.95:1.5,he=z?.27:q?.14:B?.21:.22,_e=z?.085:.062,ce=z?.055:.04,ne=R.pylons.map(nn=>({...nn,pos:[...nn.pos]}));let Le=0;if(Yt&&ne.length>=2){const nn=ne[1].pos[0]-ne[0].pos[0],ve=ne[1].pos[2]-ne[0].pos[2],yn=Math.hypot(nn,ve)||1,Si=nn/yn,Fi=ve/yn;ne[0].pos[0]-=Si*h,ne[0].pos[2]-=Fi*h,e&&(ne[0].pos[1]=e(ne[0].pos[0],ne[0].pos[2])),Le=h}const Ee=[],$e=[],Bn=[];for(let nn=0;nn<ne.length;nn++){const ve=ne[nn],yn=z&&!!ve.is_mid_station,Si=z&&nn===ne.length-1,Fi=!z&&!q,ds=Fi&&!!ve.is_station,Ni=yn?.88:Si?Ce*.5:B?ds?nn===0?R.id===8?.6:1:.95:ve.is_entry?R.id===8?1.08*.8:1.08:Ce*.9:ds?Yt?Ce/1.5*.7:Ce/1.5:Fi?Ce*.9:Ce,Ge=new y(ve.pos[0],ve.pos[1]+Ni,ve.pos[2]);z&&Bn.push(new y(Ge.x,Ge.y+.035,Ge.z));const ln=Math.max(0,nn-1),Rn=Math.min(ne.length-1,nn+1),Ie=new y(ne[Rn].pos[0]-ne[ln].pos[0],0,ne[Rn].pos[2]-ne[ln].pos[2]).normalize(),sn=new y(-Ie.z,0,Ie.x),$n=Ge.clone().addScaledVector(sn,-he),ai=Ge.clone().addScaledVector(sn,he);if(z){const ze=yn?_e*.5:_e,ke=yn?ce*.5:ce,vn=new y(ve.pos[0],ve.pos[1]-.18,ve.pos[2]),kn=Ge.clone().add(new y(0,-.14,0));Dn(m,vn,kn,ze,ke*1.04,6);const jn=Ge.clone().add(new y(0,.03,0));Dn(d,kn,jn,ke*1.08,ke*1.04,6),Dn(d,$n,ai,yn?.024:.03,yn?.024:.03,5);const di=Ge.clone().add(new y(0,yn?-.28:-.35,0)),Fe=yn?.015:.019;Dn(d,di,$n.clone().lerp(Ge,.25),Fe,Fe,4),Dn(d,di,ai.clone().lerp(Ge,.25),Fe,Fe,4)}else if(B&&ve.is_station){const ze=e?e(ve.pos[0],ve.pos[2]):ve.pos[1],ke=new y(ve.pos[0],ze-.32,ve.pos[2]),vn=new y(ve.pos[0],Ge.y-.1,ve.pos[2]);ic(T,ke,vn,.14,.14,Ie),Tt.makeBasis(sn.clone().negate(),gt,Ie),Dt.makeTranslation(ve.pos[0],Ge.y-.17,ve.pos[2]);const kn=Dt.clone().multiply(Tt);uo(T,kn,0,0,0,.26,.16,.28),R.id===8&&nn===ne.length-1&&Qu(I,ve,Ie,sn,he,p,_,e)}else if(B){const vn=ve.pos[0]+sn.x*.21,kn=ve.pos[2]+sn.z*.21,jn=e?e(vn,kn):ve.pos[1],di=new y(vn,jn-.3,kn),Fe=new y(ve.pos[0]+sn.x*-.11,Ge.y-.03,ve.pos[2]+sn.z*-.11);ic(T,di,Fe,.095,.125,Ie),Tt.makeBasis(sn.clone().negate(),gt,Ie),Dt.makeTranslation(vn,jn+.02,kn),uo(L,Dt.clone().multiply(Tt),0,0,0,.14,.12,.16);const Un=he+.055,yi=Ge.clone().addScaledVector(sn,-Un),li=Ge.clone().addScaledVector(sn,Un);ic(C,yi,li,.052,.064,Ie),Dt.makeTranslation(Fe.x,Ge.y+.025,Fe.z),uo(C,Dt.clone().multiply(Tt),0,0,0,.15,.048,.088)}else if(!q&&ve.is_station){const ze=Ge.y+.06,ke=.24,vn=he+.13,kn=vn+.12,jn=sc(Vt,ve.pos[0]+Ie.x*ke,ve.pos[2]+Ie.z*ke,ve.pos[1],ze,sn,vn,kn,e,!1),di=sc(Vt,ve.pos[0]-Ie.x*ke,ve.pos[2]-Ie.z*ke,ve.pos[1],ze,sn,vn,kn,e,!1);Dn(Vt,jn.lTop,di.lTop,.04,.04,4),Dn(Vt,jn.rTop,di.rTop,.04,.04,4),Tt.makeBasis(sn.clone().negate(),gt,Ie),Dt.makeTranslation(ve.pos[0],ze+.03,ve.pos[2]);const Fe=Dt.clone().multiply(Tt),Un=.44,yi=vn*1.48,li=ke*2+.3,zi=Math.cos(Un)*yi*.5,ri=Math.sin(Un)*yi*.5;uo(re,Fe,-zi,ri,0,yi,.028,li,Un),uo(re,Fe,zi,ri,0,yi,.028,li,-Un),uo(se,Fe,-zi,ri+.036,0,yi*1.04,.052,li+.03,Un),uo(se,Fe,zi,ri+.036,0,yi*1.04,.052,li+.03,-Un),uo(se,Fe,0,ri*2+.044,0,.09,.048,li+.03,0),R.id===3&&nn===ne.length-1&&Qu(I,ve,Ie,sn,he,u,f,e)}else if(q){const ze=new y(ve.pos[0],ve.pos[1]-.18,ve.pos[2]);Dn(Vt,ze,Ge,_e,ce,6),Dn(Vt,$n,ai,.026,.026,5)}else{const ze=(he+.12)*1.2,ke=ze+.12*1.2;sc(Vt,ve.pos[0],ve.pos[2],ve.pos[1],Ge.y,sn,ze,ke,e,!0)}if(ve.is_station&&B)N.push({liftIdx:Q.length,pos:new y(Ge.x,Ge.y-.04,Ge.z),radius:he*.98,wasVisible:!0});else if(ve.is_station)De.push({liftIdx:Q.length,pos:new y(Ge.x,Ge.y-.07,Ge.z),radius:he*.95,wasVisible:!0});else if(yn){const ke=Ge.y+.02,vn=.05,kn=ke+vn,jn=kn+.036,di=new Mi().setFromUnitVectors(new y(1,0,0),sn);for(const Fe of[$n,ai]){const Un=new y(Fe.x-Ie.x*.3,jn,Fe.z-Ie.z*.3),yi=new y(Fe.x+Ie.x*.3,jn,Fe.z+Ie.z*.3),li=new y(Fe.x,Ge.y,Fe.z),zi=new y(Fe.x,jn,Fe.z);Dn(d,Un,yi,.017,.017,5),Dn(d,li,zi,.016,.016,4),Dn(d,li,new y(Fe.x-Ie.x*.2,jn,Fe.z-Ie.z*.2),.012,.012,4),Dn(d,li,new y(Fe.x+Ie.x*.2,jn,Fe.z+Ie.z*.2),.012,.012,4);for(let ri=-2;ri<=2;ri++){const Oi=ri*.15,Ki=new mi(vn,vn,.028,10);Ki.rotateZ(Math.PI*.5),Ki.applyQuaternion(di),Ki.translate(Fe.x+Ie.x*Oi,kn,Fe.z+Ie.z*Oi),L.push(Ki)}}Ee.push(new y(ai.x-Ie.x*.3,ke,ai.z-Ie.z*.3)),Ee.push(new y(ai.x+Ie.x*.3,ke,ai.z+Ie.z*.3)),$e.push(new y($n.x-Ie.x*.3,ke,$n.z-Ie.z*.3)),$e.push(new y($n.x+Ie.x*.3,ke,$n.z+Ie.z*.3))}else for(const ze of[$n,ai]){const ke=new mi(.055,.055,.03,10);ke.rotateZ(Math.PI*.5);const vn=new Mi().setFromUnitVectors(new y(1,0,0),sn);ke.applyQuaternion(vn),ke.translate(ze.x,z||q?ze.y:ze.y-.04,ze.z),de.push(ke)}if(!yn){const ze=z||q?.02:-.02,ke=B?$n:ai,vn=B?ai:$n;Ee.push(ke.clone().add(new y(0,ze,0))),$e.push(vn.clone().add(new y(0,ze,0)))}}const Gn=(nn,ve=.013,yn=D)=>{const Si=[];let Fi=0;const ds=[0];for(let Ni=0;Ni<nn.length-1;Ni++){const Ge=nn[Ni],ln=nn[Ni+1],Rn=Ge.distanceTo(ln),Ie=4;for(let sn=0;sn<Ie;sn++){const $n=sn/Ie,ai=(sn+1)/Ie,ze=new y().lerpVectors(Ge,ln,$n),ke=new y().lerpVectors(Ge,ln,ai),vn=Rn<1.5?0:.14*Math.min(Rn/10,1.4),kn=vn*Math.sin(Math.PI*$n),jn=vn*Math.sin(Math.PI*ai);ze.y-=kn,ke.y-=jn,Dn(yn,ze,ke,ve,ve,4),Si.length===0&&Si.push(ze.clone()),Fi+=ze.distanceTo(ke),Si.push(ke.clone()),ds.push(Fi)}}return{samples:Si,cumLens:ds,totalLen:Fi}},_i=z?.013/1.5:.013,Ye=z?b:Wt?S:D,Zn=Gn(Ee,_i,Ye),an=Gn($e.slice().reverse(),_i,Ye);if(z&&Bn.length>=2)for(let yn=0;yn<Bn.length-1;yn++){const Si=Bn[yn],Fi=Bn[yn+1],ds=Si.distanceTo(Fi),Ni=ds<1.5?0:.24*Math.min(ds/10,1.4);for(let Ge=0;Ge<6;Ge++){const ln=Ge/6,Rn=(Ge+1)/6,Ie=new y().lerpVectors(Si,Fi,ln),sn=new y().lerpVectors(Si,Fi,Rn);Ie.y-=Ni*Math.sin(Math.PI*ln),sn.y-=Ni*Math.sin(Math.PI*Rn),Dn(b,Ie,sn,.013,.013,4)}}const Je=new Is;for(const nn of Zn.samples)Je.expandByPoint(nn);for(const nn of an.samples)Je.expandByPoint(nn);Je.expandByScalar(z?4:1.8);const si=z?2.55:q?1.55:1.65*1.5,oi=Math.max(4,Math.floor(Zn.totalLen/si)),En=z?.62:q?.55:.72;Q.push({id:R.id,name:R.name,type:R.type,style:R.style||null,isChair:z,isGhost:Wt,isInactive:yt,isReversed:B,active:!q&&!yt,activeSpeedU:En,poleH:Ce,crossHalf:he,upCable:Zn,downCable:an,bounds:Je,nCarriers:oi,speedU:q||yt?0:En,phase:B?.29/oi:0,carriers:[],midStation:R.mid_station||null,botExtendU:Le,rampStartOffsetU:R.id===3?u:R.id===8?p:0})}const Gt=new ye(Xi(m),Z);if(Gt.castShadow=!0,Gt.receiveShadow=!0,v.add(Gt),d.length>0){const R=new ye(Xi(d),H);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}if(T.length>0){const R=new ye(Xi(T),nt);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}if(C.length>0){const R=new ye(Xi(C),X);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}if(x.length>0){const R=new ye(Xi(x),le);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}let pt=null;if(U.length>0&&(pt=new ye(Xi(U),ut),pt.castShadow=!0,pt.receiveShadow=!0,v.add(pt)),I.length>0){const R=new ye(Xi(I),et);R.castShadow=!0,R.receiveShadow=!0,v.add(R)}const kt=new ye(Xi(L),vt);kt.castShadow=!0,v.add(kt);const P=[new mi(1,1,.045,10),new Ue(1.92,.024,.14),new Ue(.14,.024,1.92),new mi(.24,.24,.075,8)],J=Xi(P),mt=new ei(J,vt,Math.max(1,k.length));mt.count=k.length,v.add(mt);const At=new ei(J,X,Math.max(1,N.length));At.count=N.length,v.add(At);const ft=n||Z;if(S.length>0){const R=new ye(Xi(S),ft);v.add(R)}let wt=null;F.length>0&&(wt=new ye(Xi(F),ft),v.add(wt));const it=new ei(J,ft,Math.max(1,W.length));if(it.count=W.length,v.add(it),D.length>0){const R=new ye(Xi(D),j);v.add(R)}if(b.length>0){const R=new ye(Xi(b),j);R.castShadow=!0,v.add(R)}let E=0,M=0,G=0;for(const R of Q)R.isChair?G+=R.nCarriers*2:R.isGhost?M+=R.nCarriers*2:E+=R.nCarriers*2;const $=new mi(.0085,.0085,1,4);$.translate(0,.5,0);const rt=new ei($,vt,Math.max(1,E));rt.count=E;const K=new ei($,ft,Math.max(1,M));K.count=M;const It=new mi(.0145,.0145,1,5);It.translate(0,.5,0);const tt=new ei(It,Ut,Math.max(1,E));tt.count=E;const Ct=new ei(It,ft,Math.max(1,M));Ct.count=M;const te=new mi(.015,.015,.3,5);te.rotateZ(Math.PI*.5);const _t=new ei(te,vt,Math.max(1,E));_t.count=E;const Rt=new ei(te,ft,Math.max(1,M));Rt.count=M;const ie=[];Dn(ie,new y(0,0,-.045),new y(0,0,.045),.015,.015,5),Dn(ie,new y(0,-.025,0),new y(0,-.004,0),.022,.022,6);const Zt=[new y(0,-.008,0),new y(-.088,-.042,0),new y(-.088,-.125,0),new y(.104,-.235,0),new y(.104,-.575,0),new y(.075,-.6,0),new y(-.082,-.6,0)];for(let R=0;R<Zt.length-1;R++)Dn(ie,Zt[R],Zt[R+1],.0115,.0115,5);Dn(ie,new y(-.088,-.575,.062),new y(-.088,-.495,.062),.008,.008,4),Dn(ie,new y(-.088,-.495,.062),new y(-.088,-.495,-.064),.008,.008,4),Dn(ie,new y(-.088,-.575,-.064),new y(-.088,-.415,-.064),.008,.008,4),Dn(ie,new y(.088,-.575,-.064),new y(.088,-.415,-.064),.008,.008,4),Dn(ie,new y(-.088,-.415,-.064),new y(.088,-.415,-.064),.008,.008,4);const jt=new Ue(.165,.026,.132);jt.translate(0,-.574,0),ie.push(jt);for(const R of[-.528,-.492,-.456,-.424]){const z=new Ue(.16,.022,.018);z.translate(0,R,-.062),ie.push(z)}const ue=new ei(Xi(ie),$t,G);ue.castShadow=!1;const fe=[],Se=new Ue(.05,.04,.09);Se.translate(0,-.01,0),fe.push(Se);const O=[new y(0,-.01,0),new y(-.088,-.08,0),new y(.104,-.235,0),new y(.104,-.575,0)];for(let R=0;R<O.length-1;R++)Dn(fe,O[R],O[R+1],.02,.02,4);const Ot=new Ue(.175,.036,.145);Ot.translate(0,-.574,0),fe.push(Ot);const ot=new Ue(.175,.145,.03);ot.translate(0,-.482,-.06),fe.push(ot);const xt=new ta({colorWrite:!1,depthWrite:!1}),qt=new ei(Xi(fe),xt,G);qt.castShadow=!0,qt.receiveShadow=!1;const ee=(R,z)=>{ue.setMatrixAt(R,z),qt.setMatrixAt(R,z)},Me=()=>{ue.instanceMatrix.needsUpdate=!0,qt.instanceMatrix.needsUpdate=!0},Oe=[new Mt("#c9a83f"),new Mt("#3c6ca2"),new Mt("#b14340")];for(let R=0;R<G;R++)ue.setColorAt(R,Oe[R%3]);ue.instanceColor&&(ue.instanceColor.needsUpdate=!0),v.add(rt,tt,_t,K,Ct,Rt,ue,qt);for(const R of[mt,At,it,rt,tt,_t,K,Ct,Rt,ue,qt])R.frustumCulled=!1;let hn=0,Be=0,gn=0;for(const R of Q)for(let z=0;z<R.nCarriers;z++)R.carriers.push({baseU:z/R.nCarriers,side:"up",instIdx:R.isChair?gn++:R.isGhost?Be++:hn++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0}),R.carriers.push({baseU:R.style==="tilted_green"?(z+.41)/R.nCarriers%1:z/R.nCarriers,side:"down",instIdx:R.isChair?gn++:R.isGhost?Be++:hn++,riders:[],isOccupied:!1,barPos:new y,barYaw:0,wasVisible:!0});function Sn(R,z,q,B){const yt=(z%1+1)%1*R.totalLen,Wt=R.cumLens;let Yt=0,Vt=Wt.length-1;for(;Yt+1<Vt;){const de=Yt+Vt>>1;Wt[de]<=yt?Yt=de:Vt=de}const re=Math.max(Wt[Vt]-Wt[Yt],1e-5),se=(yt-Wt[Yt])/re;q.lerpVectors(R.samples[Yt],R.samples[Vt],se),B.subVectors(R.samples[Vt],R.samples[Yt]).normalize()}let On=null;{const R=_e=>{const ce=Math.max(0,Math.min(1,_e));return ce*ce*(3-2*ce)},z=[],q=[],B=[],yt=[],Wt=[],Yt=[],Vt=[],re=[],se=new y,de=new y,De=new y(0,1,0),Ce=.252;let he=0;for(const _e of Q){if(_e.isChair||_e.type==="rope_tow"||_e.isGhost||_e.isInactive)continue;const ce=_e.isReversed?.042:-.042,ne=_e.upCable.totalLen,Le=_e.id===3?1.75:_e.id===1||_e.id===5?.95:_e.id===8?.8:.55+(_e.botExtendU||0),Ee=ne-(_e.rampStartOffsetU>0?_e.rampStartOffsetU+.45:.7);if(Ee<=Le+.5)continue;const $e=Math.max(2,Math.ceil((Ee-Le)/.65));for(let Bn=0;Bn<=$e;Bn++){const Gn=Le+(Ee-Le)*Bn/$e;Sn(_e.upCable,Gn/Math.max(ne,1e-4),se,de);const _i=Math.hypot(de.x,de.z)||1,Ye=de.x/_i,Zn=de.z/_i,an=-Zn,Je=Ye,si=R((Gn-Le)/.75)*R((Ee-Gn)/.75);for(let oi=0;oi<3;oi++){const En=oi*.5,nn=ce+(En-.5)*2*Ce,ve=se.x+an*nn,yn=se.z+Je*nn,Si=(e?e(ve,yn):se.y)+.015;o?o(ve,yn,De):De.set(0,1,0),z.push(ve,Si,yn),q.push(De.x,De.y,De.z),B.push(En,Gn),yt.push(Gn),Wt.push(si),Yt.push(Ye,0,Zn),Vt.push(an,0,Je)}if(Bn<$e){const oi=he+Bn*3,En=oi+3;re.push(oi,oi+1,En+1,oi,En+1,En),re.push(oi+1,oi+2,En+2,oi+1,En+2,En+1)}}he+=($e+1)*3}if(re.length>0){const _e=new Cn;_e.setAttribute("position",new qn(z,3)),_e.setAttribute("normal",new qn(q,3)),_e.setAttribute("uv",new qn(B,2)),_e.setAttribute("aAlong",new qn(yt,1)),_e.setAttribute("aFade",new qn(Wt,1)),_e.setAttribute("aTangent",new qn(Yt,3)),_e.setAttribute("aRight",new qn(Vt,3)),_e.setIndex(re),On=Gx({sunDirUniform:a,snowMixUniform:r});const ce=new ye(_e,On);ce.name="TbarCompactedTracks",ce.renderOrder=-1,ce.frustumCulled=!1,v.add(ce)}}const In=new y,We=new y,Yn=new y,ii=new y,un=new y,dn=new Mi,_n=new y(1,1,1),pn=new He,Ke=new y(0,1,0);{let R=!1,z=!1,q=!1,B=!1,yt=!1,Wt=!1;for(let Yt=0;Yt<Q.length;Yt++){const Vt=Q[Yt];if(Vt.active)continue;for(const se of Vt.carriers){if(Vt.isInactive&&Vt.type==="t-bar"){se.wasVisible=!0,Ne(Vt,se,In,We),B=!0;continue}se.wasVisible=!1,Vt.isChair?(ee(se.instIdx,Kn),Wt=!0):Vt.isGhost?(K.setMatrixAt(se.instIdx,Kn),Ct.setMatrixAt(se.instIdx,Kn),Rt.setMatrixAt(se.instIdx,Kn),yt=!0):(rt.setMatrixAt(se.instIdx,Kn),tt.setMatrixAt(se.instIdx,Kn),_t.setMatrixAt(se.instIdx,Kn),B=!0)}const re=(se,de)=>{let De=!1;for(let Ce=0;Ce<se.length;Ce++){const he=se[Ce];he.liftIdx===Yt&&(dn.setFromAxisAngle(Ke,0),_n.set(he.radius,1,he.radius),pn.compose(he.pos,dn,_n),de.setMatrixAt(Ce,pn),De=!0)}return De};re(k,mt)&&(R=!0),re(N,At)&&(z=!0),re(W,it)&&(q=!0)}R&&(mt.instanceMatrix.needsUpdate=!0),z&&(At.instanceMatrix.needsUpdate=!0),q&&(it.instanceMatrix.needsUpdate=!0),B&&(rt.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,_t.instanceMatrix.needsUpdate=!0),yt&&(K.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0),Wt&&Me()}function Ne(R,z,q,B){const yt=(z.baseU+R.phase)%1,Wt=z.side==="up"?R.upCable:R.downCable;if(Sn(Wt,yt,q,B),R.isChair){const he=Math.atan2(B.x,B.z);return dn.setFromAxisAngle(Ke,he),_n.set(1,1,1),pn.compose(q,dn,_n),ee(z.instIdx,pn),"chair"}let Yt;z.isOccupied?(Yn.copy(z.barPos),Yt=z.barYaw):(Yn.set(q.x,q.y-.32,q.z),Yt=Math.atan2(B.x,B.z)),un.subVectors(q,Yn);const Vt=Math.max(.05,un.length());un.multiplyScalar(1/Vt);const re=z.isOccupied?Math.min(.28,Vt*.4):Math.min(.18,Vt*.55),se=Math.max(.02,Vt-re);dn.setFromUnitVectors(Ke,un);const de=R.isGhost?K:rt,De=R.isGhost?Ct:tt,Ce=R.isGhost?Rt:_t;return _n.set(1,re,1),pn.compose(Yn,dn,_n),De.setMatrixAt(z.instIdx,pn),ii.copy(Yn).addScaledVector(un,re),_n.set(1,se,1),pn.compose(ii,dn,_n),de.setMatrixAt(z.instIdx,pn),dn.setFromAxisAngle(Ke,Yt),_n.set(1,1,1),pn.compose(Yn,dn,_n),Ce.setMatrixAt(z.instIdx,pn),R.isGhost?"ghostTbar":"tbar"}function Hi(R){for(const z of Q)!z.active||z.speedU===0||(z.phase=(z.phase+R*z.speedU/z.upCable.totalLen)%1)}function hs(R,z,{hideCarriers:q=!0}={}){const B=Q.find(re=>re.id===R);if(!B)return!1;const yt=!!z;if(B.active===yt&&(yt||!q))return yt;B.active=yt,B.speedU=yt?B.activeSpeedU:0;let Wt=!1,Yt=!1,Vt=!1;for(const re of B.carriers)if(yt)re.wasVisible=!1;else if(re.isOccupied=!1,re.riders.length=0,q)re.wasVisible=!1,B.isChair?(ee(re.instIdx,Kn),Wt=!0):B.isGhost?(K.setMatrixAt(re.instIdx,Kn),Ct.setMatrixAt(re.instIdx,Kn),Rt.setMatrixAt(re.instIdx,Kn),Vt=!0):(rt.setMatrixAt(re.instIdx,Kn),tt.setMatrixAt(re.instIdx,Kn),_t.setMatrixAt(re.instIdx,Kn),Yt=!0);else{re.wasVisible=!0;const se=Ne(B,re,In,We);se==="chair"?Wt=!0:se==="ghostTbar"?Vt=!0:Yt=!0}return Wt&&Me(),Yt&&(rt.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,_t.instanceMatrix.needsUpdate=!0),Vt&&(K.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0),yt}function Ms(R){const z=!!R;pt&&(pt.visible=z),wt&&(wt.visible=z),Ht.value=z?1:0}function us(R){const z=R==="summer";for(const q of Q)q.isInactive||q.type==="t-bar"&&(z?hs(q.id,!1,{hideCarriers:!1}):hs(q.id,!0))}function Ss(R=null){let z=!1,q=!1,B=!1,yt=!1,Wt=!1,Yt=!1,Vt=0,re=0;const se=(he,_e)=>{he.isChair?(ee(_e.instIdx,Kn),z=!0):he.isGhost?(K.setMatrixAt(_e.instIdx,Kn),Ct.setMatrixAt(_e.instIdx,Kn),Rt.setMatrixAt(_e.instIdx,Kn),B=!0):(rt.setMatrixAt(_e.instIdx,Kn),tt.setMatrixAt(_e.instIdx,Kn),_t.setMatrixAt(_e.instIdx,Kn),q=!0)};for(const he of Q){if(!he.active){if(he.isChair||he.isGhost)for(const ce of he.carriers)ce.wasVisible&&(he.isChair?Vt++:re++);continue}if(!(!R||(he.isChair?R.isBoxInForestView(he.bounds):R.isBoxInVisualView(he.bounds)))){for(const ce of he.carriers)ce.wasVisible&&(se(he,ce),ce.wasVisible=!1),R&&R.stats.carriersCulled++;continue}for(const ce of he.carriers){const ne=(ce.baseU+he.phase)%1,Le=ce.side==="up"?he.upCable:he.downCable;if(Sn(Le,ne,In,We),!(!R||(he.isChair?R.isInForestView(In,2.5):R.isInVisualView(In,1.4)))){ce.wasVisible&&(se(he,ce),ce.wasVisible=!1),R&&R.stats.carriersCulled++;continue}ce.wasVisible=!0,he.isChair?Vt++:he.isGhost&&re++,R&&R.stats.carriersVisible++;const $e=Ne(he,ce,In,We);$e==="chair"?z=!0:$e==="ghostTbar"?B=!0:q=!0}}const de=Vt>0;ue.visible=de,qt.visible=de;const De=re>0;K.visible=De,Ct.visible=De,Rt.visible=De;const Ce=(he,_e)=>{let ce=!1;for(let ne=0;ne<he.length;ne++){const Le=he[ne],Ee=Q[Le.liftIdx];if(!Ee||!Ee.active)continue;if(!(!R||R.isInVisualView(Le.pos,1))){Le.wasVisible&&(_e.setMatrixAt(ne,Kn),ce=!0,Le.wasVisible=!1),R&&R.stats.wheelsCulled++;continue}Le.wasVisible=!0,R&&R.stats.wheelsVisible++;const Bn=(Ee.isReversed?-1:1)*Ee.phase*Ee.upCable.totalLen/Le.radius;dn.setFromAxisAngle(Ke,Bn),_n.set(Le.radius,1,Le.radius),pn.compose(Le.pos,dn,_n),_e.setMatrixAt(ne,pn),ce=!0}return ce};yt=Ce(k,mt),Wt=Ce(N,At),Yt=Ce(W,it),yt&&(mt.instanceMatrix.needsUpdate=!0),Wt&&(At.instanceMatrix.needsUpdate=!0),Yt&&(it.instanceMatrix.needsUpdate=!0),q&&(rt.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,_t.instanceMatrix.needsUpdate=!0),B&&(K.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0),z&&Me()}function Hn(R,z,q,B){const yt=(z.baseU+R.phase)%1,Wt=z.side==="up"?R.upCable:R.downCable;return Sn(Wt,yt,q,B),yt}function A(R,z,q){On&&(R&&On.uniforms.uFogColor.value.copy(R),z&&On.uniforms.uTint.value.copy(z),typeof q=="number"&&(On.uniforms.uSunIntensity.value=q))}return{group:v,centerConfig:l,liftSimData:Q,advanceLifts:Hi,updateCarrierVisuals:Ss,getCarrierPoseInto:Hn,sampleCableInto:Sn,setLiftActive:hs,setSnowVisible:Ms,setSeason:us,setTimeColors:A}}function Va(i,t=null){let e=0,n=0;for(const p of i)e+=p.geo.attributes.position.count,n+=p.geo.index?p.geo.index.count:p.geo.attributes.position.count;const s=new Float32Array(e*3),o=new Float32Array(e*3),r=t?new Float32Array(e*3):null,a=t?new Float32Array(e*3):null,l=new Float32Array(e),c=new Uint32Array(n);let h=0,u=0;for(let p=0;p<i.length;p++){const _=i[p],v=_.geo,m=v.attributes.position.count;if(s.set(v.attributes.position.array,h*3),o.set(v.attributes.normal.array,h*3),t){const d=t[p].geo;r.set(d.attributes.position.array,h*3),a.set(d.attributes.normal.array,h*3)}if(l.fill(_.part,h,h+m),v.index){const d=v.index.array;for(let T=0;T<d.length;T++)c[u+T]=d[T]+h;u+=d.length}else{for(let d=0;d<m;d++)c[u+d]=h+d;u+=m}h+=m}const f=new Cn;return f.setAttribute("position",new Te(s,3)),f.setAttribute("normal",new Te(o,3)),r&&a&&(f.setAttribute("aSitPos",new Te(r,3)),f.setAttribute("aSitNormal",new Te(a,3))),f.setAttribute("aPart",new Te(l,1)),f.setIndex(new Te(c,1)),f}function Qa(i,t,e){const n=new mi(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function oc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=Qa(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,r=t?.105:e?.135:.13,a=new Ue(o,r,o);a.rotateZ(-.14),a.rotateX(-.58),a.translate(-.07,.205,.016),n.push({geo:a,part:1});const l=new Ue(o,r,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,h=e?.04:.038,u=new Ue(c,.092,h);u.rotateX(Math.PI*.5-.06),u.translate(-.032,.146,.02),n.push({geo:u,part:0});const f=new Ue(c,.092,h);f.rotateX(Math.PI*.5-.06),f.translate(.032,.146,.02),n.push({geo:f,part:0});const p=new Ue(c,.092,h);p.rotateX(-.14),p.translate(-.032,.096,.068),n.push({geo:p,part:0});const _=new Ue(c,.092,h);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const m=t?.25:.22,d=new mi(t?.0055:.006,.0045,m,3,1,!0);d.rotateX(1.18),d.translate(-.084,.162,.035),n.push({geo:d,part:0});const T=new mi(t?.0055:.006,.0045,m,3,1,!0);T.rotateX(1.18),T.translate(.084,.162,.035),n.push({geo:T,part:0})}const v=new Sr(.044,0);return v.translate(0,.345,-.015),n.push({geo:v,part:2}),n}function Hx(){const i=new Ue(.026,.012,.34);i.translate(-.034,.008,.02);const t=new Ue(.026,.012,.34);t.translate(.034,.008,.02);const e=Va([{geo:i,part:0},{geo:t,part:0}]),n=new Ue(.095,.014,.35);n.translate(0,.009,0);const s=[],o=Qa(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const r=new Ue(.03,.13,.03);r.rotateZ(-.26),r.rotateX(-.65),r.translate(-.072,.213,.039),s.push({geo:r,part:1});const a=new Ue(.03,.13,.03);a.rotateZ(.26),a.rotateX(-.65),a.translate(.072,.213,.039),s.push({geo:a,part:1});const l=new Ue(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new Ue(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const h=new Ue(.036,.076,.038);h.translate(-.032,.048,0),s.push({geo:h,part:0});const u=new Ue(.036,.076,.038);u.translate(.032,.048,0),s.push({geo:u,part:0});const f=new mi(.006,.0045,.22,3,1,!0);f.rotateX(.22),f.translate(-.088,.115,.068),s.push({geo:f,part:0});const p=new mi(.006,.0045,.22,3,1,!0);p.rotateX(.22),p.translate(.088,.115,.068),s.push({geo:p,part:0});const _=new Sr(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const v=[],m=Qa(.046,.06,.15);m.rotateX(.58),m.translate(0,.185,.03),v.push({geo:m,part:1});const d=new Ue(.028,.105,.028);d.rotateZ(-.2),d.rotateX(.6),d.translate(-.068,.212,.045),v.push({geo:d,part:1});const T=new Ue(.028,.105,.028);T.rotateZ(.2),T.rotateX(.6),T.translate(.068,.212,.045),v.push({geo:T,part:1});const C=new Ue(.036,.072,.038);C.rotateX(-.24),C.translate(-.032,.106,-.014),v.push({geo:C,part:0});const x=new Ue(.036,.072,.038);x.rotateX(-.24),x.translate(.032,.106,-.014),v.push({geo:x,part:0});const U=new Ue(.036,.072,.038);U.rotateX(-.1),U.translate(-.032,.044,-.002),v.push({geo:U,part:0});const I=new Ue(.036,.072,.038);I.rotateX(-.1),I.translate(.032,.044,-.002),v.push({geo:I,part:0});const L=new mi(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(-.082,.195,-.09),v.push({geo:L,part:0});const D=new mi(.0055,.0045,.25,3,1,!0);D.rotateX(Math.PI*.5+.09),D.translate(.082,.195,-.09),v.push({geo:D,part:0});const b=new Sr(.044,0);b.translate(0,.292,.095),v.push({geo:b,part:2});const S=[],F=Qa(.048,.062,.155);F.rotateY(1.32),F.translate(0,.2,0),S.push({geo:F,part:1});const k=new Ue(.028,.135,.028);k.rotateX(-1.12),k.translate(.024,.228,.092),S.push({geo:k,part:1});const N=new Ue(.028,.135,.028);N.rotateX(1.12),N.translate(-.024,.228,-.092),S.push({geo:N,part:1});const W=new Ue(.038,.076,.04);W.rotateX(-.24),W.translate(.006,.106,.062),S.push({geo:W,part:0});const Z=new Ue(.038,.076,.04);Z.rotateX(.24),Z.translate(-.006,.106,-.062),S.push({geo:Z,part:0});const H=new Ue(.038,.076,.04);H.rotateX(-.1),H.translate(.006,.044,.076),S.push({geo:H,part:0});const nt=new Ue(.038,.076,.04);nt.rotateX(.1),nt.translate(-.006,.044,-.076),S.push({geo:nt,part:0});const X=new Sr(.044,0);return X.translate(0,.322,.016),S.push({geo:X,part:2}),{skisGeo:e,boardGeo:n,stdBodyGeo:Va(s,oc({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:Va(v,oc({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:Va(S,oc({hasPoles:!1,isAero:!1,isSnowboarder:!0}))}}function Wx(){const i=new bn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_v1",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function es(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Cs(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function dr(i,t,e){return i+Cs(t-i)*e}function Xx(i,t,e,n,s=null,o=!1,r=null,a=null,l=null){var ge,Qe,xn,Ci,bi,Vn;const{liftSimData:c,getCarrierPoseInto:h,sampleCableInto:u}=i,f=i.centerConfig||{CENTER_1:!0,CENTER_2:!1},p=t.routes,_=.58,v=.73,m=1.35,d=1.08,T=.85,C=1.05,x=.75,U=.55,I=1.28,L=.52,D=.085,b=10;for(const w of c)w.boardOffsetU=w.isChair?0:w.id===5?C:w.id===1?d:w.id===8?T:w.id===2?v+(w.botExtendU||0):w.id===3?m+(w.botExtendU||0):_+(w.botExtendU||0),w.boardU=w.isChair?0:Math.min(.08,w.boardOffsetU/Math.max(1,w.upCable.totalLen)),w.disembarkOffsetU=w.isChair?I:w.rampStartOffsetU>0?w.rampStartOffsetU+U:x,w.disembarkU=1-w.disembarkOffsetU/Math.max(1,w.upCable.totalLen),w.tbarBatch={riders:[],slots:[],soloLocked:!1};const S=new Map(c.map(w=>[w.id,w])),F=S.get(1),k=S.get(8),N=!!(f.CENTER_1&&F),W=!!(f.CENTER_2&&k),Z=w=>w===1?N:w===8?W:w!==4&&w!==7,H=[...N?[1]:[],...W?[8]:[],2,3,5,6],nt=[...N?[1]:[],...W?[8]:[],5,6],X=F?F.upCable.samples[0]:null,j=F?new y().set(F.upCable.samples[1].x-X.x,0,F.upCable.samples[1].z-X.z).normalize():null,vt=j?new y(-j.z,0,j.x).normalize():null,Ut=F&&X&&vt?new y().copy(X).addScaledVector(vt,-F.crossHalf):null,$t=(w,Y)=>{const ct=Ut.x+j.x*w+vt.x*Y,st=Ut.z+j.z*w+vt.z*Y;return new y(ct,e(ct,st),st)},le=S.get(5),ut=le?le.upCable.samples[0]:null,Ht=le?new y().subVectors(le.upCable.samples[1],ut).normalize():null,et=Ht?new y(-Ht.z,0,Ht.x).normalize():null,Q=S.get(2),gt=Q?Q.upCable.samples[0]:null,Tt=Q?new y().subVectors(Q.upCable.samples[1],gt).normalize():null,Dt=Tt?new y(-Tt.z,0,Tt.x).normalize():null,Gt=S.get(3),pt=Gt?Gt.upCable.samples[0]:null,kt=Gt?new y().subVectors(Gt.upCable.samples[1],pt).normalize():null,P=kt?new y(-kt.z,0,kt.x).normalize():null,J=Gt?Gt.upCable.samples:null,mt=J?J[J.length-1]:null,At=J?J[J.length-2]:null,ft=mt&&At?new y(mt.x-At.x,0,mt.z-At.z).normalize():null,wt=ft?new y(-ft.z,0,ft.x).normalize():null,it=mt&&wt?mt.x-wt.x*Gt.crossHalf:0,E=mt&&wt?mt.z-wt.z*Gt.crossHalf:0,M=(w,Y,ct,st)=>{const at=[0];let Lt=0;for(let Et=1;Et<Y.length;Et++)Lt+=Y[Et-1].distanceTo(Y[Et]),at.push(Lt);const Kt=Y.length,lt=new Float32Array(Kt),bt=new Float32Array(Kt);for(let Et=0;Et<Kt;Et++){let Ft=0,Nt=0;if(Et>0){const Pt=Y[Et].x-Y[Et-1].x,Qt=Y[Et].z-Y[Et-1].z,xe=Math.hypot(Pt,Qt);xe>1e-5&&(Ft+=Pt/xe,Nt+=Qt/xe)}if(Et<Kt-1){const Pt=Y[Et+1].x-Y[Et].x,Qt=Y[Et+1].z-Y[Et].z,xe=Math.hypot(Pt,Qt);xe>1e-5&&(Ft+=Pt/xe,Nt+=Qt/xe)}const Xt=Math.hypot(Ft,Nt)||1;Ft/=Xt,Nt/=Xt,lt[Et]=-Nt,bt[Et]=Ft}return{...w,pts:Y,leftWidths:ct,rightWidths:st,cumLens:at,rightX:lt,rightZ:bt,totalLen:Lt}},G=(w,Y,ct,st)=>{const at=Y.slice(),Lt=ct.slice(),Kt=st.slice(),lt=at.length-9,bt=at[lt],Et=at[lt-1],Ft=bt.x-Et.x,Nt=bt.z-Et.z,Xt=Math.hypot(Ft,Nt)||1,Pt=Ft/Xt,Qt=Nt/Xt,xe=Ut.x+j.x*F.boardOffsetU+vt.x*.64,Bt=Ut.z+j.z*F.boardOffsetU+vt.z*.64,we=-vt.x,tn=-vt.z,Mn=.75*Math.hypot(xe-bt.x,Bt-bt.z),zt=Lt[lt],g=Kt[lt];for(let be=1;be<=8;be++){const me=be/8,mn=me*me,en=mn*me,Pn=2*en-3*mn+1,dt=en-2*mn+me,fn=-2*en+3*mn,Ae=en-mn,Ve=Pn*bt.x+dt*Pt*Mn+fn*xe+Ae*we*Mn,on=Pn*bt.z+dt*Qt*Mn+fn*Bt+Ae*tn*Mn;at[lt+be]=new y(Ve,e(Ve,on),on),Lt[lt+be]=zt*(1-me)+.24*me,Kt[lt+be]=g*(1-me)+.24*me}return M({...w,to_lift:1},at,Lt,Kt)},$=(w,Y,ct,st)=>{const at=Y.length-9,Lt=Y[at],Kt=Y.slice(0,at+1),lt=ct.slice(0,at+1),bt=st.slice(0,at+1),Et=[Lt.clone(),$t(.45,1.55),$t(-.95,1.25),$t(-1.85,.95),$t(-2.2,-.35),$t(-2.25,-1.75),$t(-1.45,-2.55),$t(-.25,-2.4),$t(.85,-2.05),$t(1.35,-1.75)],Ft=new b0(Et,!1,"centripetal",.35),Nt=26,Xt=lt[at],Pt=bt[at];for(let Qt=1;Qt<=Nt;Qt++){const xe=Qt/Nt,Bt=Ft.getPoint(xe);Bt.y=e(Bt.x,Bt.z),Kt.push(Bt);const we=Math.min(1,xe*2.5);lt.push(Xt*(1-we)+.22*we),bt.push(Pt*(1-we)+.22*we)}return M({...w,to_lift:8},Kt,lt,bt)},rt=(w,Y,ct)=>{if(!k||w.length<4)return{pts:w,leftWidths:Y,rightWidths:ct};const st=new y,at=new y;u(k.upCable,k.disembarkU,st,at),st.y=e(st.x,st.z);const Lt=new y(at.x,0,at.z).normalize(),Kt=new y(-Lt.z,0,Lt.x).normalize(),lt=k.upCable.samples[k.upCable.samples.length-1],bt=k.isReversed?-1:1,Et=lt.x-Kt.x*k.crossHalf*bt,Ft=lt.z-Kt.z*k.crossHalf*bt;if((w[2].x-Et)*Kt.x+(w[2].z-Ft)*Kt.z>1){const Xt=(Pt,Qt)=>{const xe=new y(Et+Lt.x*Pt+Kt.x*Qt,0,Ft+Lt.z*Pt+Kt.z*Qt);return xe.y=e(xe.x,xe.z),xe};return{pts:[st,Xt(-2.15,1.05),Xt(-1.65,1.75),...w.slice(2)],leftWidths:[.24,.24,.24,...Y.slice(2)],rightWidths:[.24,.24,.24,...ct.slice(2)]}}return{pts:[st,...w.slice(2)],leftWidths:[.24,...Y.slice(2)],rightWidths:[.24,...ct.slice(2)]}},K=new Map;for(const w of c)K.set(w.id,[]);for(const w of p){const Y=w.points.map(Lt=>new y(Lt[0],Lt[1],Lt[2])),ct=w.points.map(Lt=>Lt[3]),st=w.points.map(Lt=>Lt.length>4?Lt[4]:Lt[3]),at=[];w.from_lift===1?(N&&at.push({fromLift:1,baseRoute:w}),W&&at.push({fromLift:8,baseRoute:{...w,from_lift:8}})):at.push({fromLift:w.from_lift,baseRoute:w});for(const{fromLift:Lt,baseRoute:Kt}of at){let lt=Y.map(Nt=>Nt.clone()),bt=ct.slice(),Et=st.slice();const Ft=S.get(Lt);if(Ft&&Ft.isChair&&lt.length>=7){const Nt=new y,Xt=new y;u(Ft.upCable,Ft.disembarkU,Nt,Xt),Nt.y=e(Nt.x,Nt.z);const Pt=new y(Xt.x,0,Xt.z).normalize(),Qt=new y(-Pt.z,0,Pt.x).normalize(),xe=Ft.upCable.samples[Ft.upCable.samples.length-1],Bt=xe.x-Qt.x*Ft.crossHalf,we=xe.z-Qt.z*Ft.crossHalf,tn=(zt,g)=>{const be=new y(Bt+Pt.x*zt+Qt.x*g,0,we+Pt.z*zt+Qt.z*g);return be.y=e(be.x,be.z),be};(lt[4].x-Bt)*Pt.x+(lt[4].z-we)*Pt.z<-1?(lt=[Nt,tn(-1,1.45),tn(-1.45,2.15),tn(-2.3,2.3),tn(-3.1,2.25),...lt.slice(6)],bt=[.22,.22,.22,.22,.22,...bt.slice(6)],Et=[.22,.22,.22,.22,.22,...Et.slice(6)]):(lt=[Nt,tn(-.35,.55),tn(.4,1.15),...lt.slice(3)],bt=[.22,.22,.22,...bt.slice(3)],Et=[.22,.22,.22,...Et.slice(3)])}else if(Ft&&!Ft.isChair&&Ft.type==="t-bar"&&lt.length>=4)if(Lt===8){const Nt=rt(lt,bt,Et);lt=Nt.pts,bt=Nt.leftWidths,Et=Nt.rightWidths}else{const Nt=new y,Xt=new y;u(Ft.upCable,Ft.disembarkU,Nt,Xt),Nt.y=e(Nt.x,Nt.z);const Pt=new y(Xt.x,0,Xt.z).normalize(),Qt=new y(-Pt.z,0,Pt.x).normalize(),xe=Ft.upCable.samples[Ft.upCable.samples.length-1],Bt=xe.x-Qt.x*Ft.crossHalf,we=xe.z-Qt.z*Ft.crossHalf,tn=lt[2].x-Bt,Mn=lt[2].z-we,zt=tn*Pt.x+Mn*Pt.z,g=tn*Qt.x+Mn*Qt.z;if(Kt.from_lift===3){const be=(Nt.x-Bt)*Pt.x+(Nt.z-we)*Pt.z;let me=2;for(;me<lt.length-2;){const en=lt[me].x-Bt,Pn=lt[me].z-we,dt=en*Pt.x+Pn*Pt.z,fn=Math.hypot(lt[me].x-Nt.x,lt[me].z-Nt.z);if(dt<be-.75&&fn>1.35)break;me++}const mn=(lt[me].x-Bt)*Qt.x+(lt[me].z-we)*Qt.z;if(Math.abs(mn)<.65){const en=new y(Bt+Pt.x*(be-.55)+Qt.x*.68,0,we+Pt.z*(be-.55)+Qt.z*.68);en.y=e(en.x,en.z),lt=[Nt,en,...lt.slice(me)],bt=[.24,.24,...bt.slice(me)],Et=[.24,.24,...Et.slice(me)]}else if(mn>.65){const en=new y(Bt+Pt.x*(be-.25)+Qt.x*1.3,0,we+Pt.z*(be-.25)+Qt.z*1.3);en.y=e(en.x,en.z),lt=[Nt,en,...lt.slice(me)],bt=[.24,.24,...bt.slice(me)],Et=[.24,.24,...Et.slice(me)]}else{const en=new y(Bt+Pt.x*(be-.35)+Qt.x*-.72,0,we+Pt.z*(be-.35)+Qt.z*-.72);en.y=e(en.x,en.z),lt=[Nt,en,...lt.slice(me)],bt=[.24,.24,...bt.slice(me)],Et=[.24,.24,...Et.slice(me)]}}else if(Kt.from_lift===6&&zt>0&&g<-.5){const be=new y(Bt+Pt.x*-.75+Qt.x*-.78,0,we+Pt.z*-.75+Qt.z*-.78);be.y=e(be.x,be.z),lt=[Nt,be,...lt.slice(2)],bt=[.24,.24,...bt.slice(2)],Et=[.24,.24,...Et.slice(2)]}else lt=[Nt,...lt.slice(2)],bt=[.24,...bt.slice(2)],Et=[.24,...Et.slice(2)]}if(le&&Kt.to_lift===5&&lt.length>=6){const Nt=[-2.25,-1.65,-1.15,-.72],Xt=[1.02,1.03,1.04,le.boardOffsetU];for(let Pt=0;Pt<4;Pt++){const Qt=new y().copy(ut).addScaledVector(Ht,Xt[Pt]).addScaledVector(et,Nt[Pt]);Qt.y=e(Qt.x,Qt.z),lt[lt.length-4+Pt]=Qt,bt[bt.length-4+Pt]=.24,Et[Et.length-4+Pt]=.24}}if(Q&&Kt.to_lift===2&&lt.length>=6){const Nt=[-3.1,-2.35,-1.6,-.92],Xt=[1.85,1.68,1.5,Q.boardOffsetU+.08];for(let Pt=0;Pt<4;Pt++){const Qt=new y().copy(gt).addScaledVector(Tt,Xt[Pt]).addScaledVector(Dt,Nt[Pt]);Qt.y=e(Qt.x,Qt.z),lt[lt.length-4+Pt]=Qt,bt[bt.length-4+Pt]=.24,Et[Et.length-4+Pt]=.24}}if(Gt&&Kt.to_lift===3&&lt.length>=7){lt=lt.slice(0,lt.length-3),bt=bt.slice(0,bt.length-3),Et=Et.slice(0,Et.length-3);const Nt=new y().copy(pt).addScaledVector(kt,Gt.boardOffsetU+.33).addScaledVector(P,.44);Nt.y=e(Nt.x,Nt.z),lt[lt.length-1]=Nt;for(let Xt=Math.max(0,lt.length-3);Xt<lt.length;Xt++)bt[Xt]=.22,Et[Xt]=.22}if(Gt&&ft&&Kt.from_lift!==3)for(let Nt=0;Nt<lt.length;Nt++){const Xt=lt[Nt].x-it,Pt=lt[Nt].z-E,Qt=Xt*ft.x+Pt*ft.z;if(Qt<-4.8||Qt>-3.45)continue;const xe=Xt*wt.x+Pt*wt.z;if(xe>=-.15&&xe<=.9){const Bt=it+ft.x*Qt+wt.x*.92,we=E+ft.z*Qt+wt.z*.92;lt[Nt]=new y(Bt,e(Bt,we),we),Et[Nt]=Math.min(Et[Nt],.18)}}if(F&&Ut&&Kt.to_lift===1&&lt.length>=10){const Nt=lt.length-9;if(N&&W){const Xt=G(Kt,lt,bt,Et),Pt=$(Kt,lt,bt,Et);Xt.isCenterBound=Pt.isCenterBound=!0,Xt.centerDecisionDist=Pt.centerDecisionDist=Xt.cumLens[Nt],Xt.centerRoute1=Pt.centerRoute1=Xt,Xt.centerRoute2=Pt.centerRoute2=Pt,(ge=K.get(Lt))==null||ge.push(Xt)}else W?(Qe=K.get(Lt))==null||Qe.push($(Kt,lt,bt,Et)):N&&((xn=K.get(Lt))==null||xn.push(G(Kt,lt,bt,Et)));continue}(Ci=K.get(Lt))==null||Ci.push(M(Kt,lt,bt,Et))}}const It=[];for(const w of c){if(w.isChair||w.type!=="t-bar"||!w.active)continue;const Y=w.upCable.samples;if(!Y||Y.length<2)continue;const ct=Y[0],st=Y[Y.length-1],at=st.x-ct.x,Lt=st.z-ct.z,Kt=Math.hypot(at,Lt);if(Kt<2)continue;const lt=at/Kt,bt=Lt/Kt,Et=-bt,Ft=lt,Nt=w.isReversed?-1:1,Xt=ct.x-Et*w.crossHalf*Nt,Pt=ct.z-Ft*w.crossHalf*Nt,Qt=st.x-Et*w.crossHalf*Nt,xe=st.z-Ft*w.crossHalf*Nt;It.push({id:w.id,ax:Xt,az:Pt,bx:Qt,bz:xe,ux:lt,uz:bt,len:Kt,minX:Math.min(Xt,Qt)-1.4,maxX:Math.max(Xt,Qt)+1.4,minZ:Math.min(Pt,xe)-1.4,maxZ:Math.max(Pt,xe)+1.4})}const tt=Hx(),Ct=Wx(),te=new bn({color:16777215,roughness:.4,metalness:.14}),_t=l||Ct,Rt=o?144:288,Zt=Rt-(o?3:6),jt=o?9:18,ue=o?4:6,fe=3,Se=o?["std","snb","aero"]:["std","snb","aero","std","snb","std"],O=new Array(Rt),Ot=new Uint8Array(Rt);let ot=0,xt=0,qt=0,ee=0,Me=0,Oe=0;for(let w=0;w<Rt;w++){const Y=w>=Zt;Ot[w]=Y?1:0;let ct;if(Y)ct=Se[w-Zt],ct==="snb"?Oe++:ct==="aero"?Me++:ee++;else{const st=w%12,at=w<jt&&(st===3||st===11),Lt=w>=jt+ue+fe&&(st===3||st===7||st===11);ct=at||Lt?"snb":st===2||st===5||st===9?"aero":"std",ct==="snb"?qt++:ct==="aero"?xt++:ot++}O[w]=ct}const hn=ot+xt,Be=qt,gn=ee+Me,Sn=Oe,On=new ei(tt.skisGeo,te,hn),In=new ei(tt.boardGeo,te,Be);On.castShadow=!1,In.castShadow=!1;const We=new ei(tt.stdBodyGeo,Ct,ot),Yn=new ei(tt.aeroBodyGeo,Ct,xt),ii=new ei(tt.snbBodyGeo,Ct,qt);for(const w of[We,Yn,ii])w.castShadow=!0;const un=new ei(tt.skisGeo,_t,Math.max(1,gn));un.count=gn;const dn=new ei(tt.boardGeo,_t,Math.max(1,Sn));dn.count=Sn;const _n=new ei(tt.stdBodyGeo,_t,Math.max(1,ee));_n.count=ee;const pn=new ei(tt.aeroBodyGeo,_t,Math.max(1,Me));pn.count=Me;const Ke=new ei(tt.snbBodyGeo,_t,Math.max(1,Oe));Ke.count=Oe;for(const w of[un,dn,_n,pn,Ke])w.castShadow=!1,w.receiveShadow=!1;const Ne=c[0],Hi=[];if(Ne)for(let w=0;w<Ne.carriers.length;w+=5)Hi.push(Ne.carriers[w]);const hs=Math.max(1,Hi.length),Ms=tt.snbBodyGeo.clone(),us=new Float32Array(hs).fill(1),Ss=new Float32Array(hs*3);Ms.setAttribute("aSit",new ls(us,1)),Ms.setAttribute("aHelmetColor",new ls(Ss,3));const Hn=new ei(Ms,Ct,hs);Hn.count=Hi.length,Hn.castShadow=!0,Hn.visible=!1;const A=[new Mt("#2a8c6c"),new Mt("#e05a2b"),new Mt("#2c6fb8"),new Mt("#d9a326"),new Mt("#b83b4a"),new Mt("#4a7c59"),new Mt("#5a5f6b")],R=[new Mt("#2b211b"),new Mt("#5c402c"),new Mt("#8c6745"),new Mt("#d94b38"),new Mt("#2e5c94")],z=[];for(let w=0;w<Hi.length;w++){const Y=Hi[w],ct=A[w%A.length],st=R[w*3%R.length];Hn.setColorAt(w,ct),Ss[w*3]=st.r,Ss[w*3+1]=st.g,Ss[w*3+2]=st.b,z.push({id:w,slot:w,liftId:0,baseU:Y.baseU,side:Y.side,prevU:(Y.baseU+((Ne==null?void 0:Ne.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new y,yaw:0,wasVisible:!0})}Hn.instanceColor&&(Hn.instanceColor.needsUpdate=!0);const q=new Di;q.add(On,In,We,Yn,ii,un,dn,_n,pn,Ke,Hn);const B=[new Mt("#e21d24"),new Mt("#e21d24"),new Mt("#c81922"),new Mt("#f03a2f"),new Mt("#ff5a1f"),new Mt("#1d63dc"),new Mt("#f2b705"),new Mt("#239c88")],yt=[new Mt("#aeb7c2"),new Mt("#bac2cc"),new Mt("#a3acb8"),new Mt("#202630"),new Mt("#d9232a")],Wt=[new Mt("#ff5a1f"),new Mt("#1e88e5"),new Mt("#fdd835"),new Mt("#8e24aa"),new Mt("#00acc1")],Yt=new Float32Array(ot*3),Vt=new Float32Array(xt*3),re=new Float32Array(qt*3),se=new Float32Array(ot),de=new Float32Array(xt),De=new Float32Array(qt),Ce=new ls(se,1),he=new ls(de,1),_e=new ls(De,1);Ce.setUsage(zs),he.setUsage(zs),_e.setUsage(zs),tt.stdBodyGeo.setAttribute("aSit",Ce),tt.aeroBodyGeo.setAttribute("aSit",he),tt.snbBodyGeo.setAttribute("aSit",_e);const ce=c.map(()=>[]),ne=c.map(()=>[]),Le=[];function Ee(w,Y){if(w.isChair)return;const ct=w.tbarBatch;if(ct.riders.length>0){let st=ct.riders.length<=Y.length;for(let at=0;st&&at<ct.riders.length;at++)Y[at]!==ct.riders[at]&&(st=!1);st||(ct.riders.length=0,ct.slots.length=0,ct.soloLocked=!1)}if(ct.riders.length===0&&Y.length>0){const st=Math.floor(Math.random()*b)===0,at=w.id===3&&!st?-D:(w.id===2||w.id===8)&&!st?D:Math.random()<.5?-D:D;ct.riders.push(Y[0]),ct.slots.push(at),ct.soloLocked=st,!st&&Y.length>=2&&(ct.riders.push(Y[1]),ct.slots.push(-at))}else ct.riders.length===1&&!ct.soloLocked&&Y.length>=2&&(ct.riders.push(Y[1]),ct.slots.push(-ct.slots[0]))}const $e={std:new Int32Array(ot),aero:new Int32Array(xt),snb:new Int32Array(qt)},Bn=new Int32Array(hn),Gn=new Int32Array(Be),_i={std:new Int32Array(ee),aero:new Int32Array(Me),snb:new Int32Array(Oe)},Ye=new Int32Array(gn),Zn=new Int32Array(Sn),an=(w,Y=!1,ct=!1)=>{if(ct||w===4){const at=K.get(4)||[];if(at.length>0)return at[Math.floor(Math.random()*at.length)]}const st=(K.get(w)||[]).filter(at=>at.to_lift!==4&&(at.to_mid_station||Z(at.to_lift)));if(st.length===0)return K.get(5)[0];if(Y){const at=st.filter(Lt=>!Lt.to_mid_station&&Lt.to_lift!==7);if(at.length>0)return at[Math.floor(Math.random()*at.length)]}else if(w===0){const at=st.find(Lt=>Lt.to_mid_station);if(at&&Math.random()<.3)return at}return st[Math.floor(Math.random()*st.length)]};let Je=0,si=0,oi=0,En=0,nn=0,ve=0,yn=0,Si=0,Fi=0,ds=0;const Ni=[],Ge=H.map(w=>{const Y=S.get(w);if(!Y||!Y.active)return[];const ct=Y.carriers.filter(at=>at.side==="up"&&at.baseU>=Y.boardU+.015&&at.baseU<Y.disembarkU-.015),st=Math.max(2,Math.floor(ct.length/(o?7:14)));return ct.filter((at,Lt)=>Lt%st===0).map(at=>({lid:w,car:at}))});let ln=!0,Rn=0;for(;ln;){ln=!1;for(const w of Ge)Rn<w.length&&(Ni.push(w[Rn]),ln=!0);Rn++}let Ie=0;function sn(w){w.laneBias=(Math.random()*2-1)*.82,w.driftAmp=.18+Math.random()*.24,w.driftFreq=.045+Math.random()*.065,w.driftPhase=Math.random()*Math.PI*2}const $n=c[4],ai=$n?$n.carriers.filter(w=>w.side==="up"&&w.baseU>=$n.boardU+.015):[],ze=ai.length>0?ai[Math.floor(ai.length*.5)]:null;for(let w=0;w<Rt;w++){const Y=Ot[w]===1,ct=O[w],st=ct==="snb",at=ct==="aero",Lt=st?.45+Math.random()*.48:at?.05+Math.random()*.14:.1+Math.random()*.88,Kt=B[w%B.length],lt=yt[w%yt.length];let bt=0,Et=0;Y?ct==="snb"?(bt=Si++,Et=ds++,_i.snb[bt]=w,Zn[Et]=w):(Et=Fi++,Ye[Et]=w,ct==="aero"?(bt=yn++,_i.aero[bt]=w):(bt=ve++,_i.std[bt]=w)):ct==="snb"?(bt=oi++,Et=nn++,$e.snb[bt]=w,Gn[Et]=w,ii.setColorAt(bt,Kt),re[bt*3]=lt.r,re[bt*3+1]=lt.g,re[bt*3+2]=lt.b,In.setColorAt(Et,Wt[w%Wt.length])):(Et=En++,Bn[Et]=w,On.setColorAt(Et,at?new Mt("#d4242b"):new Mt("#1a2029")),ct==="aero"?(bt=si++,$e.aero[bt]=w,Yn.setColorAt(bt,Kt),Vt[bt*3]=lt.r,Vt[bt*3+1]=lt.g,Vt[bt*3+2]=lt.b):(bt=Je++,$e.std[bt]=w,We.setColorAt(bt,Kt),Yt[bt*3]=lt.r,Yt[bt*3+1]=lt.g,Yt[bt*3+2]=lt.b));let Ft,Nt,Xt,Pt,Qt,xe;if(at)Ft=1.65+Math.random()*.42,Nt=.05+Math.random()*.25,Xt=.85+Math.random()*.3,Pt=.55+Math.random()*.35,Qt=.68+Math.random()*.2,xe=.03+Math.random()*.04;else if(st)Ft=.92+(1-Lt)*.44+Math.random()*.14,Nt=.25+Math.random()*.75,Xt=.58+Math.random()*.36,Pt=.48+Math.random()*.34,Qt=1.1+Math.random()*.16,xe=.12+Math.random()*.14;else{const zt=Math.random();zt<.35?(Ft=.85+Math.random()*.5,Nt=1.4+Math.random()*1.5,Xt=1.05+Math.random()*.35,Pt=.9+Math.random()*.45,Qt=1.16+Math.random()*.12,xe=.22+Math.random()*.14):zt<.7?(Ft=.88+Math.random()*.52,Nt=.05+Math.random()*.35,Xt=.46+Math.random()*.26,Pt=.68+Math.random()*.38,Qt=1.12+Math.random()*.12,xe=.06+Math.random()*.08):(Ft=.64+Math.random()*.28,Nt=2.6+Math.random()*1.4,Xt=.55+Math.random()*.3,Pt=.38+Math.random()*.24,Qt=1.25+Math.random()*.1,xe=.15+Math.random()*.12)}const Bt={id:w,role:ct,isAero:at,isSnowboarder:st,isGhost:Y,swivelTrait:Lt,modelSlot:bt,gearSlot:Et,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:Ft,turnHold:Nt,turnAgility:Xt,traverseFreq:Pt,maxTraverseRad:Qt,skidFactor:xe,curSpeed:Ft*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:st?.55+Lt*.65:at?.1+Lt*.45:.2+Lt*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:st?.52+Lt*.48:at?.5+Lt*.4:.62+Lt*.88,rollGain:st?.26+Lt*.16:at?.08:.14+Lt*.24,pos:new y,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,centerDecided:!1,queueSnap:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new y,lastTrailWidth:st?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new y,lastTrailRight:new y,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};sn(Bt);const we=jt+ue+fe,tn=we+Math.min(Ni.length,o?42:84),Mn=Zt-(o?15:34);if(Y){const zt=w-Zt,g=o?1:2,be=o?2:3;if(zt<g&&ze)Bt.state="RIDING",Bt.liftId=4,Bt.carrier=ze,Bt.slotOffset=zt===0?-D:D,ze.riders.push(Bt);else if(zt<g+be){const me=zt-g,mn=an(4,st,!0);Bt.state="SKIING",Bt.liftId=4,Bt.route=mn,Bt.dist=(me+.5)/be*mn.totalLen*.88}else Bt.state="QUEUE",Bt.liftId=4,Bt.queueSnap=!0,ce[4].push(Bt)}else if(w<jt){const g=c[0].carriers.filter(me=>me.side==="up"),be=g[Math.floor(w*g.length/jt)%g.length];Bt.state="RIDING",Bt.liftId=0,Bt.carrier=be,Bt.slotOffset=0,be.riders.push(Bt)}else if(w<jt+ue){const zt=(K.get(0)||[]).find(g=>g.to_mid_station)||an(0,!1);Bt.state="SKIING",Bt.route=zt,Bt.dist=((w-jt)/ue+.08)*zt.totalLen*.8}else if(w<we&&((bi=c[0])!=null&&bi.midStation))Bt.state="QUEUE_MID",Bt.liftId=0,Bt.queueSnap=!0,ne[0].push(Bt);else if(w<tn){const zt=Ni[Ie],g=Math.random()<.5?-D:D;zt.car.riders.length===0?(Bt.slotOffset=g,zt.car.riders.push(Bt),Math.floor(Math.random()*b)!==0&&w+1<tn||Ie++):(Bt.slotOffset=-zt.car.riders[0].slotOffset,zt.car.riders.push(Bt),Ie++),Bt.state="RIDING",Bt.liftId=zt.lid,Bt.carrier=zt.car}else if(w<Mn){const zt=H,g=[0,...H],be=st?zt[w%zt.length]:g[w%g.length],me=an(be,st);Bt.state="SKIING",Bt.route=me,Bt.centerDecided=!1;const mn=w*.6180339887%1*me.totalLen*.88;Bt.dist=me.isCenterBound&&me.centerDecisionDist>0?Math.min(mn,me.centerDecisionDist*.95):mn}else{const zt=H[w%H.length];Bt.state="QUEUE",Bt.liftId=zt,Bt.queueSnap=!0,ce[zt].push(Bt)}Le.push(Bt)}for(const w of c)Ee(w,ce[w.id]);tt.stdBodyGeo.setAttribute("aHelmetColor",new ls(Yt,3)),tt.aeroBodyGeo.setAttribute("aHelmetColor",new ls(Vt,3)),tt.snbBodyGeo.setAttribute("aHelmetColor",new ls(re,3));for(const w of[On,In,We,Yn,ii])w.instanceColor&&(w.instanceColor.needsUpdate=!0);const ke=new y,vn=new y,kn=new y,jn=new y,di=new y,Fe=new y,Un=new y,yi=new y,li={leftW:.5,rightW:.5,segIdx:0},zi={leftW:.5,rightW:.5,segIdx:0},ri={segIdx:0,dist:0,t:0},Oi={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function Ki(w,Y,ct,st,at=li,Lt=null,Kt=-1){const lt=w.cumLens,bt=lt.length-1,Et=Math.max(0,Math.min(w.totalLen,Y));let Ft=0,Nt=bt;if(Kt>=0&&Kt<bt&&Et>=lt[Kt]){const Qt=Math.min(bt-1,Kt+3);let xe=!1;for(let Bt=Kt;Bt<=Qt;Bt++)if(Et<=lt[Bt+1]||Bt===bt-1){Ft=Bt,Nt=Bt+1,xe=!0;break}if(!xe)for(;Ft+1<Nt;){const Bt=Ft+Nt>>1;lt[Bt]<=Et?Ft=Bt:Nt=Bt}}else for(;Ft+1<Nt;){const Qt=Ft+Nt>>1;lt[Qt]<=Et?Ft=Qt:Nt=Qt}const Xt=Math.max(lt[Nt]-lt[Ft],1e-5),Pt=(Et-lt[Ft])/Xt;if(ct.lerpVectors(w.pts[Ft],w.pts[Nt],Pt),st.subVectors(w.pts[Nt],w.pts[Ft]).normalize(),at.leftW=w.leftWidths[Ft]*(1-Pt)+w.leftWidths[Nt]*Pt,at.rightW=w.rightWidths[Ft]*(1-Pt)+w.rightWidths[Nt]*Pt,at.segIdx=Ft,Lt&&w.rightX){const Qt=w.rightX[Ft]*(1-Pt)+w.rightX[Nt]*Pt,xe=w.rightZ[Ft]*(1-Pt)+w.rightZ[Nt]*Pt,Bt=Math.hypot(Qt,xe)||1;Lt.set(Qt/Bt,0,xe/Bt)}return .5*(at.leftW+at.rightW)}function ys(w,Y,ct,st,at=ri){const Lt=w.pts,Kt=w.cumLens,lt=Lt.length-2,bt=Math.max(0,Math.min(lt,st)),Et=Math.min(lt,bt+2);let Ft=bt,Nt=1/0,Xt=0;for(let Qt=bt;Qt<=Et;Qt++){const xe=Lt[Qt].x,Bt=Lt[Qt].z,we=Lt[Qt+1].x-xe,tn=Lt[Qt+1].z-Bt,Mn=we*we+tn*tn,zt=Mn>1e-8?Math.max(0,Math.min(1,((Y-xe)*we+(ct-Bt)*tn)/Mn)):0,g=xe+we*zt-Y,be=Bt+tn*zt-ct,me=g*g+be*be;me<=Nt&&(Nt=me,Ft=Qt,Xt=zt)}const Pt=Kt[Ft+1]-Kt[Ft];return at.segIdx=Ft,at.t=Xt,at.dist=Kt[Ft]+Xt*Pt,at}function ws(w,Y,ct,st,at,Lt=Oi){const Kt=Math.min(1,Math.min(ct/3.2,(Y.totalLen-ct)/3.2)),lt=es(.08,.35,st),bt=.5*(at.rightW-at.leftW),Et=ae.clamp(w.laneBias+w.driftAmp*Math.sin(ct*w.driftFreq+w.driftPhase),-.82,.82),Ft=(bt+Et*st*.68)*lt*Kt,Nt=Math.max(0,at.leftW-.16)*Kt*lt,Xt=Math.max(0,at.rightW-.16)*Kt*lt;return Lt.lat=ae.clamp(Ft,-Nt,Xt),Lt.maxLeft=Nt,Lt.maxRight=Xt,Lt.edgeFade=Kt,Lt.narrowScale=lt,Lt}const zo=[];for(const w of(a==null?void 0:a.huts)||[]){const Y=w.yaw||0,ct=Math.cos(Y),st=Math.sin(Y),at=w.length_u*.5+.24,Lt=w.width_u*.5+.24,Kt=Math.hypot(at,Lt);if(zo.push({x:w.pos[0],z:w.pos[2],cos:ct,sin:st,halfL:at,halfW:Lt,minX:w.pos[0]-Kt,maxX:w.pos[0]+Kt,minZ:w.pos[2]-Kt,maxZ:w.pos[2]+Kt}),w.roof_style==="inverted"){const lt=w.length_u*.48+.23-.03,bt=-w.width_u*.08,Et=w.pos[0]+lt*ct+bt*st,Ft=w.pos[2]-lt*st+bt*ct,Nt=.23+.22,Xt=w.width_u*.36+.22,Pt=Math.hypot(Nt,Xt);zo.push({x:Et,z:Ft,cos:ct,sin:st,halfL:Nt,halfW:Xt,minX:Et-Pt,maxX:Et+Pt,minZ:Ft-Pt,maxZ:Ft+Pt})}}function Fs(w){for(let Y=0;Y<zo.length;Y++){const ct=zo[Y];if(w.x<ct.minX||w.x>ct.maxX||w.z<ct.minZ||w.z>ct.maxZ)continue;const st=w.x-ct.x,at=w.z-ct.z,Lt=st*ct.cos-at*ct.sin,Kt=st*ct.sin+at*ct.cos,lt=ct.halfL-Math.abs(Lt),bt=ct.halfW-Math.abs(Kt);if(lt>0&&bt>0){let Et=Lt,Ft=Kt;lt<bt?Et=Lt>=0?ct.halfL:-ct.halfL:Ft=Kt>=0?ct.halfW:-ct.halfW,w.x=ct.x+Et*ct.cos+Ft*ct.sin,w.z=ct.z-Et*ct.sin+Ft*ct.cos}}}function hl(w,Y,ct,st,at,Lt,Kt){const lt=w+ct*at,bt=Y+st*at;for(let Et=0;Et<It.length;Et++){const Ft=It[Et];if(lt<Ft.minX||lt>Ft.maxX||bt<Ft.minZ||bt>Ft.maxZ)continue;const Nt=lt-Ft.ax,Xt=bt-Ft.az,Pt=Nt*Ft.ux+Xt*Ft.uz;if(Pt<2.5||Pt>Ft.len-2.5)continue;const Qt=-Ft.uz,xe=Ft.ux,Bt=Qt*ct+xe*st;if(Math.abs(Bt)<=.25)continue;const we=Nt*Qt+Xt*xe,tn=Math.abs(we);if(tn>=1.15)continue;const Mn=(1.15-tn)*.95;let zt;if(tn>=.15)zt=we>=0?1:-1;else{const be=Bt>=0?Kt-at:at+Lt,me=Bt>=0?at+Lt:Kt-at;zt=be>=me?1:-1}const g=zt*(Bt>=0?1:-1)*Mn;return ae.clamp(at+g,-Lt,Kt)}return at}const Jn=new y,is=new y,wi=new y,Bi=new y,Ze=new y,Qn=new y,Fn=new y,Wn=new y,xo=new y,vi=new Mi,no=new cs(0,0,0,"YXZ"),Oo=new y(1,1,1),Ns=new He,fi={y:0,pitch:0,terrainRoll:0};function Gs(w,Y,ct,st=fi){const at=Math.sin(ct),Lt=Math.cos(ct),Kt=Lt,lt=-at,bt=e(w,Y),Et=e(w+at*.16,Y+Lt*.16),Ft=e(w-at*.16,Y-Lt*.16),Nt=e(w+Kt*.048,Y+lt*.048),Xt=e(w-Kt*.048,Y-lt*.048);return st.pitch=Math.atan2(Ft-Et,.32),st.terrainRoll=Math.atan2(Nt-Xt,.096),st.y=Math.max(bt,.5*(Et+Ft),.5*(Xt+Nt))+.016,st}for(const w of c){if(w.midCableU=-1,w.midApproachRoute=(K.get(w.id)||[]).find(lt=>lt.to_mid_station)||null,!((Vn=w.midStation)!=null&&Vn.board_pos))continue;const[Y,,ct]=w.midStation.board_pos,st=w.upCable.samples,at=w.upCable.cumLens;let Lt=1/0,Kt=0;for(let lt=0;lt<st.length;lt++){const bt=st[lt].x-Y,Et=st[lt].z-ct,Ft=bt*bt+Et*Et;Ft<Lt&&(Lt=Ft,Kt=lt)}w.midCableU=at[Kt]/Math.max(w.upCable.totalLen,1e-4)}function Ir(w,Y,ct){if(Y===0||!w.midApproachRoute){const Lt=Math.max(.02,w.midCableU-4e-4);u(w.upCable,Lt,wi,Bi);const Kt=Math.hypot(Bi.x,Bi.z)||1,lt=Bi.x/Kt,bt=Bi.z/Kt;return ct.set(wi.x,e(wi.x,wi.z),wi.z),Math.atan2(lt,bt)}const st=w.midApproachRoute,at=Math.max(.5,st.totalLen-.35-(Y-1)*.32);return Ki(st,at,ke,vn),ct.set(ke.x,e(ke.x,ke.z),ke.z),Math.atan2(vn.x,vn.z)}function Bo(w,Y,ct){const st=w.upCable.samples[0];return Ze.subVectors(w.upCable.samples[1],st).normalize(),Qn.set(-Ze.z,0,Ze.x).normalize(),ct.copy(st).addScaledVector(Ze,w.boardOffsetU).addScaledVector(Qn,Y),Math.atan2(Ze.x,Ze.z)}function Go(w,Y,ct,st,at=null){if(!s||w.isGhost)return;if(!w.hasLastTrail){w.lastTrailPos.copy(w.pos),w.lastTrailWidth=Y,w.lastTrailSlip=0,w.lastTrailAlpha=0,w.lastTrailBirth=st,w.hasLastTrail=!0,w.hasLastTrailEdge=!1;return}const Lt=w.pos.x-w.lastTrailPos.x,Kt=w.pos.z-w.lastTrailPos.z,lt=Lt*Lt+Kt*Kt;if(lt>=.045){if(lt>3.5*3.5){w.lastTrailPos.copy(w.pos),w.lastTrailWidth=Y,w.lastTrailSlip=0,w.lastTrailAlpha=0,w.lastTrailBirth=st,w.hasLastTrailEdge=!1;return}const bt=Math.atan2(Lt,Kt),Et=Math.min(Math.abs(Cs(w.yaw-bt)),Math.PI*.5),Ft=Math.sin(Et),Nt=Math.cos(Et),Xt=Math.abs(w.roll),Pt=w.isSnowboarder?.38:.36,Qt=Math.max(Y,Math.min(w.isSnowboarder?.4:.38,Y*Nt+Pt*Ft+Xt*.05)),xe=Math.min(1,Ft*1.35+Xt*.25),Bt=s.addTrailSegment(w.lastTrailPos.x,w.lastTrailPos.y,w.lastTrailPos.z,w.pos.x,w.pos.y,w.pos.z,w.lastTrailWidth,Qt,w.lastTrailAlpha,ct,w.lastTrailBirth,st,w.isSnowboarder,w.lastTrailSlip,xe,w.hasLastTrailEdge?w.lastTrailLeft:null,w.hasLastTrailEdge?w.lastTrailRight:null,w.lastTrailLeft,w.lastTrailRight,at);w.lastTrailPos.copy(w.pos),w.lastTrailWidth=Qt,w.lastTrailSlip=xe,w.lastTrailAlpha=ct,w.lastTrailBirth=st,w.hasLastTrailEdge=!!Bt}}const ks=r?r.maxDist:0,$i=ks*ks;function Ji(w,Y,ct,st,at,Lt,Kt=0,lt=.25){if(!r||!st||w.isGhost)return;const bt=w.pos.x-st.x,Et=w.pos.y-st.y,Ft=w.pos.z-st.z;if(bt*bt+Et*Et+Ft*Ft>$i)return;const Nt=Kt>0?es(.55,1.3,at):es(.92,1.78,at),Xt=Kt>0?1:es(.07,.22,lt),Pt=Math.pow(Nt,1.35)*(.12+.88*Xt),Qt=Lt+Math.abs(w.roll)*.65,xe=Kt>0?Math.max(.75,es(.15,.65,Qt)):Math.pow(es(.24,.78,Qt),1.45),Bt=Pt*(.04+1.25*xe+Kt*.75);if(Bt<.1)return;w.sprayAccum+=Y*(26+84*Bt),w.sprayAccum>10&&(w.sprayAccum=10);const we=Math.floor(w.sprayAccum);if(we<=0)return;w.sprayAccum-=we;const tn=Math.sin(w.yaw),Mn=Math.cos(w.yaw),zt=Mn,g=-tn,be=Math.cos(w.skiPitch),me=Math.sin(w.skiPitch),mn=-be*tn,en=me,Pn=-be*Mn,dt=w.isSnowboarder?.178:.155,fn=Math.min(1.6,at/1.35);for(let Ae=0;Ae<we;Ae++){const Ve=(Ae+.5)/we,on=at*Y*Ve,Tn=ct-Y*Ve,pi=dt+Math.random()*.018+on,ti=w.isSnowboarder?(Math.random()-.5)*.075:((Ae&1)===0?-.034:.034)+(Math.random()-.5)*.018,Ri=w.pos.x+mn*pi+zt*ti,cn=w.pos.z+Pn*pi+g*ti,An=e(Ri,cn)+.008,Xn=(.14+Math.random()*.14+.18*Bt)*fn,ci=(Math.random()-.5)*.03,hi=mn*Xn+zt*ci,ss=en*Xn,os=Pn*Xn+g*ci,io=.03+.024*Math.min(1.2,Bt),ko=.26+.28*Math.min(1.2,Bt),Vs=Math.min(.64,.28+.34*Bt);r.emit(Ri,An,cn,hi,ss,os,io,ko,Vs,Tn)}}let bs="winter";function Ur(w=null,Y=-1){if(!Ne)return;let ct=!1;for(let st=0;st<z.length;st++){const at=z[st],Lt=(at.baseU+Ne.phase)%1;Lt<at.prevU&&(at.side=at.side==="up"?"down":"up"),at.prevU=Lt;const Kt=at.side==="up"?Ne.upCable:Ne.downCable;if(u(Kt,Lt,Jn,is),at.pos.set(Jn.x,Jn.y-.688,Jn.z),!(at.id===Y||!w||w.isInForestView(Jn,2.5))){at.wasVisible&&(Hn.setMatrixAt(at.slot,Kn),at.wasVisible=!1,ct=!0),w&&w.stats.skiersCulled++;continue}at.wasVisible=!0,w&&w.stats.skiersVisible++,at.yaw=Math.atan2(is.x,is.z),no.set(0,at.yaw,0,"YXZ"),vi.setFromEuler(no),Ns.compose(at.pos,vi,Oo),Hn.setMatrixAt(at.slot,Ns),ct=!0}ct&&(Hn.instanceMatrix.needsUpdate=!0)}function ia(w){bs=w==="summer"?"summer":"winter";const Y=bs==="summer";if(On.visible=!Y,In.visible=!Y,We.visible=!Y,Yn.visible=!Y,ii.visible=!Y,un.visible=!Y,dn.visible=!Y,_n.visible=!Y,pn.visible=!Y,Ke.visible=!Y,Hn.visible=Y,Y&&Ne)for(let ct=0;ct<z.length;ct++)z[ct].wasVisible=!1,z[ct].prevU=(z[ct].baseU+Ne.phase)%1;else for(let ct=0;ct<Le.length;ct++)Le[ct].wasVisible=!1}function sa(w,Y=0,ct=null,st=null,at=-1){var tn,Mn;if(bs==="summer"){Ur(st,at);return}let Lt=!1,Kt=!1,lt=!1,bt=!1,Et=!1,Ft=!1,Nt=!1,Xt=!1,Pt=!1,Qt=!1;const xe=(zt,g)=>{if(zt.isGhost){zt.isSnowboarder?(dn.setMatrixAt(zt.gearSlot,g),Nt=!0):(un.setMatrixAt(zt.gearSlot,g),Ft=!0);return}zt.isSnowboarder?(In.setMatrixAt(zt.gearSlot,g),Kt=!0):(On.setMatrixAt(zt.gearSlot,g),Lt=!0)},Bt=(zt,g,be)=>{if(zt.isGhost){zt.role==="snb"?(Ke.setMatrixAt(zt.modelSlot,g),Qt=!0):zt.role==="aero"?(pn.setMatrixAt(zt.modelSlot,g),Pt=!0):(_n.setMatrixAt(zt.modelSlot,g),Xt=!0);return}zt.role==="snb"?(ii.setMatrixAt(zt.modelSlot,g),De[zt.modelSlot]=be,Et=!0):zt.role==="aero"?(Yn.setMatrixAt(zt.modelSlot,g),de[zt.modelSlot]=be,bt=!0):(We.setMatrixAt(zt.modelSlot,g),se[zt.modelSlot]=be,lt=!0)},we=zt=>{xe(zt,Kn),Bt(zt,Kn,0)};for(const zt of c)for(const g of zt.carriers)g.isOccupied=!1;for(const zt of c){if(!zt.active)continue;const g=ce[zt.id],be=ne[zt.id],me=zt.midCableU;if(!(g.length===0&&be.length===0))for(const mn of zt.carriers){if(mn.side!=="up"||mn.riders.length>0)continue;const en=h(zt,mn,Jn,is),Pn=Math.min(.028,(zt.isChair?.85:.28)/Math.max(1,zt.upCable.totalLen));if(g.length>0&&(zt.isChair?en<.045:en>=zt.boardU&&en<=zt.boardU+Pn)){if(zt.isChair){const dt=g.shift();dt.state="RIDING",dt.liftId=zt.id,dt.carrier=mn,dt.slotOffset=0,dt.posInitialized=!1,dt.hasLastTrail=!1,dt.queueSnap=!1,mn.riders.push(dt)}else if(Ee(zt,g),zt.tbarBatch.riders.length>0){const dt=zt.tbarBatch.riders[0];Bo(zt,zt.tbarBatch.slots[0],Fn);const fn=Math.hypot(dt.pos.x-Fn.x,dt.pos.z-Fn.z);if(dt.queueSnap||fn<.42){let Ve=1;if(zt.tbarBatch.riders.length===2&&g.length>=2){const on=zt.tbarBatch.riders[1];Bo(zt,zt.tbarBatch.slots[1],Fn);const Tn=Math.hypot(on.pos.x-Fn.x,on.pos.z-Fn.z),pi=on.queueSnap||Tn<.65;if(!pi&&en<zt.boardU+Pn*.78)continue;pi&&(Ve=2)}for(let on=0;on<Ve&&g.length>0;on++){const Tn=g.shift();Tn.state="RIDING",Tn.liftId=zt.id,Tn.carrier=mn,Tn.slotOffset=zt.tbarBatch.slots[on],Tn.posInitialized=!1,Tn.hasLastTrail=!1,Tn.queueSnap=!1,mn.riders.push(Tn)}zt.tbarBatch.riders.length=0,zt.tbarBatch.slots.length=0,zt.tbarBatch.soloLocked=!1,Ee(zt,g)}}}else if(be.length>0&&me>0&&en>=me-6e-4&&en<=me+.0011){const dt=be[0];Ir(zt,0,Fn);const fn=Math.hypot(dt.pos.x-Fn.x,dt.pos.z-Fn.z);if(dt.queueSnap||fn<.25){const Ae=be.shift();Ae.state="RIDING",Ae.liftId=zt.id,Ae.carrier=mn,Ae.slotOffset=0,Ae.posInitialized=!1,Ae.hasLastTrail=!1,Ae.queueSnap=!1,mn.riders.push(Ae)}}if(g.length===0&&be.length===0)break}}for(let zt=0;zt<Le.length;zt++){const g=Le[zt],be=g.id===at;let me=!0,mn=0,en=g.yaw,Pn=0;if(g.state==="QUEUE"){const dt=c[g.liftId],fn=ce[g.liftId];Ee(dt,fn);const Ae=Math.max(0,fn.indexOf(g)),Ve=dt.upCable.samples[0];Ze.subVectors(dt.upCable.samples[1],Ve).normalize(),Qn.set(-Ze.z,0,Ze.x).normalize();let on=Math.atan2(Ze.x,Ze.z);const Tn=dt.isChair?-1:dt.tbarBatch.riders.indexOf(g);if(dt.isChair)Fn.copy(Ve).addScaledVector(Ze,-.35-Ae*.22).addScaledVector(Qn,Ae%2===0?-.07:.07);else if(Tn>=0)Fn.copy(Ve).addScaledVector(Ze,dt.boardOffsetU).addScaledVector(Qn,dt.tbarBatch.slots[Tn]);else{const cn=Math.max(0,Ae-dt.tbarBatch.riders.length);if(dt.id===3){const An=Math.floor(cn/2),Xn=cn%2,ci=dt.boardOffsetU+.33+An*.3,hi=.44+An*.055+(Xn===0?-.1:.1);Fn.copy(Ve).addScaledVector(Ze,ci).addScaledVector(Qn,hi),on=An===0?Math.atan2(-Ze.x*.62-Qn.x*.78,-Ze.z*.62-Qn.z*.78):Math.atan2(-Ze.x*.96-Qn.x*.28,-Ze.z*.96-Qn.z*.28)}else if(dt.id===2){const An=Math.floor(cn/2),Xn=cn%2,ci=-(.78+An*.34),hi=dt.boardOffsetU+.08+An*.09+(Xn===0?.13:-.13);Fn.copy(Ve).addScaledVector(Ze,hi).addScaledVector(Qn,ci),on=An===0?Math.atan2(Ze.x*.55+Qn.x*.84,Ze.z*.55+Qn.z*.84):Math.atan2(Ze.x*.22+Qn.x*.97,Ze.z*.22+Qn.z*.97)}else if(dt.id===8){const An=Math.floor(cn/2),Xn=cn%2,ci=-(.52+An*.22),hi=dt.boardOffsetU+(Xn===0?.09:-.09)-An*.18;Fn.copy(Ve).addScaledVector(Ze,hi).addScaledVector(Qn,ci),on=Math.atan2(Ze.x*.84+Qn.x*.54,Ze.z*.84+Qn.z*.54)}else{const An=dt.id===5,Xn=An?-1:1,ci=An?.68:.52,hi=Math.floor(cn/2),ss=cn%2,os=Xn*(ci+hi*.24),io=dt.boardOffsetU+(ss===0?.09:-.09)-hi*.025;Fn.copy(Ve).addScaledVector(Ze,io).addScaledVector(Qn,os),on=Math.atan2(Ze.x*.88-Xn*Qn.x*.48,Ze.z*.88-Xn*Qn.z*.48)}}const pi=Fn.x-g.pos.x,ti=Fn.z-g.pos.z,Ri=Math.hypot(pi,ti);if(g.queueSnap||Ri<.012)g.pos.copy(Fn),g.yaw=on,g.queueSnap=!1;else if(dt.isChair){const cn=Math.min(1,w*6);g.pos.lerp(Fn,cn),g.yaw=dr(g.yaw,on,cn)}else{const cn=Tn>=0?1.45:1.15,An=Math.min(Ri,w*cn);g.pos.x+=pi/Ri*An,g.pos.z+=ti/Ri*An,Fs(g.pos),g.yaw=dr(g.yaw,on,Math.min(1,w*7.5))}if(g.bodyYaw=g.yaw,g.roll=0,g.hasLastTrail=!1,me=be||!st||st.isInVisualView(g.pos,1.2),me){Gs(g.pos.x,g.pos.z,g.yaw),g.pos.y=fi.y,g.skiPitch=fi.pitch,g.terrainRoll=fi.terrainRoll;const cn=dt.midStation;if(cn!=null&&cn.platform_pos){const[An,,Xn]=cn.platform_pos,ci=cn.platform_width_u||1,hi=cn.platform_depth_u||.72,ss=cn.platform_yaw??.29,os=g.pos.x-An,io=g.pos.z-Xn,ko=Math.cos(ss),Vs=Math.sin(ss),ul=os*ko-io*Vs,dl=os*Vs+io*ko;if(Math.abs(ul)<=ci*.5+.04&&Math.abs(dl)<=hi*.5+.04){const oa=e(An,Xn)+.14;oa+.012>g.pos.y&&(g.pos.y=oa+.012,g.skiPitch=0,g.terrainRoll=0)}}}}else if(g.state==="QUEUE_MID"){const dt=c[g.liftId],fn=Math.max(0,ne[g.liftId].indexOf(g)),Ae=Ir(dt,fn,Fn);if(g.queueSnap||g.pos.distanceToSquared(Fn)<1e-4)g.pos.copy(Fn),g.yaw=Ae,g.queueSnap=!1;else{const Ve=Math.min(1,w*4.5);g.pos.lerp(Fn,Ve),g.yaw=dr(g.yaw,Ae,Ve)}if(g.bodyYaw=g.yaw,g.roll=0,g.hasLastTrail=!1,me=be||!st||st.isInVisualView(g.pos,1.2),me){Gs(g.pos.x,g.pos.z,g.yaw),g.pos.y=fi.y,g.skiPitch=fi.pitch,g.terrainRoll=fi.terrainRoll;const Ve=dt.midStation;if(Ve!=null&&Ve.platform_pos){const[on,,Tn]=Ve.platform_pos,pi=Ve.platform_width_u||1,ti=Ve.platform_depth_u||.72,Ri=Ve.platform_yaw??.29,cn=g.pos.x-on,An=g.pos.z-Tn,Xn=Math.cos(Ri),ci=Math.sin(Ri),hi=cn*Xn-An*ci,ss=cn*ci+An*Xn;if(Math.abs(hi)<=pi*.5+.04&&Math.abs(ss)<=ti*.5+.04){const os=e(on,Tn)+.14;os+.012>g.pos.y&&(g.pos.y=os+.012,g.skiPitch=0,g.terrainRoll=0)}}}}else if(g.state==="RIDING"){const dt=c[g.liftId],fn=g.carrier,Ae=h(dt,fn,Jn,is);if(Ae>dt.disembarkU)fn.riders=fn.riders.filter(Ve=>Ve!==g),g.carrier=null,g.state="SKIING",g.route=an(g.isGhost?4:dt.id,g.isSnowboarder,g.isGhost),g.centerDecided=!1,g.dist=0,g.segIdx=0,g.slalomPhase=Math.random()*Math.PI*2,g.carvePhase=Math.random()*Math.PI*2,g.carveEffort=0,g.curSpeed=dt.isChair?g.desiredSpeed*.25:g.desiredSpeed*.55,g.pauseCooldown=10+Math.random()*20,g.hasLastTrail=!1,g.hasLastGrade=!1,sn(g),dt.isChair?(g.pos.set(Jn.x,e(Jn.x,Jn.z),Jn.z),g.moveYaw=Math.atan2(is.x,is.z),g.yaw=g.moveYaw,g.bodyYaw=g.moveYaw,g.posInitialized=!0,g.accelStart=.25,g.accelDuration=1.8,g.accelTimer=1.8,g.resumeBlend=.85):(g.moveYaw=g.yaw,g.posInitialized=!0,g.accelStart=.45,g.accelDuration=1.4,g.accelTimer=1,g.resumeBlend=.9),me=be||!st||st.isInVisualView(g.pos,1.2);else if(me=be||!st||(dt.isChair?st.isInForestView(Jn,2.5):st.isInVisualView(Jn,1.8)),!me)g.pos.copy(Jn),g.hasLastTrail=!1;else if(dt.isChair){Pn=1;const Ve=Math.atan2(is.x,is.z),on=Math.sin(Ve),Tn=Math.cos(Ve);g.yaw=Ve,g.bodyYaw=Ve,en=g.isSnowboarder?Ve+Math.PI*.47:Ve,g.skiPitch=g.isSnowboarder?.05:.18,g.terrainRoll=g.isSnowboarder?.22:0,g.roll=0,g.pos.set(Jn.x+on*.072,Jn.y-.635,Jn.z+Tn*.072),xo.set(Jn.x,Jn.y-.688,Jn.z),g.hasLastTrail=!1}else{const Ve=es(dt.boardU,dt.boardU+.035,Ae)*(1-es(dt.disembarkU-.015,dt.disembarkU,Ae)),on=L*Ve/dt.upCable.totalLen,Tn=Math.max(0,Ae-on);u(dt.upCable,Tn,wi,Bi);const pi=Math.hypot(Bi.x,Bi.z)||1,ti=Bi.x/pi,Ri=Bi.z/pi,cn=-Ri,An=ti,Xn=wi.x+cn*g.slotOffset,ci=wi.z+An*g.slotOffset;if(g.yaw=Math.atan2(ti,Ri),g.bodyYaw=g.yaw,Gs(Xn,ci,g.yaw),g.pos.set(Xn,fi.y,ci),g.skiPitch=fi.pitch,g.terrainRoll=fi.terrainRoll,g.roll=0,!fn.isOccupied){const hi=wi.x-ti*.055,ss=wi.z-Ri*.055,os=e(hi,ss);fn.barPos.set(hi,os+.19,ss),fn.barYaw=g.yaw,fn.isOccupied=!0}}}else if(g.state==="BRAKING"){const dt=g.route,fn=.7;g.stateTimer-=w;const Ae=Math.max(0,Math.min(1,1-g.stateTimer/fn)),Ve=es(0,1,Ae),on=Math.max(.55,g.curSpeed)*.48*(1-Ve);g.pos.x+=Math.sin(g.moveYaw)*on*w,g.pos.z+=Math.cos(g.moveYaw)*on*w,ys(dt,g.pos.x,g.pos.z,g.segIdx,ri),g.segIdx=ri.segIdx,g.dist=Math.min(dt.totalLen-.5,Math.max(g.dist,ri.dist));const Tn=g.pos.x,pi=g.pos.z;me=be||!st||st.isInVisualView(g.pos,1.2);const ti=me||!st||st.isInTrailView(g.pos,1.5);if(me||ti){g.yaw=dr(g.brakeStartYaw,g.brakeTargetYaw,Ve),g.bodyYaw=g.yaw;const Ri=Math.sign(Cs(g.brakeTargetYaw-g.brakeStartYaw))||1;if(g.roll=-Ri*.34*Math.sin(Ae*Math.PI),me){Gs(Tn,pi,g.yaw),g.pos.y=fi.y,g.skiPitch=fi.pitch,g.terrainRoll=fi.terrainRoll,Go(g,g.isSnowboarder?.18:.14,.78,Y,g.moveYaw),n(Tn,pi,Wn);const cn=Math.hypot(Wn.x,Wn.z);let An=.85;if(cn>.04){const Xn=Wn.x/cn,ci=Wn.z/cn;An=Math.abs(Math.sin(g.yaw)*ci-Math.cos(g.yaw)*Xn)}Ji(g,w,Y,ct,Math.max(.55,g.curSpeed)*Math.max(.25,1-Ve),An,.55)}else g.pos.y=e(Tn,pi)+.016,Go(g,g.isSnowboarder?.18:.14,.78,Y,g.moveYaw),st&&st.stats.skiersTrailOnly++}else g.hasLastTrail=!1;g.stateTimer<=0&&(g.state="RESTING",g.stateTimer=3+Math.random()*2.5,g.yaw=g.brakeTargetYaw,g.bodyYaw=g.yaw,g.roll=0)}else if(g.state==="RESTING")g.stateTimer-=w,me=be||!st||st.isInVisualView(g.pos,1.2),me&&(Gs(g.pos.x,g.pos.z,g.yaw),g.pos.y=fi.y,g.skiPitch=fi.pitch,g.terrainRoll=fi.terrainRoll,g.roll=0,g.bodyYaw=g.yaw+Math.sin(Y*1.15+g.slalomPhase)*.18,g.isSnowboarder&&(mn=-.045)),g.stateTimer<=0&&(g.state="SKIING",g.posInitialized=!0,g.moveYaw=g.preBrakeMoveYaw,g.resumeBlend=.9,g.accelStart=.12,g.accelDuration=2.6,g.accelTimer=2.6,g.pauseCooldown=28+Math.random()*26,g.hasLastTrail=!1,g.hasLastGrade=!1,g.curSpeed=g.desiredSpeed*.22,g.carveEffort=0);else{if(N&&W&&((tn=g.route)!=null&&tn.isCenterBound)&&!g.centerDecided&&g.dist>=g.route.centerDecisionDist){g.centerDecided=!0;const rn=ce[1].length,Li=ce[8].length,Qi=Li<rn?g.route.centerRoute2:rn<Li||Math.random()<.5?g.route.centerRoute1:g.route.centerRoute2;Qi&&Qi!==g.route&&(g.route=Qi)}const dt=g.route;if(!g.posInitialized){const rn=Ki(dt,g.dist,kn,jn,zi,di),Li=ws(g,dt,g.dist,rn,zi,Oi).lat;g.curLat=Li,g.pos.set(kn.x+di.x*Li,kn.y,kn.z+di.z*Li),g.moveYaw=Math.atan2(jn.x,jn.z),g.yaw=g.moveYaw,g.bodyYaw=g.moveYaw,g.segIdx=zi.segIdx,g.curSpeed=g.desiredSpeed*.85,g.carveEffort=0,g.hasLastGrade=!1,g.posInitialized=!0}const fn=dt.pts.length-2;for(;g.segIdx<fn&&g.dist>=dt.cumLens[g.segIdx+1];)g.segIdx++;const Ae=Math.max(0,Math.min(fn,g.segIdx)),Ve=Math.max(dt.cumLens[Ae+1]-dt.cumLens[Ae],1e-5),on=Math.max(0,Math.min(1,(g.dist-dt.cumLens[Ae])/Ve)),Tn=dt.leftWidths[Ae]+(dt.leftWidths[Ae+1]-dt.leftWidths[Ae])*on,pi=dt.rightWidths[Ae]+(dt.rightWidths[Ae+1]-dt.rightWidths[Ae])*on,ti=.5*(Tn+pi),Ri=dt.pts[Ae].x+(dt.pts[Ae+1].x-dt.pts[Ae].x)*on,cn=dt.pts[Ae].y+(dt.pts[Ae+1].y-dt.pts[Ae].y)*on,An=dt.pts[Ae].z+(dt.pts[Ae+1].z-dt.pts[Ae].z)*on,Xn=dt.rightX[Ae]+(dt.rightX[Ae+1]-dt.rightX[Ae])*on,ci=dt.rightZ[Ae]+(dt.rightZ[Ae+1]-dt.rightZ[Ae])*on,hi=(g.pos.x-Ri)*Xn+(g.pos.z-An)*ci,ss=Math.min(1,g.dist/3.2),os=Math.min(1,(dt.totalLen-g.dist)/5.5),io=es(.26,.72,ti)*ss*os,ko=ti<.28||dt.totalLen-g.dist<4.5?.85:Math.min(3.1,1.45+ti*.38+g.turnHold*.18),Vs=Math.min(dt.totalLen,g.dist+ko),ul=Ki(dt,Vs,Fe,Un,li,yi,g.segIdx),dl=Math.min(Tn,li.leftW),oa=Math.min(pi,li.rightW),fl=ws(g,dt,Vs,ul,li,Oi);let Fr=fl.lat;g.avoidLiftTrack&&Vs>2.8&&dt.totalLen-Vs>2.8&&ti>.35&&(Fr=hl(Fe.x,Fe.z,yi.x,yi.z,Fr,fl.maxLeft,fl.maxRight)),g.curLat=Fr;const mf=Fe.x+yi.x*Fr,gf=Fe.z+yi.z*Fr,_f=Math.atan2(mf-g.pos.x,gf-g.pos.z),xh=Math.max(0,-Un.y),vf=.45+xh*4.8,xf=Math.max(0,(vf-g.desiredSpeed)/Math.max(.45,g.desiredSpeed)),Mf=Math.max(0,(g.curSpeed-g.desiredSpeed*.88)/Math.max(.4,g.desiredSpeed)),Sf=g.isAero?.55:1,yf=ae.clamp((.12*g.swivelTrait+xf*.78+Mf*1.15)*Sf,0,1)*io;g.carveEffort+=(yf-g.carveEffort)*Math.min(1,w*3.2);const wf=ti<.8?1.35:1,bf=g.turnHold>1.5&&g.curSpeed<g.desiredSpeed*.56?1.65:1,Ef=(.7+g.traverseFreq*1.15)*(.72+.55*g.carveEffort)*wf*bf;g.carvePhase+=w*Ef;let Vo=Math.sin(g.carvePhase);const Tf=-Math.max(0,dl-.24),Af=Math.max(0,oa-.24),Mh=.58+Math.max(0,1.2-g.turnAgility)*.45,ra=ae.clamp((Af-hi)/Mh,0,1),aa=ae.clamp((hi-Tf)/Mh,0,1);Vo>.08&&ra<.35?(g.carvePhase+=w*(4.6+3.2*(1-ra)),Vo=Math.sin(g.carvePhase)):Vo<-.08&&aa<.35&&(g.carvePhase+=w*(4.6+3.2*(1-aa)),Vo=Math.sin(g.carvePhase));const Sh=Vo*(1+g.turnHold)/(1+g.turnHold*Math.abs(Vo)),Cf=Sh>=0?ra:aa,pl=-Sh*(g.maxTraverseRad*g.carveEffort)*Cf,yh=Math.atan2(Un.x,Un.z),ml=Cs(_f-yh),wh=Math.min(1.36,g.maxTraverseRad+.04),Rf=ae.clamp(ml+pl,Math.min(-wh,ml),Math.max(wh,ml)),Pf=Cs(yh+Rf),gl=Cs(Pf-g.moveYaw),bh=Math.abs(gl),Eh=ti<.3||g.dist<2.2||dt.totalLen-g.dist<4.5||ra<.15||aa<.15,Th=2.9*g.turnAgility,Ah=Eh?Math.max(Th,4.2):Th,Ch=bh>.8?Math.max(Ah,5.6):Ah,Df=Eh?7.5:2.2+4.8*g.turnAgility,_l=ae.clamp(gl*Math.min(1,w*Df),-Ch*w,Ch*w);g.moveYaw=Cs(g.moveYaw+_l);const Rh=Math.abs(_l)/Math.max(w,1e-4),vl=Math.sin(g.moveYaw),xl=Math.cos(g.moveYaw);g.pos.y=cn,me=be||!st||st.isInVisualView(g.pos,1.2);const Lf=me||!st||st.isInTrailView(g.pos,1.5),If=Math.hypot(Un.x,Un.z)||1,Ph=ae.clamp((vl*Un.x+xl*Un.z)/If,-1,1),la=g.hasLastGrade?g.lastGrade:Un.y,Uf=g.hasLastGrade?la<0?-la:0:Un.y<0?-Un.y*Math.max(0,Ph):0,Ml=la>0?la:0,Ff=4.4*Uf,Nf=6.5*Ml,Dh=1-Math.max(0,Ph),zf=((.72+g.skidFactor*1.05)*Dh+(.14+g.skidFactor*.95)*Math.min(2.6,Rh))*g.curSpeed,Of=(.34+.17*g.curSpeed)*g.curSpeed,Lh=Ml>.01?g.desiredSpeed*Math.max(.24,1-es(.01,.2,Ml)*.76):g.desiredSpeed*.62*(1-Dh*.45),Bf=g.curSpeed<Lh?(Lh-g.curSpeed)*1.4:0;g.curSpeed=ae.clamp(g.curSpeed+(Ff+Bf-Nf-Of-zf)*w,.2,2.4);const Gf=Math.max(.25,1-es(.58,1.48,bh)*.75),kf=dt.to_lift===3?Math.floor(Math.max(0,ce[3].length-2)/2):0,Sl=dt.to_mid_station?Math.max(dt.totalLen-4.2,dt.totalLen-(ne[dt.to_lift].length>0?.35+(ne[dt.to_lift].length-1)*.32:0)):dt.to_lift===3?Math.max(dt.totalLen-4,dt.totalLen-kf*.3):dt.totalLen,Vf=.5+.5*es(0,2.4,Sl-g.dist);let Ih=1;if(g.accelTimer>0){g.accelTimer=Math.max(0,g.accelTimer-w);const rn=1-g.accelTimer/Math.max(.01,g.accelDuration);Ih=g.accelStart+(1-g.accelStart)*es(0,1,rn)}const ca=g.curSpeed*Gf*Vf*Ih;if(g.pos.x+=vl*ca*w,g.pos.z+=xl*ca*w,ys(dt,g.pos.x,g.pos.z,g.segIdx,ri),g.segIdx=ri.segIdx,g.dist=Math.max(g.dist+ca*w*.1,Math.min(dt.totalLen,ri.dist)),ti<.28||hi<-Tn||hi>pi){const rn=g.segIdx,Li=ri.t,Qi=dt.pts[rn].x+(dt.pts[rn+1].x-dt.pts[rn].x)*Li,Hs=dt.pts[rn].z+(dt.pts[rn+1].z-dt.pts[rn].z)*Li,Mo=dt.rightX[rn]+(dt.rightX[rn+1]-dt.rightX[rn])*Li,Xo=dt.rightZ[rn]+(dt.rightZ[rn+1]-dt.rightZ[rn])*Li,yl=dt.leftWidths[rn]+(dt.leftWidths[rn+1]-dt.leftWidths[rn])*Li,ua=dt.rightWidths[rn]+(dt.rightWidths[rn+1]-dt.rightWidths[rn])*Li,Nr=g.pos.x-Qi,da=g.pos.z-Hs,so=Nr*Mo+da*Xo,qo=-(yl+.02),kh=ua+.02;if(so<qo||so>kh){const Vh=(ae.clamp(so,qo,kh)-so)*Math.min(1,w*10);g.pos.x+=Mo*Vh,g.pos.z+=Xo*Vh}}Fs(g.pos);const Uh=dt.pts.length-1,ha=dt.pts[Uh],Fh=dt.pts[Uh-1],Nh=ha.x-Fh.x,zh=ha.z-Fh.z,Hf=Math.hypot(Nh,zh)||1,Oh=g.pos.x-ha.x,Bh=g.pos.z-ha.z,Gh=Math.hypot(Oh,Bh),Wf=(Oh*Nh+Bh*zh)/Hf>-.15,Xf=!dt.to_mid_station&&dt.to_lift!==3&&g.dist>Sl-1.6&&(Gh<.95||Gh<1.8&&Wf);if(g.dist>=Sl||Xf){if(g.hasLastTrail=!1,g.hasLastGrade=!1,g.posInitialized=!1,g.isGhost){g.state="QUEUE",g.liftId=4,g.queueSnap=!1,ce[4].push(g),Ee(c[4],ce[4]);continue}if(!g.isSnowboarder&&dt.to_mid_station&&((Mn=c[dt.to_lift])!=null&&Mn.midStation)){g.state="QUEUE_MID",g.liftId=dt.to_lift,g.queueSnap=!1,ne[dt.to_lift].push(g);continue}let rn=dt.to_lift;if(rn===4)rn=H[zt%H.length];else if(g.isSnowboarder&&rn===7)rn=nt[zt%nt.length];else if(g.id<jt&&!g.isSnowboarder){const Qi=c[0].carriers.find(Hs=>Hs.side==="up"&&Hs.riders.length===0);if(Qi){g.state="RIDING",g.liftId=0,g.carrier=Qi,g.slotOffset=0,Qi.riders.push(g);continue}}g.state="QUEUE",g.liftId=rn,g.queueSnap=!1,ce[rn].push(g),Ee(c[rn],ce[rn]);continue}const Ho=g.pos.x,Wo=g.pos.z;if(g.resumeBlend>0&&(g.resumeBlend=Math.max(0,g.resumeBlend-w)),me||Lf){const rn=g.isAero?.22:g.isSnowboarder?.62:.42+g.swivelTrait*.32,Li=pl*(.04+g.skidFactor*.85),Qi=ae.clamp(gl*rn+Li,-.65,.65),Hs=Cs(g.moveYaw+Qi);g.yaw=dr(g.yaw,Hs,Math.min(1,w*10)),g.bodyYaw=g.isSnowboarder?g.yaw:dr(g.moveYaw,g.yaw,.58);const Mo=_l/Math.max(w,1e-4),Xo=ae.clamp((-Mo*.55-pl*.65)*g.rollGain,-.5,.5);g.roll+=(Xo-g.roll)*Math.min(1,w*9);const yl=Math.abs(Cs(g.yaw-g.moveYaw)),ua=Math.min(1,Math.sin(Math.min(yl,Math.PI*.5))*1.4+Math.abs(g.roll)*1.6);if(me){if(ti<.1){const so=e(Ho,Wo);g.pos.y=Math.max(so+.014,cn);const qo=(dt.pts[Ae+1].y-dt.pts[Ae].y)/Ve;g.skiPitch=-Math.asin(ae.clamp(qo,-.5,.5)),g.terrainRoll=0}else Gs(Ho,Wo,g.yaw),g.pos.y=fi.y,g.skiPitch=fi.pitch,g.terrainRoll=fi.terrainRoll;Go(g,g.isSnowboarder?.15:.11,.34+ua*.35,Y,g.moveYaw),n(Ho,Wo,Wn),g.lastGrade=-(Wn.x*vl+Wn.z*xl)/Math.max(.2,Wn.y),g.hasLastGrade=!0;const Nr=Math.hypot(Wn.x,Wn.z);let da=Math.min(.65,Rh*.25);if(Nr>.04){const so=Wn.x/Nr,qo=Wn.z/Nr;da=Math.abs(Math.sin(g.yaw)*qo-Math.cos(g.yaw)*so)}Ji(g,w,Y,ct,ca,da,0,xh)}else g.hasLastGrade=!1,g.pos.y=ti<.1?Math.max(e(Ho,Wo)+.014,cn):e(Ho,Wo)+.016,Go(g,g.isSnowboarder?.15:.11,.34+ua*.35,Y,g.moveYaw),st&&st.stats.skiersTrailOnly++}else g.hasLastGrade=!1,g.hasLastTrail=!1;if(g.pauseCooldown-=w,g.pauseCooldown<=0&&g.resumeBlend<=0&&ti>.35&&g.dist>5&&g.dist<dt.totalLen-16){const rn=g.isAero?.012:.032;if(Math.random()<rn*w&&(n(Ho,Wo,Wn),Math.hypot(Wn.x,Wn.z)>.08)){const Qi=Math.atan2(Wn.x,Wn.z),Hs=Qi+Math.PI*.5,Mo=Qi-Math.PI*.5,Xo=Math.abs(Cs(Hs-g.yaw))<=Math.abs(Cs(Mo-g.yaw));g.preBrakeMoveYaw=g.moveYaw,g.brakeStartYaw=g.yaw,g.brakeTargetYaw=Xo?Hs:Mo,g.state="BRAKING",g.stateTimer=.7}}}if(!me){g.wasVisible&&(we(g),g.wasVisible=!1),st&&st.stats.skiersCulled++;continue}g.wasVisible=!0,st&&st.stats.skiersVisible++,no.set(g.skiPitch,Pn?en:g.yaw,g.terrainRoll+g.roll*.25,"YXZ"),vi.setFromEuler(no),Ns.compose(g.pos,vi,Oo),xe(g,Ns),no.set(0,g.bodyYaw,g.roll*.65,"YXZ"),vi.setFromEuler(no),Pn?Ns.compose(xo,vi,Oo):(Fn.set(g.pos.x,g.pos.y+mn,g.pos.z),Ns.compose(Fn,vi,Oo)),Bt(g,Ns,Pn)}Lt&&(On.instanceMatrix.needsUpdate=!0),Kt&&(In.instanceMatrix.needsUpdate=!0),lt&&(We.instanceMatrix.needsUpdate=!0,Ce.needsUpdate=!0),bt&&(Yn.instanceMatrix.needsUpdate=!0,he.needsUpdate=!0),Et&&(ii.instanceMatrix.needsUpdate=!0,_e.needsUpdate=!0),Ft&&(un.instanceMatrix.needsUpdate=!0),Nt&&(dn.instanceMatrix.needsUpdate=!0),Xt&&(_n.instanceMatrix.needsUpdate=!0),Pt&&(pn.instanceMatrix.needsUpdate=!0),Qt&&(Ke.instanceMatrix.needsUpdate=!0)}const V=new Us(new y(0,35,0),320);for(const w of[On,In,We,Yn,ii,un,dn,_n,pn,Ke,Hn])w.boundingSphere=V;const St=[We,Yn,ii,On,In,_n,pn,Ke,un,dn,Hn];function oe(w,Y){return Y==null||Y<0?-1:w===Hn?bs==="summer"&&Y<z.length?Y:-1:bs==="summer"?-1:w===We?$e.std[Y]??-1:w===Yn?$e.aero[Y]??-1:w===ii?$e.snb[Y]??-1:w===On?Bn[Y]??-1:w===In?Gn[Y]??-1:w===_n?_i.std[Y]??-1:w===pn?_i.aero[Y]??-1:w===Ke?_i.snb[Y]??-1:w===un?Ye[Y]??-1:w===dn?Zn[Y]??-1:-1}function Jt(){return bs==="summer"?z:Le}function ht(w){var ct,st,at;if(bs==="summer")return z[w]?`Riding ${((ct=c[0])==null?void 0:ct.name)||"Lift"}`:"";const Y=Le[w];return Y?Y.state==="RIDING"?`Riding ${((st=c[Y.liftId])==null?void 0:st.name)||"Lift"}`:Y.state==="QUEUE_MID"?"Waiting at 12-та станція":Y.state==="QUEUE"?`Queuing at ${((at=c[Y.liftId])==null?void 0:at.name)||"Lift"}`:Y.state==="BRAKING"?"Braking":Y.state==="RESTING"?"Resting":Y.isSnowboarder?"Snowboarding":"Skiing":""}return{group:q,updateSkiers:sa,skiers:Le,summerRiders:z,getActivePeople:Jt,setSeason:ia,pickableMeshes:St,resolveSkierId:oe,getSkierStatus:ht}}function td(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new ol(e);return o.colorSpace=Vi,o}function qx(i,t,e=!1){const n=new Di,s=td(.24),o=new Di,r=[],a=new Dd({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let D=0;D<l;D++){const b=D/l*Math.PI*2+D%3*.19,S=165+D%5*45,F=new v0(a),k=90+D%4*35;F.scale.set(k*1.8,k*.55,1);const N=Math.cos(b)*S,W=Math.sin(b)*S,Z=6+D%4*3.5;F.position.set(N,Z,W),o.add(F),r.push({sp:F,x0:N,z0:W,phase:D*.7,speed:.14+D%3*.04})}n.add(o);const c=e?900:2200,h=new Float32Array(c*3),u=new Float32Array(c),f=new Float32Array(c),p=i*1.15,_=t*1.15;for(let D=0;D<c;D++)h[D*3+0]=(Math.random()-.5)*p,h[D*3+1]=2+Math.random()*88,h[D*3+2]=(Math.random()-.5)*_,u[D]=1.8+Math.random()*1.6,f[D]=Math.random()*Math.PI*2;const v=new Cn;v.setAttribute("position",new Te(h,3)),v.setAttribute("aVel",new Te(u,1)),v.setAttribute("aPhase",new Te(f,1));const m={value:0},d={value:new y(p,90,_)},T=new Id({map:td(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});T.customProgramCacheKey=()=>"winter_snow_gpu_v1",T.onBeforeCompile=D=>{D.uniforms.uTime=m,D.uniforms.uSnowSpan=d,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const C=new Ud(v,T);C.frustumCulled=!1,n.add(C);let x=0;function U(D){x+=D;for(const b of r)b.sp.position.x=b.x0+Math.sin(x*b.speed+b.phase)*14,b.sp.position.z=b.z0+Math.cos(x*b.speed*.8+b.phase)*10;m.value=x}function I(D,b,S){D&&a.color.copy(D),typeof S=="number"&&(a.opacity=S),b&&T.color.copy(b)}function L(D){const b=Math.max(0,Math.min(1,D));T.opacity=.78*b,C.visible=b>.005}return{group:n,updateAtmosphere:U,setTimeColors:I,setSnowOpacity:L}}const Yx=`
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
`;function jx(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),r=new Float32Array(n*2),a=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Float32Array(n);a.fill(-1e3);const u=new Uint16Array(s);for(let N=0;N<e;N++){const W=N*4,Z=N*6;u[Z]=W,u[Z+1]=W+1,u[Z+2]=W+2,u[Z+3]=W,u[Z+4]=W+2,u[Z+5]=W+3}const f=new Cn,p=new Te(o,3);p.setUsage(zs);const _=new Te(r,2);_.setUsage(zs);const v=new Te(a,1);v.setUsage(zs);const m=new Te(l,1);m.setUsage(zs);const d=new Te(c,1);d.setUsage(zs);const T=new Te(h,1);T.setUsage(zs),f.setAttribute("position",p),f.setAttribute("aUvW",_),f.setAttribute("aBirth",v),f.setAttribute("aAlpha",m),f.setAttribute("aMode",d),f.setAttribute("aSlip",T),f.setIndex(new Te(u,1)),f.boundingSphere=new Us(new y(0,30,0),340);const C=new ji({vertexShader:Yx,fragmentShader:Zx,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new Mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Mt("#ffffff")}},transparent:!1,blending:sd,blendEquation:Ks,blendSrc:el,blendDst:Kr,blendEquationAlpha:Ks,blendSrcAlpha:od,blendDstAlpha:Kr,depthTest:!0,depthWrite:!1,side:Ps,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),x=new ye(f,C);x.name="CarvedSkiTrails",x.frustumCulled=!1,x.renderOrder=-1;let U=0,I=-1,L=0;const D=[p,_,v,m,d,T];function b(N,W,Z,H){return t?t(N,W)+.014+H:Z+.014}function S(N,W,Z,H,nt,X,j,vt,Ut,$t,le,ut,Ht=!1,et=0,Q=0,gt=null,Tt=null,Dt=null,Gt=null,pt=null){const kt=H-N,P=X-Z,J=Math.hypot(kt,P);if(J<.02||J>3.5)return!1;const mt=1/J,At=kt*mt,ft=P*mt,wt=-ft,it=At;let E=wt,M=it;if(pt!==null&&Number.isFinite(pt)){const Oe=Math.sin(pt),hn=Math.cos(pt);Oe*At+hn*ft>.85&&(E=-hn,M=Oe)}const G=vt*.5,$=H-E*G,rt=X-M*G,K=H+E*G,It=X+M*G,tt=t?t(H,X):nt,Ct=t?Math.max(0,nt-tt-.016):0,te=b($,rt,nt,Ct),_t=b(K,It,nt,Ct);let Rt=!!(gt&&Tt),ie=0,Zt=0,jt=0,ue=0,fe=0,Se=0;if(Rt){ie=gt.x,Zt=gt.y,jt=gt.z,ue=Tt.x,fe=Tt.y,Se=Tt.z;const Oe=($-ie)*At+(rt-jt)*ft,hn=(K-ue)*At+(It-Se)*ft;(Oe<=.005||hn<=.005)&&(Rt=!1)}if(!Rt){const Oe=j*.5;ie=N-wt*Oe,jt=Z-it*Oe,ue=N+wt*Oe,Se=Z+it*Oe;const hn=t?t(N,Z):W,Be=t?Math.max(0,W-hn-.016):0;Zt=b(ie,jt,W,Be),fe=b(ue,Se,W,Be)}const O=U*4,Ot=O*3,ot=O*2;o[Ot]=ie,o[Ot+1]=Zt,o[Ot+2]=jt,o[Ot+3]=ue,o[Ot+4]=fe,o[Ot+5]=Se,o[Ot+6]=K,o[Ot+7]=_t,o[Ot+8]=It,o[Ot+9]=$,o[Ot+10]=te,o[Ot+11]=rt;const xt=Math.max(.01,Math.hypot(ue-ie,Se-jt)),qt=Math.max(.01,vt);r[ot]=0,r[ot+1]=xt,r[ot+2]=xt,r[ot+3]=xt,r[ot+4]=qt,r[ot+5]=qt,r[ot+6]=0,r[ot+7]=qt,a[O]=le,a[O+1]=le,a[O+2]=ut,a[O+3]=ut;const ee=Rt?Ut:0;l[O]=ee,l[O+1]=ee,l[O+2]=$t,l[O+3]=$t;const Me=Ht?1:0;return c[O]=Me,c[O+1]=Me,c[O+2]=Me,c[O+3]=Me,h[O]=et,h[O+1]=et,h[O+2]=Q,h[O+3]=Q,Dt&&Dt.set($,te,rt),Gt&&Gt.set(K,_t,It),L===0&&(I=U),L=Math.min(e,L+1),U=(U+1)%e,!0}function F(N){if(C.uniforms.uTime.value=N,L>0){const W=L>=e,Z=W?0:I,H=W?e:Math.min(L,e-I),nt=W?0:L-H;for(let X=0;X<D.length;X++){const j=D[X],vt=4*j.itemSize;j.clearUpdateRanges(),j.addUpdateRange(Z*vt,H*vt),nt>0&&j.addUpdateRange(0,nt*vt),j.needsUpdate=!0}L=0,I=-1}}function k(N,W){N&&C.uniforms.uFogColor.value.copy(N),W&&C.uniforms.uTint.value.copy(W)}return{mesh:x,addTrailSegment:S,update:F,setTimeColors:k}}const Kx=`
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
`;function Jx(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);r.fill(-1e3),a.fill(.5);const h=new Cn,u=(F,k)=>{const N=new Te(F,k);return N.setUsage(zs),N},f=u(s,3),p=u(o,3),_=u(r,1),v=u(a,1),m=u(l,1),d=u(c,1);h.setAttribute("position",f),h.setAttribute("aVel",p),h.setAttribute("aBirth",_),h.setAttribute("aLife",v),h.setAttribute("aSize",m),h.setAttribute("aAlpha",d),h.boundingSphere=new Us(new y(0,35,0),340);const T=new ji({vertexShader:Kx,fragmentShader:$x,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new Mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Mt("#ffffff")}},transparent:!0,depthWrite:!1}),C=new Ud(h,T);C.name="SnowSprayParticles",C.frustumCulled=!1,C.renderOrder=3;let x=0,U=-1,I=0;const L=[f,p,_,v,m,d];function D(F,k,N,W,Z,H,nt,X,j,vt){const Ut=x,$t=Ut*3;s[$t]=F,s[$t+1]=k,s[$t+2]=N,o[$t]=W,o[$t+1]=Z,o[$t+2]=H,r[Ut]=vt,a[Ut]=X,l[Ut]=nt,c[Ut]=j,I===0&&(U=x),I=Math.min(t,I+1),x=(x+1)%t}function b(F,k){if(T.uniforms.uTime.value=F,k>0&&(T.uniforms.uViewportH.value=k),I>0){const N=I>=t,W=N?0:U,Z=N?t:Math.min(I,t-U),H=N?0:I-Z;for(let nt=0;nt<L.length;nt++){const X=L[nt],j=X.itemSize;X.clearUpdateRanges(),X.addUpdateRange(W*j,Z*j),H>0&&X.addUpdateRange(0,H*j),X.needsUpdate=!0}I=0,U=-1}}function S(F,k){F&&T.uniforms.uFogColor.value.copy(F),k&&T.uniforms.uTint.value.copy(k)}return{points:C,emit:D,update:b,setTimeColors:S,maxDist:e}}function Ao(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let r=0,a=0;for(const c of i){const h=c.attributes.position.count;if(n.set(c.attributes.position.array,r*3),s.set(c.attributes.normal.array,r*3),c.index){const u=c.index.array;for(let f=0;f<u.length;f++)o[a+f]=u[f]+r;a+=u.length}else{for(let u=0;u<h;u++)o[a+u]=r+u;a+=h}r+=h}const l=new Cn;return l.setAttribute("position",new Te(n,3)),l.setAttribute("normal",new Te(s,3)),l.setIndex(new Te(o,1)),l}function rc(i){let t=0,e=0;for(const h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Uint32Array(e);let a=0,l=0;for(const h of i){const u=h.attributes.position.count;if(n.set(h.attributes.position.array,a*3),s.set(h.attributes.normal.array,a*3),o.set(h.attributes.color.array,a*3),h.index){const f=h.index.array;for(let p=0;p<f.length;p++)r[l+p]=f[p]+a;l+=f.length}else{for(let f=0;f<u;f++)r[l+f]=a+f;l+=u}a+=u}const c=new Cn;return c.setAttribute("position",new Te(n,3)),c.setAttribute("normal",new Te(s,3)),c.setAttribute("color",new Te(o,3)),c.setIndex(new Te(r,1)),c}function Qx(i,t,e,n,s,o){const r=new Ue(t,e,n);r.applyMatrix4(o);const a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;r.setAttribute("color",new Te(l,3)),i.push(r)}function na(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;return i.setAttribute("color",new Te(n,3)),i}function Co(i,t,e,n,s,o=null){const r=new Ue(t,e,n);r.applyMatrix4(s),o&&na(r,o),i.push(r)}function tM(i,t,e,n,s,o,r=null){const a=t*.5,l=e*.5,c=s+n,h=new Float32Array([-a,s,l,-a,c,0,-a,s,-l,a,s,-l,a,c,0,a,s,l]),u=new Cn;u.setAttribute("position",new Te(h,3)),u.computeVertexNormals(),u.applyMatrix4(o),r&&na(u,r),i.push(u)}function eM(i,t,e,n,s,o,r,a=null){const l=[[0,e,s],[t,e,o],[t,0,s],[t,-e,o],[0,-e,s],[-t,-e,o],[-t,0,s],[-t,e,o]],c=[];for(let u=0;u<8;u++){const[f,p,_]=l[u],[v,m,d]=l[(u+1)%8];c.push(f,n,p,v,n,m,v,d,m,f,n,p,v,d,m,f,_,p)}const h=new Cn;h.setAttribute("position",new qn(c,3)),h.computeVertexNormals(),h.applyMatrix4(r),a&&na(h,a),i.push(h)}function ed(i,t,e,n,s,o,r,a,l=null){const c=n+o,h=c+r,u=n,f=n+r,p=n+s,_=p+r,v=[[0,e,u,f],[t,e,p,_],[t,0,u,f],[t,-e,p,_],[0,-e,u,f],[-t,-e,p,_],[-t,0,u,f],[-t,e,p,_]],m=[];for(let T=0;T<8;T++){const[C,x,U,I]=v[T],[L,D,b,S]=v[(T+1)%8];m.push(0,h,0,C,I,x,L,S,D),m.push(0,c,0,L,b,D,C,U,x),m.push(C,U,x,L,b,D,L,S,D,C,U,x,L,S,D,C,I,x)}const d=new Cn;d.setAttribute("position",new qn(m,3)),d.computeVertexNormals(),d.applyMatrix4(a),l&&na(d,l),i.push(d)}function Ro(i,t,e,n,s,o=5,r=null){const a=new y().subVectors(e,t),l=a.length();if(l<1e-4)return;const c=new mi(s,n,l,o),h=new y().addVectors(t,e).multiplyScalar(.5),u=new Mi().setFromUnitVectors(new y(0,1,0),a.normalize());c.applyMatrix4(new He().compose(h,u,new y(1,1,1))),r&&na(c,r),i.push(c)}const nM=`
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
`;function sM(i,t){const e=i.points||[];if(e.length<2)return{mesh:null,mat:null};const n=(i.width_u||.28)*.5,s=e.length,o=new Float32Array(s*2*3),r=new Float32Array(s*2*2),a=new Uint16Array((s-1)*6);let l=0;for(let f=0;f<s;f++){const p=e[f],_=e[Math.max(0,f-1)],v=e[Math.min(s-1,f+1)];f>0&&(l+=Math.hypot(p[0]-_[0],p[2]-_[2]));const m=v[0]-_[0],d=v[2]-_[2],T=Math.hypot(m,d)||1,C=-d/T,x=m/T,U=p[0]-C*n,I=p[2]-x*n,L=p[0]+C*n,D=p[2]+x*n,b=t(p[0],p[2]),S=t(p[0]-C*n*.45,p[2]-x*n*.45),F=t(p[0]+C*n*.45,p[2]+x*n*.45),k=Math.max(p[1],b+.042,Math.max(S,F)+.015),N=f*2;if(o[N*3]=U,o[N*3+1]=k,o[N*3+2]=I,o[(N+1)*3]=L,o[(N+1)*3+1]=k,o[(N+1)*3+2]=D,r[N*2]=0,r[N*2+1]=l,r[(N+1)*2]=1,r[(N+1)*2+1]=l,f<s-1){const W=f*6;a[W]=N,a[W+1]=N+1,a[W+2]=N+3,a[W+3]=N,a[W+4]=N+3,a[W+5]=N+2}}const c=new Cn;c.setAttribute("position",new Te(o,3)),c.setAttribute("aUv",new Te(r,2)),c.setIndex(new Te(a,1)),c.computeVertexNormals();const h=new ji({vertexShader:nM,fragmentShader:iM,uniforms:{uTime:{value:0},uFogColor:{value:new Mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Mt("#ffffff")}},transparent:!0,depthWrite:!1,side:Ps,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=new ye(c,h);return u.name="MountainSpring",{mesh:u,mat:h}}const oM=`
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
`;function aM(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new Dr(1,1),s=new I0;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e);let l=0;for(let u=0;u<i.length;u++){const f=i[u];for(let p=0;p<t;p++)o[l*3]=f.x,o[l*3+1]=f.y,o[l*3+2]=f.z,r[l]=(p/t+u*.173%1)%1,a[l]=(u*19+p*37)%97/97,l++}s.setAttribute("aOrigin",new ls(o,3)),s.setAttribute("aPhase",new ls(r,1)),s.setAttribute("aSeed",new ls(a,1)),s.boundingSphere=new Us(new y(0,35,0),340);const c=new ji({vertexShader:oM,fragmentShader:rM,uniforms:{uTime:{value:0},uFogColor:{value:new Mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Mt("#ffffff")}},transparent:!0,depthWrite:!1}),h=new ye(s,c);return h.name="HutChimneySmoke",h.frustumCulled=!1,h.renderOrder=3,{mesh:h,mat:c}}function lM(i,t,e,n=null){const s=new Di;s.name="TrostianLandmarks";const o=[],r=[],a=[],l=[],c=[],h=[],u=[],f=[],p=new Mi,_=new y(1,1,1),v=new He;new y;const m=new cs,d=["#563d2b","#4d3727","#5f4430","#483426"].map(et=>new Mt(et)),T=new Mt("#3d3834"),C=new Mt("#2e2118"),x=new Mt,U=new Mt,I=i.huts||[];for(let et=0;et<I.length;et++){const Q=I[et],[gt,,Tt]=Q.pos,Dt=e(gt,Tt),Gt=Q.length_u,pt=Q.width_u,kt=Q.height_u,P=Q.yaw||0;x.copy(d[et%d.length]),U.copy(x).multiplyScalar(.86);const J=new He().compose(new y(gt,Dt,Tt),p.setFromAxisAngle(new y(0,1,0),P),_),mt=(te,_t,Rt,ie,Zt,jt,ue,fe=0,Se=0,O=0,Ot=null)=>{m.set(fe,Se,O,"YXZ"),v.compose(new y(_t,Rt,ie),new Mi().setFromEuler(m),_),v.premultiply(J),Co(te,Zt,jt,ue,v,Ot)};if(Q.roof_style==="inverted"){mt(o,0,-.24,0,Gt*1.02,.58,pt*1.02,0,0,0,T),mt(o,0,kt*.5+.03,0,Gt*.96,kt,pt*.96,0,0,0,x);const te=Gt*.48,_t=pt*.48,Rt=1.18,ie=te*Rt,Zt=_t*Rt,jt=kt+.02,ue=.32,fe=.09,Se=1/Rt,O=jt+(1-Se)*fe,Ot=O+Se*ue;eM(o,te,_t,kt+.02,O,Ot,J,x),ed(o,ie,Zt,jt-.01,ue,fe,.045,J,U),ed(a,ie*1.03,Zt*1.03,jt+.032,ue,fe,.058,J);const ot=.46,xt=.36,qt=pt*.72,ee=Gt*.48+ot*.5-.03,Me=-pt*.08,Oe=.26,hn=(ot+.12)/Math.cos(Oe),Be=xt+.05;mt(o,ee,-.22,Me,ot*1.04,.56,qt*1.04,0,0,0,T),mt(o,ee,xt*.5+.03,Me,ot,xt,qt,0,0,0,x),mt(o,ee+.02,Be,Me,hn,.036,qt*1.12,0,0,-Oe,U),mt(a,ee+.02,Be+.036,Me,hn*1.04,.05,qt*1.14,0,0,-Oe);const gn=kt*.68+.03;for(const un of[-Gt*.31,-Gt*.15])mt(l,un,gn,pt*.485,.17,.14,.02);for(const un of[Gt*.11,Gt*.24,Gt*.37])mt(l,un,gn,pt*.485,.11,.11,.02);for(const un of[-Gt*.28,0,Gt*.28])mt(l,un,gn,-pt*.485,.15,.13,.02);mt(o,-Gt*.25,kt*.26+.03,pt*.485,.38,kt*.46,.03,0,0,0,C),mt(o,ee,xt*.38+.03,Me+qt*.505,.14,xt*.68,.025,0,0,0,C);const Sn=Gt*.24,On=-pt*.2,In=Math.abs(Sn)/ie,We=Math.abs(On)/Zt,ii=jt+(1-Math.max(In,We))*fe+Math.min(In,We)*ue+.16;mt(r,Sn,ii,On,.065,.28,.065),Q.has_smoke!==!1&&f.push(new y(Sn,ii+.16,On).applyMatrix4(J));continue}mt(o,0,-.22,0,Gt*1.02,.56,pt*1.02,0,0,0,T),mt(o,0,kt*.5+.03,0,Gt*.96,kt,pt*.96,0,0,0,x);const At=.5,ft=pt*.62,wt=Math.sin(At)*ft*.5,it=Math.cos(At)*ft*.5,E=kt+.02+wt;tM(o,Gt*.96,pt*.96,wt*1.9,kt+.02,J,x),mt(o,0,E,-it,Gt*1.12,.04,ft,-At,0,0,U),mt(o,0,E,it,Gt*1.12,.04,ft,At,0,0,U),mt(a,0,E+.038,-it,Gt*1.14,.055,ft*1.04,-At,0,0),mt(a,0,E+.038,it,Gt*1.14,.055,ft*1.04,At,0,0),mt(a,0,kt+.05+wt*2,0,Gt*1.14,.055,.1);const M=Math.min(.18,Gt*.22),G=Math.min(.16,kt*.34),$=kt*.55+.03,rt=Gt>1.1?2:1;for(let te=0;te<rt;te++){const _t=rt===1?Gt*.18:te===0?-Gt*.24:Gt*.24;mt(l,_t,$,pt*.485,M,G,.02),mt(l,_t,$,-pt*.485,M,G,.02)}const K=rt===2?0:-Gt*.18;mt(o,K,kt*.34+.03,pt*.485,Math.min(.16,Gt*.18),kt*.58,.025,0,0,0,C);const It=Gt*.22,tt=E+wt+.1,Ct=-pt*.14;mt(r,It,tt,Ct,.065,.28,.065),Q.has_smoke!==!1&&f.push(new y(It,tt+.16,Ct).applyMatrix4(J))}const L=i.mid_station;if(L!=null&&L.platform_pos||L!=null&&L.board_pos){const[et,,Q]=L.platform_pos||L.board_pos,gt=L.platform_width_u||1,Tt=L.platform_depth_u||.72,Dt=.48,Gt=L.platform_yaw??.29,pt=e(et,Q)+.14,kt=new Ue(gt,Dt,Tt),P=zx(n),J=new ye(kt,P);J.name="MidStationPlatform",J.position.set(et,pt-Dt*.5,Q),J.rotation.y=Gt,J.castShadow=!0,J.receiveShadow=!0,s.add(J)}if(i.radio_tower){const et=i.radio_tower,[Q,,gt]=et.pos,Tt=e(Q,gt),Dt=et.height_u||5,Gt=et.base_half_u||.34,pt=.09,kt=6,P=(wt,it,E)=>{const M=ae.lerp(Gt,pt,wt);return new y(Q+it*M,Tt+wt*Dt,gt+E*M)},J=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[wt,it]of J){const E=new y(Q+wt*(Gt+.03),Tt-.35,gt+it*(Gt+.03)),M=P(1,wt,it);Ro(c,E,M,.032,.02,5)}for(let wt=0;wt<kt;wt++){const it=wt/kt,E=(wt+1)/kt;for(let M=0;M<4;M++){const[G,$]=J[M],[rt,K]=J[(M+1)%4],It=P(it,G,$),tt=P(it,rt,K),Ct=P(E,G,$),te=P(E,rt,K);Ro(c,Ct,te,.016,.016,4),Ro(c,It,te,.012,.012,4),Ro(c,tt,Ct,.012,.012,4)}}for(const wt of[.78,.94]){const it=Tt+Dt*wt,E=ae.lerp(Gt,pt,wt)*2.55;v.makeTranslation(Q,it,gt),Co(c,E,.03,E,v);const M=wt>.9?4:3;for(let G=0;G<M;G++){const $=G/M*Math.PI*2+wt,rt=E*.52;v.compose(new y(Q+Math.cos($)*rt,it+.14,gt+Math.sin($)*rt),p.setFromAxisAngle(new y(0,1,0),-$),_),Co(h,.04,.24,.08,v)}}Ro(c,new y(Q,Tt+Dt,gt),new y(Q,Tt+Dt+.68,gt),.018,.008,5),v.makeTranslation(Q+.56,Tt+.12,gt+.36),Co(c,.38,.34,.32,v);const mt=new ea(.036,8,6),At=new bn({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),ft=new ye(mt,At);ft.position.set(Q,Tt+Dt+.69,gt),s.add(ft),s.userData.beaconMat=At}if(i.bridge){const et=i.bridge,Q=new y(...et.p0),gt=new y(...et.p1),Tt=new y().subVectors(gt,Q),Dt=Math.hypot(Tt.x,Tt.z),Gt=new y(Tt.x/Dt,0,Tt.z/Dt),pt=new y(-Gt.z,0,Gt.x),kt=Math.atan2(Gt.x,Gt.z),P=et.width_u||.3,J=P*.5,mt=Math.max(Q.y,gt.y),At=new y((Q.x+gt.x)*.5,mt,(Q.z+gt.z)*.5),ft=new Mi().setFromAxisAngle(new y(0,1,0),kt),wt=new Mt("#5c4330");v.compose(new y(At.x,mt,At.z),ft,_),Co(o,P,.055,Dt,v,wt),v.compose(new y(At.x,mt+.042,At.z),ft,_),Co(a,P*.88,.032,Dt,v);const it=(M,G=0,$=0)=>new y(ae.lerp(Q.x,gt.x,M)+pt.x*G,mt+$,ae.lerp(Q.z,gt.z,M)+pt.z*G),E=.14;for(const M of[-1,1]){const G=M*(J-.014);for(let $=0;$<5;$++){const rt=.06+$/4*.88;Ro(o,it(rt,G,-.02),it(rt,G,E),.013,.013,4,wt)}Ro(o,it(.06,G,E),it(.94,G,E),.012,.012,4,wt)}}const D=[],b=[],S=[],F=new Mt,k=i.cars||[];for(let et=0;et<k.length;et++){const Q=k[et],gt=et===1||et===2,[Tt,,Dt]=Q.pos,Gt=Q.yaw||0,pt=Q.length_u||.45,kt=Q.width_u||.19,P=Q.height_u||.18,J=Math.sin(Gt),mt=Math.cos(Gt),At=mt,ft=-J,wt=e(Tt,Dt),it=e(Tt+J*.18,Dt+mt*.18),E=e(Tt-J*.18,Dt-mt*.18),M=e(Tt+At*.08,Dt+ft*.08),G=e(Tt-At*.08,Dt-ft*.08),$=Math.atan2(E-it,.36),rt=Math.atan2(M-G,.16),K=Math.max(wt,.5*(it+E),.5*(G+M));m.set($,Gt,rt,"YXZ");const It=new He().compose(new y(Tt,K,Dt),p.setFromEuler(m),_),tt=(ie,Zt,jt,ue,fe,Se,O,Ot=!1)=>{v.makeTranslation(Zt,jt,ue),v.premultiply(It),Ot?Qx(ie,fe,Se,O,F,v):Co(ie,fe,Se,O,v)},Ct=gt?D:u,te=gt?b:r,_t=gt?S:l;F.set(Q.color||"#4a5d42"),tt(Ct,0,P*.42,0,kt,P*.48,pt,!0),tt(Ct,0,P*.8,-pt*.07,kt*.88,P*.38,pt*.54,!0),tt(te,0,P*.78,-pt*.07,kt*.9,P*.24,pt*.5);const Rt=P*.36;for(const ie of[-1,1])for(const Zt of[-1,1])tt(te,ie*(kt*.46),Rt*.44,Zt*(pt*.31),kt*.14,Rt,Rt*1.15);tt(a,0,P*1.005,-pt*.07,kt*.82,.018,pt*.48);for(const ie of[-1,1])tt(_t,ie*(kt*.32),P*.44,pt*.505,kt*.18,P*.14,.015)}if(o.length>0){const et=new bn({color:16777215,vertexColors:!0,roughness:.86,metalness:.02}),Q=new ye(rc(o),et);Q.castShadow=!0,Q.receiveShadow=!0,s.add(Q)}let N=null;if(r.length>0){N=new bn({color:2959654,roughness:.88,metalness:.12});const et=new ye(Ao(r),N);et.castShadow=!0,et.receiveShadow=!0,s.add(et)}let W=null;if(a.length>0){const et=new bn({color:15857404,roughness:.62,metalness:.02});W=new ye(Ao(a),et),W.castShadow=!0,W.receiveShadow=!0,s.add(W)}let Z=null;if(l.length>0){Z=new bn({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3});const et=new ye(Ao(l),Z);s.add(et)}if(c.length>0){const et=t||new bn({color:8423826,roughness:.62,metalness:.45}),Q=new ye(Ao(c),et);Q.castShadow=!0,Q.receiveShadow=!0,s.add(Q)}if(h.length>0){const et=new bn({color:13357786,roughness:.45,metalness:.2}),Q=new ye(Ao(h),et);Q.castShadow=!0,s.add(Q)}let H=null;if(u.length>0){H=new bn({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const et=new ye(rc(u),H);et.castShadow=!0,et.receiveShadow=!0,s.add(et)}const nt=new Di;if(nt.name="WinterOnlyCars",D.length>0&&H){const et=new ye(rc(D),H);et.castShadow=!0,et.receiveShadow=!0,nt.add(et)}if(b.length>0&&N){const et=new ye(Ao(b),N);et.castShadow=!0,et.receiveShadow=!0,nt.add(et)}if(S.length>0&&Z){const et=new ye(Ao(S),Z);nt.add(et)}s.add(nt);let X=null;if(i.stream){const et=sM(i.stream,e);et.mesh&&(s.add(et.mesh),X=et.mat)}let j=null,vt=null;if(f.length>0){const et=aM(f);et.mesh&&(s.add(et.mesh),vt=et.mesh,j=et.mat)}function Ut(et){if(X&&(X.uniforms.uTime.value=et),j&&(j.uniforms.uTime.value=et),s.userData.beaconMat){const Q=.7+1.3*Math.max(0,Math.sin(et*2.8));s.userData.beaconMat.emissiveIntensity=Q}}function $t(et){Z&&(Z.emissiveIntensity=et)}function le(et,Q){X&&(et&&X.uniforms.uFogColor.value.copy(et),Q&&X.uniforms.uTint.value.copy(Q)),j&&(et&&j.uniforms.uFogColor.value.copy(et),Q&&j.uniforms.uTint.value.copy(Q))}function ut(et){W&&(W.visible=!!et)}function Ht(et){const Q=et==="summer";vt&&(vt.visible=!Q),nt.visible=!Q}return{group:s,updateLandmarks:Ut,setNightGlow:$t,setTimeColors:le,setSnowVisible:ut,setSeason:Ht}}function cM(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function hM(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function nd(i,t,e){return i+hM(t-i)*e}function Ha(i,t,e,n,s,o){const r=new Di;r.position.set(e,s,n);const a=o?.054:.058,l=new Ue(.028,a,o?.03:.038);l.translate(0,-a*.5,0);const c=new ye(l,i);c.castShadow=!0,c.receiveShadow=!0,r.add(c);const h=new Di;h.position.set(0,-a,o?0:-.004),r.add(h);const u=o?.048:.05,f=new Ue(.022,u,.024);f.translate(0,-u*.5,0);const p=new ye(f,t);p.castShadow=!0,p.receiveShadow=!0,h.add(p);const _=new Ue(.025,.016,.034);_.translate(0,-u-.004,.008);const v=new ye(_,t);return v.castShadow=!0,h.add(v),{hip:r,knee:h,meshes:[c,p,v]}}function uM(){const i=new Di;i.name="MountainDog";const t=new bn({color:"#b87c3c",roughness:.78,metalness:.03}),e=new bn({color:"#4b311d",roughness:.8,metalness:.03}),n=new bn({color:"#e0c294",roughness:.82,metalness:.02}),s=new bn({color:"#121114",roughness:.45,metalness:.08}),o=new bn({color:"#8c1f1f",roughness:.55,metalness:.08}),r=new ta({colorWrite:!1,depthWrite:!1}),a=.108,l=new Di;l.position.set(0,a,0),i.add(l);const c=[],h=kt=>(kt.castShadow=!0,kt.receiveShadow=!0,c.push(kt),kt),u=new ye(new ea(.24,8,6),r);u.position.set(0,.035,.01),l.add(u),c.push(u);const f=new Ue(.098,.086,.132),p=h(new ye(f,t));p.position.set(0,.006,.048),l.add(p);const _=new Ue(.09,.07,.052),v=h(new ye(_,n));v.position.set(0,-.005,.098),l.add(v);const m=new Ue(.084,.076,.122),d=h(new ye(m,t));d.position.set(0,.008,-.058),l.add(d);const T=new Ue(.092,.02,.142),C=h(new ye(T,e));C.position.set(0,.044,-.008),l.add(C);const x=new Di;x.position.set(0,.038,.096),l.add(x);const U=new mi(.034,.046,.068,6);U.rotateX(.42);const I=h(new ye(U,t));I.position.set(0,.022,.015),x.add(I);const L=new mi(.039,.042,.018,7);L.rotateX(.42);const D=h(new ye(L,o));D.position.set(0,.02,.016),x.add(D);const b=new Ue(.07,.06,.072),S=h(new ye(b,t));S.position.set(0,.06,.038),x.add(S);const F=new Ue(.042,.022,.06),k=h(new ye(F,n));k.position.set(0,.042,.088),x.add(k);const N=new Ue(.04,.022,.058),W=h(new ye(N,e));W.position.set(0,.056,.088),x.add(W);const Z=h(new ye(new Ue(.021,.016,.016),s));Z.position.set(0,.056,.118),x.add(Z);const H=new Rs(.022,.056,3);H.scale(1,1,.45),H.rotateZ(.2),H.rotateX(.14);const nt=h(new ye(H,t));nt.position.set(-.025,.11,.03),x.add(nt);const X=new Rs(.013,.026,3);X.scale(1,1,.45),X.rotateZ(.2),X.rotateX(.14);const j=h(new ye(X,e));j.position.set(-.029,.126,.032),x.add(j);const vt=new Rs(.022,.056,3);vt.scale(1,1,.45),vt.rotateZ(-.2),vt.rotateX(.14);const Ut=h(new ye(vt,t));Ut.position.set(.025,.11,.03),x.add(Ut);const $t=new Rs(.013,.026,3);$t.scale(1,1,.45),$t.rotateZ(-.2),$t.rotateX(.14);const le=h(new ye($t,e));le.position.set(.029,.126,.032),x.add(le);const ut=new Di;ut.position.set(0,.032,-.112),l.add(ut);const Ht=new Rs(.022,.105,5);Ht.rotateX(-Math.PI*.5+.55),Ht.translate(0,.025,-.042);const et=h(new ye(Ht,t));ut.add(et);const Q=new Rs(.015,.046,5);Q.rotateX(-Math.PI*.5+.72),Q.translate(0,.052,-.088);const gt=h(new ye(Q,e));ut.add(gt);const Tt=Ha(t,n,-.036,.08,-.012,!0),Dt=Ha(t,n,.036,.08,-.012,!0),Gt=Ha(t,n,-.033,-.084,-.01,!1),pt=Ha(t,n,.033,-.084,-.01,!1);for(const kt of[Tt,Dt,Gt,pt])l.add(kt.hip),c.push(...kt.meshes);return{root:i,bodyPivot:l,headPivot:x,tailPivot:ut,legs:{fl:Tt,fr:Dt,bl:Gt,br:pt},pickableMeshes:c,baseBodyY:a}}function dM({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:r=null}){var Gt,pt,kt;const l=new Map,c=(P,J)=>P+2048<<14^J+2048;if(n&&n.length>=3)for(let P=0;P<n.length;P+=3){const J=n[P],mt=n[P+1],At=Math.max(.24,n[P+2]*.56),ft=Math.floor(J/2),wt=Math.floor(mt/2),it=c(ft,wt);let E=l.get(it);E||(E=[],l.set(it,E)),E.push({x:J,z:mt,r:At})}const h=[];if(e!=null&&e.huts)for(const P of e.huts){if(!P.pos)continue;const J=Math.hypot(P.length_u||1,P.width_u||.7)*.5+.28;h.push({x:P.pos[0],z:P.pos[2],r:J})}if((Gt=e==null?void 0:e.radio_tower)!=null&&Gt.pos){const P=e.radio_tower.pos;h.push({x:P[0],z:P[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((pt=e==null?void 0:e.mid_station)!=null&&pt.board_pos){const P=e.mid_station.board_pos;h.push({x:P[0],z:P[2],r:.65})}if(t)for(const P of t)for(const J of P.pylons||[])J.pos&&h.push({x:J.pos[0],z:J.pos[2],r:J.is_station?.65:.34});function u(P,J,mt=.2){const At=Math.floor(P/2),ft=Math.floor(J/2);for(let wt=-1;wt<=1;wt++)for(let it=-1;it<=1;it++){const E=l.get(c(At+wt,ft+it));if(E)for(let M=0;M<E.length;M++){const G=E[M];if(Math.hypot(P-G.x,J-G.z)<G.r+mt)return!1}}for(let wt=0;wt<h.length;wt++){const it=h[wt];if(Math.hypot(P-it.x,J-it.z)<it.r+mt)return!1}return!0}const f=[];for(const P of t||[]){const J=P.id===1?!$c.CENTER_1:P.id===8?!$c.CENTER_2:!!P.inactive;if(P.type!=="chair_lift"&&P.type!=="rope_tow"&&!J&&P.bot_3&&f.push(new y(P.bot_3[0],P.bot_3[1],P.bot_3[2])),(kt=P.mid_station)!=null&&kt.board_pos){const mt=P.mid_station.board_pos;f.push(new y(mt[0],mt[1],mt[2]))}}const p=[];for(const P of(i==null?void 0:i.routes)||[]){if(P.from_lift!==1&&P.to_lift!==1)continue;const J=P.points||[];for(let mt=0;mt<J.length;mt+=2){const At=J[mt];if(At[1]>=55.5&&At[0]>=-80.5&&At[0]<=-60&&At[2]>=50&&At[2]<=63){const ft=mt>0?J[mt-1]:J[Math.min(J.length-1,mt+1)],wt=mt+1<J.length?J[mt+1]:At,it=wt[0]-ft[0],E=wt[2]-ft[2],M=Math.hypot(it,E)||1,G=-E/M,$=it/M,rt=At[3]??.24,K=At[4]??rt,It=[0];(rt>.6||K>.6)&&It.push(-Math.min(rt*.55,1.4),Math.min(K*.55,1));for(const tt of It){const Ct=At[0]+G*tt,te=At[2]+$*tt,_t=s(Ct,te);_t>=55.5&&u(Ct,te,.25)&&p.push(new y(Ct,_t,te))}}}}if(p.length===0){const P=s(-69,56.8);p.push(new y(-69,P,56.8))}let _=p[0],v=1/0;for(const P of p){const J=(P.x+71.5)*(P.x+71.5)+(P.z-57.5)*(P.z-57.5);J<v&&(v=J,_=P)}const m=uM(),d=_.clone();d.y=s(d.x,d.z),m.root.position.copy(d);const T=1.22,C=T*.25,x=T*.5,U=4,I=6,L=7.5;let D="PATROLLING",b=C,S=1.2,F=0,k=0,N=0,W=0,Z=0,H=p[Math.floor(Math.random()*p.length)].clone(),nt=0,X=0,j=null;const vt=new y;function Ut(P,J,mt=null){let At=null,ft=J*J;for(let wt=0;wt<P.length;wt++){const it=P[wt];if(it===mt||it.state!=="SKIING"||it.isGhost)continue;const E=it.pos.x-d.x,M=it.pos.z-d.z,G=E*E+M*M;G<ft&&(ft=G,At=it)}return At}function $t(){let P=p[Math.floor(Math.random()*p.length)];for(let J=0;J<6;J++){const mt=p[Math.floor(Math.random()*p.length)];if(mt.distanceToSquared(d)>4){P=mt;break}}H.copy(P),X=0}function le(){if(d.y<25.5)return!0;for(let P=0;P<f.length;P++){const J=f[P],mt=d.x-J.x,At=d.z-J.z;if(mt*mt+At*At<L*L)return!0}return!1}function ut(P,J){let mt=P-d.x,At=J-d.z;const ft=Math.hypot(mt,At)||1;let wt=mt/ft,it=At/ft,E=0,M=0;const G=(It,tt,Ct)=>{const te=d.x-It,_t=d.z-tt,Rt=Math.hypot(te,_t)||.001,ie=Ct+.16,Zt=ie+.85;if(Rt<Zt){const jt=te/Rt,ue=_t/Rt,fe=Math.pow((Zt-Rt)/(Zt-ie+.25),1.6)*2.2,Se=-ue,O=jt,Ot=Se*wt+O*it>=0?1:-1;E+=jt*fe+Se*Ot*fe*1.15,M+=ue*fe+O*Ot*fe*1.15}},$=Math.floor(d.x/2),rt=Math.floor(d.z/2);for(let It=-1;It<=1;It++)for(let tt=-1;tt<=1;tt++){const Ct=l.get(c($+It,rt+tt));if(Ct)for(let te=0;te<Ct.length;te++)G(Ct[te].x,Ct[te].z,Ct[te].r)}for(let It=0;It<h.length;It++)G(h[It].x,h[It].z,h[It].r);wt+=E,it+=M;const K=Math.hypot(wt,it)||1;return[wt/K,it/K]}function Ht(){const P=(At,ft,wt)=>{const it=d.x-At,E=d.z-ft,M=Math.hypot(it,E),G=wt+.12;if(M<G){const $=M>1e-4?it/M:1,rt=M>1e-4?E/M:0;d.x=At+$*G,d.z=ft+rt*G}},J=Math.floor(d.x/2),mt=Math.floor(d.z/2);for(let At=-1;At<=1;At++)for(let ft=-1;ft<=1;ft++){const wt=l.get(c(J+At,mt+ft));if(wt)for(let it=0;it<wt.length;it++)P(wt[it].x,wt[it].z,wt[it].r)}for(let At=0;At<h.length;At++)P(h[At].x,h[At].z,h[At].r)}function et(P,J,mt){if(!r||!mt)return;const At=d.x-mt.x,ft=d.y-mt.y,wt=d.z-mt.z,it=r.maxDist;if(At*At+ft*ft+wt*wt>it*it)return;const E=.72+.72*Math.max(0,Math.sin(k)),M=Math.min(1.45,b/T*1.25*E);Z+=P*(42+110*M),Z>14&&(Z=14);const G=Math.floor(Z);if(G<=0)return;Z-=G;const $=Math.sin(S),rt=Math.cos(S),K=rt,It=-$,tt=Math.cos(F),Ct=Math.sin(F),te=-tt*$,_t=Ct,Rt=-tt*rt;for(let ie=0;ie<G;ie++){const Zt=(ie+.5)/G,jt=b*P*Zt,ue=J-P*Zt,fe=.065+(Math.random()-.5)*.03,O=((ie&1)===0?-.045:.045)+(Math.random()-.5)*.045,Ot=d.x+$*fe+te*jt+K*O,ot=d.z+rt*fe+Rt*jt+It*O,xt=s(Ot,ot)+.012+Math.random()*.016,qt=.24+Math.random()*.22+.24*M,ee=(Math.random()-.5)*.1,Me=te*qt+K*ee,Oe=_t*qt+.06+Math.random()*.05,hn=Rt*qt+It*ee,Be=.058+.048*Math.min(1.2,M),gn=.36+.36*Math.min(1.2,M),Sn=Math.min(.56,.26+.26*M);r.emit(Ot,xt,ot,Me,Oe,hn,Be,gn,Sn,ue)}}function Q(P,J,mt){const At=Math.min(1,mt/T),wt=D==="CHASING"&&At>.35?1:0,it=D==="FORCE_RETURN"?1:0;N+=(wt-N)*Math.min(1,P*7),W+=(it-W)*Math.min(1,P*6);const E=ae.lerp(7.5,16.5,N+W*.35);mt>.02&&(k+=P*E*(.45+.75*At));const M=cM(.02,.12,mt),G=(1-N)*Math.min(1,mt/Math.max(.05,C))*M,$=N*M,rt=Math.max(0,Math.sin(k))*.088*$,K=Math.abs(Math.sin(k*2))*.012*G*(1-W*.3),It=Math.abs(Math.sin(k))*.024*W*(1-$);m.bodyPivot.position.y=m.baseBodyY+rt+K+It;const tt=-Math.cos(k)*.25*$;m.bodyPivot.rotation.x=tt;const Ct=D==="PATROLLING"?.16+Math.sin(J*2.1)*.06:0;m.headPivot.rotation.x=-tt*.62+Ct,m.headPivot.rotation.y=D==="PATROLLING"?Math.sin(J*1.4)*.14:0;const te=D==="CHASING"?13:4.5,_t=D==="CHASING"?.42:.2;m.tailPivot.rotation.y=Math.sin(J*te)*_t,m.tailPivot.rotation.x=ae.lerp(.15,-.28,$)+Math.sin(k)*.18*$;const Rt={fl:k,br:k+.35,fr:k+Math.PI,bl:k+Math.PI+.35},ie={fl:k,fr:k+.48,bl:k+Math.PI+.15,br:k+Math.PI+.62},Zt=(jt,ue,fe)=>{const Se=Rt[ue],O=ie[ue],Ot=Math.sin(Se)*(W>.3?.52:.36)*G,ot=Math.sin(O)*.88*$;jt.hip.rotation.x=-(Ot+ot);const xt=Math.max(0,Math.cos(Se))*.45*G,qt=Math.max(0,Math.cos(O))*(fe?.85:.72)*$;jt.knee.rotation.x=fe?xt+qt:-(xt*.7+qt*.6)};Zt(m.legs.fl,"fl",!0),Zt(m.legs.fr,"fr",!0),Zt(m.legs.bl,"bl",!1),Zt(m.legs.br,"br",!1)}function gt(P,J,mt,At=null){let ft=C,wt=H.x,it=H.z,E=2;if(D==="PATROLLING"){const It=Ut(mt,U);if(It)j=It,D="CHASING",nt=0;else{ft=C,X+=P;const tt=Math.hypot(H.x-d.x,H.z-d.z),Ct=Math.max(18,tt/C+10);nt>0?(nt-=P,ft=0):(tt<.5||X>Ct)&&(nt=.4+Math.random()*.9,$t(),ft=0)}}if(D==="CHASING")if(E=2.8,le())j=null,D="FORCE_RETURN",$t();else if(!j||j.state==="RIDING"||j.state==="QUEUE"||j.state==="QUEUE_MID")j=null,D="PATROLLING",$t();else{const It=Math.hypot(j.pos.x-d.x,j.pos.z-d.z);if(It>I)j=null,D="PATROLLING",$t();else if(j.state==="RESTING"||j.state==="BRAKING"){const tt=Ut(mt,U,j);tt?(j=tt,ft=T,wt=tt.pos.x+Math.sin(tt.yaw)*.35,it=tt.pos.z+Math.cos(tt.yaw)*.35):It<=.72?(ft=0,wt=j.pos.x,it=j.pos.z):(ft=It>1.2?T*.65:C*1.4,wt=j.pos.x,it=j.pos.z)}else ft=It<.55?T*.55:T,wt=j.pos.x+Math.sin(j.yaw)*.35,it=j.pos.z+Math.cos(j.yaw)*.35}if(D==="FORCE_RETURN"){ft=x,E=2.2;const It=Math.hypot(H.x-d.x,H.z-d.z);X+=P,(It<1.2||X>95)&&(D="PATROLLING",$t()),wt=H.x,it=H.z}if(b<ft?b=Math.min(ft,b+P*E):b=Math.max(ft,b-P*Math.max(E,3)),b>.015){const[It,tt]=ut(wt,it),Ct=Math.atan2(It,tt);S=nd(S,Ct,Math.min(1,P*(D==="CHASING"?9.5:6))),d.x+=Math.sin(S)*b*P,d.z+=Math.cos(S)*b*P,Ht()}else if(D==="CHASING"&&j){const It=Math.atan2(j.pos.x-d.x,j.pos.z-d.z);S=nd(S,It,Math.min(1,P*6))}d.y=s(d.x,d.z);const M=Math.sin(S),G=Math.cos(S),$=s(d.x+M*.16,d.z+G*.16),rt=s(d.x-M*.16,d.z-G*.16),K=Math.atan2(rt-$,.32);F+=(K-F)*Math.min(1,P*10),o(d.x,d.z,vt),m.root.position.copy(d),m.root.rotation.order="YXZ",m.root.rotation.set(F,S,0),Q(P,J,b),D==="CHASING"&&b>T*.45&&et(P,J,At)}function Tt(){return D==="CHASING"&&j?j.state!=="SKIING"&&b<.08?`Waiting by Skier #${j.id+1}`:`Chasing Skier #${j.id+1}`:D==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function Dt(){return{state:D,speed:b,speedPct:Math.round(b/T*100),pos:d.toArray(),preyId:j?j.id:null,preyDist:j?Math.hypot(j.pos.x-d.x,j.pos.z-d.z):null}}return{group:m.root,pos:d,get yaw(){return S},pickableMeshes:m.pickableMeshes,update:gt,getStatusText:Tt,getStateSummary:Dt}}function fM(i){const t=i?4:5,e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(r*2.3+.7)));e.push(Math.sin(a)*c,-.18,Math.cos(a)*c)}for(let r=0;r<t;r++){const a=r/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(r*2.7+1.1)));e.push(Math.sin(a)*c,.5,Math.cos(a)*c)}const s=t*2;e.push(0,1,0);for(let r=0;r<t;r++){const a=(r+1)%t,l=r,c=a,h=t+r,u=t+a;n.push(l,c,u),n.push(l,u,h),n.push(h,u,s)}const o=new Cn;return o.setAttribute("position",new qn(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function pM(){const i={value:0},t=new bn({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function ac(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function fr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function mM(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-8){const _=i-e,v=t-n;return _*_+v*v}const c=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l)),h=e+r*c,u=n+a*c,f=i-h,p=t-u;return f*f+p*p}function gM({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,widthU:s,heightU:o,sampleTerrainY:r,sampleTerrainNormal:a=null,isMobile:l=!1}){var et,Q;const c=i.naturalWidth||i.width||1180,h=i.naturalHeight||i.height||1025,u=ac(i,c,h),f=ac(t,c,h),p=ac(e,c,h),_=((n==null?void 0:n.huts)||[]).map(gt=>({x:gt.pos[0],z:gt.pos[2],r2:Math.pow(Math.hypot(gt.length_u||1,gt.width_u||.7)*.56+.18,2)})),v=((et=n==null?void 0:n.stream)==null?void 0:et.points)||[],m=Math.pow((((Q=n==null?void 0:n.stream)==null?void 0:Q.width_u)||.28)*.5+.18,2),d=(gt,Tt)=>{for(let Dt=0;Dt<_.length;Dt++){const Gt=_[Dt],pt=gt-Gt.x,kt=Tt-Gt.z;if(pt*pt+kt*kt<Gt.r2)return!0}for(let Dt=0;Dt<v.length-1;Dt++){const Gt=v[Dt],pt=v[Dt+1];if(mM(gt,Tt,Gt[0],Gt[2],pt[0],pt[2])<m)return!0}return!1},T=8,C=8,x=s*.5,U=o*.5,I=s/T,L=o/C,D=Array.from({length:T*C},(gt,Tt)=>({id:`shrub_chunk_${Tt%T}_${Math.floor(Tt/T)}`,items:[],bounds:new Is})),b=l?1.8:1.25,S=Math.floor((s-2)/b),F=Math.floor((o-2)/b);for(let gt=0;gt<F;gt++)for(let Tt=0;Tt<S;Tt++){const Dt=(fr(Tt,gt)-.5)*b*.9,Gt=(fr(Tt+97,gt+53)-.5)*b*.9,pt=-x+1+(Tt+.5)*b+Dt,kt=-U+1+(gt+.5)*b+Gt,P=Math.max(0,Math.min(c-1,Math.round((pt/s+.5)*(c-1)))),mt=(Math.max(0,Math.min(h-1,Math.round((kt/o+.5)*(h-1))))*c+P)*4;if(f[mt+1]>71||f[mt+2]>199||p[mt]>20)continue;const At=u[mt],ft=u[mt+1],wt=u[mt+2];if((2*ft-At-wt)/(At+ft+wt+.001)<=.12||ft<=At+14)continue;const E=.5+.25*Math.sin(pt*.23+kt*.17)+.25*Math.cos(pt*.37-kt*.29+1.4),M=Math.max(-.08,Math.min(.12,(.45-(At+ft+wt)/765)*.4));if(E+M<=.46||d(pt,kt))continue;const G=Math.max(0,Math.min(T-1,Math.floor((pt+x)/I))),$=Math.max(0,Math.min(C-1,Math.floor((kt+U)/L))),rt=r(pt,kt),K=fr(Tt*3+11,gt*5+17),It=fr(Tt*7+29,gt*2+41),tt=fr(Tt*5+61,gt*11+73),Ct=fr(Tt*13+3,gt*17+9)*Math.PI*2,te=.165+It*.12,_t=.082+K*.06,Rt=D[$*T+G];Rt.items.push({x:pt,y:rt,z:kt,rad:te,ht:_t,yaw:Ct,r:At,g:ft,b:wt,cRand:tt}),Rt.bounds.expandByPoint(new y(pt-te,rt-.05,kt-te)),Rt.bounds.expandByPoint(new y(pt+te,rt+_t+.05,kt+te))}const k=fM(l),N=pM(),W=new Di;W.name="BilberryShrubs",W.visible=!1;const Z=new gi,H=new y(0,1,0),nt=new y(0,1,0),X=new Mi,j=new Mi,vt=new Mt,Ut=new Mt("#234729"),$t=[];let le=0;for(const gt of D){const Tt=gt.items.length;if(Tt===0)continue;le+=Tt;const Dt=new ei(k,N,Tt);Dt.name=gt.id,Dt.castShadow=!1,Dt.receiveShadow=!0,Dt.frustumCulled=!1;for(let Gt=0;Gt<Tt;Gt++){const pt=gt.items[Gt];Z.position.set(pt.x,pt.y-.008,pt.z),a?(a(pt.x,pt.z,nt),X.setFromUnitVectors(H,nt),j.setFromAxisAngle(H,pt.yaw),Z.quaternion.copy(X).multiply(j)):Z.rotation.set(0,pt.yaw,0),Z.scale.set(pt.rad,pt.ht,pt.rad*(.86+pt.cRand*.28)),Z.updateMatrix(),Dt.setMatrixAt(Gt,Z.matrix),vt.setRGB(pt.r/255,pt.g/255,pt.b/255,Vi),vt.lerp(Ut,.1+pt.cRand*.08),vt.multiplyScalar(.84+pt.cRand*.14),Dt.setColorAt(Gt,vt)}Dt.instanceMatrix.needsUpdate=!0,Dt.instanceColor&&(Dt.instanceColor.needsUpdate=!0),W.add(Dt),$t.push({id:gt.id,mesh:Dt,count:Tt,bounds:gt.bounds.clone().expandByScalar(.25)})}function ut(gt){const Tt=Math.max(0,Math.min(1,gt));N.userData.shrubScaleUniform.value=Tt,W.visible=Tt>.001}function Ht(gt){if(W.visible)for(let Tt=0;Tt<$t.length;Tt++){const Dt=$t[Tt];Dt.mesh.visible=gt.isBoxInVisualView(Dt.bounds)}}return{group:W,shrubMat:N,chunks:$t,totalShrubs:le,setGrowth:ut,updateVisibility:Ht}}function _M(i){if(i){const _=new Rs(1,1,5,1,!0);return _.translate(0,.5,0),_}const t=new Rs(1,.72,5,1,!0);t.translate(0,.36,0);const e=new Rs(.68,.56,5,1,!0);e.translate(0,.72,0);const n=t.attributes.position.array,s=t.attributes.normal.array,o=t.index.array,r=e.attributes.position.array,a=e.attributes.normal.array,l=e.index.array,c=t.attributes.position.count,h=new Float32Array(n.length+r.length),u=new Float32Array(s.length+a.length),f=new Uint32Array(o.length+l.length);h.set(n,0),h.set(r,n.length),u.set(s,0),u.set(a,s.length),f.set(o,0);for(let _=0;_<l.length;_++)f[o.length+_]=l[_]+c;const p=new Cn;return p.setAttribute("position",new Te(h,3)),p.setAttribute("normal",new Te(u,3)),p.setIndex(new Te(f,1)),p}const Wa=i=>i-Math.floor(i);function vM({chunksMeta:i,treesU16:t,isMobile:e}){const n=new Di;n.name="ChunkedForest";const s=_M(e),o=Nx(),r=i.ranges,a=(_,v)=>r[v][0]+_/65535*(r[v][1]-r[v][0]),l=new Float32Array(i.totalTrees*3),c=new gi,h=new Mt,u=new Is,f=[];for(const _ of i.chunks){const v=new ei(s,o,_.count);v.name=_.id,v.castShadow=!1,v.receiveShadow=!0,v.frustumCulled=!1;for(let T=0;T<_.count;T++){const C=_.offset+T,x=C*6,U=a(t[x+0],0),I=a(t[x+1],1),L=a(t[x+2],2),D=a(t[x+3],3),b=a(t[x+4],4),S=a(t[x+5],5),F=Wa(Math.sin(U*12.9898+L*78.233+S*37.719)*43758.5453),k=Wa(Math.sin(U*39.3467+L*11.135+S*83.155)*24634.6345),N=Wa(Math.sin(U*73.156+L*52.235+S*19.417)*61293.1234),W=Wa(Math.sin(U*27.482+L*91.714+S*61.903)*19283.7465),Z=D*(.7+F*.62)+.08,H=b*(.72+k*.58),nt=H*(.94+W*.12),X=H*(1.06-W*.12);l[C*3+0]=U,l[C*3+1]=L,l[C*3+2]=H,c.position.set(U,I-.16,L),c.rotation.set(0,S*Math.PI*2,0),c.scale.set(nt,Z,X),c.updateMatrix(),v.setMatrixAt(T,c.matrix);const j=.33+N*.11,vt=.3+W*.28,Ut=.075+(.55*S+.45*(1-N))*.125;h.setHSL(j,vt,Ut),v.setColorAt(T,h)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v);const m=new Is(new y(_.boundsMin[0],_.boundsMin[1]-.1,_.boundsMin[2]),new y(_.boundsMax[0],_.boundsMax[1],_.boundsMax[2]));u.union(m);const d=m.clone().expandByScalar(4);f.push({id:_.id,mesh:v,count:_.count,baseCount:_.baseCount,extraCount:_.extraCount,bounds:m,cullBounds:d})}function p(_){for(let v=0;v<f.length;v++){const m=f[v],d=_.isBoxInForestView(m.cullBounds);m.mesh.visible=d,d?(_.stats.treeChunksVisible+=1,_.stats.treesVisible+=m.count):(_.stats.treeChunksCulled+=1,_.stats.treesCulled+=m.count)}}return{group:n,treeMat:o,chunks:f,forestBounds:u,treeObstacles:l,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:p}}const xM=new He().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),MM="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",SM="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",yM=new y(0,1,0),wM=new y(0,0,1);function bM({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?2048:4096,r=s?2048:4096,a=n.clone().normalize(),l=new y;function c(H){if(l.copy(H).normalize(),l.y<.22){const nt=Math.hypot(l.x,l.z)||1e-5,X=Math.sqrt(1-.22*.22);l.x=l.x/nt*X,l.z=l.z/nt*X,l.y=.22}}c(a);const h=new eo(o,o,{format:vs,type:Ls,minFilter:Ii,magFilter:Ii,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});h.texture.name="StaticTreeShadowMap";const u=new Fd({depthPacking:vd,side:xs}),f=new ll(-200,200,200,-200,10,500),p={uStaticTreeShadowMap:{value:h.texture},uStaticTreeShadowMatrix:{value:new He},uStaticTreeShadowMapSize:{value:new Re(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,v=new y,m=new y,d=new y,T=new y(0,26,0),C=new y,x=new y,U=new Mt,I={staticRes:o,dynamicRes:r,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:215,dynamicTexelU:0,dynamicNear:20,dynamicFar:600,sunDir:a.toArray()};function L(H,{normalBias:nt=.02,depthBias:X=-25e-5}={}){if(!H||!H.isMeshStandardMaterial||_.has(H))return;_.add(H);const j=H.onBeforeCompile,Ut=typeof H.customProgramCacheKey=="function"&&H.customProgramCacheKey!==vo.prototype.customProgramCacheKey?H.customProgramCacheKey:null,$t=j?j.toString():"std";H.customProgramCacheKey=function(){return`${Ut?Ut.call(this):$t}|static_tree_shadow_v1`},H.onBeforeCompile=function(le,ut){j&&j.call(this,le,ut),le.uniforms.uStaticTreeShadowMap=p.uStaticTreeShadowMap,le.uniforms.uStaticTreeShadowMatrix=p.uStaticTreeShadowMatrix,le.uniforms.uStaticTreeShadowMapSize=p.uStaticTreeShadowMapSize,le.uniforms.uStaticTreeShadowStrength=p.uStaticTreeShadowStrength,le.uniforms.uStaticTreeNormalBias={value:nt},le.uniforms.uStaticTreeShadowBias={value:X},le.vertexShader=le.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const Ht=Xe.lights_fragment_begin.replace(MM,SM);le.fragmentShader=le.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
          }`).replace("#include <lights_fragment_begin>",Ht)},H.needsUpdate=!0}function D(H,{skipObjects:nt=[],spruceMat:X=null}={}){const j=new Set(nt.filter(Boolean)),vt=Ut=>{if(!j.has(Ut)){if(Ut.material){const $t=Array.isArray(Ut.material)?Ut.material:[Ut.material];for(let le=0;le<$t.length;le++){const ut=$t[le];if(!ut)continue;L(ut,ut===X?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let $t=0;$t<Ut.children.length;$t++)vt(Ut.children[$t])}};vt(H)}function b(H){if(!H||!H.forestBounds)return;const nt=performance.now(),X=H.forestBounds;X.getCenter(v),f.position.copy(v).addScaledVector(l,320),f.up.set(0,1,0),f.lookAt(v),f.updateMatrixWorld(),f.matrixWorldInverse.copy(f.matrixWorld).invert();let j=1/0,vt=-1/0,Ut=1/0,$t=-1/0,le=1/0,ut=-1/0;for(let pt=0;pt<2;pt++)for(let kt=0;kt<2;kt++)for(let P=0;P<2;P++)m.set(pt?X.max.x:X.min.x,kt?X.max.y:X.min.y,P?X.max.z:X.min.z),m.applyMatrix4(f.matrixWorldInverse),m.x<j&&(j=m.x),m.x>vt&&(vt=m.x),m.y<Ut&&(Ut=m.y),m.y>$t&&($t=m.y),m.z<le&&(le=m.z),m.z>ut&&(ut=m.z);f.left=j-4,f.right=vt+4,f.bottom=Ut-4,f.top=$t+4,f.near=Math.max(5,-ut-6),f.far=-le+6,f.updateProjectionMatrix(),p.uStaticTreeShadowMatrix.value.copy(xM).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),I.staticNear=Number(f.near.toFixed(2)),I.staticFar=Number(f.far.toFixed(2)),I.staticSpan=Number(Math.max(f.right-f.left,f.top-f.bottom).toFixed(2));const Ht=i.getRenderTarget();i.getClearColor(U);const et=i.getClearAlpha(),Q=i.shadowMap.enabled,gt=i.autoClear,Tt=t.overrideMaterial,Dt=new Array(t.children.length);for(let pt=0;pt<t.children.length;pt++)Dt[pt]=t.children[pt].visible,t.children[pt].visible=t.children[pt]===H.group;const Gt=new Array(H.chunks.length);for(let pt=0;pt<H.chunks.length;pt++)Gt[pt]=H.chunks[pt].mesh.visible,H.chunks[pt].mesh.visible=!0;try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=u,i.setRenderTarget(h),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,f)}finally{t.overrideMaterial=Tt;for(let pt=0;pt<t.children.length;pt++)t.children[pt].visible=Dt[pt];for(let pt=0;pt<H.chunks.length;pt++)H.chunks[pt].mesh.visible=Gt[pt];i.setRenderTarget(Ht),i.setClearColor(U,et),i.shadowMap.enabled=Q,i.autoClear=gt}I.bakeCount+=1,I.lastBakeMs=Number((performance.now()-nt).toFixed(2))}let S=-1;function F(H,nt){const X=H.position.distanceTo(nt),j=ae.clamp(X*.9,26,215);(S<0||Math.abs(j-S)>1.5)&&(S=ae.clamp(Math.round(j/2)*2,26,215));const vt=S,Ut=2*vt/r,$t=ae.smoothstep(vt,130,195);d.lerpVectors(nt,T,$t);const le=Math.abs(l.y)>.98?wM:yM;C.crossVectors(le,l).normalize(),x.crossVectors(l,C).normalize();const ut=d.dot(C),Ht=d.dot(x),et=Math.round(ut/Ut)*Ut-ut,Q=Math.round(Ht/Ut)*Ut-Ht;d.addScaledVector(C,et).addScaledVector(x,Q),e.target.position.copy(d),e.position.copy(d).addScaledVector(l,300),e.target.updateMatrixWorld();const gt=Math.min(260,vt*1.15+95),Tt=e.shadow.camera;Tt.left=-vt,Tt.right=vt,Tt.top=vt,Tt.bottom=-vt,Tt.near=Math.max(15,300-gt),Tt.far=300+gt,Tt.updateProjectionMatrix(),e.shadow.bias=-8e-5,e.shadow.normalBias=Math.max(.012,Ut*.45),I.dynamicHalfSize=Number(vt.toFixed(2)),I.dynamicTexelU=Number(Ut.toFixed(4)),I.dynamicNear=Number(Tt.near.toFixed(2)),I.dynamicFar=Number(Tt.far.toFixed(2))}const k=new y;function N(H,{forestCtrl:nt=null,skyDome:X=null,terrainMat:j=null}={}){var vt,Ut,$t;a.copy(H).normalize(),c(a),I.sunDir=a.toArray(),(Ut=(vt=X==null?void 0:X.material)==null?void 0:vt.uniforms)!=null&&Ut.uSunDir&&X.material.uniforms.uSunDir.value.copy(a),($t=j==null?void 0:j.userData)!=null&&$t.sunDirUniform&&j.userData.sunDirUniform.value.copy(a),nt&&(I.bakeCount===0||k.angleTo(l)>=.003)&&(b(nt),k.copy(l))}function W(H){p.uStaticTreeShadowStrength.value=ae.clamp(H,0,1)}function Z(){return{...I,staticTreeShadowStrength:p.uStaticTreeShadowStrength.value}}return{attachToMaterial:L,attachToScene:D,bakeForestShadows:b,updateDynamicShadow:F,setSunDirection:N,setStaticShadowStrength:W,getStats:Z}}const EM=2.39996323,TM=`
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
  `}function CM({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?Pr:Ls,s=!t&&e?4:0,o=new Re;i.getDrawingBufferSize(o);let r=Math.max(1,o.x),a=Math.max(1,o.y),l=null,c=null,h=null,u=null,f=null;function p(){if(c)return;l=new fh(r,a,_o),l.format=Fo,l.minFilter=Ii,l.magFilter=Ii,c=new eo(r,a,{type:n,minFilter:ns,magFilter:ns,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const U=new Cn;U.setAttribute("position",new Te(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),U.setAttribute("uv",new Te(new Float32Array([0,0,2,0,0,2]),2)),h=new ll(-1,1,1,-1,0,1);const I=t?14:24;u=new ji({vertexShader:TM,fragmentShader:AM(I),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new Re(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),f=new Pd,f.add(new ye(U,u))}let _=0,v=12,m=!1,d=0;function T(U,I){const L=i.getPixelRatio();r=Math.max(1,Math.round(U*L)),a=Math.max(1,Math.round(I*L)),c&&c.setSize(r,a)}function C(U,I,{active:L=!1,focusDist:D=12,isDog:b=!1,dt:S=.016}={}){m=!!L;const F=m?1:0,k=_;if(_+=(F-_)*Math.min(1,S*4.2),!m&&_<.002&&(_=0),m&&(k<=.001?v=D:v+=(D-v)*Math.min(1,S*14)),_<=.001){d=0,i.render(U,I);return}p();const N=b?.64:.78,W=a/800*(t?4.8:6.2)*_;d=W,u.uniforms.uCameraNear.value=I.near,u.uniforms.uCameraFar.value=I.far,u.uniforms.uFocusDist.value=Math.max(.5,v),u.uniforms.uFocusRange.value=N,u.uniforms.uMaxBlurUv.value.set(W/r,W/a),u.uniforms.uStrength.value=_;const Z=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(U,I),i.setRenderTarget(Z),i.render(f,h)}finally{i.getRenderTarget()!==Z&&i.setRenderTarget(Z)}}function x(){return{active:m,strength:Number(_.toFixed(3)),focusDist:Number(v.toFixed(2)),maxBlurPx:Number(d.toFixed(2))}}return{setSize:T,render:C,getState:x}}const _s=6,yr=21,tl=14.5,Xa=ae.degToRad(48.857),RM=23.39,PM=30,lc=ae.degToRad(-12.7),DM=-14.2,Jc=new y(.38,.62,.68).normalize(),Hd=new Mt,Wd=new Mt,Xd=new Mt,qd=new Mt,Yd=new Mt,Zd=new Mt,jd=new Mt,Kd=new Mt,$d=new Mt,Jd=new Mt,Qd=new Mt,tf=new Mt,ef=new Mt,nf=new Mt,sf=new Mt,of=new Mt,rf=new Mt,af=new Mt,lf=new Mt,cf=new Mt,hf=new Mt,uf=new Mt,po=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#6c7c9c",hemiInt:.68,fillCol:"#6d82ab",fillInt:.22,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8a4a",sunInt:1.25,hemiSky:"#9f96b8",hemiGnd:"#bda3a6",hemiInt:.82,fillCol:"#c7a9ab",fillInt:.3,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffe2d1",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffb36e",sunInt:1.95,hemiSky:"#bdc0d9",hemiGnd:"#d9cbc4",hemiInt:.96,fillCol:"#dfd0c7",fillInt:.34,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff5ee",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.62,dynShadowInt:.66,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe4c2",sunInt:2.65,hemiSky:"#b4d0ee",hemiGnd:"#dce4ed",hemiInt:1.12,fillCol:"#ccdcf0",fillInt:.38,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff9ef",sunInt:3,hemiSky:"#b6d3f0",hemiGnd:"#e4ebf2",hemiInt:1.2,fillCol:"#d0dff0",fillInt:.42,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.72,dynShadowInt:.76,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#fff1db",sunInt:2.85,hemiSky:"#b8d1eb",hemiGnd:"#dfe6ee",hemiInt:1.14,fillCol:"#cfddf0",fillInt:.4,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffbf7",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb86c",sunInt:2.35,hemiSky:"#b8b6d1",hemiGnd:"#d8c6be",hemiInt:.98,fillCol:"#dfc6b8",fillInt:.36,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffefe1",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.62,dynShadowInt:.66,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff8445",sunInt:1.25,hemiSky:"#9c93b4",hemiGnd:"#b89fa3",hemiInt:.82,fillCol:"#c4a4a6",fillInt:.3,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffe0d4",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#687899",hemiInt:.68,fillCol:"#6980ab",fillInt:.22,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],qa=new y,pr=new y,Pe={hours:tl,formatted:"14:30",sunDir:new y,lightDir:new y,sunAltitudeDeg:23.9,sunColor:new Mt,sunIntensity:2.8,hemiSkyColor:new Mt,hemiGroundColor:new Mt,hemiIntensity:.96,fillColor:new Mt,fillIntensity:.34,zenithColor:new Mt,horizonColor:new Mt,sunGlowColor:new Mt,fogColor:new Mt,mistColor:new Mt,snowColor:new Mt,trailTint:new Mt,mistOpacity:.34,staticShadowStrength:.7,dynamicShadowIntensity:.74,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function df(i){const t=ae.clamp(i,_s,yr);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function ff(i,t=new y){const e=i*60+DM+4*(RM-PM),n=ae.degToRad(e/4-180),s=Math.sin(Xa)*Math.sin(lc)+Math.cos(Xa)*Math.cos(lc)*Math.cos(n),o=Math.asin(ae.clamp(s,-1,1)),r=Math.max(1e-5,Math.cos(o)),a=(Math.sin(lc)-Math.sin(o)*Math.sin(Xa))/(r*Math.cos(Xa));let l=Math.acos(ae.clamp(a,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(r*Math.sin(l),Math.sin(o),-r*Math.cos(l)).normalize(),t}const pf=new Mt("#5a6b44");function ui(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function Qc(i,t=0){const e=ae.clamp(i,_s,yr);let n=0;for(let p=0;p<po.length-1;p++)e>=po[p].h&&(n=p);const s=Math.min(po.length-1,n+1),o=po[n],r=po[s],a=n===s?0:(e-o.h)/Math.max(1e-4,r.h-o.h),l=a*a*(3-2*a);ff(e,qa),Pe.hours=e,Pe.formatted=df(e),Pe.sunDir.copy(qa),Pe.sunAltitudeDeg=ae.radToDeg(Math.asin(ae.clamp(qa.y,-1,1)));const c=ae.lerp(o.moonMix,r.moonMix,l);pr.copy(qa),pr.y<.05&&(pr.y=.05,pr.normalize()),pr.lerp(Jc,c).normalize(),Pe.lightDir.copy(pr),ui(Pe.sunColor,Hd,Wd,o.sunCol,r.sunCol,l),ui(Pe.hemiSkyColor,Xd,qd,o.hemiSky,r.hemiSky,l),ui(Pe.hemiGroundColor,Yd,Zd,o.hemiGnd,r.hemiGnd,l),t>0&&Pe.hemiGroundColor.lerp(pf,Math.min(1,t)*.65),ui(Pe.fillColor,jd,Kd,o.fillCol,r.fillCol,l),ui(Pe.zenithColor,$d,Jd,o.zenCol,r.zenCol,l),ui(Pe.horizonColor,Qd,tf,o.horCol,r.horCol,l),ui(Pe.sunGlowColor,ef,nf,o.glowCol,r.glowCol,l),ui(Pe.fogColor,sf,of,o.fogCol,r.fogCol,l),ui(Pe.mistColor,rf,af,o.mistCol,r.mistCol,l),ui(Pe.snowColor,lf,cf,o.snowCol,r.snowCol,l),ui(Pe.trailTint,hf,uf,o.trailTint,r.trailTint,l),Pe.sunIntensity=ae.lerp(o.sunInt,r.sunInt,l),Pe.hemiIntensity=ae.lerp(o.hemiInt,r.hemiInt,l),Pe.fillIntensity=ae.lerp(o.fillInt,r.fillInt,l),Pe.mistOpacity=ae.lerp(o.mistOpacity,r.mistOpacity,l);const h=Math.min(1,Math.max(0,t)),u=ae.lerp(o.staticShadow,r.staticShadow,l),f=ae.lerp(o.dynShadowInt,r.dynShadowInt,l);return Pe.staticShadowStrength=ae.lerp(u,Math.min(.92,u+.16),h),Pe.dynamicShadowIntensity=ae.lerp(f,Math.min(.95,f+.16),h),Pe.dynamicShadowRadius=ae.lerp(o.dynRadius,r.dynRadius,l),Pe.starAlpha=ae.lerp(o.starAlpha,r.starAlpha,l),Pe.windowEmissive=ae.lerp(o.winEmissive,r.winEmissive,l),Pe.exposure=ae.lerp(o.exposure,r.exposure,l),Pe}const cc=new y,mr=new y;function LM(i,t=0){const e=(i%1+1)%1;if(e<=.75)return Qc(_s+e/.75*(yr-_s),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=po[po.length-1],r=po[0];ff(_s,cc),mr.copy(cc),mr.y<.05&&(mr.y=.05,mr.normalize()),mr.lerp(Jc,r.moonMix).normalize(),Pe.hours=_s,Pe.formatted=df(_s),Pe.sunDir.copy(cc),Pe.lightDir.copy(Jc).lerp(mr,s).normalize(),Pe.sunAltitudeDeg=ae.radToDeg(Math.asin(ae.clamp(Pe.sunDir.y,-1,1))),ui(Pe.sunColor,Hd,Wd,o.sunCol,r.sunCol,s),ui(Pe.hemiSkyColor,Xd,qd,o.hemiSky,r.hemiSky,s),ui(Pe.hemiGroundColor,Yd,Zd,o.hemiGnd,r.hemiGnd,s),t>0&&Pe.hemiGroundColor.lerp(pf,Math.min(1,t)*.65),ui(Pe.fillColor,jd,Kd,o.fillCol,r.fillCol,s),ui(Pe.zenithColor,$d,Jd,o.zenCol,r.zenCol,s),ui(Pe.horizonColor,Qd,tf,o.horCol,r.horCol,s),ui(Pe.sunGlowColor,ef,nf,o.glowCol,r.glowCol,s),ui(Pe.fogColor,sf,of,o.fogCol,r.fogCol,s),ui(Pe.mistColor,rf,af,o.mistCol,r.mistCol,s),ui(Pe.snowColor,lf,cf,o.snowCol,r.snowCol,s),ui(Pe.trailTint,hf,uf,o.trailTint,r.trailTint,s),Pe.sunIntensity=ae.lerp(o.sunInt,r.sunInt,s),Pe.hemiIntensity=ae.lerp(o.hemiInt,r.hemiInt,s),Pe.fillIntensity=ae.lerp(o.fillInt,r.fillInt,s),Pe.mistOpacity=ae.lerp(o.mistOpacity,r.mistOpacity,s);const a=Math.min(1,Math.max(0,t)),l=ae.lerp(o.staticShadow,r.staticShadow,s),c=ae.lerp(o.dynShadowInt,r.dynShadowInt,s);return Pe.staticShadowStrength=ae.lerp(l,Math.min(.92,l+.16),a),Pe.dynamicShadowIntensity=ae.lerp(c,Math.min(.95,c+.16),a),Pe.dynamicShadowRadius=ae.lerp(o.dynRadius,r.dynRadius,s),Pe.starAlpha=ae.lerp(o.starAlpha,r.starAlpha,s),Pe.windowEmissive=ae.lerp(o.winEmissive,r.winEmissive,s),Pe.exposure=ae.lerp(o.exposure,r.exposure,s),Pe}async function qr(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function IM(){const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=document.getElementById("app"),n=new xx({antialias:!t,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=ad,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=t?eh:id,e.appendChild(n.domElement);const s=CM({renderer:n,isMobile:t}),o=new Pd;o.fog=new dh("#d2e2f2",68e-5);const r=new ps(42,window.innerWidth/window.innerHeight,.5,4e3);let a=tl;const l=Qc(a),c=l.lightDir.clone(),h=Ux(l.sunDir);o.add(h);const u=new yu("#ffefd6",l.sunIntensity);u.position.copy(c).multiplyScalar(300),u.castShadow=!0;const f=t?2048:4096;u.shadow.mapSize.set(f,f),u.shadow.camera.near=25,u.shadow.camera.far=560,u.shadow.camera.left=-215,u.shadow.camera.right=215,u.shadow.camera.top=215,u.shadow.camera.bottom=-215,u.shadow.bias=-8e-5,u.shadow.normalBias=.03,u.shadow.radius=l.dynamicShadowRadius,u.shadow.intensity=l.dynamicShadowIntensity,o.add(u),o.add(u.target);const p=new P0("#7caee5","#b0c7de",l.hemiIntensity);o.add(p);const _=new yu("#b0cce9",l.fillIntensity);_.position.set(220,120,-210),o.add(_);const v=bM({renderer:n,scene:o,sun:u,sunDir:c,isMobile:t}),m=new R0,d=V=>`./assets/${V}`,T=15;let C=0;const x=V=>Promise.resolve(V).then(St=>{var oe;return(oe=window.__loader)==null||oe.progress(++C/T),St}),[U,I,L,D,b,S,F,k,N,W,Z,H,nt,X,j]=await Promise.all([x(fetch(d("sim_meta.json")).then(V=>V.json())),x(qr(d("terrain_hi_u16.bin"),Uint16Array)),x(qr(d("horizon_lo.bin"),Float32Array)),x(qr(d("horizon_lo_idx.bin"),Uint32Array)),x(fetch(d("trees_chunks.json")).then(V=>V.json())),x(qr(d("trees_chunks_u16.bin"),Uint16Array)),x(fetch(d("lifts_sim.json")).then(V=>V.json())),x(fetch(d("ski_graph.json")).then(V=>V.json())),x(fetch(d("landmarks.json")).then(V=>V.json())),x(m.loadAsync(d("terrain_normal_3m.png"))),x(m.loadAsync(d("terrain_surface_3m.png"))),x(m.loadAsync(d("terrain_road_3m.png"))),x(m.loadAsync(d("terrain_summer_3m.jpg"))),x(qr(d("valley_hi_u16.bin"),Uint16Array).catch(()=>null)),x(m.loadAsync(d("valley_normal_1m.png")).catch(()=>null))]),{width_u:vt,height_u:Ut,rows:$t,cols:le,z_min_u:ut,z_max_u:Ht}=U.terrain,et=new Float32Array($t*le),Q=Ht-ut;for(let V=0;V<et.length;V++)et[V]=ut+I[V]/65535*Q;const gt=new y(U.summit_top_3[0],0,U.summit_top_3[2]),Tt=ae.degToRad(26),Dt=ae.degToRad(60),Gt=ae.degToRad(40),pt=ae.degToRad(60),kt=gt.clone(),P=gt.clone().add(new y(120,194,-144));r.position.copy(P);const J=new Sx(r,n.domElement);J.target.copy(kt),J.enableDamping=!0,J.dampingFactor=.06,J.enablePan=!1,J.screenSpacePanning=!1,J.zoomToCursor=!1,J.minDistance=85,J.maxDistance=460,J.minPolarAngle=Tt,J.maxPolarAngle=Dt,J.update();const mt=new cs(0,0,0,"YXZ");function At(V,St){const oe=V.x-gt.x,Jt=V.y-gt.y,ht=V.z-gt.z,ge=Math.max(1e-4,Math.hypot(oe,Jt,ht)),Qe=Math.acos(ae.clamp(Jt/ge,-1,1)),xn=ae.clamp((Qe-Tt)/(Dt-Tt),0,1),Ci=ae.lerp(Gt,pt,xn),bi=Math.atan2(oe,ht),Vn=-(Math.PI*.5-Ci);return mt.set(Vn,bi,0,"YXZ"),St.setFromEuler(mt)}At(r.position,r.quaternion);const ft=t?2:1,wt=Math.floor(($t-1)/ft)+1,it=Math.floor((le-1)/ft)+1,E=U.valley||null,M=!!(E&&X&&j);let G=null,$=0,rt=0,K=0,It=0,tt=6,Ct=0,te=0,_t=null;const Rt=(V,St)=>!G||V<0||V>=wt-1||St<0||St>=it-1?!1:G[V*(it-1)+St]===1,ie=(V,St)=>{const oe=Math.min($t-1,V*ft),Jt=Math.min(le-1,St*ft);return et[oe*le+Jt]},Zt=(V,St)=>{const oe=Math.max(0,Math.min(1,V/vt+.5))*(it-1),Jt=Math.max(0,Math.min(1,St/Ut+.5))*(wt-1),ht=Math.min(it-2,Math.floor(oe)),ge=Math.min(wt-2,Math.floor(Jt));if(_t&&Rt(ge,ht)){const Lt=Math.max(0,Math.min(te-1.0001,(oe-K)*tt)),Kt=Math.max(0,Math.min(Ct-1.0001,(Jt-$)*tt)),lt=Math.min(te-2,Math.floor(Lt)),bt=Math.min(Ct-2,Math.floor(Kt)),Et=Lt-lt,Ft=Kt-bt,Nt=_t[bt*te+lt],Xt=_t[(bt+1)*te+lt],Pt=_t[(bt+1)*te+lt+1],Qt=_t[bt*te+lt+1];return Et+Ft<=1?Nt+Et*(Qt-Nt)+Ft*(Xt-Nt):Pt+(1-Et)*(Xt-Pt)+(1-Ft)*(Qt-Pt)}const Qe=oe-ht,xn=Jt-ge,Ci=Math.min(le-1,ht*ft),bi=Math.min(le-1,(ht+1)*ft),Vn=Math.min($t-1,ge*ft),w=Math.min($t-1,(ge+1)*ft),Y=et[Vn*le+Ci],ct=et[w*le+Ci],st=et[w*le+bi],at=et[Vn*le+bi];return Qe+xn<=1?Y+Qe*(at-Y)+xn*(ct-Y):st+(1-Qe)*(ct-st)+(1-xn)*(at-st)},jt=(V,St,oe)=>{const Jt=t?.9:.6,ht=Zt(V-Jt,St),ge=Zt(V+Jt,St),Qe=Zt(V,St-Jt),xn=Zt(V,St+Jt);return oe.set(ht-ge,2*Jt,Qe-xn).normalize()},ue=new Dr(vt,Ut,it-1,wt-1);ue.rotateX(-Math.PI/2);const fe=ue.attributes.position.array;for(let V=0;V<wt;V++){const St=Math.min($t-1,V*ft);for(let oe=0;oe<it;oe++){const Jt=Math.min(le-1,oe*ft);fe[(V*it+oe)*3+1]=et[St*le+Jt]}}ue.computeVertexNormals();const Se=Ju(W,Z,H,nt,c),O=new ye(ue,Se);O.receiveShadow=!0,O.renderOrder=-2,o.add(O);let Ot=null;if(M){const V=E.rows,St=E.cols,oe=new Float32Array(V*St),Jt=E.z_max_y-E.z_min_y;for(let w=0;w<oe.length;w++)oe[w]=E.z_min_y+X[w]/65535*Jt;const ht=atob(E.cell_mask_b64);E.r1-E.r0;const ge=E.c1-E.c0,Qe=new Uint8Array(ht.length);for(let w=0;w<ht.length;w++)Qe[w]=ht.charCodeAt(w);const xn=E.x_max_u-E.x_min_u,Ci=E.z_max_u-E.z_min_u,bi=(w,Y)=>{const ct=Math.max(0,Math.min(1,(w-E.x_min_u)/xn))*(St-1),st=Math.max(0,Math.min(1,(Y-E.z_min_u)/Ci))*(V-1),at=Math.min(St-2,Math.floor(ct)),Lt=Math.min(V-2,Math.floor(st)),Kt=ct-at,lt=st-Lt,bt=oe[Lt*St+at],Et=oe[(Lt+1)*St+at],Ft=oe[(Lt+1)*St+at+1],Nt=oe[Lt*St+at+1];return Kt+lt<=1?bt+Kt*(Nt-bt)+lt*(Et-bt):Ft+(1-Kt)*(Et-Ft)+(1-lt)*(Nt-Ft)};G=new Uint8Array((wt-1)*(it-1)),$=wt,rt=0,K=it,It=0;let Vn=0;for(let w=0;w<wt-1;w++)for(let Y=0;Y<it-1;Y++){let ct=!1;if(ft===1)w>=E.r0&&w<E.r1&&Y>=E.c0&&Y<E.c1&&(ct=Qe[(w-E.r0)*ge+(Y-E.c0)]===1);else{const st=(Y/(it-1)-.5)*vt,at=((Y+1)/(it-1)-.5)*vt,Lt=(w/(wt-1)-.5)*Ut,Kt=((w+1)/(wt-1)-.5)*Ut;if(st>=E.x_min_u&&at<=E.x_max_u&&Lt>=E.z_min_u&&Kt<=E.z_max_u){const lt=.5*(st+at),bt=.5*(Lt+Kt),Et=Math.floor((lt/vt+.5)*(le-1)),Ft=Math.floor((bt/Ut+.5)*($t-1));Ft>=E.r0&&Ft<E.r1&&Et>=E.c0&&Et<E.c1&&(ct=Qe[(Ft-E.r0)*ge+(Et-E.c0)]===1)}}ct&&(G[w*(it-1)+Y]=1,Vn++,w<$&&($=w),w+1>rt&&(rt=w+1),Y<K&&(K=Y),Y+1>It&&(It=Y+1))}if(Vn>0){const w=new Uint32Array(((wt-1)*(it-1)-Vn)*6);let Y=0;for(let Xt=0;Xt<wt-1;Xt++)for(let Pt=0;Pt<it-1;Pt++){if(G[Xt*(it-1)+Pt]===1)continue;const Qt=Xt*it+Pt,xe=(Xt+1)*it+Pt,Bt=(Xt+1)*it+(Pt+1),we=Xt*it+(Pt+1);w[Y++]=Qt,w[Y++]=xe,w[Y++]=we,w[Y++]=xe,w[Y++]=Bt,w[Y++]=we}ue.setIndex(new Te(w,1)),Ct=(rt-$)*tt+1,te=(It-K)*tt+1,_t=new Float32Array(Ct*te);const ct=new Uint8Array(Ct*te);for(let Xt=$;Xt<rt;Xt++)for(let Pt=K;Pt<It;Pt++){if(!Rt(Xt,Pt))continue;const Qt=(Xt-$)*tt,xe=(Pt-K)*tt;for(let Bt=0;Bt<=tt;Bt++){const we=(Qt+Bt)*te+xe;for(let tn=0;tn<=tt;tn++)ct[we+tn]=1}}const st=new Int32Array(Ct*te).fill(-1);let at=0;for(let Xt=0;Xt<ct.length;Xt++)ct[Xt]&&(st[Xt]=at++);const Lt=new Float32Array(at*3),Kt=new Float32Array(at*2);for(let Xt=0;Xt<Ct;Xt++){const Qt=(($+Xt/tt)/(wt-1)-.5)*Ut,xe=1-(Qt-E.z_min_u)/Ci,Bt=Xt%tt===0,we=$+Math.floor(Xt/tt),tn=Xt%tt/tt;for(let Mn=0;Mn<te;Mn++){const zt=Xt*te+Mn,g=st[zt];if(g<0)continue;const me=((K+Mn/tt)/(it-1)-.5)*vt,mn=(me-E.x_min_u)/xn,en=Mn%tt===0,Pn=K+Math.floor(Mn/tt),dt=Mn%tt/tt;let fn;Bt&&en?fn=Rt(we-1,Pn-1)&&Rt(we-1,Pn)&&Rt(we,Pn-1)&&Rt(we,Pn)?bi(me,Qt):ie(we,Pn):Bt&&Rt(we-1,Pn)!==Rt(we,Pn)?fn=ie(we,Pn)*(1-dt)+ie(we,Pn+1)*dt:en&&Rt(we,Pn-1)!==Rt(we,Pn)?fn=ie(we,Pn)*(1-tn)+ie(we+1,Pn)*tn:fn=bi(me,Qt),_t[zt]=fn,Lt[g*3+0]=me,Lt[g*3+1]=fn,Lt[g*3+2]=Qt,Kt[g*2+0]=mn,Kt[g*2+1]=xe}}const lt=new Uint32Array(Vn*tt*tt*6);let bt=0;for(let Xt=$;Xt<rt;Xt++)for(let Pt=K;Pt<It;Pt++){if(!Rt(Xt,Pt))continue;const Qt=(Xt-$)*tt,xe=(Pt-K)*tt;for(let Bt=0;Bt<tt;Bt++){const we=Qt+Bt,tn=we+1;for(let Mn=0;Mn<tt;Mn++){const zt=xe+Mn,g=zt+1,be=st[we*te+zt],me=st[tn*te+zt],mn=st[tn*te+g],en=st[we*te+g];lt[bt++]=be,lt[bt++]=me,lt[bt++]=en,lt[bt++]=me,lt[bt++]=mn,lt[bt++]=en}}}const Et=new Cn;Et.setAttribute("position",new Te(Lt,3)),Et.setAttribute("uv",new Te(Kt,2)),Et.setIndex(new Te(lt,1)),Et.computeVertexNormals(),Et.computeBoundingBox(),Et.computeBoundingSphere();const Ft=new ni(xn/vt,Ci/Ut,E.x_min_u/vt+.5,.5-E.z_max_u/Ut),Nt=Ju(j,Z,H,nt,c,{sharedUniforms:Se.userData,surfUvTransform:Ft});Ot=new ye(Et,Nt),Ot.name="RiverValleyLOD3",Ot.receiveShadow=!0,Ot.renderOrder=-2,o.add(Ot)}}const ot=U.horizon.n_verts,xt=new Float32Array(ot*3),qt=new Float32Array(ot*3),ee=new Float32Array(ot*3),Me=new Mt("#eef4fb"),Oe=new Mt("#395047"),hn=new Mt("#4f7039"),Be=new Mt("#28402d"),gn=new Mt;for(let V=0;V<ot;V++){const St=V*4;xt[V*3+0]=L[St+0],xt[V*3+1]=L[St+1],xt[V*3+2]=L[St+2];const oe=L[St+3],Jt=Math.min(1,Math.max(0,(L[St+1]-10)/48));gn.copy(Me).lerp(Oe,oe*(.78-.28*Jt)),qt[V*3+0]=gn.r,qt[V*3+1]=gn.g,qt[V*3+2]=gn.b,gn.copy(hn).lerp(Be,Math.min(1,oe*1.15)),ee[V*3+0]=gn.r,ee[V*3+1]=gn.g,ee[V*3+2]=gn.b}const Sn=new Cn;Sn.setAttribute("position",new Te(xt,3)),Sn.setAttribute("color",new Te(qt,3)),Sn.setAttribute("aSummerColor",new Te(ee,3)),Sn.setIndex(new Te(D,1)),Sn.computeVertexNormals();const On=Fx(),In=new ye(Sn,On);In.receiveShadow=!0,o.add(In);const We=vM({chunksMeta:b,treesU16:S,isMobile:t});o.add(We.group);const Yn=Ox(),ii=Bx(),un=Vx(F,Yn,Zt,ii,{sampleTerrainNormal:jt,snowMixUniform:Se.userData.snowMixUniform,sunDirUniform:Se.userData.sunDirUniform});o.add(un.group);const dn=lM(N,Yn,Zt,Se.userData.snowMixUniform);o.add(dn.group);const _n=jx(t,Zt);o.add(_n.mesh);const pn=Jx(t);o.add(pn.points);const Ke=Xx(un,k,Zt,jt,_n,t,pn,N,ii);o.add(Ke.group);const Ne=dM({skiGraph:k,liftsData:F,landmarksData:N,treeObstacles:We.treeObstacles,sampleTerrainY:Zt,sampleTerrainNormal:jt,sprayController:pn});o.add(Ne.group);const Hi=qx(vt,Ut,t);o.add(Hi.group),v.attachToScene(o,{skipObjects:[h,In,_n.mesh,pn.points,Hi.group],spruceMat:We.treeMat});const hs=document.getElementById("top-bar"),Ms=document.getElementById("mode-slider"),us=document.getElementById("mode-thumb"),Ss=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),Hn=document.querySelector('#mode-slider .mode-btn[data-mode="west"]'),A=document.getElementById("west-dropdown"),R=Array.from(document.querySelectorAll("#west-dropdown [data-west]")),z=document.getElementById("dof-toggle-btn"),q=document.getElementById("menu-wrap"),B=document.getElementById("menu-toggle-btn"),yt=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),Wt=document.querySelector('#menu-dropdown [data-action="switch-season"]'),Yt=document.querySelector('#menu-dropdown [data-action="low-graphics"]'),Vt=document.getElementById("menu-fps"),re=document.getElementById("season-menu-label"),se=document.getElementById("time-slider-wrap"),de=document.getElementById("time-knob"),De=document.getElementById("time-label"),Ce=document.getElementById("follow-pill"),he=document.getElementById("follow-status"),_e=new y,ce=new Mt;let ne=0,Le="winter",Ee="winter",$e=!1,Bn=0;const Gn=2.2,_i=9;let Ye=0,Zn=tl,an=null,Je=!1;function si(){return an||(an=gM({summerImg:nt.image,surfaceImg:Z.image,roadImg:H.image,landmarksData:N,widthU:vt,heightU:Ut,sampleTerrainY:Zt,sampleTerrainNormal:jt,isMobile:t}),v.attachToMaterial(an.shrubMat,{normalBias:.02,depthBias:-15e-5}),o.add(an.group),an)}function oi(V){const St=ae.clamp(V,0,1),oe=1-St;Se.userData.snowMixUniform.value=oe,We.treeMat.userData.treeSnowUniform.value=oe,We.treeMat.userData.treeScaleUniform.value=1+.1*St,On.userData.summerTUniform.value=St;const Jt=ae.smoothstep(St,0,.55);Hi.setSnowOpacity(1-Jt);const ht=oe>.35;if(dn.setSnowVisible(ht),un.setSnowVisible(ht),an||St>.74){const ge=si(),Qe=ae.smoothstep(St,.74,1);ge.setGrowth(Qe)}}function En(V,{immediateBake:St=!1,skipForestBake:oe=!1,todOverride:Jt=null}={}){a=ae.clamp(V,_s,yr);const ht=Jt||Qc(a,Ye);u.color.copy(ht.sunColor),u.intensity=ht.sunIntensity,u.shadow.radius=ht.dynamicShadowRadius,u.shadow.intensity=Je?0:ht.dynamicShadowIntensity,p.color.copy(ht.hemiSkyColor),p.groundColor.copy(ht.hemiGroundColor),p.intensity=ht.hemiIntensity,_.color.copy(ht.fillColor),_.intensity=ht.fillIntensity,n.toneMappingExposure=ht.exposure,o.fog.color.copy(ht.fogColor),document.body.style.background=`#${ht.fogColor.getHexString()}`;const ge=h.material.uniforms;ge.uZenith.value.copy(ht.zenithColor),ge.uHorizon.value.copy(ht.horizonColor),ge.uSunGlow.value.copy(ht.sunGlowColor),ge.uStarAlpha.value=ht.starAlpha,ge.uSunDir.value.copy(ht.sunDir);const Qe=ae.clamp((ht.sunIntensity*.24+ht.hemiIntensity*.55)/1.28,.36,1);ce.copy(ht.snowColor).multiplyScalar(Qe),Hi.setTimeColors(ht.mistColor,ht.snowColor,ht.mistOpacity),_n.setTimeColors(ht.fogColor,ht.trailTint),un.setTimeColors(ht.fogColor,ht.trailTint,ht.sunIntensity),pn.setTimeColors(ht.fogColor,ce),dn.setTimeColors(ht.fogColor,ce),dn.setNightGlow(ht.windowEmissive),v.setStaticShadowStrength(Je?0:ht.staticShadowStrength);const xn=(a-_s)/(yr-_s);de&&(de.style.left=`${xn*100}%`),De&&(De.textContent=ht.formatted),se&&(se.setAttribute("aria-valuenow",a.toFixed(2)),se.setAttribute("aria-valuetext",ht.formatted)),v.setSunDirection(ht.lightDir,{forestCtrl:null,skyDome:null,terrainMat:Se}),!(oe||Je)&&(St?(ne&&(cancelAnimationFrame(ne),ne=0),v.setSunDirection(ht.lightDir,{forestCtrl:We,skyDome:null,terrainMat:Se})):(_e.copy(ht.lightDir),ne||(ne=requestAnimationFrame(()=>{ne=0,v.setSunDirection(_e,{forestCtrl:We,skyDome:null,terrainMat:Se})}))))}if(En(tl,{immediateBake:!0}),se){let V=!1;const St=Jt=>{const ht=se.getBoundingClientRect();if(ht.width<=1)return;const ge=ae.clamp((Jt-ht.left)/ht.width,0,1);En(_s+ge*(yr-_s))};se.addEventListener("pointerdown",Jt=>{Jt.stopPropagation(),Jt.preventDefault(),V=!0,se.setPointerCapture(Jt.pointerId),se.classList.add("is-dragging"),St(Jt.clientX)}),se.addEventListener("pointermove",Jt=>{V&&(Jt.stopPropagation(),St(Jt.clientX))});const oe=Jt=>{V&&(Jt.stopPropagation(),V=!1,se.classList.remove("is-dragging"),se.hasPointerCapture(Jt.pointerId)&&se.releasePointerCapture(Jt.pointerId))};se.addEventListener("pointerup",oe),se.addEventListener("pointercancel",oe),se.addEventListener("keydown",Jt=>{const ht=Jt.shiftKey?1:.25;Jt.key==="ArrowLeft"||Jt.key==="ArrowDown"?(Jt.preventDefault(),En(a-ht,{immediateBake:!0})):(Jt.key==="ArrowRight"||Jt.key==="ArrowUp")&&(Jt.preventDefault(),En(a+ht,{immediateBake:!0}))})}let nn=!1,ve=null;const yn=document.getElementById("focus-ping"),Si=new y,Fi=new y;function ds(V,St){yn&&(yn.style.left=`${V}px`,yn.style.top=`${St}px`,yn.classList.remove("is-pinging"),yn.offsetWidth,yn.classList.add("is-pinging"))}function Ni(V){nn=!!V,nn||(ve=null),z&&(z.classList.toggle("is-active",nn),z.setAttribute("aria-pressed",nn?"true":"false"))}z&&(z.addEventListener("pointerdown",V=>V.stopPropagation()),z.addEventListener("pointerup",V=>V.stopPropagation()),z.addEventListener("click",V=>{V.stopPropagation(),Ni(!nn)}));let Ge="mount",ln=null,Rn=!1,Ie=null;const sn=new y,$n=P.clone(),ai=kt.clone();let ze="none",ke=0,vn=.7;const kn=new y,jn=new y,di=new y,Fe=new y,Un=new Mi,yi=new Mi;let li=0;function zi(V){Ce&&(Ce.style.display=V?"inline-flex":"none")}let ri="high",Oi=!1;function Ki(V){if(Oi=!!V,Oi&&ws(!1),A&&Hn&&hs&&Oi){const St=hs.getBoundingClientRect(),oe=Hn.getBoundingClientRect(),Jt=A.offsetWidth||130,ht=oe.left-St.left+(oe.width-Jt)*.5,ge=Math.max(0,St.width-Jt);A.style.left=`${ae.clamp(ht,0,ge)}px`}A&&A.classList.toggle("is-open",Oi),Hn&&Hn.setAttribute("aria-expanded",Oi?"true":"false")}let ys=!1;function ws(V){ys=!!V,ys&&Oi&&Ki(!1),q&&q.classList.toggle("is-open",ys),B&&(B.classList.toggle("is-active",ys),B.setAttribute("aria-expanded",ys?"true":"false"))}function zo(){yt&&yt.classList.toggle("is-active",Rn);for(const V of R)V.classList.toggle("is-active",Ge==="west"&&V.dataset.west===ri)}function Fs(V,St=!0){zo(),Ge=V;let oe=null;for(const Jt of Ss){const ht=Jt.dataset.mode===V;Jt.classList.toggle("is-active",ht),Jt.setAttribute("aria-pressed",ht?"true":"false"),ht&&(oe=Jt)}us&&oe&&(St||(us.style.transition="none"),us.style.width=`${oe.offsetWidth}px`,us.style.transform=`translateX(${oe.offsetLeft}px)`,St||(us.offsetWidth,us.style.transition=""))}requestAnimationFrame(()=>Fs(Ge,!1)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>Fs(Ge,!1));function hl(V){const St=Ke.getActivePeople();if(St.length===0)return-1;const oe=[],Jt=[];for(let ge=0;ge<St.length;ge++)St[ge].id!==V&&(Jt.push(St[ge].id),(St[ge].state==="SKIING"||St[ge].state==="RIDING")&&oe.push(St[ge].id));const ht=oe.length>0?oe:Jt;return ht.length===0?St[0].id:ht[Math.floor(Math.random()*ht.length)]}function Jn(V){const St=Ke.getActivePeople()[V];if(!St)return;ln===null&&!Rn&&Ie===null&&ze!=="to_mount"&&($n.copy(r.position),ai.copy(gt)),Ie=null,Rn=!1,ve=null,ln=V,sn.copy(St.pos),J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=2.6,J.maxDistance=48,J.minPolarAngle=ae.degToRad(15),J.maxPolarAngle=ae.degToRad(82),ze="to_follow",ke=0,vn=.72,kn.copy(r.position),jn.copy(J.target),Un.copy(r.quaternion),Fe.set(St.pos.x,St.pos.y+.25,St.pos.z);const oe=-Math.sin(St.yaw),Jt=-Math.cos(St.yaw),ht=9.5,ge=ae.degToRad(62),Qe=ht*Math.sin(ge),xn=ht*Math.cos(ge);di.set(Fe.x+(oe*.85-Jt*.52)*Qe,Math.max(Zt(Fe.x,Fe.z)+2.5,Fe.y+xn),Fe.z+(Jt*.85+oe*.52)*Qe),he&&(he.textContent=`Following #${V+1} - ${Ke.getSkierStatus(V)}`),zi(!0),Fs("follow")}function is(){if(Le==="summer")return;ln===null&&!Rn&&Ie===null&&ze!=="to_mount"&&($n.copy(r.position),ai.copy(gt)),Ie=null,ln=null,ve=null,Rn=!0,sn.copy(Ne.pos),J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=1.6,J.maxDistance=42,J.minPolarAngle=ae.degToRad(15),J.maxPolarAngle=ae.degToRad(82),ze="to_follow_dog",ke=0,vn=.72,kn.copy(r.position),jn.copy(J.target),Un.copy(r.quaternion),Fe.set(Ne.pos.x,Ne.pos.y+.16,Ne.pos.z);const V=-Math.sin(Ne.yaw),St=-Math.cos(Ne.yaw),oe=6.2,Jt=ae.degToRad(62),ht=oe*Math.sin(Jt),ge=oe*Math.cos(Jt);di.set(Fe.x+(V*.85-St*.52)*ht,Math.max(Zt(Fe.x,Fe.z)+1.8,Fe.y+ge),Fe.z+(St*.85+V*.52)*ht),he&&(he.textContent=`Following Dog - ${Ne.getStatusText()}`),zi(!0),Fs("follow")}function wi(V,St,oe,Jt,ht,ge,Qe,xn){ln===null&&!Rn&&Ie===null&&ze!=="to_mount"&&($n.copy(r.position),ai.copy(gt)),ln=null,Rn=!1,ve=null,Ie=new y(oe,Jt,ht),J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=4.5,J.maxDistance=120,J.minPolarAngle=ae.degToRad(18),J.maxPolarAngle=ae.degToRad(82),ze="to_inspect",ke=0,vn=.72,kn.copy(r.position),jn.copy(J.target),Fe.copy(Ie),di.set(oe+ge,Math.max(Zt(oe+ge,ht+xn)+2,Jt+Qe),ht+xn),zi(!1),Fs(V)}function Bi(){zi(!1),Fs("mount"),!(ln===null&&!Rn&&Ie===null&&ze==="none")&&(ln=null,Rn=!1,Ie=null,ve=null,J.enablePan=!1,J.zoomToCursor=!1,J.minDistance=85,J.maxDistance=460,J.minPolarAngle=Tt,J.maxPolarAngle=Dt,ze="to_mount",ke=0,vn=.65,kn.copy(r.position),jn.copy(J.target),Un.copy(r.quaternion),di.copy($n),Fe.copy(gt),At($n,yi))}function Ze(V,St="high"){var oe,Jt;if(ws(!1),Ki(!1),V==="mount")Bi();else if(V==="top"){const ht=Zt(-82,56);wi("top","Summit Huts & 50m Radio Tower",-82,ht+1.2,56,14,10,-14)}else if(V==="seat"){const ht=((oe=N.mid_station)==null?void 0:oe.platform_pos)||((Jt=N.bridge)==null?void 0:Jt.p1)||[51,13.1,96.3],ge=Zt(ht[0]+1.5,ht[2]+1);wi("seat","Chairlift Spring, Bridge & 12-та станція",ht[0]+1,ge+.5,ht[2]+1,9,7,-10)}else if(V==="center"){const ht=Zt(30.5,35.5);wi("center","Center Бугель Base Huts",30.5,ht+.5,35.5,11,7.5,-11)}else if(V==="north"){const ht=Zt(-24.5,-47.5);wi("north","North Бугель Base Huts",-24.5,ht+.5,-47.5,10,7,-11)}else if(V==="west")if(ri=St==="mid"||St==="low"?St:"high",ri==="mid"){const ht=Zt(-149.2,-80.4);wi("west","Mid West Бугель",-149.2,ht+.5,-80.4,11,8,-12)}else if(ri==="low"){const ht=Zt(-131.6,-128.3);wi("west","Low West Бугель",-131.6,ht+.5,-128.3,11,8,-12)}else{const ht=Zt(-122,-49.5);wi("west","High West Бугель",-122,ht+.5,-49.5,11,8,-12)}else if(V==="follow"){const ht=hl(ln);ht>=0&&Jn(ht)}}Ms&&(Ms.addEventListener("pointerdown",V=>V.stopPropagation()),Ms.addEventListener("pointerup",V=>V.stopPropagation()));for(const V of Ss)V.addEventListener("click",St=>{if(St.stopPropagation(),V.dataset.mode==="west"){Ki(!Oi);return}Ze(V.dataset.mode)});A&&(A.addEventListener("pointerdown",V=>V.stopPropagation()),A.addEventListener("pointerup",V=>V.stopPropagation()));for(const V of R)V.addEventListener("click",St=>{St.stopPropagation(),Ze("west",V.dataset.west)});q&&(q.addEventListener("pointerdown",V=>V.stopPropagation()),q.addEventListener("pointerup",V=>V.stopPropagation())),B&&B.addEventListener("click",V=>{V.stopPropagation(),ws(!ys)});function Qn(){$e||(Ee=Le==="winter"?"summer":"winter",Zn=a,$e=!0,Bn=0,Ee==="summer"?(si(),Le="summer",un.setSeason("summer"),Ke.setSeason("summer"),dn.setSeason("summer"),Ne.group.visible=!1,_n.mesh.visible=!1,yt&&(yt.style.display="none"),(Rn||ln!==null)&&Bi()):ln!==null&&Bi(),re&&(re.textContent=Ee==="summer"?"Switch to Winter":"Switch to Summer"))}yt&&yt.addEventListener("click",V=>{V.stopPropagation(),ws(!1),is()}),Wt&&Wt.addEventListener("click",V=>{V.stopPropagation(),ws(!1),Qn()});function Fn(V){Je=!!V,n.shadowMap.enabled=!Je,u.castShadow=!Je,Yt&&(Yt.classList.toggle("is-active",Je),Yt.setAttribute("aria-checked",Je?"true":"false")),En(a,{immediateBake:!Je,skipForestBake:Je})}Yt&&Yt.addEventListener("click",V=>{V.stopPropagation(),ws(!1),Fn(!Je)}),window.addEventListener("pointerdown",V=>{ys&&q&&!q.contains(V.target)&&ws(!1),Oi&&A&&!A.contains(V.target)&&!(Hn!=null&&Hn.contains(V.target))&&Ki(!1)}),window.addEventListener("keydown",V=>{if(V.key==="Escape"&&(ys||Oi)){ws(!1),Ki(!1);return}V.key==="Escape"||V.key==="1"?Ze("mount"):V.key==="2"?Ze("top"):V.key==="3"?Ze("seat"):V.key==="4"?Ze("center"):V.key==="5"?Ze("north"):V.key==="6"?Ze("west"):V.key==="7"&&Ze("follow")}),J.addEventListener("start",()=>{ze!=="none"&&(ze="none")});const Wn=new F0,xo=new Re,vi=new y,no=Ke.pickableMeshes,Oo=Ne.pickableMeshes;function Ns(V,St,oe=28){const Jt=n.domElement.getBoundingClientRect(),ht=V-Jt.left,ge=St-Jt.top;if(xo.set(ht/Jt.width*2-1,-(ge/Jt.height)*2+1),Wn.setFromCamera(xo,r),Le==="winter"&&!$e&&Wn.intersectObjects(Oo,!1).length>0)return{type:"dog"};const Qe=Wn.intersectObjects(no,!1);if(Qe.length>0&&Qe[0].instanceId!==void 0){const Vn=Ke.resolveSkierId(Qe[0].object,Qe[0].instanceId);if(Vn>=0)return{type:"skier",id:Vn}}let xn=null,Ci=1/0;if(Le==="winter"&&!$e&&(vi.set(Ne.pos.x,Ne.pos.y+.14,Ne.pos.z).project(r),vi.z>=-1&&vi.z<=1)){const Vn=(vi.x*.5+.5)*Jt.width,w=(-vi.y*.5+.5)*Jt.height,Y=Math.hypot(Vn-ht,w-ge);Y<=oe&&(Ci=Y+vi.z*2,xn={type:"dog"})}const bi=Ke.getActivePeople();for(let Vn=0;Vn<bi.length;Vn++){const w=bi[Vn].pos;if(vi.set(w.x,w.y+.22,w.z).project(r),vi.z<-1||vi.z>1)continue;const Y=(vi.x*.5+.5)*Jt.width,ct=(-vi.y*.5+.5)*Jt.height,st=Math.hypot(Y-ht,ct-ge);if(st<=oe){const at=st+vi.z*2;at<Ci&&(Ci=at,xn={type:"skier",id:Vn})}}return xn}function fi(V,St){const oe=n.domElement.getBoundingClientRect(),Jt=V-oe.left,ht=St-oe.top;xo.set(Jt/oe.width*2-1,-(ht/oe.height)*2+1),Wn.setFromCamera(xo,r);const ge=[O,dn.group,un.group];Ot&&ge.push(Ot);for(let bi=0;bi<We.chunks.length;bi++){const Vn=We.chunks[bi];Vn.mesh.visible&&Wn.ray.intersectsBox(Vn.bounds)&&ge.push(Vn.mesh)}const xn=Wn.intersectObjects(ge,!0).find(bi=>!bi.object.isPoints);if(xn)return xn.point.clone();const Ci=Wn.intersectObject(In,!1);return Ci.length>0?Ci[0].point.clone():null}let Gs=0,Ir=0,Bo=!1;n.domElement.addEventListener("pointerdown",V=>{Gs=V.clientX,Ir=V.clientY,Bo=!0}),n.domElement.addEventListener("pointermove",V=>{if(t||Bo)return;const St=Ns(V.clientX,V.clientY,20);n.domElement.style.cursor=St?"pointer":"grab"}),n.domElement.addEventListener("pointerup",V=>{if(Bo=!1,Math.hypot(V.clientX-Gs,V.clientY-Ir)>6||V.button===2)return;const oe=Ns(V.clientX,V.clientY,28);if((oe==null?void 0:oe.type)==="dog")is();else if((oe==null?void 0:oe.type)==="skier")Jn(oe.id);else if(nn&&ln===null&&!Rn){const Jt=fi(V.clientX,V.clientY);Jt&&(ve=Jt,ds(V.clientX,V.clientY))}}),window.addEventListener("resize",()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),s.setSize(window.innerWidth,window.innerHeight),Fs(Ge,!1)});function Go(V,St,oe,Jt,ht,ge){ze="none",ln=null,Rn=!1,ve=null,zi(!1),J.target.set(V,St,oe);const Qe=new jc(Jt,ae.degToRad(ht),ae.degToRad(ge)),xn=new y().setFromSpherical(Qe);r.position.copy(J.target).add(xn),J.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:r,controls:J,nTrees:We.totalTrees,forestInfo:{totalTrees:We.totalTrees,baseTrees:We.baseTrees,extraTrees:We.extraTrees,chunkCount:We.chunks.length},nRoutes:k.routes.length,nLifts:F.length,setLiftActive:un.setLiftActive,switchSeason:Qn,getSeason:()=>Le,getShrubCount:()=>(an==null?void 0:an.totalShrubs)??0,nSkiers:Ke.skiers.length,landmarks:N,enterFollowMode:Jn,enterFollowDogMode:is,getCullingStats:()=>ks.getStats(),getShadowStats:()=>v.getStats(),getMacroDofState:()=>s.getState(),setDofEnabled:Ni,isDofEnabled:()=>nn,setLowGraphics:Fn,isLowGraphics:()=>Je,getCustomFocusPoint:()=>ve?ve.toArray():null,setTimeOfDay:V=>En(V,{immediateBake:!0}),getTimeOfDay:()=>a,setSunDirection:(V,St,oe)=>v.setSunDirection(new y(V,St,oe),{forestCtrl:We,skyDome:h,terrainMat:Se}),getDogState:()=>Ne.getStateSummary(),getDogScreenPos:()=>{const V=new y(Ne.pos.x,Ne.pos.y+.14,Ne.pos.z).project(r),St=n.domElement.getBoundingClientRect();return{x:St.left+(V.x*.5+.5)*St.width,y:St.top+(-V.y*.5+.5)*St.height,ndcZ:V.z}},enterInspectLandmark:wi,returnToMountView:Bi,selectViewMode:Ze,getActiveMode:()=>Ge,focusPoint:Go,getSkierSummary:V=>{const St=Ke.getActivePeople()[V];return St?{id:St.id,isAero:St.isAero,state:St.state,yaw:St.yaw,skiPitch:St.skiPitch}:null},findSkierByFilter:V=>{var St;return((St=Ke.getActivePeople().find(V))==null?void 0:St.id)??-1},getMountAngles:()=>{const V=r.position.x-gt.x,St=r.position.y-gt.y,oe=r.position.z-gt.z,Jt=Math.hypot(V,St,oe)||1,ht=ae.radToDeg(Math.acos(ae.clamp(St/Jt,-1,1))),ge=new y(0,0,-1).applyQuaternion(r.quaternion),Qe=ae.radToDeg(Math.acos(ae.clamp(-ge.y,-1,1)));return{target:J.target.toArray(),camPos:r.position.toArray(),orbitPolarDeg:ht,lookFromVertDeg:Qe}},getFollowedSkierId:()=>ln,getSkierScreenPos:V=>{const St=Ke.getActivePeople()[V];if(!St)return null;const oe=new y(St.pos.x,St.pos.y+.22,St.pos.z).project(r),Jt=n.domElement.getBoundingClientRect();return{x:Jt.left+(oe.x*.5+.5)*Jt.width,y:Jt.top+(-oe.y*.5+.5)*Jt.height,ndcZ:oe.z}},getVisibleSkiers:()=>{const V=n.domElement.getBoundingClientRect(),St=[],oe=Ke.getActivePeople();for(let Jt=0;Jt<oe.length;Jt++){const ht=oe[Jt],ge=new y(ht.pos.x,ht.pos.y+.22,ht.pos.z).project(r);ge.z>=-1&&ge.z<=1&&Math.abs(ge.x)<=.85&&Math.abs(ge.y)<=.85&&St.push({id:Jt,x:V.left+(ge.x*.5+.5)*V.width,y:V.top+(-ge.y*.5+.5)*V.height,dist:r.position.distanceTo(ht.pos)})}return St.sort((Jt,ht)=>Jt.dist-ht.dist),St}};const ks=kx({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),$i=new y,Ji=new y;let bs=performance.now(),Ur=0,ia=bs;function sa(V){requestAnimationFrame(sa);const St=Math.min(.05,(V-bs)/1e3);bs=V,Ur++;const oe=V-ia;if(oe>=1e3&&(Vt&&(Vt.textContent=`${Math.round(Ur*1e3/oe)} fps`),Ur=0,ia=V),ks.updateFromCamera(r),We.updateVisibility(ks),an&&an.group.visible&&an.updateVisibility(ks),$e){Bn+=St;const ht=Math.min(1,Bn/Gn),ge=ht*ht*(3-2*ht);Ye=Ee==="summer"?ge:1-ge,oi(Ye);const Qe=ht*_i%1,xn=LM(Qe,Ye);En(xn.hours,{skipForestBake:!0,todOverride:xn}),ht>=1&&($e=!1,Ye=Ee==="summer"?1:0,oi(Ye),Ee==="winter"&&(Le="winter",un.setSeason("winter"),Ke.setSeason("winter"),dn.setSeason("winter"),Ne.group.visible=!0,_n.mesh.visible=!0,yt&&(yt.style.display="")),En(Zn,{immediateBake:!0}))}if(ii.userData.timeUniform.value=V*.001,un.advanceLifts(St),Ke.updateSkiers(St,V*.001,r.position,ks,ln),Le==="winter"&&(Ne.update(St,V*.001,Ke.skiers,r.position),_n.update(V*.001),pn.update(V*.001,n.domElement.height)),dn.updateLandmarks(V*.001),un.updateCarrierVisuals(ks),Hi.updateAtmosphere(St),ze!=="none"){ke+=St;const ht=Math.min(1,ke/vn),ge=1-Math.pow(1-ht,3);if(ze==="to_follow"&&ln!==null){const Qe=Ke.getActivePeople()[ln];Qe&&($i.subVectors(Qe.pos,sn),Fe.add($i),di.add($i),sn.copy(Qe.pos))}else ze==="to_follow_dog"&&Rn&&($i.subVectors(Ne.pos,sn),Fe.add($i),di.add($i),sn.copy(Ne.pos));J.target.lerpVectors(jn,Fe,ge),r.position.lerpVectors(kn,di,ge),ze==="to_mount"?r.quaternion.slerpQuaternions(Un,yi,ge):J.update(),ht>=1&&(ze==="to_mount"&&(J.target.copy(gt),J.update(),At(r.position,r.quaternion)),ze="none")}else if(ln!==null){const ht=Ke.getActivePeople()[ln];if(!ht)Bi();else{Ji.set(ht.pos.x,ht.pos.y+.25,ht.pos.z),$i.subVectors(Ji,J.target),J.target.addScaledVector($i,Math.min(1,St*12)),r.position.addScaledVector($i,Math.min(1,St*12)),sn.copy(ht.pos),J.update();const ge=Zt(r.position.x,r.position.z);r.position.y<ge+1.1&&(r.position.y=ge+1.1,r.lookAt(J.target)),V-li>180&&he&&(li=V,he.textContent=`Following #${ln+1} - ${Ke.getSkierStatus(ln)}`)}}else if(Rn){Ji.set(Ne.pos.x,Ne.pos.y+.16,Ne.pos.z),$i.subVectors(Ji,J.target),J.target.addScaledVector($i,Math.min(1,St*12)),r.position.addScaledVector($i,Math.min(1,St*12)),sn.copy(Ne.pos),J.update();const ht=Zt(r.position.x,r.position.z);r.position.y<ht+1&&(r.position.y=ht+1,r.lookAt(J.target)),V-li>180&&he&&(li=V,he.textContent=`Following Dog - ${Ne.getStatusText()}`)}else if(Ie!==null){J.target.copy(Ie),J.update();const ht=Zt(r.position.x,r.position.z);r.position.y<ht+1.5&&(r.position.y=ht+1.5,r.lookAt(J.target))}else{J.target.copy(gt),J.update();const ht=Zt(r.position.x,r.position.z);r.position.y<ht+2.5&&(r.position.y=ht+2.5),At(r.position,r.quaternion)}if(Je||v.updateDynamicShadow(r,J.target),ln!==null){const ht=Ke.getActivePeople()[ln];ht?Ji.set(ht.pos.x,ht.pos.y+.25,ht.pos.z):Ji.copy(J.target)}else Rn?Ji.set(Ne.pos.x,Ne.pos.y+.16,Ne.pos.z):ve!==null?Ji.copy(ve):Ie!==null?Ji.copy(J.target):Ji.set(gt.x,38,gt.z);Si.set(0,0,-1).applyQuaternion(r.quaternion);const Jt=Math.max(r.near+.1,Fi.subVectors(Ji,r.position).dot(Si));s.render(o,r,{active:nn,focusDist:Jt,isDog:Rn,dt:St})}requestAnimationFrame(sa),requestAnimationFrame(()=>requestAnimationFrame(()=>{var V;return(V=window.__loader)==null?void 0:V.finish()}))}IM().catch(i=>{var t;console.error("Trostian 3D init failed:",i),(t=window.__loader)==null||t.finish()});
